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
                    className="w-full bg-slate-950 border border-slate-600 text-slate-200 text-sm rounded px-3 py-2 focus:outline-none focus:border-blue-500"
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