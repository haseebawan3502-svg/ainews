import Link from 'next/link';
import { cn } from '@/lib/utils';
import { Zap } from 'lucide-react';

export default function Header() {
    return (
        <header className="fixed top-0 w-full z-50 bg-dark/70 backdrop-blur-xl border-b border-white/5 transition-all duration-300">
            <div className="container mx-auto h-20 flex items-center justify-between px-6">
                <Link href="/" className="group flex items-center gap-2">
                    <div className="p-2 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                        <Zap className="w-5 h-5 text-primary" />
                    </div>
                    <span className="font-bold text-xl tracking-tight text-white group-hover:text-primary transition-colors">AI NEWS</span>
                </Link>

                <nav className="hidden md:flex items-center gap-8">
                    <Link href="/" className="relative text-sm font-medium text-muted-foreground hover:text-white transition-colors py-1 group">
                        Home
                        <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full" />
                    </Link>
                    <Link href="/news" className="relative text-sm font-medium text-muted-foreground hover:text-white transition-colors py-1 group">
                        News
                        <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full" />
                    </Link>
                    <Link href="/feed" className="relative text-sm font-medium text-muted-foreground hover:text-white transition-colors py-1 group">
                        For You
                        <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full" />
                    </Link>
                    <Link href="/chat" className="relative text-sm font-medium text-muted-foreground hover:text-white transition-colors py-1 group">
                        AI Chat
                        <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full" />
                    </Link>
                </nav>

                <div className="flex items-center gap-4">
                    <button className="neon-button text-sm">
                        Subscribe
                    </button>
                    {/* Mobile Menu Trigger would go here */}
                </div>
            </div>
        </header>
    );
}
