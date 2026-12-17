from backend.graphs.nta_graph import graph
from langchain_core.messages import HumanMessage


def generate_answer(question, thread_id):

    return graph.invoke(
        {
            "messages": [
                HumanMessage(content=question)
            ],
            "iterations": 0,
            "total_tokens": 0
        },
        config={
            "configurable": {
                "thread_id": thread_id
            },
            "recursion_limit": 20
        }
    )