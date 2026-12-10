from fastapi import APIRouter, Request
from app.services.ollama_client import chat_with_ollama

router = APIRouter()

@router.post("/chat")
async def chat(request: Request):
    data = await request.json()
    model = data.get("model")
    messages = data.get("messages")
    
    # Llamar al servicio que se comunica con Ollama
    response = chat_with_ollama(model, messages)
    return response
