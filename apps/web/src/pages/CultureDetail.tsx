import { Link } from "react-router-dom";

export function CultureDetail() {
    return (
        <div className="bg-background-light dark:bg-background-dark text-primary dark:text-white font-display min-h-screen flex flex-col">
            {/* Detailed Header */}
            <header className="sticky top-0 z-50 w-full border-b border-[#ededed] bg-white/80 dark:bg-background-dark/80 backdrop-blur-md px-6 lg:px-10 py-4">
                <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-6">
                    <div className="flex items-center gap-4">
                        <Link to="/province/sulawesi-selatan" className="flex size-8 items-center justify-center rounded bg-primary text-white">
                            <span className="material-symbols-outlined !text-xl">temple_buddhist</span>
                        </Link>
                        <h1 className="hidden text-lg font-bold tracking-tight text-primary dark:text-white sm:block">
                            SIBI <span className="font-normal text-neutral-500">| South Sulawesi</span>
                        </h1>
                    </div>
                    <nav className="hidden md:flex items-center gap-8">
                        <Link to="/dashboard" className="text-sm font-semibold text-primary dark:text-white hover:text-neutral-600 transition-colors">Home</Link>
                        <Link to="/explore" className="text-sm font-medium text-neutral-500 hover:text-primary dark:hover:text-white transition-colors">Provinces</Link>
                        <a href="#" className="text-sm font-medium text-neutral-500 hover:text-primary dark:hover:text-white transition-colors">Heritage</a>
                        <a href="#" className="text-sm font-medium text-neutral-500 hover:text-primary dark:hover:text-white transition-colors">About Us</a>
                    </nav>
                    <div className="flex items-center gap-4">
                        <div className="hidden sm:flex items-center rounded-lg bg-[#ededed] dark:bg-neutral-800 px-3 py-2 transition-all focus-within:ring-2 focus-within:ring-primary/20">
                            <span className="material-symbols-outlined text-neutral-500 text-[20px]">search</span>
                            <input className="ml-2 w-32 bg-transparent text-sm text-primary dark:text-white placeholder:text-neutral-500 focus:outline-none" placeholder="Search..." />
                        </div>
                        <button className="flex items-center justify-center rounded-lg bg-primary px-4 py-2 text-sm font-bold text-white transition-transform active:scale-95">
                            Login
                        </button>
                    </div>
                </div>
            </header>

            <main className="flex-grow w-full max-w-[1280px] mx-auto px-6 lg:px-10 py-8">
                <nav className="mb-6 flex flex-wrap items-center gap-2 text-sm text-neutral-500">
                    <Link to="/dashboard" className="hover:text-primary dark:hover:text-white transition-colors">Home</Link>
                    <span className="material-symbols-outlined text-[16px]">chevron_right</span>
                    <Link to="/province/sulawesi-selatan" className="hover:text-primary dark:hover:text-white transition-colors">South Sulawesi</Link>
                    <span className="material-symbols-outlined text-[16px]">chevron_right</span>
                    <span className="hover:text-primary dark:hover:text-white transition-colors cursor-pointer">Architecture</span>
                    <span className="material-symbols-outlined text-[16px]">chevron_right</span>
                    <span className="font-semibold text-primary dark:text-white">Tongkonan</span>
                </nav>

                {/* Hero Section */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
                    <div className="lg:col-span-8 flex flex-col gap-4">
                        <div className="group relative w-full overflow-hidden rounded-xl bg-neutral-200 aspect-[16/9] shadow-sm">
                            <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDcWLDhRhCshJ0rLJR4BqmB2qsFB9r2Avs9shLTTLN7NF9kZ8PQbeej8eZO-pcNJMiMTz0rEmvlHiAh3ujAMnaQiv7ndSE-RUej0QiswPp4jYx8g5b1l2oujupAu75KV_2d5GEEY0crxEfqBqULGhEeQX2UGraMHjTvy2QYsYY7243ryHEr0trOBIg8oSfpPO3C4VLn0eg8Z79aJ-NUL2RztKnqxvs4vv8RmdXPNrm5UuSxmkwdOucR07ZsNm4IYk4oTBkAezhYHiE')" }}></div>
                            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-6">
                                <span className="inline-flex items-center gap-1 rounded bg-white/20 px-2 py-1 text-xs font-medium text-white backdrop-blur-md border border-white/10">
                                    <span className="material-symbols-outlined text-[14px]">photo_camera</span>
                                    Exterior View
                                </span>
                            </div>
                        </div>
                    </div>
                    <div className="lg:col-span-4 flex flex-col gap-4 h-full">
                        <div className="grid grid-cols-2 lg:grid-cols-1 gap-4 flex-1">
                            <div className="relative w-full h-full min-h-[140px] overflow-hidden rounded-lg bg-neutral-100 cursor-pointer group">
                                <div className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCc5oA1-G0ca-cMNQgW7v6VT2jt0fIem3aJU4PjJPs-b5OCLrr29-aDS_JJm27z3Yn3r_Fk6wJcZ16uvDYR_EyuW0AthIdEyOxoT5JXnwho1TJodvR8MW4IRs2U0xYWOe0_jQ_96-4vKzuGTsUHyOeYuylUFQEqQLzqqM5im9VdHT5TjVd-8mIphyRFvranfgY6RAs_XCcU8Gz5NJmgfZMXq6OHwpo2PJYOELIBqYwA2pQt36NQr6oLUzbmCxWTFdk1mM3N4epNS2Q')" }}></div>
                            </div>
                            <div className="relative w-full h-full min-h-[140px] overflow-hidden rounded-lg bg-neutral-100 cursor-pointer group">
                                <div className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCB1AuOrTho4jHoaYRkKJ4rJngA0gafRHZfxkjetyGq0eMQ7vV-hDjrVXXCm59Hm7f5h6fOJFWPhR3_EX4kbv5Ti0k6CiER_TNgYWBQc0fu7RKD7dOwonbwLTBZgWsADZfzH8-hi4DfXsbmDz2_-W0dDDMNdWno5P-BQ_ebNIfz-cecK_0Jl_dCPKkZhr-7solKy-NM8U1TfqYOMQh7bCqIixV6Ky57EkdBSrEjXBq0sfF1ARH21thLc32hr_1uEVU12KYTFntwgYw')" }}></div>
                            </div>
                        </div>
                        <div className="bg-primary text-white p-6 rounded-xl flex flex-col justify-center relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-4 opacity-10">
                                <span className="material-symbols-outlined text-[100px] leading-none">gavel</span>
                            </div>
                            <p className="text-xs font-bold uppercase tracking-wider text-white/60 mb-2">Did You Know?</p>
                            <p className="text-lg font-medium leading-relaxed">Tongkonan houses are always built facing <span className="text-[#FFD700]">North</span>, regarded as the source of life.</p>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                    <div className="lg:col-span-7 flex flex-col gap-8">
                        <header>
                            <div className="flex items-center gap-3 mb-2">
                                <span className="material-symbols-outlined text-4xl text-primary dark:text-white">home_work</span>
                                <h1 className="text-4xl md:text-5xl font-black tracking-tight text-primary dark:text-white uppercase">Tongkonan</h1>
                            </div>
                            <p className="text-xl text-neutral-500 dark:text-neutral-400 font-medium">Traditional Ancestral House of the Torajan People</p>
                        </header>
                        <div className="prose prose-lg text-neutral-700 dark:text-neutral-300 max-w-none">
                            <p>
                                The <strong>Tongkonan</strong> is more than just a dwelling; it is the spiritual center of the Torajan people's social life. Derived from the word <em>'tongkon'</em>, meaning 'to sit together', these imposing structures serve as the communal gathering place for family clans.
                            </p>
                            <p className="mt-4">
                                Distinguished by its dramatic, boat-shaped roof that sweeps upward at both ends, the architecture reflects the Torajan creation myth that their ancestors arrived from the north by boat. The construction is entirely purely organic, utilizing strong wood and layered bamboo without a single metal nail.
                            </p>
                            <p className="mt-4">
                                The walls are adorned with intricate red, black, and yellow carvings called <em>Pa'ssura</em>, each motif telling a story of social status, prosperity, and spiritual beliefs.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-4">
                            <SpecCard icon="forest" label="Material" value="Uru Wood & Bamboo" />
                            <SpecCard icon="foundation" label="Structure" value="Stilt Construction" />
                            <SpecCard icon="pin_drop" label="Location" value="Tana Toraja" />
                        </div>
                    </div>

                    <div className="lg:col-span-5">
                        <div className="bg-neutral-50 dark:bg-neutral-900 rounded-2xl p-8 border border-neutral-100 dark:border-neutral-800 relative overflow-hidden h-full">
                            <div className="relative z-10 flex flex-col gap-6">
                                <div className="flex items-center justify-between border-b border-neutral-200 dark:border-neutral-700 pb-4">
                                    <h2 className="text-xl font-bold text-primary dark:text-white">Filosofi & Makna</h2>
                                    <span className="material-symbols-outlined text-neutral-400">psychology</span>
                                </div>
                                <ul className="flex flex-col gap-4">
                                    <PhilosophyItem title="The Family Nexus" desc="The house represents the mother, while the rice barn (Alang) facing it represents the father. It is the physical embodiment of the family's lineage and unity." icon="groups" />
                                    <PhilosophyItem title="Vertical Cosmology" desc="Divided into three levels: the roof (world of gods), the living area (world of humans), and the space beneath the floor (world of animals/underworld)." icon="vertical_align_top" />
                                    <PhilosophyItem title="Buffalo Horns" desc="Horns stacked on the front pole (Tulak Somba) symbolize the family's wealth, social status, and the number of ceremonies hosted." icon="stars" />
                                </ul>
                                <div className="mt-4 pt-6 border-t border-neutral-200 dark:border-neutral-700">
                                    <h3 className="font-bold text-sm text-neutral-500 mb-3 uppercase tracking-wider">Colors of Pa'ssura</h3>
                                    <div className="flex gap-4">
                                        <ColorDot color="bg-red-600" label="Life/Blood" />
                                        <ColorDot color="bg-yellow-400" label="Blessing" />
                                        <ColorDot color="bg-black" label="Death" />
                                        <ColorDot color="bg-white" label="Purity" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Similar Heritage Section (Bottom) */}
                <div className="mt-16 border-t border-neutral-200 dark:border-neutral-800 pt-10">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-2xl font-bold text-primary dark:text-white">Explore Nearby Heritage</h2>
                        <a className="flex items-center gap-1 text-sm font-semibold text-primary hover:underline" href="#">
                            View All
                            <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                        </a>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                        <NearbyCard title="Londa Burial Caves" location="North Toraja • 12km away" image="https://lh3.googleusercontent.com/aida-public/AB6AXuDULPORx6TNuDwDwGy6Jzfa-fK77DGEeuNRTs0594KwU2oMa8e4NLFB3aFv_5uxkhv8W8UY8LR-lhWVEs7uP3T4wl1z4fQCiQdYYJmZRHHIKW0RJ2L_680ZJIMb6NWnnRY8smXvuQYJ_4ndE6hgpWQcn6xrl6b_d5TwGbni1y48yz5CGl7T3_pkTj-WfV6MjHlRSQRrcA69ZSLUJ3PdVZXAHGIqeQLuqdS1VCOCReggKxUx9LEXEZhVYILOYYeZMaMz-QSAQgUQKWg" />
                        <NearbyCard title="Ke'te Kesu" location="Tana Toraja • 5km away" image="https://lh3.googleusercontent.com/aida-public/AB6AXuBKBsab-jaoSTnNSDGSXhrpy20UhclAY7Lyr-YCrhZKvn-VpN1z41WaChv0LKXcUGKSmJvAgflEn6z3MjPmeBGbMTqvwNSM3SjCKBnqn0zVdd1Y0WMnBFj2uYKM-5kf84Rv2bMxORTR1r9ksDC7meHW1k8rgUXB1emyWFkVB8Sp63NXIwK4QorQkos3ZGqrH1dt_RaDZ1ieM5RIlCL7iaainajFplOH56UPrEYUWfepIkf473LAzSFDr7PB7Gna4J7R9FtP6LXpU4M" />
                        <NearbyCard title="Kambira Baby Graves" location="Tana Toraja • 18km away" image="https://lh3.googleusercontent.com/aida-public/AB6AXuCjHsmQtvurQz8hQ9O2D8tbUT_wxkub6GdobBd4dcjNNChpVTruJntun54dcsg-Oa3ZFa65erfDCMrtpvkVLjVEcSZI8dh36Mh90Fe-xD4LuZHYKzPUShQlBtboEZ99xP54r8aB3iLIxFbQunhzsH10-rBhx-pYkxXdNTMIdVlMSaFxGB-rVWkygAB_nalE8mqDJgxPrEG1QI7TIBNRX3IvSGtwW6F5CY3yi2EjOuuAX52tOkz9zN5D6Lw3Z_1E24DsQnr0o-CFaCU" />
                        <NearbyCard title="Jesus Buntu Burake" location="Makale • 8km away" image="https://lh3.googleusercontent.com/aida-public/AB6AXuBnvHpNp2R4nt4i0CrcLrjJD9hCeA3n5RsVjrCGCiSojsSG-xHTa3ztY8fgQMFQyAYZ4YkrZuuJbhW7HhRxRkqR1YvRVt64e1Om83LiFXqiz6OPaKYf70J3DjPnjtYKu6Kv5U0k3AZJjfzmzdCZa03hFG69A2WgN-4UGh8oEjdjAwU_9ies1GaYbT-kpHtHWAEXg0-C0lNXFOJ5s8RxnCIsFMGtO47qm_OjlHEVWSbCKWcLKNI77JVOQCSp40afn8Pbxj0L1O5JfY4" />
                    </div>
                </div>
            </main>

            <footer className="mt-auto border-t border-neutral-200 bg-white dark:bg-neutral-900 dark:border-neutral-800 py-10 px-6 lg:px-10">
                <div className="mx-auto max-w-[1280px] flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="flex items-center gap-3">
                        <div className="size-6 bg-primary rounded-sm flex items-center justify-center text-white">
                            <span className="material-symbols-outlined text-xs">temple_buddhist</span>
                        </div>
                        <span className="text-sm font-bold text-primary dark:text-white">SIBI Project</span>
                    </div>
                    <div className="text-sm text-neutral-500 text-center md:text-right">
                        <p>© 2024 Sistem Informasi Budaya Indonesia. Preserving Heritage.</p>
                    </div>
                </div>
            </footer>
        </div>
    );
}

function SpecCard({ icon, label, value }: { icon: string, label: string, value: string }) {
    return (
        <div className="flex flex-col gap-3 p-4 rounded-xl border border-neutral-200 dark:border-neutral-800 hover:border-primary/20 hover:bg-neutral-50 dark:hover:bg-neutral-800/50 transition-colors group">
            <div className="size-10 rounded-full bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center text-primary dark:text-white group-hover:bg-primary group-hover:text-white transition-colors">
                <span className="material-symbols-outlined">{icon}</span>
            </div>
            <div>
                <p className="text-xs font-bold text-neutral-500 uppercase tracking-wide">{label}</p>
                <p className="text-base font-bold text-primary dark:text-white">{value}</p>
            </div>
        </div>
    )
}

function PhilosophyItem({ title, desc, icon }: { title: string, desc: string, icon: string }) {
    return (
        <li className="flex gap-4 items-start">
            <div className="mt-1 flex-shrink-0 size-6 rounded-full bg-primary/10 text-primary dark:text-white flex items-center justify-center">
                <span className="material-symbols-outlined text-[14px]">{icon}</span>
            </div>
            <div>
                <h3 className="font-bold text-primary dark:text-white">{title}</h3>
                <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-1 leading-relaxed">{desc}</p>
            </div>
        </li>
    )
}

function ColorDot({ color, label }: { color: string, label: string }) {
    return (
        <div className="flex items-center gap-2">
            <div className={`size-4 rounded-full ${color} shadow-sm border border-neutral-200`}></div>
            <span className="text-xs font-medium text-neutral-600 dark:text-neutral-400">{label}</span>
        </div>
    )
}

function NearbyCard({ title, location, image }: { title: string, location: string, image: string }) {
    return (
        <a className="group flex flex-col gap-3" href="#">
            <div className="overflow-hidden rounded-lg aspect-[4/3] bg-neutral-100 relative">
                <div className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105" style={{ backgroundImage: `url('${image}')` }}></div>
            </div>
            <div>
                <h3 className="font-bold text-primary dark:text-white group-hover:text-primary/70 transition-colors">{title}</h3>
                <p className="text-xs text-neutral-500">{location}</p>
            </div>
        </a>
    )
}
