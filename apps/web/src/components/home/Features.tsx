export function Features() {
    return (
        <section className="relative py-24 bg-background-light dark:bg-background-dark overflow-hidden">
            {/* Subtle Batik Background Pattern */}
            <div className="absolute inset-0 opacity-10 bg-batik-pattern pointer-events-none"></div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
                    <div className="max-w-2xl">
                        <h2 className="text-terracotta font-bold text-sm tracking-widest uppercase mb-2">Fitur Utama</h2>
                        <h3 className="text-3xl md:text-4xl font-black text-primary leading-tight">
                            Menghubungkan Masa Lalu <br />dengan Masa Depan
                        </h3>
                    </div>
                    <div className="max-w-md">
                        <p className="text-gray-600 dark:text-gray-400">
                            Platform komprehensif yang dirancang untuk edukasi, pelestarian, dan promosi budaya Indonesia ke panggung dunia.
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    <FeatureCard
                        icon="menu_book"
                        title="Ensiklopedia Digital"
                        desc="Akses informasi mendalam mengenai sejarah, filosofi, dan detail artefak budaya yang telah terkurasi oleh para ahli."
                    />
                    <FeatureCard
                        icon="vrpano"
                        title="Tur Virtual 360°"
                        desc="Rasakan pengalaman mengunjungi situs bersejarah dan museum budaya secara virtual dari mana saja."
                    />
                    <FeatureCard
                        icon="diversity_3"
                        title="Komunitas Pelestari"
                        desc="Bergabung dengan komunitas lokal untuk berpartisipasi dalam event dan workshop pelestarian budaya."
                    />
                </div>
            </div>
        </section>
    );
}

function FeatureCard({ icon, title, desc }: { icon: string, title: string, desc: string }) {
    return (
        <div className="group bg-white dark:bg-[#222] p-8 rounded-2xl border border-neutral-200 dark:border-neutral-800 hover:border-terracotta/50 transition-colors shadow-sm hover:shadow-lg cursor-default">
            <div className="w-14 h-14 bg-terracotta/10 rounded-xl flex items-center justify-center mb-6 text-terracotta group-hover:bg-terracotta group-hover:text-white transition-colors">
                <span className="material-symbols-outlined text-3xl">{icon}</span>
            </div>
            <h4 className="text-xl font-bold text-primary mb-3">{title}</h4>
            <p className="text-gray-500 dark:text-gray-400 leading-relaxed text-sm">
                {desc}
            </p>
        </div>
    )
}
