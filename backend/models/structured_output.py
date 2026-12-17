from pydantic import BaseModel
from backend.models.llm import model


class TravelAnswer(BaseModel):
    answer: str
    category: str
    requires_assistance: bool


structured_model = model.with_structured_output(
    TravelAnswer
)