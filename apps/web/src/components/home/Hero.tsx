import { motion } from "framer-motion";

export function Hero() {
    return (
        <section className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <img
                    alt="Cinematic panoramic view of Borobudur temple at sunrise with mist"
                    className="w-full h-full object-cover object-center"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBGe8m2rlMGdKkOvji9tHQrm4j7DpTqmUxFswMVZSur6bbpXD6mB0Z7vPjbIYvA2YsdimgMEcEcI2Nv8ksFCnPy8G6YE4G9sg5uKUPjs2Deg-xmYDs0m8jXyETS91AewQs3U5hePt5o4hARa_ZOeCtjNyEKZORcyjYa959_U2KkoVGY4RgXSGOPHdyQFlvv9TrQiSSDg3q3CheKIMWvV_HwZpzKei2XhRs-kM_W3eALXKl1qMS3wSw07nozBhJDLw16ZKAKz83vzqk"
                />
            </div>
            {/* Scrim/Overlay */}
            <div className="absolute inset-0 z-10 hero-scrim"></div>

            {/* Content */}
            <div className="relative z-20 container mx-auto px-6 flex flex-col items-center text-center mt-20">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="mb-4 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 backdrop-blur-md"
                >
                    <span className="w-2 h-2 rounded-full bg-gold animate-pulse"></span>
                    <span className="text-xs font-medium text-white tracking-wider uppercase">Portal Resmi Budaya Indonesia</span>
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="text-5xl md:text-7xl lg:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-white/70 tracking-tighter mb-6 drop-shadow-lg leading-[1.1]"
                >
                    WARISAN BUDAYA<br />NUSANTARA
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="text-lg md:text-xl text-white/90 font-light max-w-2xl mb-10 leading-relaxed drop-shadow-md"
                >
                    Jelajahi kekayaan 38 provinsi dari Sabang sampai Merauke. Sebuah arsip digital untuk melestarikan identitas bangsa.
                </motion.p>

                <motion.button
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ duration: 0.3, delay: 0.6 }}
                    className="group relative inline-flex items-center justify-center px-8 py-4 text-base font-bold text-white transition-all duration-200 bg-gradient-to-r from-terracotta to-terracotta-dark rounded-full btn-glow focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-terracotta cursor-pointer"
                >
                    <span className="mr-2">Mulai Eksplorasi</span>
                    <span className="material-symbols-outlined transition-transform duration-300 group-hover:translate-x-1">arrow_forward</span>
                </motion.button>
            </div>

            {/* Floating Stats at Bottom */}
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.8 }}
                className="relative z-20 w-full max-w-5xl mx-auto mt-auto mb-12 px-6"
            >
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8 bg-black/40 backdrop-blur-md rounded-2xl p-6 border border-white/10">
                    <StatItem icon="map" number="38" label="Provinsi Terdaftar" />
                    <StatItem icon="home_work" number="100+" label="Rumah Adat" hasBorder={false} />
                    <StatItem icon="checkroom" number="150+" label="Pakaian Tradisional" hasBorder={false} />
                </div>
            </motion.div>

            {/* Scroll Indicator */}
            <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
                className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 text-white/50"
            >
                <span className="material-symbols-outlined">expand_more</span>
            </motion.div>
        </section>
    );
}

function StatItem({ icon, number, label, hasBorder = true }: { icon: string, number: string, label: string, hasBorder?: boolean }) {
    return (
        <div className={`flex items-center gap-4 justify-center md:justify-start ${hasBorder ? 'border-b md:border-b-0 md:border-r border-white/10 pb-4 md:pb-0 md:pr-4' : ''}`}>
            <div className="p-3 bg-white/10 rounded-xl text-gold">
                <span className="material-symbols-outlined text-2xl">{icon}</span>
            </div>
            <div className="text-left">
                <p className="text-3xl font-bold text-white">{number}</p>
                <p className="text-sm text-white/70 font-medium">{label}</p>
            </div>
        </div>
    )
}
