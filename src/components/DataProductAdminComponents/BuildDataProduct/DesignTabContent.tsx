import { Banner } from "../../Banner";
import { useState, useEffect } from "react";
import { useAuth } from "../../../contexts/AuthContext";
import { useAlert } from "../../../contexts/AlertProvider";
import type { DataProduct } from "../../../types/DataProductType";

const API_URL = import.meta.env.VITE_API_URL;

const INITIAL_ASPECTS = [
    "Identify the consumers' requirements and use cases",
    "Define the output data you want to create",
    "Identify, explore & test data sources you want to use",
    "Define transformations",
    "Define the output ports you want to provide",
    "Derive necessary infrastructure",
    "Define the data model & semantic descriptions for your output data",
    "Define SLAs & data quality that your data product fulfills",
    "Define usage policies & access policies that apply to your data product"
];

export function DesignTabContent() {
    const { user } = useAuth();
    const { showAlert } = useAlert();

    const [database, setDatabase] = useState<DataProduct[]>([]);
    const [selectedDpId, setSelectedDpId] = useState<string>("");

    const [checkedItems, setCheckedItems] = useState<string[]>([]);
    const [notes, setNotes] = useState<string>("");

    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);

    useEffect(() => {
        fetch(`${API_URL}/dataProducts`)
            .then(res => res.json())
            .then((allData: DataProduct[]) => {
                const userRelatedDPs = allData.filter(dp =>
                    dp.owner === user?.username ||
                    dp.contacts?.some(contact => contact.name === user?.username)
                );

                setDatabase(userRelatedDPs);
                if (userRelatedDPs.length > 0) {
                    setSelectedDpId(userRelatedDPs[0].id);
                }
                setIsLoading(false);
            })
            .catch(err => {
                console.error("Failed to fetch Data Products:", err);
                setIsLoading(false);
            });
    }, [user?.username]);

    useEffect(() => {
        if (!selectedDpId || database.length === 0) return;

        const currentDp = database.find(dp => dp.id === selectedDpId);
        if (currentDp) {
            setCheckedItems((currentDp as any).designCheckedItems || []);
            setNotes((currentDp as any).designNotes || "");
        }
    }, [selectedDpId, database]);

    const handleToggleCheck = (aspect: string) => {
        setCheckedItems(prev =>
            prev.includes(aspect) ? prev.filter(item => item !== aspect) : [...prev, aspect]
        );
    };

    const handleSaveProgress = async () => {
        const dpToUpdate = database.find(dp => dp.id === selectedDpId);
        if (!dpToUpdate) return;

        setIsSaving(true);

        const updatedDP = {
            ...dpToUpdate,
            designCheckedItems: checkedItems,
            designNotes: notes
        };

        try {
            const res = await fetch(`${API_URL}/dataProducts/${selectedDpId}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(updatedDP)
            });

            if (!res.ok) throw new Error("Failed to save");

            const savedDP = await res.json();
            setDatabase(database.map(dp => dp.id === savedDP.id ? savedDP : dp));
            showAlert("Design progress saved successfully!", "success");
        } catch (error) {
            console.error("Failed to save design progress:", error);
            showAlert("Failed to save progress.", "error");
        } finally {
            setIsSaving(false);
        }
    };

    if (isLoading) {
        return <div className="p-6 text-slate-500">Loading design tracking...</div>;
    }

    return (
        <div className="flex flex-col gap-6 max-w-5xl">
            <Banner>
                This phase is about defining all aspects of your data product in detail. This includes sources you will use, transformations you'll apply to the data, what access modes you'll provide to consumers, and more. This will act as a roadmap for your implementation phase.
            </Banner>


            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
                <p className="text-slate-700 text-sm font-medium">
                    A data product canvas can be used as a guideline on what aspects you should consider when designing your data product.
                </p>
                <div className="mt-3 flex items-center gap-2 text-purple-700 text-sm font-bold">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
                    <a href="https://www.datamesh-architecture.com/data-product-canvas" className="hover:underline" target="_blank" rel="noreferrer">
                        Example: Data Mesh Architecture: Designing Data Products
                    </a>
                </div>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                    <h3 className="text-base font-bold text-slate-900">Select Data Product to track design:</h3>
                    <p className="text-xs text-slate-500 mt-0.5">Your checklist and notes are saved individually per product.</p>
                </div>
                <select
                    value={selectedDpId}
                    onChange={(e) => setSelectedDpId(e.target.value)}
                    className="w-64 rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm font-medium text-slate-700 shadow-sm outline-none transition-all hover:border-slate-400 focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
                >
                    {database.map(dp => (
                        <option key={dp.id} value={dp.id}>
                            {dp.name || dp.id}
                        </option>
                    ))}
                </select>
            </div>
            <div>
                <h3 className="text-lg font-bold text-slate-900 mb-4 mt-2">Aspects you should consider:</h3>

                <div className="grid md:grid-cols-1 gap-y-4">
                    {INITIAL_ASPECTS.map((aspect, index) => {
                        const isChecked = checkedItems.includes(aspect);
                        return (
                            <div
                                key={index}
                                onClick={() => handleToggleCheck(aspect)}
                                className="flex items-start gap-3 cursor-pointer group select-none"
                            >
                                <div className={`mt-1 flex-shrink-0 rounded-md p-1 border transition-colors ${isChecked
                                    ? "bg-purple-50 border-purple-300 text-purple-700"
                                    : "bg-white border-slate-300 group-hover:border-slate-400 text-transparent"
                                    }`}>
                                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                    </svg>
                                </div>
                                <span className={`text-sm leading-relaxed font-medium transition-colors ${isChecked ? "text-purple-900 line-through opacity-80" : "text-slate-700 group-hover:text-slate-900"
                                    }`}>
                                    {aspect}
                                </span>
                            </div>
                        );
                    })}
                </div>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex flex-col gap-3 mt-4">
                <label htmlFor="design-notes" className="text-sm font-bold text-slate-900">
                    Design Notes & Annotations
                </label>
                <textarea
                    id="design-notes"
                    rows={4}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Write down ideas, architectural decisions, or pending thoughts for this data product's design..."
                    className="w-full bg-white border border-slate-300 text-slate-800 text-sm rounded-lg p-3.5 outline-none focus:border-purple-600 focus:ring-1 focus:ring-purple-600 transition-all resize-y shadow-xs"
                />
            </div>

            <div className="flex items-center justify-end gap-4 pt-2 pb-8">
                <button
                    onClick={handleSaveProgress}
                    disabled={isSaving}
                    className="bg-purple-700 hover:bg-purple-800 text-white font-semibold text-sm px-6 py-2.5 rounded-lg shadow-sm transition-colors disabled:opacity-50 flex items-center gap-2"
                >
                    {isSaving ? "Saving..." : "Save Design Progress"}
                </button>
            </div>

            <div className="mt-2 pt-4 border-t border-slate-200">
                <p className="text-slate-600 text-sm font-medium">
                    Once all these aspects are thought out, you can move to the implementation phase.
                </p>
            </div>
        </div>
    );
}