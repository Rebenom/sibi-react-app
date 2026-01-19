export function Gallery() {
    return (
        <section className="py-20 bg-neutral-50 dark:bg-neutral-900 border-y border-neutral-200 dark:border-neutral-800">
            <div className="container mx-auto px-6">
                <div className="text-center mb-12">
                    <h3 className="text-3xl font-black text-primary mb-4">Galeri Nusantara</h3>
                    <p className="text-gray-500 dark:text-gray-400 max-w-xl mx-auto">Cuplikan keindahan ragam budaya yang menanti untuk Anda eksplorasi lebih jauh.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-2 gap-4 h-auto md:h-[600px]">
                    {/* Large Item */}
                    <div className="md:col-span-2 md:row-span-2 relative group rounded-2xl overflow-hidden cursor-pointer">
                        <img
                            alt="Traditional Balinese dancer performing with intricate golden costume"
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAWmqR4K67aRWduv2LRSMjyK4oMHQt6qYwnkjTTMWEHa2d9rX_rADRX8RoPxPGjN3GfP1WYS1bJxyyTGRFFvIoXt6vOBUo1n9xjIWaGxDaZU7LIlqyLGYOW7LiWXQ1nCixP9mPPgV88HFFyE_4oVcZKybTOlyc6E-ELgLnKfVgLKDwoeYa2BI3Q3NtimP9dFg7rLcHtm7V5byhIJzCufAHbShVy9bV7Nh0Rdr_944bT6K_Au_BhnMyjod86gtWgeugtxJahXKYoJR4"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-90"></div>
                        <div className="absolute bottom-0 left-0 p-6">
                            <span className="text-gold text-xs font-bold uppercase tracking-wider mb-2 block">Tari Tradisional</span>
                            <h4 className="text-white text-2xl font-bold">Legong Keraton, Bali</h4>
                        </div>
                    </div>

                    {/* Wide Item */}
                    <div className="md:col-span-2 relative group rounded-2xl overflow-hidden cursor-pointer">
                        <img
                            alt="Detailed texture of Batik fabric pattern"
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuB8Z9Dt5niKsW_5YPA7OvF1T6Hzl3EmrdGRkrSft-zhAUZs7ddoBaGHYq0gyrFps1NmDJrf4AtbjCOjgwaWVcJPNJHZcE9ZyTqWwLrAEip0KP2mCA0P2vRHdVEjPjvN8fdwUo1xrO2iRY3VjhQ8h_wbjlJkfPgOdyvU_6Up8ffPTe9i--lI_tVOd4SYipRcn8vqThuiPQtwrZbGuzCC-l5KAs1fL-WYC9p-YU82eL0QY659DPAa4bUG1ki76jC-F4fVylbdAwrwI64"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-90"></div>
                        <div className="absolute bottom-0 left-0 p-6">
                            <span className="text-gold text-xs font-bold uppercase tracking-wider mb-2 block">Kriya & Wastra</span>
                            <h4 className="text-white text-xl font-bold">Batik Tulis, Yogyakarta</h4>
                        </div>
                    </div>

                    {/* Small Item 1 */}
                    <div className="relative group rounded-2xl overflow-hidden cursor-pointer">
                        <img
                            alt="Traditional Tongkonan House in Toraja with curved roof"
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDUlGz2m1DBM1PwAOvDFHXppmfrZ49TPPktwp8t4zrF2d0zHcqvUMHne-UuSmCJ1vlFH409mWyTzHCJYQfAmJZ_AP3Ns0eXkxHniox7D5vKkFoIr7VnUi105mC2Qxqu0Ay9_WA-HbuRhp8612yj8HnOY_TeER84aDBgV49zWjacwA3RaSSn4aMDQ12PMIuhs7H2sZ6XjEqryofya_kX5cTaJ0D46K9CsnmJw4enQ1Yk7Vz_UZeSwv1u2VnLdviPh2iuSW7d87G16UM"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-90"></div>
                        <div className="absolute bottom-0 left-0 p-6">
                            <span className="text-gold text-xs font-bold uppercase tracking-wider mb-2 block">Arsitektur</span>
                            <h4 className="text-white text-lg font-bold">Tongkonan, Toraja</h4>
                        </div>
                    </div>

                    {/* Small Item 2 */}
                    <div className="relative group rounded-2xl overflow-hidden cursor-pointer bg-terracotta flex items-center justify-center p-6 transition-colors hover:bg-terracotta-dark">
                        <div className="text-center z-10">
                            <span className="material-symbols-outlined text-white text-4xl mb-3">arrow_outward</span>
                            <h4 className="text-white text-lg font-bold">Lihat Semua<br />Galeri</h4>
                        </div>
                        {/* Decorative circle */}
                        <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-white/20 rounded-full blur-2xl"></div>
                    </div>
                </div>
            </div>
        </section>
    );
}
