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
            <h3 className="text-lg font-bold text-slate-900">{title}</h3>
            <p className="text-sm text-slate-600">{description}</p>

            <span className="text-xs font-bold text-slate-700 uppercase mt-2">Upload relevant artifacts:</span>

            <label className="w-full max-w-md border border-slate-300 bg-white hover:border-purple-600 rounded-xl p-6 flex flex-col items-center justify-center cursor-pointer transition-colors border-dashed shadow-sm">
                <input
                    type="file"
                    multiple
                    className="hidden"
                    onChange={handleAddFiles}
                />
                <span className="text-slate-700 font-semibold">Click to select files...</span>
                <span className="text-xs text-slate-400 mt-1">You can select multiple files</span>
            </label>

            {fileNames.length > 0 && (
                <div className="w-full max-w-md mt-3 flex flex-col gap-2">
                    {fileNames.map(name => (
                        <div key={name} className="flex justify-between items-center bg-white border border-slate-200 px-3.5 py-2 rounded-xl text-sm shadow-sm">
                            <span className="text-purple-700 font-semibold truncate pr-4">📄 {name}</span>
                            <button
                                onClick={() => handleRemoveFile(name)}
                                className="text-slate-400 hover:text-rose-600 transition-colors font-bold"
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

            <div className="mb-8 border-b border-slate-200 pb-8">
                <h3 className="text-lg font-bold text-slate-900 mb-2">Request Data Usage</h3>
                <p className="text-sm text-slate-600">In order to start implementing your data product, you first need to ensure you have access to the data sources you need. These can be operational systems as well as other data products. You can send access requests to registered data products in the data shop.</p>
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

            <div className="flex flex-col gap-2 mb-8 border-t border-slate-200 pt-8">
                <h3 className="text-lg font-bold text-slate-900">Verify regulatory compliance</h3>
                <p className="text-sm text-slate-600 mb-4">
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
                            className={`peer appearance-none w-5 h-5 border-2 rounded-md transition-all ${
                                isComplianceDisabled
                                ? "border-slate-300 bg-slate-100 cursor-not-allowed checked:bg-purple-300 checked:border-purple-300"
                                : "border-slate-400 bg-white cursor-pointer checked:bg-purple-700 checked:border-purple-700 shadow-sm"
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
                        className={`text-sm font-medium transition-colors ${isComplianceDisabled
                            ? "text-slate-400 italic select-none"
                            : "text-slate-700 group-hover:text-slate-900"
                            }`}
                    >
                        I <strong>({isComplianceChecked ? data.complianceCheckedBy : currentUsername})</strong> assure that I have verified compliance of my data product with all regulatory guidelines.
                    </span>
                </label>
            </div>

            <div className="pt-4">
                <button onClick={onSave} className="bg-purple-700 hover:bg-purple-800 text-white font-bold py-2.5 px-8 rounded-lg transition-colors shadow-sm">
                    Save Components
                </button>
            </div>
        </div>
    );
}