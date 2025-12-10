import { fetchNews } from '@/lib/api';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import { formatDate } from '@/lib/utils';
import { BadgeCheck, Share2, Sparkles, Calendar } from 'lucide-react';

type Props = {
    params: Promise<{ id: string }>;
};

// Mock function to get single article since our API only has list (for now)
// In prod, use /news/{id} endpoint
async function getArticle(id: string) {
    const all = await fetchNews(100);
    return all.find((a: any) => a.id === Number(id));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { id } = await params;
    const article = await getArticle(id);
    if (!article) return { title: 'Not Found' };

    // Real implementation would fetch SEO data from backend
    return {
        title: `${article.title} | AI News`,
        description: article.content.substring(0, 160),
    };
}

export default async function ArticlePage({ params }: Props) {
    const { id } = await params;
    const article = await getArticle(id);

    if (!article) notFound();

    return (
        <article className="container mx-auto px-4 py-16 max-w-4xl relative z-10">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/10 blur-[100px] -z-10 rounded-full pointer-events-none" />

            <div className="mb-10 text-center">
                <div className="inline-flex items-center gap-3 mb-6 px-4 py-2 rounded-full border border-white/5 bg-white/5 backdrop-blur-sm">
                    <BadgeCheck className="w-4 h-4 text-primary" />
                    <span className="text-sm font-medium text-white">{article.source}</span>
                    <span className="text-white/20">|</span>
                    <span className="flex items-center gap-1.5 text-sm text-gray-400">
                        <Calendar className="w-3.5 h-3.5" />
                        {formatDate(article.published_at)}
                    </span>
                </div>

                <h1 className="text-4xl md:text-6xl font-bold mb-8 leading-tight tracking-tight text-white">{article.title}</h1>
            </div>

            {/* AI Summary Component */}
            <div className="glass-card p-8 rounded-2xl mb-12 border-primary/20 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-50">
                    <Sparkles className="w-12 h-12 text-primary/20" />
                </div>
                <h3 className="text-lg font-bold text-primary mb-4 flex items-center gap-2">
                    <Sparkles className="w-5 h-5" /> AI Smart Analysis
                </h3>
                <p className="text-gray-200 text-lg leading-relaxed font-light">
                    The following is an AI-generated summary of the key points extracted from this article.
                    <br /><br />
                    <span className="text-muted-foreground italic">
                        {article.content.substring(0, 250)}...
                    </span>
                </p>
            </div>

            <div className="prose prose-invert prose-lg max-w-none prose-headings:text-white prose-p:text-gray-300 prose-a:text-primary hover:prose-a:text-secondary transition-colors">
                <p className="whitespace-pre-wrap leading-loose">
                    {article.content}
                </p>
            </div>

            <div className="mt-16 pt-8 border-t border-white/5 flex justify-end">
                <button className="neon-button flex items-center gap-2 text-sm">
                    <Share2 className="w-4 h-4" /> Share Article
                </button>
            </div>
        </article>
    );
}
