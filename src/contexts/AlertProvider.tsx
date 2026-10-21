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
                    <div className={`flex items-center gap-3 px-5 py-3 rounded-2xl shadow-xl border min-w-[250px] font-medium text-sm ${
                        alert.type === 'success' ? 'bg-emerald-50 border-emerald-200 text-emerald-800' :
                        alert.type === 'error' ? 'bg-rose-50 border-rose-200 text-rose-800' :
                        'bg-purple-50 border-purple-200 text-purple-900'
                    }`}>
                        
                        {alert.type === 'success' && <span className="text-emerald-600 font-bold">✓</span>}
                        {alert.type === 'error' && <span className="text-rose-600 font-bold">⚠</span>}
                        {alert.type === 'info' && <span className="text-purple-700 font-bold">ℹ</span>}
                        
                        <span className="flex-1">{alert.message}</span>
                        
                        <button 
                            onClick={() => setAlert(null)} 
                            className="ml-4 opacity-60 hover:opacity-100 transition-opacity text-current font-bold"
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