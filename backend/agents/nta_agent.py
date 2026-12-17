from langchain.agents import create_agent
from backend.models.llm import model
from backend.models.tool_model import tools

agent = create_agent(
    model=model,
    tools=tools,
    system_prompt="""
        You are Ask Namma AI, the NTA travel assistant.
        Use tools to retrieve NTA information.
        Do not invent information.
    """
)