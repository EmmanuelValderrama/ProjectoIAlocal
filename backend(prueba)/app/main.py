from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routes import models, chat

app = FastAPI(title="IA Local Backend")

# Configurar CORS para permitir peticiones desde el frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # En producción cambiar por la URL del dominio frontend
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(models.router, prefix="/api")
app.include_router(chat.router, prefix="/api")

@app.get("/api/health")
async def health():
    return {"status": "ok"}
