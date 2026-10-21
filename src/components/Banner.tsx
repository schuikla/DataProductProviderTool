import type { ReactNode } from "react";

type BannerProps = {
    title?: string;
    children: ReactNode;
    type?: "info" | "warning" | "success";
};

export function Banner({
    title,
    children,
    type = "info",
}: BannerProps) {
    const theme = {
        info: {
            container: "bg-blue-100/70 border-blue-200",
            accent: "bg-blue-600",
            iconText: "text-blue-700",
            content: "text-blue-950",
            icon: (
                <svg
                    className="w-5 h-5 flex-shrink-0 mt-0.5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                </svg>
            ),
        },
        warning: {
            container: "bg-amber-100/70 border-amber-200",
            accent: "bg-amber-500",
            iconText: "text-amber-700",
            content: "text-amber-950",
            icon: (
                <svg
                    className="w-5 h-5 flex-shrink-0 mt-0.5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                    />
                </svg>
            ),
        },
        success: {
            container: "bg-emerald-100/70 border-emerald-200",
            accent: "bg-emerald-600",
            iconText: "text-emerald-700",
            content: "text-emerald-950",
            icon: (
                <svg
                    className="w-5 h-5 flex-shrink-0 mt-0.5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                </svg>
            ),
        },
    };

    const activeTheme = theme[type];

    return (
        <div
            className={`relative flex gap-3.5 p-4 mb-4 border rounded-xl shadow-sm overflow-hidden ${activeTheme.container}`}
        >
            <div
                className={`absolute left-0 top-0 bottom-0 w-1 ${activeTheme.accent}`}
            />

            <div className={activeTheme.iconText}>
                {activeTheme.icon}
            </div>

            <div className="min-w-0">
                {title && (
                    <span
                        className={`block font-bold text-sm mb-1 ${activeTheme.iconText}`}
                    >
                        {title}
                    </span>
                )}

                <div
                    className={`text-sm font-medium ${activeTheme.content} leading-relaxed`}
                >
                    {children}
                </div>
            </div>
        </div>
    );
}