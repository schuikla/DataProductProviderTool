export function DonutChart({ percentage, colorClass, strokeColor }: { percentage: number; colorClass: string; strokeColor: string; }) {
    const radius = 36;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (percentage / 100) * circumference;

    return (
        <div className="relative flex items-center justify-center">
            <svg className="transform -rotate-90 w-24 h-24">
                <circle cx="48" cy="48" r={radius} stroke="currentColor" strokeWidth="8" fill="transparent" className="text-slate-100" />
                <circle
                    cx="48" cy="48" r={radius}
                    stroke={strokeColor}
                    strokeWidth="8" fill="transparent"
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeDashoffset}
                    strokeLinecap="round"
                    className="transition-all duration-1000 ease-in-out" />
            </svg>
            <span className={`absolute text-sm font-bold ${colorClass}`}>{percentage}%</span>
        </div>
    );
}