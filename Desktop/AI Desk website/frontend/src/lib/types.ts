export interface NewsArticle {
    id: number;
    title: string;
    content: string;
    url: string;
    source: string;
    published_at: string;
}

export interface VideoLink {
    id: number;
    title: string;
    url: string;
    platform: string;
    thumbnail_url?: string;
}

export interface SummaryResponse {
    short: string;
    long: string;
}
