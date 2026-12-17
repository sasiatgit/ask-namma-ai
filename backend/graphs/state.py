from langgraph.graph import MessagesState


class AgentState(MessagesState):

    iterations: int
    total_tokens: int