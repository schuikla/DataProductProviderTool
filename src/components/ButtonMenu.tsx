import type { MenuOptionType } from "../types/MenuOptionType";
import { useNavigate } from 'react-router-dom';

export function ButtonMenu({ MenuOptions }: { MenuOptions: MenuOptionType[] }) {
    const navigate = useNavigate();

    return (
        <div className="flex-1 p-8">
            <div className="max-w-5xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {MenuOptions.map((service) => (
                        <button
                            key={service.id}
                            className="flex flex-col items-center justify-center gap-3 p-8 bg-purple-700 rounded-2xl hover:bg-purple-800 transition-colors shadow-lg group text-center aspect-video sm:aspect-auto sm:min-h-[12rem] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 focus-visible:ring-offset-4"
                            onClick={() => {
                                if (service.to) {
                                    navigate(service.to);
                                }
                            }}
                        >
                            <h2 className="text-2xl font-bold text-white tracking-tight">
                                {service.title}
                            </h2>
                            <p className="text-purple-100 text-sm opacity-90 group-hover:opacity-100 transition-opacity font-medium">
                                {service.description}
                            </p>
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
}