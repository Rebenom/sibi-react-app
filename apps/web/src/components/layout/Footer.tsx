export function Footer() {
    return (
        <footer className="bg-primary pt-20 pb-10 text-white border-t border-white/5 relative overflow-hidden">
            {/* Abstract Decoration */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-terracotta/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="flex flex-col lg:flex-row justify-between gap-12 mb-16">
                    {/* Brand */}
                    <div className="lg:w-1/3">
                        <div className="flex items-center gap-3 mb-6">
                            <span className="material-symbols-outlined text-3xl text-gold">temple_hindu</span>
                            <h2 className="text-2xl font-bold">SIBI</h2>
                        </div>
                        <p className="text-gray-400 mb-8 leading-relaxed">
                            Sistem Informasi Budaya Indonesia adalah inisiatif digital untuk mendokumentasikan dan mempromosikan kekayaan warisan budaya nusantara kepada generasi penerus dan dunia internasional.
                        </p>
                        <div className="flex gap-4">
                            {['FB', 'IG', 'TW', 'YT'].map((social) => (
                                <a key={social} href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-terracotta transition-colors text-white text-xs font-bold">
                                    {social}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Links */}
                    <div className="lg:w-2/3 flex flex-wrap gap-12 lg:gap-24">
                        <div>
                            <h3 className="text-white font-bold mb-6">Jelajahi</h3>
                            <ul className="space-y-4">
                                <li><a href="#" className="text-gray-400 hover:text-gold transition-colors">Peta Budaya</a></li>
                                <li><a href="#" className="text-gray-400 hover:text-gold transition-colors">Provinsi</a></li>
                                <li><a href="#" className="text-gray-400 hover:text-gold transition-colors">Kategori</a></li>
                                <li><a href="#" className="text-gray-400 hover:text-gold transition-colors">Artikel</a></li>
                            </ul>
                        </div>
                        <div>
                            <h3 className="text-white font-bold mb-6">Layanan</h3>
                            <ul className="space-y-4">
                                <li><a href="#" className="text-gray-400 hover:text-gold transition-colors">Daftarkan Budaya</a></li>
                                <li><a href="#" className="text-gray-400 hover:text-gold transition-colors">API Publik</a></li>
                                <li><a href="#" className="text-gray-400 hover:text-gold transition-colors">Kontribusi</a></li>
                            </ul>
                        </div>
                        <div>
                            <h3 className="text-white font-bold mb-6">Bantuan</h3>
                            <ul className="space-y-4">
                                <li><a href="#" className="text-gray-400 hover:text-gold transition-colors">FAQ</a></li>
                                <li><a href="#" className="text-gray-400 hover:text-gold transition-colors">Kontak Kami</a></li>
                                <li><a href="#" className="text-gray-400 hover:text-gold transition-colors">Kebijakan Privasi</a></li>
                            </ul>
                        </div>
                    </div>
                </div>

                <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
                    <p>&copy; 2023 Sistem Informasi Budaya Indonesia. All rights reserved.</p>
                    <div className="flex gap-6">
                        <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
