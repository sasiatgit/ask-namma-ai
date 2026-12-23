import logging
import os
import secrets

from dotenv import load_dotenv
from fastapi import APIRouter, Depends, Header, HTTPException

from backend.schemas.chat import ChatRequest, ChatResponse
from backend.services.chat_service import generate_answer

router = APIRouter()
logger = logging.getLogger(__name__)
load_dotenv()


def require_api_key(x_api_key: str | None = Header(default=None)):
    expected = os.getenv("ASK_NAMMA_API_KEY")
    if not expected:
        raise HTTPException(status_code=503, detail="Chat service is not configured")
    if not secrets.compare_digest((x_api_key or "").encode(), expected.encode()):
        raise HTTPException(status_code=401, detail="Unauthorized")


@router.post("/chat", response_model=ChatResponse, dependencies=[Depends(require_api_key)])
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
