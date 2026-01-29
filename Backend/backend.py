"""
AG-UI LangChain Streaming Backend
Minimal backend for streaming spike - evaluates responsiveness only
"""

import os
import asyncio
import json
from typing import AsyncIterator
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse
from pydantic import BaseModel
from langchain_groq import ChatGroq
from langchain_core.messages import HumanMessage
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

app = FastAPI(title="AG-UI LangChain Spike")

# Enable CORS for frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class ChatRequest(BaseModel):
    message: str
    conversation_id: str = "default"


# Initialize LangChain with streaming enabled
llm = ChatGroq(
    model="llama-3.1-8b-instant",
    temperature=0.7,
    streaming=True,
    groq_api_key=os.getenv("GROQ_API_KEY")
)



async def generate_stream(message: str) -> AsyncIterator[str]:
    """
    Stream LangChain response token-by-token in AG-UI format.
    
    AG-UI expects Server-Sent Events (SSE) with format:
    data: {"type": "token", "content": "..."}
    data: {"type": "done"}
    """
    try:
        # Send initial connection confirmation
        yield f'data: {{"type": "start"}}\n\n'
        
        # Stream tokens from LangChain
        async for chunk in llm.astream([HumanMessage(content=message)]):
            if chunk.content:
                # Format as AG-UI expects: SSE format with JSON payload
                token_data = {
                    "type": "token",
                    "content": chunk.content
                }
                yield f'data: {json.dumps(token_data)}\n\n'
                
                # Small delay to ensure smooth streaming (optional)
                await asyncio.sleep(0.01)
        
        # Signal completion
        yield f'data: {{"type": "done"}}\n\n'
        
    except Exception as e:
        # Send error in AG-UI format
        error_data = {
            "type": "error",
            "content": str(e)
        }
        yield f'data: {json.dumps(error_data)}\n\n'


@app.post("/api/chat/stream")
async def stream_chat(request: ChatRequest):
    """
    Main streaming endpoint for AG-UI.
    Returns Server-Sent Events stream.
    """
    return StreamingResponse(
        generate_stream(request.message),
        media_type="text/event-stream",
        headers={
            "Cache-Control": "no-cache",
            "Connection": "keep-alive",
            "X-Accel-Buffering": "no"
        }
    )


@app.get("/api/health")
async def health_check():
    """Health check endpoint"""
    return {
        "status": "healthy",
        "service": "ag-ui-langchain-spike",
        "streaming": "enabled"
    }


if __name__ == "__main__":
    import uvicorn
    
    print("\n" + "="*60)
    print("AG-UI + LangChain Streaming Spike Backend")
    print("="*60)
    print("\nBackend starting on http://localhost:8000")
    print("Health check: http://localhost:8000/api/health")
    print("Streaming endpoint: POST http://localhost:8000/api/chat/stream")
    print("\nMake sure frontend is running on http://localhost:5173")
    print("="*60 + "\n")
    
    uvicorn.run(app, host="0.0.0.0", port=8000)