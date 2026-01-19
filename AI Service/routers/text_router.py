from fastapi import APIRouter
from models.schemas import PromptRequest, SummarizeRequest, TextResponse
from services.groq_service import groq_service

router = APIRouter(tags=["Text"])


@router.post("/generate", response_model=TextResponse)
def generate_text(data: PromptRequest):
    return {"result": groq_service.generate_text(data.prompt)}


@router.post("/summarize", response_model=TextResponse)
def summarize_text(data: SummarizeRequest):
    return {"result": groq_service.summarize_text(data.text)}
