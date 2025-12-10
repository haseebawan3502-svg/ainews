import Link from 'next/link';
import { NewsArticle } from '@/lib/types';
import { formatDate } from '@/lib/utils';
import { ArrowUpRight, Calendar, Bookmark } from 'lucide-react';

interface NewsCardProps {
    article: NewsArticle;
}

export default function NewsCard({ article }: NewsCardProps) {
    return (
        <article className="glass-card group relative rounded-2xl overflow-hidden h-full flex flex-col">
            <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity z-10">
                <button className="p-2 bg-black/50 backdrop-blur-md rounded-full text-white hover:text-primary transition-colors">
                    <Bookmark className="w-4 h-4" />
                </button>
            </div>

            <div className="p-6 flex flex-col h-full relative z-0">
                <div className="flex items-center gap-3 mb-4">
                    <span className="px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-secondary bg-secondary/10 rounded-md border border-secondary/20">
                        {article.source}
                    </span>
                    <span className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Calendar className="w-3 h-3" />
                        {formatDate(article.published_at)}
                    </span>
                </div>

                <h3 className="text-xl font-bold mb-3 leading-snug group-hover:text-primary transition-colors duration-300">
                    <Link href={article.url} target="_blank" className="before:absolute before:inset-0">
                        {article.title}
                    </Link>
                </h3>

                <p className="text-muted-foreground text-sm line-clamp-3 mb-6 flex-grow leading-relaxed">
                    {article.content?.substring(0, 150) || "No summary available."}...
                </p>

                <div className="mt-auto pt-4 border-t border-white/5 flex items-center justify-between">
                    <Link href={`/news/${article.id}`} className="relative z-10 text-xs font-bold uppercase tracking-wider text-white group-hover:text-secondary flex items-center gap-1 transition-colors">
                        AI Analysis <ArrowUpRight className="w-3 h-3" />
                    </Link>
                </div>
            </div>

            {/* Hover Glow Effect */}
            <div className="absolute -inset-1 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-2xl blur opacity-0 group-hover:opacity-100 transition duration-500 -z-10" />
        </article>
    );
}
