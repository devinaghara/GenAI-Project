from pydantic import BaseModel


class PromptRequest(BaseModel):
    prompt: str


class SummarizeRequest(BaseModel):
    text: str


class TextResponse(BaseModel):
    result: str


class ImageResponse(BaseModel):
    image_url: str


class HealthResponse(BaseModel):
    status: str
    text_model: str
    image_model: str
