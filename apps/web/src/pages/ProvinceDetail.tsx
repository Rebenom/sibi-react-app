import { Link } from "react-router-dom";

export function ProvinceDetail() {
    return (
        <div className="bg-background-light dark:bg-background-dark text-primary dark:text-white font-display antialiased selection:bg-[#8B5E3C] selection:text-white min-h-screen flex flex-col">
            {/* Top Navigation - Specific to Province Detail */}
            <nav className="sticky top-0 z-50 w-full border-b border-[#ededed] bg-white/90 backdrop-blur-md dark:bg-background-dark/90 dark:border-white/10">
                <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center gap-8">
                        <Link to="/dashboard" className="flex items-center gap-3 text-primary dark:text-white hover:opacity-80 transition-opacity">
                            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#8B5E3C] text-white">
                                <span className="material-symbols-outlined text-[20px]">temple_hindu</span>
                            </div>
                            <span className="text-lg font-bold tracking-tight">SIBI</span>
                        </Link>
                        <div className="hidden md:flex items-center gap-8">
                            <Link to="/dashboard" className="text-sm font-medium hover:text-[#8B5E3C] transition-colors">Beranda</Link>
                            <Link to="/explore" className="text-sm font-medium text-[#8B5E3C]">Jelajahi</Link>
                            <a href="#" className="text-sm font-medium hover:text-[#8B5E3C] transition-colors">Peta Budaya</a>
                            <a href="#" className="text-sm font-medium hover:text-[#8B5E3C] transition-colors">Tentang</a>
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="relative hidden sm:block">
                            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-[20px]">search</span>
                            <input className="h-10 w-64 rounded-full border-none bg-neutral-100 pl-10 pr-4 text-sm focus:ring-2 focus:ring-[#8B5E3C]/20 dark:bg-neutral-800 dark:text-white placeholder-neutral-500 outline-none" placeholder="Cari provinsi..." type="text" />
                        </div>
                        <button className="flex h-10 items-center justify-center rounded-full bg-primary px-5 text-sm font-bold text-white transition-transform hover:scale-105 active:scale-95 dark:bg-white dark:text-primary">
                            Masuk
                        </button>
                    </div>
                </div>
            </nav>

            <main className="relative flex min-h-screen flex-col">
                {/* Hero Section with Breadcrumbs Overlay */}
                <section className="relative h-[85vh] w-full overflow-hidden">
                    <div className="absolute inset-0 z-0">
                        <img alt="Tana Toraja Traditional Houses and Landscape" className="h-full w-full object-cover object-center transition-transform duration-[20s] hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA5Gd_AqnQ3K_WMq-2b5tgfaKLzAzrOOy_5FTKCRq5R8V8zHvYWDJZ8L0254vRpamEwmrOMkAoJgZGNgSMnvYHVLGafrLt2NPgtiNO8Eih9hGOSVL2tL56iD6B9KbKK7xch176NnMUnyW32DNnN6xcmHvN3Uqd6Y0GX-11KZmcITRwcQFvZ3Xrlxeav2FCFAqxq_rpQKZfq29tN-0BnN21GXaANZ6KC-Ox9j8qW_zsiEBi4vqoMgS5y2wonWDkiqQa7YU-rmVbQL9M" />
                        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/80"></div>
                        {/* Texture Overlay */}
                        <div className="absolute inset-0 opacity-10 mix-blend-overlay" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuD5UkVLZKWME0SlylQjx2Da2Pk_Lg5J_VEd0aXncWMmazHwp4XoJC2BmyKvRH9elX3uBANWn_RNog5FpeZ2ZtNmI5wGgtuov66r3W2E4wIDGpbRmB7cIqIH7PbgJNfSGlJM9TmAxJubwivHtAlbWi-wH2dyrCiLG1oAes64BIQ7DlHjoO9fB8G8K5VpFceOZj2VRGlgXJ0CSzlW68YGV15D5LI5ZjVf1jls6Avl3ISYxCnFOEOuyE5pae7aSvF9lx5Oa0wrB_P38B8')" }}></div>
                    </div>

                    <div className="absolute top-8 left-0 w-full px-4 sm:px-6 lg:px-8 z-10">
                        <div className="mx-auto max-w-7xl">
                            <nav className="flex items-center gap-2 text-white/80 text-sm">
                                <Link to="/explore" className="hover:text-white transition-colors">Indonesia</Link>
                                <span className="material-symbols-outlined text-[16px]">chevron_right</span>
                                <a href="#" className="hover:text-white transition-colors">Pulau Sulawesi</a>
                                <span className="material-symbols-outlined text-[16px]">chevron_right</span>
                                <span className="text-white font-medium border-b border-white/40 pb-0.5">Sulawesi Selatan</span>
                            </nav>
                        </div>
                    </div>

                    <div className="relative z-10 flex h-full flex-col justify-end pb-24 px-4 sm:px-6 lg:px-8">
                        <div className="mx-auto w-full max-w-7xl">
                            <div className="flex flex-col gap-6">
                                <div className="inline-flex items-center gap-2 self-start rounded-full bg-white/20 backdrop-blur-md px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white border border-white/20">
                                    <span className="material-symbols-outlined text-[16px]">location_on</span>
                                    Provinsi
                                </div>
                                <h1 className="text-6xl font-black uppercase tracking-tighter text-white sm:text-7xl md:text-8xl leading-[0.9]">
                                    Sulawesi<br />Selatan
                                </h1>
                                <div className="flex flex-wrap items-center gap-6 text-white/90">
                                    <div className="flex items-center gap-2">
                                        <span className="material-symbols-outlined">flag</span>
                                        <span className="text-sm font-medium">Ibu Kota: Makassar</span>
                                    </div>
                                    <div className="h-4 w-px bg-white/30"></div>
                                    <div className="flex items-center gap-2">
                                        <span className="material-symbols-outlined">groups</span>
                                        <span className="text-sm font-medium">Suku: Bugis, Makassar, Toraja, Mandar</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    {/* Scroll Indicator */}
                    <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce text-white/70">
                        <span className="material-symbols-outlined text-4xl">keyboard_arrow_down</span>
                    </div>
                </section>

                {/* Main Content Container */}
                <div className="relative z-20 -mt-8 w-full rounded-t-[2.5rem] bg-background-light dark:bg-background-dark border-t border-white/50 px-4 pt-16 pb-32 sm:px-6 lg:px-8 shadow-[0_-20px_60px_-15px_rgba(0,0,0,0.3)]">
                    <div className="mx-auto max-w-7xl">
                        {/* About Section */}
                        <div className="mb-24 grid grid-cols-1 gap-12 lg:grid-cols-12">
                            <div className="lg:col-span-4">
                                <h2 className="text-sm font-bold uppercase tracking-widest text-[#8B5E3C] mb-4">Tentang Provinsi</h2>
                                <h3 className="text-3xl font-bold leading-tight text-primary dark:text-white md:text-4xl">
                                    Gerbang Timur Indonesia & Warisan Toraja
                                </h3>
                                <div className="mt-8 h-px w-24 bg-primary/20 dark:bg-white/20"></div>
                            </div>
                            <div className="lg:col-span-8">
                                <p className="text-lg leading-relaxed text-neutral-600 dark:text-neutral-300">
                                    Sulawesi Selatan adalah sebuah provinsi di semenanjung selatan Sulawesi. Wilayah ini terkenal dengan pegunungan kapur yang dramatis, sawah hijau yang subur, dan budaya unik masyarakat Toraja yang terkenal dengan upacara pemakaman yang rumit dan rumah adat Tongkonan yang ikonik.
                                </p>
                                <p className="mt-6 text-lg leading-relaxed text-neutral-600 dark:text-neutral-300">
                                    Sejarah provinsi ini kaya akan perdagangan maritim dan kesultanan Gowa-Tallo yang berpengaruh. Sebagai pusat perdagangan rempah-rempah di masa lampau, Sulawesi Selatan memiliki perpaduan budaya yang kuat antara tradisi agraris di pedalaman dan tradisi maritim yang tangguh di pesisir.
                                </p>
                                <div className="mt-8 flex gap-4">
                                    <div className="flex flex-col gap-1 rounded-xl bg-[#F5F1EE] dark:bg-neutral-800 p-4 min-w-[120px]">
                                        <span className="text-3xl font-bold text-[#8B5E3C]">46K</span>
                                        <span className="text-xs font-medium uppercase text-neutral-500">Luas (km²)</span>
                                    </div>
                                    <div className="flex flex-col gap-1 rounded-xl bg-[#F5F1EE] dark:bg-neutral-800 p-4 min-w-[120px]">
                                        <span className="text-3xl font-bold text-[#8B5E3C]">9M+</span>
                                        <span className="text-xs font-medium uppercase text-neutral-500">Populasi</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Cultural Categories Section */}
                        <div className="mb-12">
                            <div className="mb-10 flex items-end justify-between">
                                <h2 className="text-3xl font-bold text-primary dark:text-white">Warisan Budaya</h2>
                                <a href="#" className="hidden sm:flex items-center gap-2 text-sm font-bold text-[#8B5E3C] hover:text-[#8B5E3C]/80">
                                    Lihat Semua Koleksi <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                                </a>
                            </div>
                            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                                {/* Card 1: Rumah Adat */}
                                <div className="group relative flex h-[500px] flex-col overflow-hidden rounded-2xl bg-neutral-900 transition-all hover:shadow-2xl hover:shadow-[#8B5E3C]/20">
                                    <img alt="Tongkonan" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-60" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC7RZL7sHniZiRdYRaHCsQ7RSOzYiU-NOKDMvsspFCD_iKYpsqlSNMCc8fvJKpkPqwpNt8V7k1b83mZPdIu24hz_oFpZ9NTs-7pp9CS7bQeJvzFHBUZ61NDKFryWL2_5oCl8v8qK52y9K2R69103fEl-86iMfxb3Gs5SaZpn2GKkKVSyEezwC4Qv2ubDdKfIo6n9bS2yw-wLyrRpwDN7M7V9YOx_JiNKflOVH_J14LFow-PXgO2ofII8KKQ559Tawbl6RwhAMyPqrw" />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>
                                    <div className="relative flex h-full flex-col justify-end p-8 sm:p-10">
                                        <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-white/20 backdrop-blur-md text-white">
                                            <span className="material-symbols-outlined text-2xl">house</span>
                                        </div>
                                        <h3 className="mb-1 text-xs font-bold uppercase tracking-wider text-[#8B5E3C]">Rumah Adat</h3>
                                        <h4 className="mb-3 text-4xl font-black text-white">Tongkonan</h4>
                                        <p className="mb-8 line-clamp-3 text-neutral-300 opacity-0 transition-opacity duration-500 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0">
                                            Rumah adat masyarakat Toraja dengan atap melengkung menyerupai perahu, melambangkan hubungan dengan leluhur. Dibangun menghadap ke utara, tempat bersemayamnya Puang Matua.
                                        </p>
                                        <Link to="/culture/tongkonan" className="flex w-full items-center justify-between rounded-lg bg-white py-4 px-6 text-sm font-bold text-primary transition-colors hover:bg-neutral-200">
                                            <span>Lihat Detail Arsitektur</span>
                                            <span className="material-symbols-outlined">arrow_outward</span>
                                        </Link>
                                    </div>
                                </div>

                                {/* Card 2: Baju Adat */}
                                <div className="group relative flex h-[500px] flex-col overflow-hidden rounded-2xl bg-neutral-900 transition-all hover:shadow-2xl hover:shadow-pink-900/20">
                                    <img alt="Baju Bodo" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-60" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAt_yja4y-lGdfLDFW90ZPmOt3wyZRqydPN8_o5l5pCcYEOHzYk4kUSkQ7yr3dRbvDTIJc_NDSlF9bCc8E6TiY4aCzdg-SEDgLpLLgx4MZaVzakzbj0df04loiIl4y2n-8ymwrzTBQ6MOiaSxs0KZ99TbWud9bAxdAudHEaLlCiH1CFPORKtgetFjL7IYTUhKPOdsyffvpzQW0S1jAybGLNcisXG2fuhhxBMOjvEZbGkOkO3GTo2icR7z8BXfpzKM59eKLHF5NIZpc" />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>
                                    <div className="relative flex h-full flex-col justify-end p-8 sm:p-10">
                                        <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-white/20 backdrop-blur-md text-white">
                                            <span className="material-symbols-outlined text-2xl">checkroom</span>
                                        </div>
                                        <h3 className="mb-1 text-xs font-bold uppercase tracking-wider text-pink-400">Pakaian Adat</h3>
                                        <h4 className="mb-3 text-4xl font-black text-white">Baju Bodo</h4>
                                        <p className="mb-8 line-clamp-3 text-neutral-300 opacity-0 transition-opacity duration-500 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0">
                                            Salah satu busana tertua di dunia, terbuat dari kain tenun musli yang tipis dan longgar. Warna baju ini secara tradisional menandakan status usia dan martabat pemakainya.
                                        </p>
                                        <button className="flex w-full items-center justify-between rounded-lg bg-white py-4 px-6 text-sm font-bold text-primary transition-colors hover:bg-neutral-200">
                                            <span>Lihat Detail Busana</span>
                                            <span className="material-symbols-outlined">arrow_outward</span>
                                        </button>
                                    </div>
                                </div>
                            </div>
                            {/* Grid tiles for Food, Dance, etc */}
                            <div className="grid grid-cols-2 gap-4 md:grid-cols-4 mt-8">
                                <TileItem title="Kuliner" image="https://lh3.googleusercontent.com/aida-public/AB6AXuDBByoBvU0ooeZPqZHtvG67QIwjx3B8LQRhO9YcvKxXC9Ktws5S5YgNCTm2-VV-1f_m89weueHMrdHkR1lg8JR2a1fhDMLIG6ujJcQMs6qU1L_W1xyzD_NbR2mA7iwb9LTzZ4cFR9y9_KatamgIqlqQilQJ-GRdaAYxvZYf2J9telL8f8yhzgHaWElKLxEHqfOxD6CuUgLMOgv_8ZnbfosY8fervkc4kvasW_0LcO9X66qqUaFgaoBphqMBytMJyDD6EG2NDk-END8" />
                                <TileItem title="Tarian" image="https://lh3.googleusercontent.com/aida-public/AB6AXuDMArWkCGihV5kRLmMB4I8sDkbZkmhsOwZRsp13t_6aVbwPrCOlcLRGw131RjE1vV08_M0GXxhgP3EvTJHMQ3d63A60rx0djHYkv_q_HNxUhalkXIYyrivHu5zlM4vksDtEAJlnIaHmOQumt8UGfRxLmFY3pdjERP0cZd9bL2QXDL2f6oTsQF0nAK5imA_zy8wwqu3fga5q-3XH6QucjIH9Zeo3vg8zMwfP6CuGZCS3jMLGxfsRCb5mZgEa0g9h5s_0Y05DGzIDz4s" />
                                <TileItem title="Senjata" image="https://lh3.googleusercontent.com/aida-public/AB6AXuBaGunZ3-60tStSl7EQ3d9qmMOnQGphWCFYywjctiNPKoAoD7mhtd2qTi_rjHYhNAVsdaVXZpVkM0IlliAdf7_EPfPL8nu31cluLQbl5JaML3x2I0hvBbJnb9RH0emQOO0vwWtL4j_o7Eo26T_fb2N-pIsCgldjZy-S9lf7wD5ecIRmeQ2TPuo8HCNM0xq0y_uC1Nnh6j_66-jYmkoYG_90CqgfJULQ0tbyGIrlG4VMUpH-QGJheLtDdraHdOEv4bwaGjtYu6ZEC_c" />
                                <a href="#" className="group relative aspect-square overflow-hidden rounded-xl bg-neutral-900 flex items-center justify-center border border-dashed border-neutral-400">
                                    <span className="text-center text-sm font-medium text-neutral-500 group-hover:text-primary dark:group-hover:text-white transition-colors">
                                        + 12 Kategori<br />Lainnya
                                    </span>
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Sticky Bottom Nav */}
                    <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-white/10 bg-primary/95 backdrop-blur-lg text-white supports-[backdrop-filter]:bg-primary/90">
                        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
                            <a href="#" className="group flex items-center gap-4 text-left hover:bg-white/5 p-2 rounded-lg transition-colors max-w-[45%]">
                                <div className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/20 transition-colors group-hover:border-white/60 sm:flex">
                                    <span className="material-symbols-outlined text-[20px]">arrow_back</span>
                                </div>
                                <div>
                                    <div className="text-[10px] uppercase tracking-wider text-neutral-400">Sebelumnya</div>
                                    <div className="font-bold leading-tight group-hover:text-[#8B5E3C] transition-colors truncate">Sulawesi Tengah</div>
                                </div>
                            </a>
                            <Link to="/explore" className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/10 text-white hover:bg-[#8B5E3C] transition-colors">
                                <span className="material-symbols-outlined">grid_view</span>
                            </Link>
                            <a href="#" className="group flex items-center justify-end gap-4 text-right hover:bg-white/5 p-2 rounded-lg transition-colors max-w-[45%]">
                                <div>
                                    <div className="text-[10px] uppercase tracking-wider text-neutral-400">Selanjutnya</div>
                                    <div className="font-bold leading-tight group-hover:text-[#8B5E3C] transition-colors truncate">Sulawesi Tenggara</div>
                                </div>
                                <div className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/20 transition-colors group-hover:border-white/60 sm:flex">
                                    <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
                                </div>
                            </a>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}

function TileItem({ title, image }: { title: string, image: string }) {
    return (
        <a className="group relative aspect-square overflow-hidden rounded-xl bg-neutral-200" href="#">
            <img alt={title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" src={image} />
            <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity group-hover:opacity-100">
                <span className="font-bold text-white">{title}</span>
            </div>
        </a>
    )
}
