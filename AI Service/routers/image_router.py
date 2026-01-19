from fastapi import APIRouter
from models.schemas import PromptRequest, ImageResponse
from services.huggingface_service import huggingface_service

router = APIRouter(tags=["Image"])


@router.post("/generate-image", response_model=ImageResponse)
def generate_image(data: PromptRequest):
    return {"image_url": huggingface_service.generate_image(data.prompt)}
