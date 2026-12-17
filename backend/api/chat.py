import logging

from fastapi import APIRouter, HTTPException

from backend.schemas.chat import ChatRequest, ChatResponse
from backend.services.chat_service import generate_answer

router = APIRouter()
logger = logging.getLogger(__name__)


@router.post("/chat", response_model=ChatResponse)
def chat(request: ChatRequest):

    if not request.question.strip():
        raise HTTPException(
            status_code=400,
            detail="Question cannot be empty"
        )

    try:
        response = generate_answer(
            request.question,
            request.thread_id
        )

        return ChatResponse(
            answer=response["messages"][-1].text,
            thread_id=request.thread_id,
            iterations=response["iterations"],
            total_tokens=response["total_tokens"]
        )

    except Exception:
        logger.exception("Chat execution failed")

        raise HTTPException(
            status_code=500,
            detail="Unable to process your request"
        )