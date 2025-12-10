import Hero from '@/components/features/Hero';
import VideoSection from '@/components/features/VideoSection';
import NewsCard from '@/components/features/NewsCard';
import ChatWidget from '@/components/features/ChatWidget'; // Ensure we use it
import { fetchNews } from '@/lib/api';

export const dynamic = 'force-dynamic';

export default async function Home() {
    let news = [];
    try {
        news = await fetchNews(6);
    } catch (e) {
        console.error("Failed to fetch news:", e);
        // Fallback
        news = [
            { id: 1, title: "Welcome to AI News", content: "Platform backend is currently syncing. Please ensure backend is running.", source: "System", published_at: new Date().toISOString(), url: "#" },
            { id: 2, title: "The Future of AI is Now", content: "Explore the latest breakthroughs in artificial intelligence technology.", source: "Editorial", published_at: new Date().toISOString(), url: "#" },
            { id: 3, title: "Generative Agents", content: "How autonomous agents are changing the software landscape.", source: "TechBlog", published_at: new Date().toISOString(), url: "#" }
        ];
    }

    return (
        <div className="flex flex-col gap-0 pb-20">
            <Hero />

            <section className="container mx-auto px-4 py-24 relative">
                <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
                <div className="mb-12 text-center">
                    <h2 className="text-4xl font-bold mb-4">Trending <span className="gradient-text">Headlines</span></h2>
                    <p className="text-muted-foreground">The most impactful developments in AI this week.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {news.map((item: any) => (
                        <NewsCard key={item.id} article={item} />
                    ))}
                </div>
            </section>

            <VideoSection />
            <ChatWidget />
        </div>
    );
}
