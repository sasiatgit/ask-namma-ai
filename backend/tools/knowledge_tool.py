from langchain_core.tools import tool
from backend.rag.retriever import retriever


@tool
def search_nta_knowledge(question: str) -> str:
    """Search NTA rules, terms and privacy information."""

    documents = retriever.invoke(question)

    return "\n\n".join(
        document.page_content
        for document in documents
    )