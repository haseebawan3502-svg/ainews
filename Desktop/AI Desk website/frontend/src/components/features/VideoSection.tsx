'use client';

import { Play, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function VideoSection() {
    // Mock data
    const videos = [
        { id: 1, title: 'GPT-5 Release Date Predictions', thumbnail: 'https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg', duration: '10:24' },
        { id: 2, title: 'Google Gemini vs OpenAI', thumbnail: 'https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg', duration: '08:45' },
        { id: 3, title: 'The End of Coding?', thumbnail: 'https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg', duration: '12:30' },
    ];

    return (
        <section className="py-24 bg-dark-lighter/30 relative overflow-hidden">
            {/* Background Decorations */}
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />

            <div className="container mx-auto px-4 relative z-10">
                <div className="flex items-end justify-between mb-12">
                    <div>
                        <h2 className="text-3xl md:text-4xl font-bold mb-2">Detailed <span className="gradient-text">Video Insights</span></h2>
                        <p className="text-muted-foreground">Curated technical breakdowns and interviews.</p>
                    </div>
                    <Link href="/videos" className="hidden md:flex items-center gap-2 text-sm font-medium text-white hover:text-primary transition-colors">
                        View All Videos <ArrowRight className="w-4 h-4" />
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {videos.map((video) => (
                        <div key={video.id} className="group relative rounded-xl overflow-hidden cursor-pointer bg-dark-card border border-white/5 hover:border-primary/50 transition-all duration-500 shadow-lg hover:shadow-[0_0_30px_rgba(0,242,255,0.1)]">
                            <div className="aspect-video relative overflow-hidden">
                                <img src={video.thumbnail} alt={video.title} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700" />
                                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />

                                <div className="absolute inset-0 flex items-center justify-center">
                                    <div className="w-14 h-14 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center border border-white/20 group-hover:scale-110 group-hover:bg-primary group-hover:border-primary transition-all duration-300">
                                        <Play className="w-5 h-5 text-white fill-white ml-1" />
                                    </div>
                                </div>
                                <div className="absolute bottom-3 right-3 px-2 py-1 bg-black/80 backdrop-blur text-xs font-mono rounded text-white border border-white/10">
                                    {video.duration}
                                </div>
                            </div>

                            <div className="p-5">
                                <h3 className="font-bold text-lg leading-tight text-white group-hover:text-primary transition-colors line-clamp-2">
                                    {video.title}
                                </h3>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-8 text-center md:hidden">
                    <Link href="/videos" className="inline-flex items-center gap-2 text-sm font-medium text-white hover:text-primary">
                        View All Videos <ArrowRight className="w-4 h-4" />
                    </Link>
                </div>
            </div>
        </section>
    );
}
