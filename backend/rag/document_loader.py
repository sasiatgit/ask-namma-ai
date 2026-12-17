from langchain_community.document_loaders import (
    DirectoryLoader,
    TextLoader
)


def load_documents():

    loader = DirectoryLoader(
        "knowledge",
        glob="**/*.txt",
        loader_cls=TextLoader,
        loader_kwargs={"encoding": "utf-8"}
    )

    return loader.load()