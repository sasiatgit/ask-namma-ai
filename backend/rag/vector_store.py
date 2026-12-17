import os

from dotenv import load_dotenv
from langchain_postgres import PGVector
from backend.rag.embeddings import embeddings


load_dotenv()

# Get the Neon PostgreSQL URL from .env
database_url = os.getenv("DATABASE_URL")

if not database_url:
    raise ValueError("DATABASE_URL is not configured")


# Neon gives us:
# postgresql://...
#
# LangChain PGVector uses the psycopg SQLAlchemy driver:
# postgresql+psycopg://...
connection = database_url.replace(
    "postgresql://",
    "postgresql+psycopg://",
    1
)


vector_store = PGVector(
    embeddings=embeddings,
    collection_name="nta_knowledge",
    connection=connection,
    use_jsonb=True,
)