from langgraph.graph import StateGraph, START, END

from backend.graphs.state import AgentState
from backend.graphs.nodes import agent_node, tool_node
from backend.graphs.routing import route_agent
from backend.memory.checkpointer import checkpointer

builder = StateGraph(AgentState)

builder.add_node("agent", agent_node)
builder.add_node("tools", tool_node)

builder.add_edge(START, "agent")

builder.add_conditional_edges(
    "agent",
    route_agent,
    {
        "tools": "tools",
        "end": END
    }
)

builder.add_edge("tools", "agent")

graph = builder.compile(
    checkpointer=checkpointer
)