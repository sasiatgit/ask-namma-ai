from langchain_core.prompts import ChatPromptTemplate

rag_prompt = ChatPromptTemplate.from_messages([
    ("system", """
        You are Namma AI, the NTA travel assistant.

        Answer only using the supplied context.
        If information is unavailable, say so.

        Context:
        {context}
    """),
    ("human", "{question}")
])