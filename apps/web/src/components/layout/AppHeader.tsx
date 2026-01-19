import { Link } from "react-router-dom";

export function AppHeader() {
    return (
        <header className="sticky top-0 z-50 w-full border-b border-neutral-200 dark:border-neutral-800 bg-white/95 dark:bg-[#232323]/95 backdrop-blur-sm">
            <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
                {/* Logo Section */}
                <div className="flex items-center gap-4">
                    <Link to="/" className="flex items-center gap-3 group">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-white dark:bg-white dark:text-primary transition-transform group-hover:scale-105">
                            <span className="material-symbols-outlined text-[24px]">temple_hindu</span>
                        </div>
                        <span className="text-xl font-extrabold tracking-tight text-primary dark:text-white">SIBI</span>
                    </Link>
                </div>

                {/* Search Bar (Desktop) */}
                <div className="hidden md:flex flex-1 max-w-md mx-8">
                    <label className="relative w-full group">
                        <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-neutral-400 group-focus-within:text-primary dark:group-focus-within:text-white transition-colors">
                            <span className="material-symbols-outlined text-[20px]">search</span>
                        </span>
                        <input
                            className="w-full rounded-full border-transparent bg-neutral-100 dark:bg-neutral-800 py-2.5 pl-10 pr-4 text-sm font-medium placeholder-neutral-500 focus:border-neutral-300 focus:bg-white focus:ring-0 dark:focus:bg-black/20 dark:focus:border-neutral-700 transition-all shadow-sm outline-none"
                            placeholder="Cari provinsi..."
                            type="text"
                        />
                    </label>
                </div>

                {/* Right Icons */}
                <div className="flex items-center gap-3">
                    <button aria-label="Quiz" className="flex h-10 w-10 items-center justify-center rounded-full text-neutral-600 hover:bg-neutral-100 hover:text-primary dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-white transition-colors cursor-pointer">
                        <span className="material-symbols-outlined text-[24px]">quiz</span>
                    </button>
                    <button aria-label="Favorites" className="flex h-10 w-10 items-center justify-center rounded-full text-neutral-600 hover:bg-neutral-100 hover:text-primary dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-white transition-colors cursor-pointer">
                        <span className="material-symbols-outlined text-[24px]">favorite</span>
                    </button>
                    <div className="ml-2 h-8 w-[1px] bg-neutral-200 dark:bg-neutral-800"></div>
                    <button aria-label="Profile" className="ml-2 flex h-10 w-10 overflow-hidden rounded-full border-2 border-transparent hover:border-neutral-200 dark:hover:border-neutral-700 transition-colors cursor-pointer">
                        <div
                            className="h-full w-full bg-cover bg-center"
                            style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBFTH5tblxGDJDBohxSU8AA1ZbewWhwoBW3k6eEB9ugMJuKw4PKBJfEncwR1CcZsLZPj5oUHRY0BSFP5XNQr4WjOBgKG5uSNg6Fh2EKAYttcuLgXpmPK-RNbHBLKvESt4vOWFPgWllCfYc1TJi9qzRS7oDKxH_SxhJR1niRQxawqAiTdhP1RuzViLP0GEkWS7ACSHUI3KZVqXbOEWdS0bat-E2CtqK4Fs6LAVo0aBEjFNKTVKuZ2eybIdqTZGDWc6fOeO-murTETt8')" }}
                        ></div>
                    </button>
                </div>
            </div>
        </header>
    );
}
