from langchain_core.runnables import RunnablePassthrough
from langchain_core.output_parsers import StrOutputParser

from backend.rag.retriever import retriever
from backend.prompts.rag_prompt import rag_prompt
from backend.models.llm import model


def format_documents(documents):

    return "\n\n".join(
        document.page_content
        for document in documents
    )


rag_chain = (
    {
        "context": retriever | format_documents,
        "question": RunnablePassthrough()
    }
    | rag_prompt
    | model
    | StrOutputParser()
)