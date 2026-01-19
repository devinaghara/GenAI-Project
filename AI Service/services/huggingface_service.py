import base64
import requests
from fastapi import HTTPException
from config.settings import settings


class HuggingFaceService:
    """HuggingFace image generation service using Stable Diffusion XL"""
    
    def __init__(self):
        self.model = settings.HF_IMAGE_MODEL
        self.api_url = f"https://api-inference.huggingface.co/models/{self.model}"
    
    @property
    def is_configured(self) -> bool:
        return settings.has_hf_key
    
    def generate_image(self, prompt: str) -> str:
        """Generate image and return base64 encoded data URL"""
        if not self.is_configured:
            raise HTTPException(400, {"error": "HF_API_KEY not configured. Get one at: https://huggingface.co/settings/tokens"})
        
        try:
            headers = {"Authorization": f"Bearer {settings.HF_API_KEY}"}
            response = requests.post(self.api_url, headers=headers, json={"inputs": prompt}, timeout=120)
            
            if response.status_code == 503:
                raise HTTPException(503, {"error": "Model is loading, please try again in a few seconds."})
            if response.status_code == 429:
                raise HTTPException(429, {"error": "Rate limit exceeded. Try again in a minute."})
            if response.status_code == 401:
                raise HTTPException(401, {"error": "Invalid Hugging Face API key."})
            if response.status_code != 200:
                error_detail = response.json() if response.headers.get('content-type') == 'application/json' else response.text
                raise HTTPException(response.status_code, {"error": f"API error: {error_detail}"})
            
            image_base64 = base64.b64encode(response.content).decode()
            return f"data:image/png;base64,{image_base64}"
            
        except HTTPException:
            raise
        except requests.exceptions.Timeout:
            raise HTTPException(504, {"error": "Request timed out. Try again."})
        except Exception as e:
            raise HTTPException(500, {"error": f"Image generation failed: {str(e)}"})


huggingface_service = HuggingFaceService()
