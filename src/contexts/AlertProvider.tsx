import { createContext, useContext, useState, type ReactNode, useCallback } from 'react';

type AlertType = 'success' | 'error' | 'info';

interface AlertContextType {
    showAlert: (message: string, type?: AlertType) => void;
}

const AlertContext = createContext<AlertContextType | undefined>(undefined);

export function AlertProvider({ children }: { children: ReactNode }) {
    const [alert, setAlert] = useState<{ message: string, type: AlertType, id: number } | null>(null);

    const showAlert = useCallback((message: string, type: AlertType = 'info') => {
        const id = Date.now();
        setAlert({ message, type, id });

        setTimeout(() => {
            setAlert((current) => (current?.id === id ? null : current));
        }, 4000);
    }, []);

    return (
        <AlertContext.Provider value={{ showAlert }}>
            {children}
            
            {alert && (
                <div className="fixed top-6 right-6 z-[100] animate-in slide-in-from-top-5 fade-in duration-300">
                    <div className={`flex items-center gap-3 px-5 py-3 rounded-md shadow-xl border min-w-[250px] ${
                        alert.type === 'success' ? 'bg-emerald-950 border-emerald-800 text-emerald-200' :
                        alert.type === 'error' ? 'bg-rose-950 border-rose-800 text-rose-200' :
                        'bg-slate-800 border-slate-700 text-slate-200'
                    }`}>
                        
                        {alert.type === 'success' && <span className="text-emerald-500">✓</span>}
                        {alert.type === 'error' && <span className="text-rose-500">⚠</span>}
                        {alert.type === 'info' && <span className="text-blue-500">ℹ</span>}
                        
                        <span className="flex-1 text-sm font-medium">{alert.message}</span>
                        
                        <button 
                            onClick={() => setAlert(null)} 
                            className="ml-4 opacity-50 hover:opacity-100 transition-opacity text-current"
                        >
                            ✕
                        </button>
                    </div>
                </div>
            )}
        </AlertContext.Provider>
    );
}

export const useAlert = () => {
    const context = useContext(AlertContext);
    if (!context) {
        throw new Error("useAlert must be used within an AlertProvider");
    }
    return context;
};