from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from config.settings import settings
from routers import text_router, image_router
from services.huggingface_service import huggingface_service

app = FastAPI(
    title="GenAI Service",
    description="AI Service for text generation, summarization, and image generation",
    version="1.0.0"
)

# CORS Middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include Routers
app.include_router(text_router.router)
app.include_router(image_router.router)


@app.get("/health")
def health_check():
    """Health check endpoint."""
    return {
        "status": "healthy",
        "text_model": settings.GROQ_MODEL,
        "image_model": settings.HF_IMAGE_MODEL if huggingface_service.is_configured else "not configured"
    }
