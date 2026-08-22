import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../features/auth/hooks/useAuth.js";

export const DashboardLayout = ({ children }) => {
    const { handlelogout, user } = useAuth();
    const location = useLocation();

    return (
        <div className="bg-background text-on-background antialiased min-h-screen flex">
            {/* SideNavBar */}
            <nav className="h-screen w-64 fixed left-0 top-0 flex flex-col bg-background dark:bg-background border-r border-surface-variant dark:border-surface-variant py-6 z-40 hidden md:flex font-body-md text-body-md">
                <div className="px-6 mb-8 flex flex-col items-start gap-2">
                    <span className="material-symbols-outlined text-4xl text-brand-red fill">psychology</span>
                    <div>
                        <h1 className="font-headline-sm text-headline-sm font-bold text-primary dark:text-primary">Interview AI</h1>
                        <p className="text-on-surface-variant text-sm uppercase tracking-widest font-semibold mt-1">Recruitment Suite</p>
                    </div>
                </div>
                
                <ul className="flex flex-col w-full px-4 gap-1 flex-grow">
                    <li>
                        <Link to="/" className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors duration-200 ${location.pathname === '/' ? 'text-primary font-bold border-r-2 border-brand-red bg-surface-container-high/50' : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high'}`}>
                            <span className={`material-symbols-outlined ${location.pathname === '/' ? 'fill' : ''}`}>psychology</span>
                            Evaluate
                        </Link>
                    </li>
                    <li>
                        <Link to="/reports" className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors duration-200 ${location.pathname.startsWith('/reports') || location.pathname.startsWith('/interview') ? 'text-primary font-bold border-r-2 border-brand-red bg-surface-container-high/50' : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high'}`}>
                            <span className={`material-symbols-outlined ${location.pathname.startsWith('/reports') || location.pathname.startsWith('/interview') ? 'fill' : ''}`}>analytics</span>
                            Reports
                        </Link>
                    </li>
                </ul>

                <div className="px-6 mt-auto">
                    <div className="flex flex-col gap-4">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-surface-container-highest overflow-hidden border border-surface-variant flex items-center justify-center">
                                <span className="material-symbols-outlined text-on-surface-variant">person</span>
                            </div>
                            <div>
                                <p className="font-body-md font-semibold text-on-surface">{user?.username || 'User'}</p>
                            </div>
                        </div>
                        <button
                            onClick={handlelogout}
                            className="flex items-center gap-2 text-brand-red hover:bg-brand-red/10 transition-colors text-sm font-semibold px-4 py-2 border border-brand-red rounded-md justify-center w-full"
                        >
                            <span className="material-symbols-outlined text-sm">logout</span>
                            Logout
                        </button>
                    </div>
                </div>
            </nav>

            {/* Main Content Wrapper */}
            <div className="flex-1 md:ml-64 flex flex-col min-h-screen">
                {/* TopAppBar */}
                <header className="h-16 fixed top-0 right-0 left-0 md:left-64 z-30 bg-background/95 backdrop-blur-md border-b border-surface-variant flex items-center justify-between px-8 w-full transition-all duration-300">
                    <div className="flex items-center gap-4">
                        <button className="md:hidden text-on-surface-variant hover:text-primary transition-colors">
                            <span className="material-symbols-outlined">menu</span>
                        </button>
                        <div className="md:hidden font-headline-md text-headline-md font-black tracking-tight text-primary">Interview AI</div>
                    </div>
                    
                    <div className="hidden md:flex flex-1 max-w-xl ml-4">
                        <div className="relative w-full">
                            <span className="material-symbols-outlined absolute left-3 top-1/2 transform -translate-y-1/2 text-on-surface-variant text-sm">search</span>
                            <input
                                className="w-full bg-[#1A1A1A] border border-[#333333] rounded-full py-2 pl-10 pr-4 text-on-background placeholder:text-[#666666] focus:outline-none focus:border-brand-red focus:ring-1 focus:ring-brand-red transition-all text-sm"
                                placeholder="Search evaluations..." type="text" 
                            />
                        </div>
                    </div>

                    <div className="flex items-center gap-6 ml-auto">
                        <div className="flex items-center gap-4 text-on-surface-variant">
                            <button className="opacity-80 hover:opacity-100 hover:text-primary transition-colors">
                                <span className="material-symbols-outlined">notifications</span>
                            </button>
                            <button className="opacity-80 hover:opacity-100 hover:text-primary transition-colors">
                                <span className="material-symbols-outlined">help_outline</span>
                            </button>
                        </div>
                        {/* Removed duplicate logout from TopAppBar to keep it cleaner, as we added it to sidebar, but leaving a mobile logout could be useful. We'll leave it as requested to just 'put a logout button... on the bottom of the nav bar'. */}
                    </div>
                </header>

                {/* Main Content Area */}
                {children}
            </div>
        </div>
    );
};
