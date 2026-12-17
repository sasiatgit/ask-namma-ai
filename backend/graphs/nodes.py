from langgraph.prebuilt import ToolNode
from langchain_core.messages import SystemMessage

from backend.graphs.state import AgentState
from backend.models.tool_model import (
    model_with_tools,
    tools
)


def agent_node(state: AgentState):

    messages = [
        SystemMessage(content="""
            You are Namma AI.
            Use tools for NTA policy questions.
            Do not invent information.
        """),
        *state["messages"]
    ]

    response = model_with_tools.invoke(messages)

    usage = response.usage_metadata or {}

    return {
        "messages": [response],
        "iterations": state.get("iterations", 0) + 1,
        "total_tokens": (
            state.get("total_tokens", 0)
            + usage.get("total_tokens", 0)
        )
    }


tool_node = ToolNode(tools)