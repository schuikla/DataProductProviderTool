export function DropDownFilter({
    options,
    value,
    onChange,
}: {
    options: string[];
    value: string;
    onChange: (value: string) => void;
}) {
    return (
        <div className="mb-6 w-48">
            <select
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className="w-full truncate pr-8 bg-white border border-slate-300 text-slate-800 text-sm font-medium rounded-lg px-3 py-2 shadow-sm focus:outline-none focus:border-purple-600 focus:ring-2 focus:ring-purple-200 transition-all"
            >
                {options.map((option) => (
                    <option key={option} value={option}>
                        {option}
                    </option>
                ))}
            </select>
        </div>
    );
}