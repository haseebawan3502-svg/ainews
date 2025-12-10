const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api/v1";

export async function fetchNews(limit = 20) {
    const res = await fetch(`${API_BASE_URL}/news/?limit=${limit}`, { cache: 'no-store' });
    if (!res.ok) throw new Error("Failed to fetch news");
    return res.json();
}

export async function fetchVideos(limit = 10) {
    const res = await fetch(`${API_BASE_URL}/videos/?limit=${limit}`, { next: { revalidate: 3600 } });
    if (!res.ok) throw new Error("Failed to fetch videos");
    return res.json();
}

export async function summarizeArticle(content: string) {
    const res = await fetch(`${API_BASE_URL}/ai/summarize`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content }),
    });
    return res.json();
}

export async function generateSEO(title: string, content: string) {
    const res = await fetch(`${API_BASE_URL}/seo/generate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, content })
    });
    return res.json();
}
