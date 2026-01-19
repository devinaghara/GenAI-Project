import os
from dotenv import load_dotenv

load_dotenv()


class Settings:
    """Application settings from environment variables"""
    
    GROQ_API_KEY: str = os.getenv("GROQ_API_KEY", "")
    GROQ_MODEL: str = "llama-3.3-70b-versatile"
    
    HF_API_KEY: str = os.getenv("HF_API_KEY", "")
    HF_IMAGE_MODEL: str = "stabilityai/stable-diffusion-xl-base-1.0"
    
    CORS_ORIGINS: list = ["http://localhost:5173", "http://localhost:5000"]
    
    @property
    def has_groq_key(self) -> bool:
        return bool(self.GROQ_API_KEY)
    
    @property
    def has_hf_key(self) -> bool:
        return bool(self.HF_API_KEY) and len(self.HF_API_KEY) > 3


settings = Settings()
