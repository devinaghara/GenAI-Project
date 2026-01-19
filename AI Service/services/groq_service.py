import time
from fastapi import HTTPException
from groq import Groq
from config.settings import settings


class GroqService:
    """Groq API service for text generation and summarization"""
    
    def __init__(self):
        if not settings.has_groq_key:
            raise ValueError("GROQ_API_KEY not found in environment variables")
        self.client = Groq(api_key=settings.GROQ_API_KEY)
        self.model = settings.GROQ_MODEL
    
    def call_groq(self, messages: list, retries: int = 3) -> str:
        """Call Groq API with retry logic for rate limits"""
        delay = 1.0
        
        for attempt in range(retries + 1):
            try:
                response = self.client.chat.completions.create(
                    model=self.model,
                    messages=messages,
                    temperature=0.7,
                    max_tokens=1024
                )
                return response.choices[0].message.content
                
            except Exception as e:
                error_msg = str(e).lower()
                
                if "rate_limit" in error_msg or "429" in str(e):
                    if attempt < retries:
                        time.sleep(delay)
                        delay *= 2
                        continue
                    raise HTTPException(429, {"error": "Rate limit exceeded. Try again later."})
                
                if "authentication" in error_msg or "401" in str(e):
                    raise HTTPException(401, {"error": "Invalid API key."})
                
                if attempt < retries:
                    time.sleep(delay)
                    delay *= 2
                    continue
                raise HTTPException(500, {"error": str(e)})
        
        raise HTTPException(500, {"error": "Unexpected error"})
    
    def generate_text(self, prompt: str) -> str:
        """Generate text from prompt"""
        return self.call_groq([{"role": "user", "content": prompt}])
    
    def summarize_text(self, text: str) -> str:
        """Summarize given text"""
        messages = [
            {"role": "system", "content": "You are a helpful assistant that summarizes text. Provide a clear, concise summary capturing the main points. Keep the summary to about 20-30% of the original length."},
            {"role": "user", "content": f"Please summarize the following text:\n\n{text}"}
        ]
        return self.call_groq(messages)


groq_service = GroqService()
