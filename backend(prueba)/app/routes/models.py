from fastapi import APIRouter
import requests
import os

router = APIRouter()

OLLAMA_BASE_URL = os.getenv("OLLAMA_BASE_URL", "http://127.0.0.1:11434")

@router.get("/models")
async def get_models():
    try:
        response = requests.get(f"{OLLAMA_BASE_URL}/api/tags")
        response.raise_for_status()
        data = response.json()
        # Transformar la respuesta de Ollama a nuestro formato
        models = [{"name": m["name"]} for m in data.get("models", [])]
        return {"models": models}
    except Exception as e:
        return {"error": str(e)}, 500
