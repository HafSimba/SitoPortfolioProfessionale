import { useState, useRef, useEffect, useCallback } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import ReactMarkdown from 'react-markdown';
import { useAIChat } from '../../context/AIChatContext';
import { streamChat, type ChatMessage } from '../../services/openrouter';
import styles from './AIChat.module.css';

interface Message {
    id: string;
    role: 'user' | 'assistant';
    content: string;
    streaming?: boolean;
}

const WELCOME_IT = 'Ciao! Sono **Bittron**, la forma che vedi prendere vita nello spazio.\nChiedimi del lavoro di Gianluca, delle sue competenze o dei suoi progetti.';
const WELCOME_EN = "Hey! I'm **Bittron**, the shape you see coming to life in the space.\nAsk me about Gianluca's work, skills or projects.";

export function AIChat({ lang }: { lang: 'it' | 'en' }) {
    const { closeChat, setPulsing } = useAIChat();
    const navigate = useNavigate();
    const location = useLocation();
    const isEn = location.pathname.startsWith('/en');
    const prefix = isEn ? '/en' : '';
    const [messages, setMessages] = useState<Message[]>([
        {
            id: 'welcome',
            role: 'assistant',
            content: lang === 'it' ? WELCOME_IT : WELCOME_EN,
        },
    ]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);
    const historyRef = useRef<ChatMessage[]>([]);
    const overlayRef = useRef<HTMLDivElement>(null);

    // Lock overlay height using visualViewport (correct on mobile — excludes browser chrome).
    // Falls back to window.innerHeight on older browsers.
    useEffect(() => {
        if (overlayRef.current) {
            const h = window.visualViewport?.height ?? window.innerHeight;
            overlayRef.current.style.setProperty('--chat-overlay-h', `${h}px`);
        }
        // Only auto-focus on non-touch devices to avoid keyboard popping
        // immediately on mobile (which would shift the layout before the lock)
        if (!('ontouchstart' in window)) {
            inputRef.current?.focus();
        }
    }, []);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const sendMessage = useCallback(async () => {
        const text = input.trim();
        if (!text || isLoading) return;

        const userMsg: Message = { id: Date.now().toString(), role: 'user', content: text };
        const assistantId = (Date.now() + 1).toString();

        historyRef.current.push({ role: 'user', content: text });
        setInput('');
        setIsLoading(true);
        setMessages((prev) => [
            ...prev,
            userMsg,
            { id: assistantId, role: 'assistant', content: '', streaming: true },
        ]);

        // Start shape pulse
        setPulsing(true);

        let accumulated = '';
        await streamChat(
            historyRef.current,
            (chunk) => {
                accumulated += chunk;
                setMessages((prev) =>
                    prev.map((m) =>
                        m.id === assistantId ? { ...m, content: accumulated } : m
                    )
                );
            },
            () => {
                // Done
                historyRef.current.push({ role: 'assistant', content: accumulated });
                setMessages((prev) =>
                    prev.map((m) =>
                        m.id === assistantId ? { ...m, streaming: false } : m
                    )
                );
                setIsLoading(false);
                setPulsing(false);
            },
            (err) => {
                console.error(err);
                setMessages((prev) =>
                    prev.map((m) =>
                        m.id === assistantId
                            ? { ...m, content: `⚠ ${err.message}`, streaming: false }
                            : m
                    )
                );
                setIsLoading(false);
                setPulsing(false);
            },
        );
    }, [input, isLoading, setPulsing]);

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    };

    return (
        <motion.div
            ref={overlayRef}
            className={styles.overlay}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
            {/* Chat panel */}
            <motion.div
                className={styles.panel}
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 40, opacity: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            >
                {/* Header */}
                <div className={styles.panelHeader}>
                    <span className={styles.panelTitle}>
                        <span className={styles.titlePrefix} aria-hidden="true">## </span>
                        {lang === 'it' ? 'bittron · assistente ai' : 'bittron · ai assistant'}
                    </span>
                    <button
                        className={styles.closeBtn}
                        onClick={closeChat}
                        aria-label={lang === 'it' ? 'Chiudi chat' : 'Close chat'}
                    >
                        ×
                    </button>
                </div>

                <div className={styles.divider} />

                {/* Messages */}
                <div className={styles.messages} role="log" aria-live="polite">
                    <AnimatePresence initial={false}>
                        {messages.map((msg) => (
                            <motion.div
                                key={msg.id}
                                className={`${styles.message} ${styles[msg.role]}`}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.25 }}
                            >
                                {msg.role === 'assistant' && (
                                    <span className={styles.msgPrefix} aria-hidden="true">
                                        {'> '}
                                    </span>
                                )}
                                <span className={styles.msgText}>
                                    {msg.role === 'assistant' ? (
                                        <ReactMarkdown
                                            components={{
                                                p: ({ children }) => <div className={styles.mdParagraph}>{children}</div>,
                                                a: ({ href, children }) => {
                                                    // Internal site links (e.g. /contact, /work)
                                                    if (href && (href.startsWith('/') || href.startsWith('#'))) {
                                                        const target = prefix + href;
                                                        return (
                                                            <button
                                                                className={styles.internalLink}
                                                                onClick={() => { closeChat(); navigate(target); }}
                                                            >
                                                                {children}
                                                            </button>
                                                        );
                                                    }
                                                    return <a href={href} target="_blank" rel="noopener noreferrer" className={styles.mdLink}>{children}</a>;
                                                },
                                                strong: ({ children }) => <strong className={styles.mdStrong}>{children}</strong>,
                                                em: ({ children }) => <em className={styles.mdEm}>{children}</em>,
                                                code: ({ children }) => <code className={styles.mdCode}>{children}</code>,
                                                li: ({ children }) => <li className={styles.mdLi}>{children}</li>,
                                            }}
                                        >
                                            {msg.content || ''}
                                        </ReactMarkdown>
                                    ) : (
                                        msg.content
                                    )}
                                    {msg.streaming && !msg.content && (
                                        <span className={styles.cursor} aria-hidden="true">▋</span>
                                    )}
                                </span>
                                {msg.streaming && msg.content && (
                                    <span className={styles.cursor} aria-hidden="true">▋</span>
                                )}
                            </motion.div>
                        ))}
                    </AnimatePresence>
                    <div ref={messagesEndRef} />
                </div>

                <div className={styles.divider} />

                {/* Input */}
                <div className={styles.inputRow}>
                    <span className={styles.inputPrefix} aria-hidden="true">{'> '}</span>
                    <input
                        ref={inputRef}
                        className={styles.input}
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder={
                            lang === 'it'
                                ? 'Scrivi un messaggio…'
                                : 'Type a message…'
                        }
                        disabled={isLoading}
                        aria-label={lang === 'it' ? 'Messaggio' : 'Message'}
                        autoComplete="off"
                        spellCheck={false}
                    />
                    <button
                        className={styles.sendBtn}
                        onClick={sendMessage}
                        disabled={isLoading || !input.trim()}
                        aria-label={lang === 'it' ? 'Invia' : 'Send'}
                    >
                        {isLoading ? (
                            <span className={styles.spinner} aria-hidden="true" />
                        ) : (
                            '↵'
                        )}
                    </button>
                </div>

                {/* Service availability notice */}
                <p className={styles.serviceAlert} role="note">
                    {lang === 'it'
                        ? '⚠ disponibilità soggetta al provider AI — possibili disservizi'
                        : '⚠ availability subject to AI provider — possible outages'}
                </p>
            </motion.div>
        </motion.div>
    );
}
