"use client";

import { useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkBreaks from "remark-breaks";
import { sendMessage } from "../services/chatService";
import type { Message } from "../types/chat";

const MAX_QUESTIONS = 5;
const STORAGE_KEY = "ask-namma-ai:questions-used";
const suggestions = ["What is NammaTravelAssist?", "What documents are required for verification?", "How does travel assistance work?", "Is NammaTravelAssist safe?"];

function readCount() {
    const value = Number(localStorage.getItem(STORAGE_KEY));
    return Number.isFinite(value) ? Math.min(MAX_QUESTIONS, Math.max(0, Math.floor(value))) : 0;
}

export default function ChatBot() {
    const [question, setQuestion] = useState("");
    const [messages, setMessages] = useState<Message[]>([]);
    const [loading, setLoading] = useState(false);
    const [used, setUsed] = useState<number | null>(null);
    const [storageWarning, setStorageWarning] = useState(false);
    const threadId = useRef<string | null>(null);
    const busy = useRef(false);
    const conversation = useRef<HTMLDivElement>(null);
    const input = useRef<HTMLTextAreaElement>(null);
    const nearBottom = useRef(true);
    const exhausted = used !== null && used >= MAX_QUESTIONS;

    useEffect(() => {
        const sync = () => {
            try { setUsed(readCount()); } catch { setUsed(0); setStorageWarning(true); }
        };
        sync();
        const onStorage = (event: StorageEvent) => { if (event.key === STORAGE_KEY || event.key === null) sync(); };
        window.addEventListener("storage", onStorage);
        return () => window.removeEventListener("storage", onStorage);
    }, []);

    useEffect(() => {
        const panel = conversation.current;
        if (panel && nearBottom.current) panel.scrollTop = panel.scrollHeight;
    }, [messages, loading]);

    async function handleSend() {
        const currentQuestion = question.trim();
        if (!currentQuestion || busy.current || used === null || exhausted) return;
        let currentCount = used;
        try { currentCount = Math.max(used, readCount()); } catch { /* Keep the session limit when storage is unavailable. */ }
        if (currentCount >= MAX_QUESTIONS) { setUsed(currentCount); return; }
        busy.current = true;
        setLoading(true);
        nearBottom.current = true;
        setMessages(prev => [...prev, { role: "user", content: currentQuestion }]);
        setQuestion("");
        try {
            threadId.current ??= crypto.randomUUID();
            const response = await sendMessage(currentQuestion, threadId.current);
            setMessages(prev => [...prev, { role: "assistant", content: response.answer }]);
            try { currentCount = Math.max(currentCount, readCount()); } catch { /* Use the session count. */ }
            const nextCount = Math.min(MAX_QUESTIONS, currentCount + 1);
            setUsed(nextCount);
            try { localStorage.setItem(STORAGE_KEY, String(nextCount)); } catch { setStorageWarning(true); }
        } catch {
            setMessages(prev => [...prev, { role: "assistant", content: "Sorry, I couldn’t connect just now. Please try again — this question hasn’t used your demo allowance." }]);
            setQuestion(currentQuestion);
        } finally {
            busy.current = false;
            setLoading(false);
        }
    }

    return (
        <main className="app-shell">
            <header className="brand-header">
                <div className="brand-mark" aria-hidden="true">✈</div>
                <div><h1>Ask Namma AI</h1><p>Your NammaTravelAssist AI Assistant</p></div>
                <span className="demo-badge">A little guidance. A better journey.</span>
            </header>
            <section className="chat-card" aria-label="Ask Namma AI chat">
                <div className="chat-toolbar"><span><span className="status-dot" /> Namma AI <span className="toolbar-detail"> / Your travel companion</span></span><span className="demo-label">DEMO</span></div>
                <div className="conversation" ref={conversation} onScroll={e => { const el = e.currentTarget; nearBottom.current = el.scrollHeight - el.scrollTop - el.clientHeight < 100; }}>
                    {messages.length === 0 && <div className="welcome">
                        <div className="welcome-icon" aria-hidden="true">✧</div>
                        <span className="eyebrow">TRAVEL WITH A LITTLE MORE CLARITY</span>
                        <h2>Hi! I’m Namma AI <span>👋</span></h2>
                        <p>Ask me anything about NammaTravelAssist.<br />From traveller verification to how assistance works, let’s get you started.</p>
                        <div className="suggestions">{suggestions.map((text, index) => <button key={text} disabled={loading || exhausted || used === null} onClick={() => { setQuestion(text); input.current?.focus(); }}><span className="suggestion-number">0{index + 1}</span>{text}<span aria-hidden="true">↗</span></button>)}</div>
                        <p className="welcome-note">Verification · Travel assistance · Platform rules · Safety</p>
                    </div>}
                    <div role="log" aria-label="Conversation" aria-live="polite" aria-relevant="additions">
                        {messages.map((message, index) => <article key={index} className={`message ${message.role}`}>
                            <div className="message-identity">{message.role === "assistant" ? "✧  Namma AI" : "You"}</div>
                            <div className="bubble">{message.role === "assistant" ? <div className="markdown"><ReactMarkdown remarkPlugins={[remarkBreaks]}>{message.content}</ReactMarkdown></div> : message.content}</div>
                        </article>)}
                    </div>
                    {loading && <div className="thinking" role="status"><span className="thinking-dots" aria-hidden="true">•••</span> Namma AI is thinking...</div>}
                </div>
                <div className="composer-area">
                    <div className="usage-row"><span aria-live="polite">{used === null ? "Loading demo allowance…" : `${used} of ${MAX_QUESTIONS} questions used`}</span><span>Made for curious travellers</span></div>
                    <progress aria-label="Demo questions used" max={MAX_QUESTIONS} value={used ?? 0} />
                    {exhausted && <p className="limit-message" role="status">Thanks for trying Ask Namma AI! You&apos;ve completed your 5 demo questions.</p>}
                    <form className="composer" onSubmit={e => { e.preventDefault(); void handleSend(); }}>
                        <label className="sr-only" htmlFor="question">Your question</label>
                        <textarea id="question" ref={input} rows={2} value={question} disabled={loading || exhausted || used === null} onChange={e => setQuestion(e.target.value)} placeholder={exhausted ? "Thanks for travelling with us!" : "What would you like to know?"} onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); void handleSend(); } }} />
                        <button type="submit" disabled={loading || exhausted || used === null || !question.trim()}>Send <span aria-hidden="true">↗</span></button>
                    </form>
                    {storageWarning && <p className="storage-note">Browser storage is unavailable. Your allowance can only be saved for this visit.</p>}
                    <p className="composer-note">A helpful starting point for your NammaTravelAssist journey.</p>
                </div>
            </section>
            <footer>Powered by <strong>NammaTravelAssist</strong></footer>
        </main>
    );
}
