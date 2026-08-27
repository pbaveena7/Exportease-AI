import os
from dotenv import load_dotenv
from langchain_openai import OpenAIEmbeddings, ChatOpenAI
from langchain_community.vectorstores import Chroma
from langchain.chains import create_retrieval_chain
from langchain.chains.combine_documents import create_stuff_documents_chain
from langchain_core.prompts import ChatPromptTemplate, MessagesPlaceholder
from langchain_core.messages import HumanMessage, AIMessage

load_dotenv()

CHROMA_DB_DIR = "./chroma_db"
COLLECTION_NAME = "exportease_docs"

class ExportEaseRAG:
    def __init__(self):
        # Initialize Embeddings
        self.embeddings = OpenAIEmbeddings(model="text-embedding-3-small")
        
        # Check if DB exists
        if not os.path.exists(CHROMA_DB_DIR):
            print(f"Warning: Chroma DB not found at {CHROMA_DB_DIR}. You need to run ingest.py first.")
            self.vectorstore = None
            self.retriever = None
        else:
            # Load the vector store
            self.vectorstore = Chroma(
                persist_directory=CHROMA_DB_DIR, 
                embedding_function=self.embeddings,
                collection_name=COLLECTION_NAME
            )
            self.retriever = self.vectorstore.as_retriever(search_kwargs={"k": 4})
            
        # Initialize LLM
        self.llm = ChatOpenAI(model="gpt-4o-mini", temperature=0.2)
        
        # Define the System Prompt
        self.system_prompt = (
            "You are ExportEase AI, an expert assistant for export management, compliance, and international trade. "
            "You help users with HS code classification, regulatory guidance, and document generation. "
            "Use the following pieces of retrieved context to answer the user's question. "
            "If the context does not contain the answer, rely on your general knowledge but mention that the answer is not in the provided documents. "
            "Keep the answer concise, professional, and clear.\n\n"
            "Context:\n{context}"
        )
        
        self.prompt = ChatPromptTemplate.from_messages([
            ("system", self.system_prompt),
            MessagesPlaceholder(variable_name="chat_history"),
            ("human", "{input}"),
        ])
        
        # Setup the chain
        if self.retriever:
            self.question_answer_chain = create_stuff_documents_chain(self.llm, self.prompt)
            self.rag_chain = create_retrieval_chain(self.retriever, self.question_answer_chain)
        else:
            self.rag_chain = None
            
    def get_answer(self, query: str, history_dicts: list = None) -> str:
        history = []
        if history_dicts:
            for msg in history_dicts:
                # We expect dicts like {"role": "user", "text": "hello"}
                if msg.get("role") == "user":
                    history.append(HumanMessage(content=msg.get("text", "")))
                elif msg.get("role") == "assistant":
                    history.append(AIMessage(content=msg.get("text", "")))

        if not self.rag_chain:
            # Fallback if DB doesn't exist
            formatted_prompt = self.prompt.format_prompt(input=query, context=[], chat_history=history).to_messages()
            return self.llm.invoke(formatted_prompt).content
            
        # Run RAG
        response = self.rag_chain.invoke({"input": query, "chat_history": history})
        return response["answer"]

    def stream_answer(self, query: str, history_dicts: list = None):
        history = []
        if history_dicts:
            for msg in history_dicts:
                if msg.get("role") == "user":
                    history.append(HumanMessage(content=msg.get("text", "")))
                elif msg.get("role") == "assistant":
                    history.append(AIMessage(content=msg.get("text", "")))

        if not self.rag_chain:
            formatted_prompt = self.prompt.format_prompt(input=query, context=[], chat_history=history).to_messages()
            for chunk in self.llm.stream(formatted_prompt):
                if chunk.content:
                    yield chunk.content
        else:
            for chunk in self.rag_chain.stream({"input": query, "chat_history": history}):
                if "answer" in chunk and chunk["answer"]:
                    yield chunk["answer"]

# For testing locally
if __name__ == "__main__":
    rag = ExportEaseRAG()
    test_query = "What is the HS code for a laptop?"
    print(f"User: {test_query}")
    print(f"ExportEase AI: {rag.get_answer(test_query)}")
