from backend.graphs.state import AgentState


def route_agent(state: AgentState):

    last_message = state["messages"][-1]

    if last_message.tool_calls:
        return "tools"

    return "end"