from langchain_core.tools import tool


@tool
def get_travel_status(travel_id: str) -> str:
    """Get the status of a travel request."""

    return "Demo status: Confirmed"