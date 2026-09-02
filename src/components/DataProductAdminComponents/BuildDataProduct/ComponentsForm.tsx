import type { DataProductVersion } from "../../../types/DataProductType";

interface ComponentsFormProps {
    data: DataProductVersion['implementation'];
    onChange: (newData: DataProductVersion['implementation']) => void;
    onSave: () => void;
    currentUsername: string;
}

const FileUploadBlock = ({
    title, description, fileNames = [], onChange
}: {
    title: string, description: string, fileNames: string[], onChange: (names: string[]) => void
}) => {

    const handleAddFiles = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = Array.from(e.target.files || []);
        const newNames = files.map(f => f.name);
        const mergedFiles = Array.from(new Set([...fileNames, ...newNames]));
        onChange(mergedFiles);
        e.target.value = '';
    };

    const handleRemoveFile = (nameToRemove: string) => {
        onChange(fileNames.filter(name => name !== nameToRemove));
    };

    return (
        <div className="flex flex-col gap-2 mb-8">
            <h3 className="text-lg font-bold text-slate-100">{title}</h3>
            <p className="text-sm text-slate-400">{description}</p>

            <span className="text-xs font-semibold text-slate-300 uppercase mt-2">Upload relevant artifacts:</span>

            <label className="w-full max-w-md border border-slate-700 bg-slate-950 hover:border-blue-500 rounded-md p-6 flex flex-col items-center justify-center cursor-pointer transition-colors border-dashed">
                <input
                    type="file"
                    multiple
                    className="hidden"
                    onChange={handleAddFiles}
                />
                <span className="text-slate-400 font-medium">Click to select files...</span>
                <span className="text-xs text-slate-600 mt-1">You can select multiple files</span>
            </label>

            {fileNames.length > 0 && (
                <div className="w-full max-w-md mt-3 flex flex-col gap-2">
                    {fileNames.map(name => (
                        <div key={name} className="flex justify-between items-center bg-slate-900 border border-slate-700 px-3 py-2 rounded text-sm">
                            <span className="text-blue-400 font-medium truncate pr-4">📄 {name}</span>
                            <button
                                onClick={() => handleRemoveFile(name)}
                                className="text-slate-400 hover:text-rose-500 transition-colors"
                            >
                                x
                            </button>
                        </div>
                    ))}
                </div>
            )}

            <p className="text-xs text-slate-500 mt-2">Uploaded artifacts will be taken into consideration during the approval process and are used for documentation.</p>
        </div>
    );
};

export function ComponentsForm({ data, onChange, onSave, currentUsername }: ComponentsFormProps) {

    const handleChange = (field: keyof typeof data, value: any) => {
        onChange({ ...data, [field]: value });
    };

    const isComplianceChecked = !!data.complianceCheckedBy;
    const isComplianceDisabled = isComplianceChecked && data.complianceCheckedBy !== currentUsername;


    return (
        <div className="flex flex-col max-w-4xl pt-4">

            <div className="mb-8 border-b border-slate-800 pb-8">
                <h3 className="text-lg font-bold text-slate-100 mb-2">Request Data Usage</h3>
                <p className="text-sm text-slate-400">In order to start implementing your data product, you first need to ensure you have access to the data sources you need. These can be operational systems as well as other data products. You can send access requests to registered data products in the data shop.</p>
            </div>

            <FileUploadBlock
                title="Implement data transformations"
                description="Once you have access to the necessary data sources, you can implement data transformations to create the desired data output using tools and infrastructure of your choice. You can choose to upload relevant artifacts below. Uploaded artifacts can be taken into consideration during the approval process and are used to document your data product to inform consumers about its inner workings."
                fileNames={data.transformationsFile || []}
                onChange={(names) => handleChange('transformationsFile', names)}
            />

            <FileUploadBlock
                title="Implement access modes"
                description="Once you have your desired data output, you can implement the output ports that each provide a specific access mode to your consumers. You can use the tools and infrastructure of your choice. You can choose to upload relevant artifacts below. Uploaded artifacts can be taken into consideration during the approval process and are used to document your data product to inform consumers about its inner workings."
                fileNames={data.accessModesFile || []}
                onChange={(names) => handleChange('accessModesFile', names)}
            />

            <div className="flex flex-col gap-2 mb-8 border-t border-slate-800 pt-8">
                <h3 className="text-lg font-bold text-slate-100">Verify regulatory compliance</h3>
                <p className="text-sm text-slate-400 mb-4">
                    In order to ensure regulatory compliance, it is mandatory that all policies applicable to the data used in your data product are verified by a member of your team. Once you have verified compliance, tick the checkbox below. Other members of your team can see that you have verified policy compliance, and only you can revoke this verification if you have not yet requested publication approval.
                </p>

                <label
                    className={`flex items-center gap-3 group w-fit ${isComplianceDisabled
                        ? "cursor-not-allowed opacity-70"
                        : "cursor-pointer"
                        }`}
                >
                    <div className="relative flex items-center justify-center">
                        <input
                            type="checkbox"
                            disabled={isComplianceDisabled}
                            checked={isComplianceChecked}
                            onChange={(e) => handleChange('complianceCheckedBy', e.target.checked ? currentUsername : null)}
                            className={`peer appearance-none w-5 h-5 border-2 rounded transition-all ${
                                isComplianceDisabled
                                ? "border-slate-800/50 bg-slate-900/40 cursor-not-allowed checked:bg-blue-900/30 checked:border-blue-900/50"
                                : "border-slate-600 bg-slate-900 cursor-pointer checked:bg-blue-600 checked:border-blue-600"
                                }`}
                        />
                        <svg
                            className={`absolute w-3 h-3 text-white opacity-0 peer-checked:opacity-100 pointer-events-none transition-opacity ${isComplianceDisabled ? "opacity-50" : ""
                                }`}
                            viewBox="0 0 20 20"
                            fill="currentColor"
                        >
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                    </div>

                    <span
                        className={`text-sm transition-colors ${isComplianceDisabled
                            ? "text-slate-500 italic select-none"
                            : "text-slate-300 group-hover:text-slate-100"
                            }`}
                    >
                        I <strong>({isComplianceChecked ? data.complianceCheckedBy : currentUsername})</strong> assure that I have verified compliance of my data product with all regulatory guidelines.
                    </span>
                </label>
            </div>

            <div className="pt-4">
                <button onClick={onSave} className="bg-blue-600 hover:bg-blue-500 text-white font-bold py-2 px-8 rounded transition-colors">
                    Save Components
                </button>
            </div>
        </div>
    );
}