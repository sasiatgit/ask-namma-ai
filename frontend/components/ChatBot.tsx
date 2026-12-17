"use client";

import { useState, useRef } from "react";
import { sendMessage } from "../services/chatService";
import type { Message } from "../types/chat";

export default function ChatBot() {

    const [question, setQuestion] = useState("");
    const [messages, setMessages] = useState<Message[]>([]);
    const [loading, setLoading] = useState(false);

    const threadId = useRef<string | null>(null);

    async function handleSend() {

        if (!question.trim() || loading) return;

        threadId.current ??= crypto.randomUUID();

        const currentQuestion = question;

        setMessages(prev => [
            ...prev,
            { role: "user", content: currentQuestion }
        ]);

        setQuestion("");
        setLoading(true);

        try {

            const response = await sendMessage(
                currentQuestion,
                threadId.current
            );

            setMessages(prev => [
                ...prev,
                {
                    role: "assistant",
                    content: response.answer
                }
            ]);

        } catch {

            setMessages(prev => [
                ...prev,
                {
                    role: "assistant",
                    content: "Please try again."
                }
            ]);

        } finally {
            setLoading(false);
        }
    }

    return (
        <main className="max-w-2xl mx-auto p-6">

            <h1 className="text-2xl font-bold mb-6">
                Ask Namma AI
            </h1>

            {messages.map((message, index) => (
                <div key={index} className="mb-4">
                    <strong>{message.role}: </strong>
                    {message.content}
                </div>
            ))}

            {loading && <p>Thinking...</p>}

            <input
                className="border rounded p-3 w-full"
                value={question}
                onChange={e => setQuestion(e.target.value)}
                placeholder="Ask Namma AI..."
                onKeyDown={e => {
                    if (e.key === "Enter") handleSend();
                }}
            />

            <button
                className="bg-teal-700 text-white p-3 mt-3 rounded"
                onClick={handleSend}
                disabled={loading}
            >
                Send
            </button>

        </main>
    );
}