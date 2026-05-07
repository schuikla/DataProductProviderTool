import { Link, useLocation } from 'react-router-dom';

export function Header() {
    const location = useLocation();

    const pathSegments = location.pathname.split('/').filter(Boolean);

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
        <header className="px-6 py-4 border-b border-slate-800 bg-slate-950 flex items-center gap-2 text-xl font-bold tracking-wide">

            {/* Root */}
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
        </header>
    );
}

function formatSegment(segment: string) {
    return segment
        .split('-')
        .map((s) => s.charAt(0).toUpperCase() + s.slice(1))
        .join(' ');
}