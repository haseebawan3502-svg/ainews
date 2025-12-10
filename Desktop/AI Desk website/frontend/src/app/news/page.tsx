import { fetchNews } from '@/lib/api';
import NewsCard from '@/components/features/NewsCard';
import { TrendingUp, Star, Grid3x3 } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default async function NewsPage() {
    const articles = await fetchNews(100);

    // Categorize articles
    const trendingNews = articles.slice(0, 6);
    const importantNews = articles.slice(6, 12);
    const allNews = articles;

    return (
        <div className="container mx-auto px-4 py-16">
            <div className="mb-16 text-center">
                <h1 className="text-4xl md:text-5xl font-bold mb-4">Latest <span className="gradient-text">Intelligence</span></h1>
                <p className="text-muted-foreground text-lg">Stay ahead with real-time AI news and analysis.</p>
            </div>

            {/* Trending News */}
            <section className="mb-20">
                <div className="flex items-center gap-3 mb-8">
                    <TrendingUp className="w-6 h-6 text-primary" />
                    <h2 className="text-3xl font-bold">Trending News</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {trendingNews.map((article: any) => (
                        <NewsCard key={article.id} article={article} />
                    ))}
                </div>
            </section>

            {/* Important News */}
            <section className="mb-20">
                <div className="flex items-center gap-3 mb-8">
                    <Star className="w-6 h-6 text-secondary" />
                    <h2 className="text-3xl font-bold">Important News</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {importantNews.map((article: any) => (
                        <NewsCard key={article.id} article={article} />
                    ))}
                </div>
            </section>

            {/* All News */}
            <section>
                <div className="flex items-center gap-3 mb-8">
                    <Grid3x3 className="w-6 h-6 text-white" />
                    <h2 className="text-3xl font-bold">All News</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {allNews.map((article: any) => (
                        <NewsCard key={article.id} article={article} />
                    ))}
                </div>
            </section>
        </div>
    );
}
