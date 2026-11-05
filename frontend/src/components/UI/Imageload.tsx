import { useRef } from "react";
import { FiUpload, FiX } from "react-icons/fi";

type FileUploadProps = {
  id: string;
  label?: string;
  accept?: string; // e.g. "image/*" or ".pdf". Empty means any file.
  value: File | null;
  setValue: React.Dispatch<React.SetStateAction<File | null>>;
};

export const FileUpload = ({
  id,
  label = "File",
  accept = "image/*",
  value,
  setValue,
}: FileUploadProps) => {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setValue(file);
  };

  const handleRemove = () => {
    setValue(null);
    if (inputRef.current) inputRef.current.value = "";
  };

  return (
    <div className="flex flex-col">
      <label
        htmlFor={id}
        className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-500"
      >
        {label}
      </label>

      <input
        ref={inputRef}
        id={id}
        type="file"
        accept={accept}
        onChange={handleChange}
        className="hidden"
      />

      <div className="flex w-full items-center gap-3 rounded-xl border border-[#D5DFF0] bg-white px-2 py-2">
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="flex shrink-0 cursor-pointer items-center gap-2 rounded-lg border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-medium text-[#1a6cff] transition-colors hover:bg-blue-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
        >
          <FiUpload /> Choose file
        </button>

        <span className="min-w-0 flex-1 truncate text-sm text-slate-500">
          {value ? value.name : "No file selected"}
        </span>

        {value && (
          <button
            type="button"
            onClick={handleRemove}
            aria-label={`Remove ${label}`}
            className="shrink-0 cursor-pointer rounded-lg border border-red-200 bg-red-50 p-1.5 text-red-600 transition-colors hover:bg-red-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400"
          >
            <FiX />
          </button>
        )}
      </div>
    </div>
  );
};