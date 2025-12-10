import { Play, Calendar, TrendingUp, Star, Grid3x3 } from 'lucide-react';
import { fetchVideos } from '@/lib/api';

export const dynamic = 'force-dynamic';

export default async function VideosPage() {
    let videos = [];
    try {
        videos = await fetchVideos(50);
        console.log('Fetched videos:', videos.length);
    } catch (e) {
        console.error('Error fetching videos:', e);
    }

    // If no videos from API, show fallback
    if (!videos || videos.length === 0) {
        videos = [
            { id: 1, title: 'GPT-5 Release Date Predictions', url: 'https://youtube.com/watch?v=demo1', platform: 'YouTube', thumbnail_url: 'https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg', published_at: new Date().toISOString() },
            { id: 2, title: 'Google Gemini vs OpenAI', url: 'https://youtube.com/watch?v=demo2', platform: 'YouTube', thumbnail_url: 'https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg', published_at: new Date().toISOString() },
            { id: 3, title: 'The End of Coding?', url: 'https://youtube.com/watch?v=demo3', platform: 'YouTube', thumbnail_url: 'https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg', published_at: new Date().toISOString() },
        ];
    }

    // Categorize videos
    const trendingVideos = videos.slice(0, 3);
    const importantVideos = videos.slice(3, 6);
    const allVideos = videos;

    const VideoCard = ({ video }: { video: any }) => (
        <a
            href={video.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative rounded-xl overflow-hidden cursor-pointer bg-dark-card border border-white/5 hover:border-primary/50 transition-all duration-500 shadow-lg hover:shadow-[0_0_30px_rgba(0,242,255,0.1)]"
        >
            <div className="aspect-video relative overflow-hidden">
                <img
                    src={video.thumbnail_url || 'https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg'}
                    alt={video.title}
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />

                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-14 h-14 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center border border-white/20 group-hover:scale-110 group-hover:bg-primary group-hover:border-primary transition-all duration-300">
                        <Play className="w-5 h-5 text-white fill-white ml-1" />
                    </div>
                </div>

                <div className="absolute bottom-3 left-3 px-2 py-1 bg-black/80 backdrop-blur text-xs font-mono rounded text-white border border-white/10">
                    {video.platform || 'YouTube'}
                </div>
            </div>

            <div className="p-5">
                <h3 className="font-bold text-lg leading-tight text-white group-hover:text-primary transition-colors line-clamp-2 mb-2">
                    {video.title}
                </h3>
                {video.published_at && (
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <Calendar className="w-3 h-3" />
                        {new Date(video.published_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </div>
                )}
            </div>
        </a>
    );

    return (
        <div className="container mx-auto px-4 py-16">
            <div className="mb-16 text-center">
                <h1 className="text-4xl md:text-5xl font-bold mb-4">Video <span className="gradient-text">Library</span></h1>
                <p className="text-muted-foreground text-lg">In-depth technical breakdowns and expert interviews.</p>
            </div>

            {/* Trending Videos */}
            <section className="mb-20">
                <div className="flex items-center gap-3 mb-8">
                    <TrendingUp className="w-6 h-6 text-primary" />
                    <h2 className="text-3xl font-bold">Trending Videos</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {trendingVideos.map((video: any) => (
                        <VideoCard key={video.id} video={video} />
                    ))}
                </div>
            </section>

            {/* Important Videos */}
            <section className="mb-20">
                <div className="flex items-center gap-3 mb-8">
                    <Star className="w-6 h-6 text-secondary" />
                    <h2 className="text-3xl font-bold">Important Videos</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {importantVideos.map((video: any) => (
                        <VideoCard key={video.id} video={video} />
                    ))}
                </div>
            </section>

            {/* All Videos */}
            <section>
                <div className="flex items-center gap-3 mb-8">
                    <Grid3x3 className="w-6 h-6 text-white" />
                    <h2 className="text-3xl font-bold">All Videos</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {allVideos.map((video: any) => (
                        <VideoCard key={video.id} video={video} />
                    ))}
                </div>
            </section>

            {videos.length === 0 && (
                <div className="text-center py-20">
                    <p className="text-muted-foreground text-lg">No videos available yet. Check back soon!</p>
                </div>
            )}
        </div>
    );
}
