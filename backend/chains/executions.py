from backend.chains.chat_chain import chain


def batch_execution():

    responses = chain.batch([
        {"question": "What is NTA?"},
        {"question": "How do I register?"}
    ])

    for response in responses:
        print(response)


def stream_execution():

    for chunk in chain.stream({
        "question": "Explain NTA"
    }):
        print(chunk, end="", flush=True)

    print()


async def async_execution():

    response = await chain.ainvoke({
        "question": "What is NTA?"
    })

    print(response)