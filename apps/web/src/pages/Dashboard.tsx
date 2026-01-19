import { Link } from "react-router-dom";
import { AppHeader } from "../components/layout/AppHeader";

export function Dashboard() {
    return (
        <div className="bg-background-light dark:bg-background-dark min-h-screen flex flex-col font-display text-primary dark:text-white transition-colors duration-200">
            <AppHeader />
            <main className="flex-grow">
                <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
                    {/* Greeting Section */}
                    <section className="mb-10">
                        <div className="flex flex-col gap-1">
                            <p className="text-sm font-medium uppercase tracking-wider text-neutral-500 dark:text-neutral-400">Dashboard</p>
                            <h1 className="text-4xl font-black tracking-tight text-primary dark:text-white sm:text-5xl">Selamat Datang!</h1>
                        </div>
                    </section>

                    {/* Featured Card (Provinsi Hari Ini) */}
                    <section className="mb-12">
                        <div className="group relative overflow-hidden rounded-2xl bg-white dark:bg-[#232323] shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-none border border-neutral-100 dark:border-neutral-800 transition-all hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)]">
                            <div className="grid lg:grid-cols-12 gap-0">
                                {/* Image Side */}
                                <div className="lg:col-span-7 relative h-64 lg:h-auto overflow-hidden">
                                    <div className="absolute inset-0 bg-neutral-200 dark:bg-neutral-800">
                                        <img alt="Traditional Tongkonan houses" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCbmoC1S7Uuv9vMq_vhFnQrcHf2jeyX4F8azJNhEv5u25SlSkSn3wYE1BCvYbD3MKOMC288rj1RzKZ7WEWIiJb-tWErguWf3_geJ3LiOE8sc5iGPIRCc0wCBUK4D8xhRW76vlDIeUmJVMV4U1COuhv-aBMbcIs6imLf-gn1AAMLVjJ7VRKNEh_YKS-a5JJsdrarU1HkfzU_GCl1KIq18TtxhK4GAbhkELuWclgvBLYIgA96CZ52sERTxXKbganYGsK2cbeArXiz_Go" />
                                    </div>
                                    <div className="absolute top-4 left-4">
                                        <span className="inline-flex items-center rounded-full bg-white/90 dark:bg-black/80 px-3 py-1 text-xs font-bold uppercase tracking-wide text-primary dark:text-white backdrop-blur-md shadow-sm">
                                            Provinsi Hari Ini
                                        </span>
                                    </div>
                                </div>
                                {/* Content Side */}
                                <div className="lg:col-span-5 flex flex-col justify-center p-8 lg:p-12">
                                    <div className="flex items-center gap-2 mb-4">
                                        <span className="h-px w-8 bg-primary dark:bg-white"></span>
                                        <span className="text-xs font-bold uppercase tracking-widest text-neutral-500 dark:text-neutral-400">Warisan Budaya</span>
                                    </div>
                                    <h2 className="mb-4 text-3xl font-bold leading-tight tracking-tight text-primary dark:text-white">Sulawesi Selatan</h2>
                                    <div className="mb-8 space-y-3">
                                        <div className="flex items-start gap-3">
                                            <div className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-neutral-100 dark:bg-neutral-800">
                                                <span className="material-symbols-outlined text-[14px] text-primary dark:text-white">home</span>
                                            </div>
                                            <p className="text-neutral-600 dark:text-neutral-300">Rumah Tongkonan yang ikonik</p>
                                        </div>
                                        <div className="flex items-start gap-3">
                                            <div className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-neutral-100 dark:bg-neutral-800">
                                                <span className="material-symbols-outlined text-[14px] text-primary dark:text-white">styler</span>
                                            </div>
                                            <p className="text-neutral-600 dark:text-neutral-300">Baju Bodo warna-warni</p>
                                        </div>
                                    </div>
                                    <Link to="/province/sulawesi-selatan" className="inline-flex w-fit items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-bold text-white transition-transform hover:-translate-y-0.5 active:translate-y-0 dark:bg-white dark:text-primary shadow-lg shadow-primary/20 dark:shadow-white/10">
                                        <span>Lihat Detail</span>
                                        <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Navigation Grid */}
                    <section className="mb-12">
                        <div className="grid gap-6 md:grid-cols-2">
                            {/* Peta Interaktif Card */}
                            <Link to="/map" className="group relative block overflow-hidden rounded-2xl bg-white dark:bg-[#232323] shadow-sm border border-neutral-100 dark:border-neutral-800 transition-all hover:shadow-md">
                                <div className="aspect-[16/9] w-full bg-neutral-100 dark:bg-neutral-800 relative overflow-hidden">
                                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-neutral-200 to-neutral-100 dark:from-neutral-700 dark:to-neutral-800 opacity-50"></div>
                                    <div className="absolute inset-0 flex items-center justify-center opacity-30 group-hover:scale-110 transition-transform duration-500">
                                        <span className="material-symbols-outlined text-[120px] text-neutral-400 dark:text-neutral-500">public</span>
                                    </div>
                                    <div className="absolute inset-0 opacity-20 mix-blend-overlay" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDzABRZT39mWKdzETIdjDHjU_8hhLT_cNxxnFt_iBlC6D-6iD_vbs2DDCCVch8Np0WSCiFMvxYKWGlTY50wds3cy2pB77Fucm1HF_hThYFynceaGAjPKD9AO-uyY732vByIQvZMojWOUqe6_-yLVfn1A4Kb6btY4do8nAPDq_EZTp3V0BX1n-GMCjDvBPD5iuJp7AcOws4_FjbSpE29NoeVfsWU3bzuRxS38p2YOI54ZowGqJnyf1TEEHoOm90PjPInB2CcNYmxde0')", backgroundSize: "cover", backgroundPosition: "center" }}></div>
                                </div>
                                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-white via-white to-transparent dark:from-[#232323] dark:via-[#232323] pt-12">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <h3 className="text-xl font-bold text-primary dark:text-white group-hover:text-neutral-700 dark:group-hover:text-neutral-300 transition-colors">PETA INTERAKTIF</h3>
                                            <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1">Jelajahi budaya melalui peta visual</p>
                                        </div>
                                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-neutral-100 dark:bg-neutral-700 group-hover:bg-primary group-hover:text-white dark:group-hover:bg-white dark:group-hover:text-primary transition-all">
                                            <span className="material-symbols-outlined text-[20px]">map</span>
                                        </div>
                                    </div>
                                </div>
                            </Link>

                            {/* Daftar Provinsi Card */}
                            <Link to="/explore" className="group relative block overflow-hidden rounded-2xl bg-white dark:bg-[#232323] shadow-sm border border-neutral-100 dark:border-neutral-800 transition-all hover:shadow-md">
                                <div className="aspect-[16/9] w-full bg-neutral-100 dark:bg-neutral-800 relative overflow-hidden">
                                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-neutral-200 to-neutral-100 dark:from-neutral-700 dark:to-neutral-800 opacity-50"></div>
                                    <div className="absolute inset-0 grid grid-cols-4 gap-2 p-8 opacity-20 group-hover:scale-105 transition-transform duration-500 rotate-3">
                                        <div className="rounded bg-current text-neutral-400 dark:text-neutral-500"></div>
                                        <div className="rounded bg-current text-neutral-400 dark:text-neutral-500 col-span-2"></div>
                                        <div className="rounded bg-current text-neutral-400 dark:text-neutral-500"></div>
                                        <div className="rounded bg-current text-neutral-400 dark:text-neutral-500 col-span-2"></div>
                                        <div className="rounded bg-current text-neutral-400 dark:text-neutral-500"></div>
                                        <div className="rounded bg-current text-neutral-400 dark:text-neutral-500"></div>
                                    </div>
                                </div>
                                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-white via-white to-transparent dark:from-[#232323] dark:via-[#232323] pt-12">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <h3 className="text-xl font-bold text-primary dark:text-white group-hover:text-neutral-700 dark:group-hover:text-neutral-300 transition-colors">DAFTAR PROVINSI</h3>
                                            <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1">Telusuri warisan dari 38 provinsi</p>
                                        </div>
                                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-neutral-100 dark:bg-neutral-700 group-hover:bg-primary group-hover:text-white dark:group-hover:bg-white dark:group-hover:text-primary transition-all">
                                            <span className="material-symbols-outlined text-[20px]">list_alt</span>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        </div>
                    </section>

                    {/* Island Pills (Filter) */}
                    <section className="pb-12">
                        <div className="mb-4 flex items-center justify-between">
                            <h3 className="text-sm font-bold uppercase tracking-wider text-neutral-400 dark:text-neutral-500">Jelajah Pulau</h3>
                        </div>
                        <div className="relative group/scroll">
                            <div className="flex overflow-x-auto gap-3 pb-4 hide-scrollbar snap-x">
                                {['Semua', 'Sumatera', 'Jawa', 'Bali & Nusa Tenggara', 'Kalimantan', 'Sulawesi', 'Maluku', 'Papua'].map((island, index) => (
                                    <button key={island} className={`snap-start shrink-0 rounded-full px-6 py-2.5 text-sm font-bold transition-all ${index === 0 ? 'bg-primary text-white shadow-md dark:bg-white dark:text-primary ring-2 ring-primary dark:ring-white ring-offset-2 ring-offset-background-light dark:ring-offset-background-dark' : 'bg-white text-neutral-600 shadow-sm border border-neutral-200 hover:bg-neutral-50 hover:border-neutral-300 dark:bg-neutral-800 dark:border-neutral-700 dark:text-neutral-300 dark:hover:bg-neutral-700'}`}>
                                        {island}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </section>
                </div>
            </main>
        </div>
    );
}
