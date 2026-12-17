import type { ChatResponse } from "../types/chat";

export async function sendMessage(
    question: string,
    threadId: string
): Promise<ChatResponse> {

    const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/chat`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                question,
                thread_id: threadId
            })
        }
    );

    if (!response.ok) {
        throw new Error("Chat request failed");
    }

    return response.json();
}