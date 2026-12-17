from backend.models.llm import model
from backend.tools.knowledge_tool import search_nta_knowledge
from backend.tools.travel_tool import get_travel_status

tools = [
    search_nta_knowledge,
    get_travel_status
]

model_with_tools = model.bind_tools(tools)