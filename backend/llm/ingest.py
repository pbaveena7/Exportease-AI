import os
from dotenv import load_dotenv
from langchain_community.document_loaders import PyPDFLoader, TextLoader, DirectoryLoader
from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_openai import OpenAIEmbeddings
from langchain_community.vectorstores import Chroma

# Load environment variables (API keys)
load_dotenv()

# Constants
DATA_DIR = "./documents"
CHROMA_DB_DIR = "./chroma_db"
COLLECTION_NAME = "exportease_docs"

def ingest_documents():
    print(f"Loading documents from {DATA_DIR}...")
    
    # Ensure data directory exists
    if not os.path.exists(DATA_DIR):
        os.makedirs(DATA_DIR)
        print(f"Created '{DATA_DIR}' directory. Please add PDF or TXT files here and run again.")
        return

    # Load all PDFs and Text files in the directory
    pdf_loader = DirectoryLoader(DATA_DIR, glob="**/*.pdf", loader_cls=PyPDFLoader)
    txt_loader = DirectoryLoader(DATA_DIR, glob="**/*.txt", loader_cls=TextLoader)
    
    documents = []
    try:
        documents.extend(pdf_loader.load())
        documents.extend(txt_loader.load())
    except Exception as e:
        print(f"Error loading documents: {e}")
        return

    if not documents:
        print(f"No documents found in {DATA_DIR}. Please add some files.")
        return

    print(f"Loaded {len(documents)} documents. Splitting into chunks...")

    # Split text into manageable chunks
    text_splitter = RecursiveCharacterTextSplitter(
        chunk_size=1000,
        chunk_overlap=200,
        length_function=len
    )
    chunks = text_splitter.split_documents(documents)
    print(f"Created {len(chunks)} chunks.")

    # Initialize OpenAI Embeddings (Requires OPENAI_API_KEY in .env)
    print("Generating embeddings and storing in ChromaDB...")
    try:
        embeddings = OpenAIEmbeddings(model="text-embedding-3-small")
        
        # Create and persist vector store
        vectorstore = Chroma.from_documents(
            documents=chunks,
            embedding=embeddings,
            persist_directory=CHROMA_DB_DIR,
            collection_name=COLLECTION_NAME
        )
        print(f"Successfully ingested and indexed {len(chunks)} chunks into ChromaDB at {CHROMA_DB_DIR}.")
    except Exception as e:
        print(f"Failed to create vector store: {e}")
        print("Did you forget to add OPENAI_API_KEY to your .env file?")

if __name__ == "__main__":
    ingest_documents()
