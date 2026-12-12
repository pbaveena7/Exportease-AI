import os
from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse, StreamingResponse
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional, Dict
from rag_engine import ExportEaseRAG

app = FastAPI(title="ExportEase AI API")

# Setup CORS so our HTML file can talk to the API
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allow all for local dev
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize RAG Engine
rag = ExportEaseRAG()

class ChatRequest(BaseModel):
    message: str
    history: Optional[List[Dict[str, str]]] = []

class ChatResponse(BaseModel):
    response: str

@app.post("/chat", response_model=ChatResponse)
async def chat_endpoint(req: ChatRequest):
    try:
        answer = rag.get_answer(req.message, req.history)
        return ChatResponse(response=answer)
    except Exception as e:
        return ChatResponse(response=f"Error generating response: {str(e)}")

@app.post("/chat/stream")
async def chat_stream_endpoint(req: ChatRequest):
    def event_generator():
        try:
            for chunk in rag.stream_answer(req.message, req.history):
                # Ensure no newlines in the chunk itself break the SSE format
                safe_chunk = chunk.replace('\n', '\\n')
                yield f"data: {safe_chunk}\n\n"
            yield "data: [DONE]\n\n"
        except Exception as e:
            safe_error = str(e).replace('\n', ' ')
            yield f"data: Error: {safe_error}\n\n"
            yield "data: [DONE]\n\n"
            
    return StreamingResponse(event_generator(), media_type="text/event-stream")

frontend_path = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "ExportEase UI (2)", "ExportEase UI", "ExportEase UI", "dist"))

if os.path.exists(frontend_path):
    app.mount("/assets", StaticFiles(directory=os.path.join(frontend_path, "assets")), name="assets")
    
    @app.get("/{catchall:path}")
    async def serve_react_app(catchall: str):
        # Serve index.html for all non-API paths (handles React Router)
        if catchall != "" and os.path.exists(os.path.join(frontend_path, catchall)):
            return FileResponse(os.path.join(frontend_path, catchall))
        return FileResponse(os.path.join(frontend_path, "index.html"))
else:
    @app.get("/")
    def health_check():
        return {"status": "ExportEase AI API is running, but Frontend is not built yet!"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
