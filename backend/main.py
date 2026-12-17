# # # # # 

# # # # from backend.rag.retriever import retriever

# # # # documents = retriever.invoke(
# # # #     "What documents are required for verification?"
# # # # )

# # # # for document in documents:
# # # #     print(document.page_content)

# # # from backend.chains.rag_chain import rag_chain

# # # response = rag_chain.invoke(
# # #     "What documents are required for verification?"
# # # )

# # # print(response)

# # from backend.models.tool_model import model_with_tools

# # response = model_with_tools.invoke(
# #     "What documents are required for NTA verification?"
# # )

# # print(response.tool_calls)

# from backend.agents.nta_agent import agent

# response = agent.invoke({
#     "messages": [
#         {
#             "role": "user",
#             "content": "What documents are required for verification?"
#         }
#     ]
# })

# print(response["messages"][-1].text)

from backend.graphs.nta_graph import graph
from langchain_core.messages import HumanMessage

config = {
    "configurable": {
        "thread_id": "nta-user-001"
    },
    "recursion_limit": 20
}

while True:

    question = input("You: ")

    if question.lower() == "exit":
        break

    if not question.strip():
        continue

    response = graph.invoke(
        {
            "messages": [
                HumanMessage(content=question)
            ],
            "iterations": 0,
            "total_tokens": 0
        },
        config=config
    )

    print("Namma AI:", response["messages"][-1].text)
    print("Iterations:", response["iterations"])
    print("Tokens:", response["total_tokens"])