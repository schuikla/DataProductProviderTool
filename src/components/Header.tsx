import { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export function Header() {
    const location = useLocation();
    const pathSegments = location.pathname.split('/').filter(Boolean);
    const { user, logout } = useAuth();
    const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
                setIsUserMenuOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    if (location.pathname === '/login') {
        return (
            <header className="px-6 py-4 border-b border-slate-800 bg-slate-950">
                <h1 className="text-xl font-bold text-blue-500 tracking-wide">
                    DP Management Platform
                </h1>
            </header>
        );
    }

    return (
        <header className="px-6 py-4 border-b border-slate-800 bg-slate-950 flex items-center justify-between">
            
            {/* Breadcrumbs */}
            <div className="flex items-center gap-2 text-xl font-bold tracking-wide">
                <Link
                    to="/services"
                    className={`transition-colors ${pathSegments.length === 1
                        ? 'text-blue-500'
                        : 'text-slate-400 hover:text-slate-200'
                        }`}
                >
                    DP Management Platform
                </Link>

                {pathSegments.map((segment, index) => {
                    if (segment === 'services') return null;

                    const isLast = index === pathSegments.length - 1;
                    const path = '/' + pathSegments.slice(0, index + 1).join('/');

                    return (
                        <div key={path} className="flex items-center gap-2">
                            <span className="text-slate-600">{'>'}</span>

                            {isLast ? (
                                <span className="text-blue-500">
                                    {formatSegment(segment)}
                                </span>
                            ) : (
                                <Link
                                    to={path}
                                    className="text-slate-400 hover:text-slate-200 transition-colors"
                                >
                                    {formatSegment(segment)}
                                </Link>
                            )}
                        </div>
                    );
                })}
            </div>

            {/* User Profile */}
            {user && (
                <div className="relative" ref={menuRef}>
                    <button 
                        onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                        className="flex items-center gap-3 px-3 py-1.5 rounded-md hover:bg-slate-900 transition-colors border border-transparent hover:border-slate-800 focus:outline-none"
                    >
                        <span className="text-sm font-medium text-slate-300">
                            {user.username}
                        </span>
                        <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-blue-500 border border-slate-700 shrink-0">
                            {/* Ícone de Usuário (SVG Inline) */}
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                                <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                                <circle cx="12" cy="7" r="4" />
                            </svg>
                        </div>
                    </button>

                    {/* Dropdown Menu */}
                    {isUserMenuOpen && (
                        <div className="absolute right-0 mt-2 w-56 bg-slate-900 border border-slate-700 rounded-md shadow-xl py-2 z-50">
                            <div className="px-4 py-3 border-b border-slate-800 flex flex-col gap-1">
                                <span className="text-sm font-bold text-slate-200">
                                    {user.username}
                                </span>
                                {user.roles && user.roles.length > 0 && (
                                    <div className="flex flex-wrap gap-1 mt-1">
                                        {user.roles.map(role => (
                                            <span key={role} className="text-[10px] uppercase font-semibold tracking-wider text-blue-400 bg-blue-500/10 border border-blue-500/20 px-2 py-0.5 rounded">
                                                {role}
                                            </span>
                                        ))}
                                    </div>
                                )}
                            </div>
                            
                            <button 
                                onClick={logout}
                                className="w-full text-left px-4 py-2 text-sm text-rose-500 hover:bg-slate-800 transition-colors mt-1"
                            >
                                Logout
                            </button>
                        </div>
                    )}
                </div>
            )}
        </header>
    );
}

function formatSegment(segment: string) {
    return segment
        .split('-')
        .map((s) => s.charAt(0).toUpperCase() + s.slice(1))
        .join(' ');
}