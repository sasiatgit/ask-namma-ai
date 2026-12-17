from backend.prompts.templates import prompt
from backend.models.llm import model
from langchain_core.output_parsers import StrOutputParser

chain = prompt | model | StrOutputParser()