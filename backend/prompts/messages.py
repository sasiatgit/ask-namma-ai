from langchain_core.messages import (
    SystemMessage,
    HumanMessage,
    AIMessage
)
from backend.prompts.templates import prompt

#without the prompts.py
# messages = [
#     SystemMessage(content="You are an NTA travel assistant."),
#     HumanMessage(content="What is your purpose?")
# ]

messages = prompt.invoke({
    "question": "How do I register?"
})

# response = model.invoke(messages)

# messages.append(response)

# print(response.content)