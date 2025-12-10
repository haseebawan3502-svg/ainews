export default function Loading() {
    return (
        <div className="container mx-auto px-4 py-24">
            <div className="flex flex-col gap-8">
                <div className="h-12 w-48 bg-white/5 rounded-lg animate-pulse" />
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {[1, 2, 3, 4, 5, 6].map((i) => (
                        <div key={i} className="h-96 bg-white/5 rounded-2xl animate-pulse border border-white/5" />
                    ))}
                </div>
            </div>
        </div>
    );
}
