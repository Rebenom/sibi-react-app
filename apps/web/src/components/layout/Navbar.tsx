import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { cn } from "../../lib/utils";

export function Navbar() {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav className={cn(
            "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
            scrolled ? "glass-nav py-3" : "py-6 bg-transparent"
        )}>
            <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="size-8 text-white">
                        <span className="material-symbols-outlined text-3xl text-gold">temple_hindu</span>
                    </div>
                    <h1 className="text-white text-xl font-bold tracking-tight">SIBI</h1>
                </div>
                <div className="hidden md:flex items-center gap-8">
                    <a className="text-white/80 hover:text-gold text-sm font-medium transition-colors" href="#">Beranda</a>
                    <a className="text-white/80 hover:text-gold text-sm font-medium transition-colors" href="#">Peta Budaya</a>
                    <a className="text-white/80 hover:text-gold text-sm font-medium transition-colors" href="#">Tentang Kami</a>
                </div>
                <div className="flex items-center gap-3">
                    <Link to="/dashboard" className="hidden md:flex items-center justify-center px-4 py-2 text-sm font-bold text-white transition-colors hover:text-gold cursor-pointer">
                        Masuk
                    </Link>
                    <Link to="/dashboard" className="flex items-center justify-center px-5 py-2 rounded-full border border-white/20 bg-white/10 text-white text-sm font-bold backdrop-blur-sm hover:bg-white/20 transition-all cursor-pointer">
                        Daftar
                    </Link>
                </div>
            </div>
        </nav>
    );
}
