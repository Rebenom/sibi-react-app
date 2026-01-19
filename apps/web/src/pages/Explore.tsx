
import { AppHeader } from "../components/layout/AppHeader";

// Mock Data from HTML
const sumateraProvinces = [
    { name: "ACEH", icon: "home", culture: "Rumoh Aceh", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC6VgISreua_3kDhIPHRAhd4Hp_CLKqpWvZu2UPwKoRBNr5ZQZZCPrL1UZBquksB7ypTlKEgPwPnth_2nocfedDD5vZtSWit0R6TANKLXB9rhjUbeLpeIoMhIQqe88vjAvhp5kGnbFCw1gMFIEwJFgLYD5-H8ENmwJt2CMRq-Jqw7jlK7GEgy59VD2GUcC5wbwz0iKR_rXp4zUogYWqUxE-QttXQ76PY4N9PAg_fO5tOIma41SQTFzOrPhSAErAHX3kozNNTeMVcuY" },
    { name: "SUMATERA UTARA", icon: "home", culture: "Rumah Bolon", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDfSv-WOOHSH8OmiR8fwVhS_J1gn6IzEIpETtahqXXHDs3R98oKeiUBNfFZ-AZ_fiBmcCtfGMKMVc6mMIp9TQ-ivn-Gs6ldYX4uI8KnPUa7VRrTZDjXqEctD5QpA43NuQH5hhnF2Jm5m-WfV6MjHlRSQRrcA69ZSLUJ3PdVZXAHGIqeQLuqdS1VCOCReggKxUx9LEXEZhVYILOYYeZMaMz-QSAQgUQKWg" },
    { name: "SUMATERA BARAT", icon: "home", culture: "Rumah Gadang", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDuaSo6k5fkdgAahevYU65O-2YqeI9asFJb6Zr1tkhz2r_VysSoOst2ubdo1cnWmXYwFfZ3XANahd4n_IzywbueO_tfj3DqG7p_c8bX796ac222logamXpQT7PWcJaykHXvssBd1DKn_wcVNOMDAuN6A4_16O0b0u3aWSbcyhzRvXZsrSWeO1Ui24nABYnGhScA8jf2WpiF79r1PomEvRbYYyZXOYmQ5YqxPLPs5IqX4-IMq3T8-MSxztgIC8Caf2wM6cB1JZMgxfg" },
    { name: "RIAU", icon: "home", culture: "Selaso Jatuh Kembar", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCvlQaqGPC4zpNiqdXlSJp4AXkLx00SNWllD54AB2_NbsvfhD6Wbxa8gHytiLOhfNfKnOWmmhXtkTncXaFwtM1DO8vwaHNbRT6Uumk_hC1xfFPxMMnI2Q4hBY1fpiCEwL1HyqwBL-8lEE0clzw20w6JNFOf9o4AHla4hb_Pa1TYST-n0PMSgqTA2EUUNKhi2Q32oP_-UOeLpXtxOtXfOauPyXO3g4PzS0Coq33LOtDSpQqt5Ziku8-_6SoHixtglRhg3Xc8d4aeJyw" },
];

const jawaProvinces = [
    { name: "DKI JAKARTA", icon: "home", culture: "Rumah Kebaya", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCKjvs5o219xlSH3tm8m69mMDhTn850nV6MNVIaQEb2_PLnKzvCe_nW-_jf5bfBJWnTuJSdbvRDPQtLsPDP06WwjtMHOZzYk6vVU7pmulfgVgM8pU-tHGfTCunRYE_4lDw6Ul0ZrPhKTykfGS9WQ6RWBxLdGQjV0-UtAaK7crxfdfc9lSmM9XoesIFcE4SaFlBGfZxSUYiaLI5L6NcbMhZ9I7p9TpFs3xMC0saQU2boowOo7jLLaJjks1oLdMyKfryCl6SVtXdydxw" },
    { name: "JAWA BARAT", icon: "home", culture: "Keraton Kasepuhan", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCquqdWjQH3G561oXrlsCM-ZccuOyaIx9KJeRnqTvZij30WPGCwPHlIxhwjjbete0g2Gtnt9Fg7BdvpDScTUgFuks5BsptbpfEKVlcr_qJw0kB1u2F26irRC5tDC0Bx5B7t4n9R7BIy1gQ1FjvJagdXcFwcDE8t-YgUoS3jzCO0fPp0cD3q685BNWo6FCUWKaiD6TJGSAOmCrZKOd8jHT5SA-b72Jn4USH_cvGvnFJ33esaBy7zXZjnHP4GEMDzFdCAMIqzOdW2s4U" },
    { name: "DI YOGYAKARTA", icon: "home", culture: "Bangsal Kencono", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCXdhZCpj4coFWb7xbP_nYE744C5UhjVaLQyPmbQ2ix-JkIZvrGWhXm3azrES0nsKj3ypCQyhco9IE05CnrCtlfJ-wIoCx-L6ayFvi1kB4jBm8Lm6J0WD3m_qw-W6Zcr9KBmxMMS6XSq8xJnyZTbaV8b72zgQb742v6YfTuSk70uPWKcy4_s-EpGbI30sorLjUrbBKGxfPQn0fgYpt_WNmayJ8c29ZpFFuCHuspVMNEqua25sEXKQeUfiMzRSy1k4o9HOjnG5yDeOE" },
    { name: "JAWA TIMUR", icon: "home", culture: "Joglo Situbondo", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBHcaRoCMXOX-zO2i9w4EIImqrRybilKGo6-rR3pgLUwrfy5VEMap1sah-5rYTtfiXm2cCCCFK5Bd2tzXAdPeSkHgPQJuPHd1Wut4RroVNW7CcuvC9VA0EgfgChwVdOWwnhgnEDV7fbasR2XZjHPt51M6r-8O6NmSTeLxS6gt_97sh96ZdNTSZh9IAlXTtzGbu9XyuecTF27okwKsqne5Ek_J6xuucTX1oS58JeTe0-3LeQULpMN0rqRMAq-FW-ThhQSgYdiVesnYM" },
];

export function Explore() {
    return (
        <div className="bg-background-light dark:bg-background-dark min-h-screen flex flex-col font-display text-primary dark:text-white transition-colors duration-200">
            <AppHeader />
            <main className="flex-grow flex flex-col">
                {/* Hero Section */}
                <section className="w-full px-4 md:px-8 py-10 md:py-16 max-w-[1280px] mx-auto">
                    <div className="flex flex-col md:flex-row justify-between items-end gap-6">
                        <div className="max-w-2xl">
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-terracotta/10 text-terracotta text-xs font-bold uppercase tracking-wider mb-4 border border-terracotta/20">
                                <span className="material-symbols-outlined text-[16px]">flag</span>
                                Warisan Nusantara
                            </div>
                            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-primary dark:text-white tracking-tight leading-[1.1] mb-4">
                                Jelajahi Kekayaan <br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-terracotta to-orange-400">Budaya Indonesia</span>
                            </h1>
                            <p className="text-lg text-neutral-500 dark:text-neutral-400 max-w-lg leading-relaxed">
                                Temukan keunikan 38 provinsi di seluruh nusantara. Dari Sabang sampai Merauke, kenali rumah adat dan identitas bangsa.
                            </p>
                        </div>
                        <div className="hidden md:flex gap-4">
                            <div className="text-right">
                                <p className="text-3xl font-bold text-primary dark:text-white">38</p>
                                <p className="text-sm text-neutral-500">Provinsi</p>
                            </div>
                            <div className="w-px bg-neutral-200 dark:bg-neutral-800 h-12"></div>
                            <div className="text-right">
                                <p className="text-3xl font-bold text-primary dark:text-white">1.3K+</p>
                                <p className="text-sm text-neutral-500">Suku Bangsa</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Sticky Filters */}
                <div className="sticky top-20 z-40 bg-background-light dark:bg-background-dark py-4 border-b border-neutral-200 dark:border-neutral-800 shadow-sm transition-all duration-300">
                    <div className="max-w-[1280px] mx-auto px-4 md:px-8 overflow-x-auto hide-scrollbar">
                        <div className="flex gap-3 min-w-max">
                            {['Semua', 'Sumatera', 'Jawa', 'Kalimantan', 'Sulawesi', 'Bali & Nusa Tenggara', 'Maluku', 'Papua'].map((filter, index) => (
                                <button key={filter} className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all hover:-translate-y-0.5 ${index === 0 ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-neutral-600 dark:text-neutral-300 hover:border-terracotta hover:text-terracotta'}`}>
                                    {filter}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Directory Content */}
                <div className="w-full max-w-[1280px] mx-auto px-4 md:px-8 pb-20 space-y-16 mt-8">
                    {/* Sumatera Section */}
                    <section>
                        <div className="flex items-center gap-4 mb-8">
                            <div className="size-10 rounded-full bg-teal-100 text-teal-700 dark:bg-teal-900/30 dark:text-teal-400 flex items-center justify-center">
                                <span className="material-symbols-outlined">landscape</span>
                            </div>
                            <div>
                                <h2 className="text-2xl font-bold text-primary dark:text-white">Sumatera</h2>
                                <p className="text-sm text-neutral-500">10 Provinsi</p>
                            </div>
                            <div className="h-px bg-neutral-200 dark:bg-neutral-800 flex-1 ml-4"></div>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                            {sumateraProvinces.map((prov) => (
                                <ProvinceCard key={prov.name} {...prov} />
                            ))}
                        </div>
                    </section>

                    {/* Jawa Section */}
                    <section>
                        <div className="flex items-center gap-4 mb-8">
                            <div className="size-10 rounded-full bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400 flex items-center justify-center">
                                <span className="material-symbols-outlined">volcano</span>
                            </div>
                            <div>
                                <h2 className="text-2xl font-bold text-primary dark:text-white">Jawa</h2>
                                <p className="text-sm text-neutral-500">6 Provinsi</p>
                            </div>
                            <div className="h-px bg-neutral-200 dark:bg-neutral-800 flex-1 ml-4"></div>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                            {jawaProvinces.map((prov) => (
                                <ProvinceCard key={prov.name} {...prov} />
                            ))}
                        </div>
                    </section>
                </div>
            </main>
        </div>
    );
}

function ProvinceCard({ name, culture, image }: { name: string, culture: string, image: string, icon?: string }) {
    return (
        <div className="group bg-white dark:bg-neutral-800 rounded-2xl p-3 border border-neutral-100 dark:border-neutral-700/50 shadow-sm hover:shadow-xl hover:shadow-neutral-200/50 dark:hover:shadow-black/30 transition-all duration-300 hover:-translate-y-1 cursor-pointer">
            <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden mb-4 bg-neutral-200">
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity z-10"></div>
                <img alt={name} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700" src={image} />
                <div className="absolute bottom-3 right-3 z-20 opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-2 group-hover:translate-y-0 duration-300">
                    <div className="bg-white/90 backdrop-blur text-primary p-2 rounded-full shadow-lg">
                        <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
                    </div>
                </div>
            </div>
            <div className="px-1 pb-2">
                <h3 className="text-lg font-bold text-primary dark:text-white mb-1 group-hover:text-terracotta transition-colors">{name}</h3>
                <div className="flex items-center gap-1.5 text-terracotta">
                    <span className="material-symbols-outlined text-[16px] filled">home</span>
                    <p className="text-sm font-medium">{culture}</p>
                </div>
            </div>
        </div>
    )
}
