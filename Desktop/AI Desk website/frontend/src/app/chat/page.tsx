'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, Send, Sparkles, Loader2 } from 'lucide-react';

export default function ChatPage() {
    const [messages, setMessages] = useState([
        { role: 'assistant', content: 'Hello! I\'m your AI assistant. Ask me anything about artificial intelligence, machine learning, or the latest AI news!' }
    ]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSend = async () => {
        if (!input.trim()) return;

        const userMessage = { role: 'user', content: input };
        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setIsLoading(true);

        // Simulate AI response (in production, call backend /api/v1/ai/chat/stream)
        setTimeout(() => {
            const aiResponse = {
                role: 'assistant',
                content: `I understand you're asking about "${input}". This is a demo response. In production, I would connect to the backend AI chat endpoint to provide real-time streaming responses using GPT-4.`
            };
            setMessages(prev => [...prev, aiResponse]);
            setIsLoading(false);
        }, 1000);
    };

    return (
        <div className="container mx-auto px-4 py-16 max-w-4xl">
            <div className="mb-12 text-center">
                <h1 className="text-4xl md:text-5xl font-bold mb-4">AI <span className="gradient-text">Chat</span></h1>
                <p className="text-muted-foreground text-lg">Ask questions about AI, get instant insights.</p>
            </div>

            <div className="glass-card rounded-2xl p-6 mb-6 min-h-[500px] max-h-[600px] overflow-y-auto">
                <div className="space-y-6">
                    {messages.map((msg, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                        >
                            <div className={`max-w-[80%] rounded-xl p-4 ${msg.role === 'user'
                                    ? 'bg-primary/10 border border-primary/20 text-white'
                                    : 'bg-white/5 border border-white/10 text-gray-200'
                                }`}>
                                {msg.role === 'assistant' && (
                                    <div className="flex items-center gap-2 mb-2">
                                        <Sparkles className="w-4 h-4 text-primary" />
                                        <span className="text-xs font-bold text-primary">AI Assistant</span>
                                    </div>
                                )}
                                <p className="leading-relaxed">{msg.content}</p>
                            </div>
                        </motion.div>
                    ))}
                    {isLoading && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="flex justify-start"
                        >
                            <div className="bg-white/5 border border-white/10 rounded-xl p-4">
                                <Loader2 className="w-5 h-5 text-primary animate-spin" />
                            </div>
                        </motion.div>
                    )}
                </div>
            </div>

            <div className="glass-card rounded-xl p-4">
                <div className="flex gap-3">
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                        placeholder="Ask me anything about AI..."
                        className="flex-1 bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-primary/50 transition-colors"
                    />
                    <button
                        onClick={handleSend}
                        disabled={!input.trim() || isLoading}
                        className="neon-button px-6 py-3 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        <Send className="w-5 h-5" />
                    </button>
                </div>
            </div>
        </div>
    );
}
