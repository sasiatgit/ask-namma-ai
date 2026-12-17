export type Message = {
    role: "user" | "assistant";
    content: string;
};

export type ChatResponse = {
    answer: string;
    thread_id: string;
    iterations: number;
    total_tokens: number;
};