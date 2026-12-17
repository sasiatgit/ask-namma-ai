import hashlib

from backend.rag.document_loader import load_documents
from backend.rag.chunker import split_documents
from backend.rag.vector_store import vector_store


def index_documents():

    documents = load_documents()
    chunks = split_documents(documents)

    ids = [
        hashlib.sha256(
            f"{chunk.metadata.get('source')}:{i}:{chunk.page_content}".encode()
        ).hexdigest()
        for i, chunk in enumerate(chunks)
    ]

    vector_store.add_documents(
        documents=chunks,
        ids=ids
    )

    print("Indexed chunks:", len(chunks))


if __name__ == "__main__":
    index_documents()