import { Navbar } from "../components/layout/Navbar";
import { Hero } from "../components/home/Hero";
import { Features } from "../components/home/Features";
import { Gallery } from "../components/home/Gallery";
import { Footer } from "../components/layout/Footer";

export function LandingPage() {
    return (
        <main className="w-full">
            <Navbar />
            <Hero />
            <Features />
            <Gallery />
            <Footer />
        </main>
    );
}
