'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Settings, Sparkles, TrendingUp, BookmarkPlus } from 'lucide-react';
import NewsCard from '@/components/features/NewsCard';

export default function FeedPage() {
    const [preferences, setPreferences] = useState(['Artificial Intelligence', 'Machine Learning', 'Robotics', 'LLMs']);

    // Mock personalized feed
    const recommended = [
        {
            id: 101,
            title: 'Why Robotics is the New AI Frontier',
            source: 'TechWeekly',
            content: 'Detailed look into how robotics and AI are converging to create autonomous systems that can interact with the physical world.',
            url: 'https://example.com/robotics-ai',
            published_at: new Date().toISOString()
        },
        {
            id: 102,
            title: 'Python 4.0 Rumors and What It Means for AI',
            source: 'CodeDaily',
            content: 'Speculation about the next big update to Python and its implications for machine learning frameworks.',
            url: 'https://example.com/python-4',
            published_at: new Date().toISOString()
        },
        {
            id: 103,
            title: 'The Rise of Autonomous AI Agents',
            source: 'FutureTech',
            content: 'How agents are moving from chat interfaces to executing complex workflows independently.',
            url: 'https://example.com/ai-agents',
            published_at: new Date().toISOString()
        },
        {
            id: 104,
            title: 'LLM Fine-Tuning: A Complete Guide',
            source: 'AI Weekly',
            content: 'Everything you need to know about customizing large language models for your specific use case.',
            url: 'https://example.com/llm-finetuning',
            published_at: new Date().toISOString()
        },
        {
            id: 105,
            title: 'Machine Learning in Production: Best Practices',
            source: 'DevOps AI',
            content: 'How to deploy and maintain ML models at scale in production environments.',
            url: 'https://example.com/ml-production',
            published_at: new Date().toISOString()
        },
        {
            id: 106,
            title: 'The Future of Robotics and Embodied AI',
            source: 'RoboNews',
            content: 'Exploring how physical robots are being enhanced with advanced AI capabilities.',
            url: 'https://example.com/embodied-ai',
            published_at: new Date().toISOString()
        }
    ];

    return (
        <div className="container mx-auto px-4 py-16 max-w-6xl">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-12 text-center"
            >
                <h1 className="text-4xl md:text-5xl font-bold mb-4">Personalized <span className="gradient-text">Intelligence</span></h1>
                <p className="text-muted-foreground text-lg">Curated insights matched to your professional interests.</p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                {/* Sidebar / Preferences */}
                <div className="lg:col-span-1">
                    <div className="glass-card p-6 rounded-xl sticky top-24">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="font-bold text-white flex items-center gap-2">
                                <Settings className="w-5 h-5" /> Your Interests
                            </h3>
                        </div>
                        <div className="flex flex-wrap gap-2 mb-6">
                            {preferences.map(pref => (
                                <span key={pref} className="px-3 py-1.5 bg-primary/10 text-primary rounded-lg text-sm font-medium border border-primary/20">
                                    {pref}
                                </span>
                            ))}
                        </div>
                        <button className="w-full text-sm text-muted-foreground hover:text-white transition-colors flex items-center gap-2 justify-center py-2 border border-white/10 rounded-lg hover:border-primary/30">
                            <BookmarkPlus className="w-4 h-4" />
                            Add Topic
                        </button>

                        <div className="mt-8 pt-6 border-t border-white/10">
                            <div className="flex items-center gap-2 mb-3">
                                <TrendingUp className="w-4 h-4 text-primary" />
                                <span className="text-sm font-bold text-white">Trending Topics</span>
                            </div>
                            <div className="space-y-2 text-sm text-gray-400">
                                <div className="hover:text-white cursor-pointer transition-colors">#GPT5</div>
                                <div className="hover:text-white cursor-pointer transition-colors">#OpenSource</div>
                                <div className="hover:text-white cursor-pointer transition-colors">#AIAgents</div>
                                <div className="hover:text-white cursor-pointer transition-colors">#Robotics</div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Feed */}
                <div className="lg:col-span-3 space-y-6">
                    <div className="flex items-center gap-2 mb-6">
                        <Sparkles className="w-5 h-5 text-primary" />
                        <h2 className="text-2xl font-bold">Recommended For You</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {recommended.map((item, i) => (
                            <motion.div
                                key={item.id}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: i * 0.1 }}
                            >
                                <NewsCard article={item} />
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
