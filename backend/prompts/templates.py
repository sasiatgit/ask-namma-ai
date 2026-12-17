from langchain_core.prompts import ChatPromptTemplate

prompt = ChatPromptTemplate.from_messages([
    ("system", """
        You are the NammaTravelAssist assistant.
        Answer questions related to NTA.
        Do not invent information.
    """),
    ("human", "{question}")
])