
import { useRef, useState } from "react";
import { FiUpload } from "react-icons/fi";

type ImageUploadProps = {
  id: string;
  label?: string;
  value: File | null;
  setValue: React.Dispatch<React.SetStateAction<File | null>>;
};

export const ImageUpload = ({
  id,
  label = "Logo",
  value,
  setValue,
}: ImageUploadProps) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      e.target.value = "";
      return;
    }

    setValue(file);
    setPreview(URL.createObjectURL(file));
  };

  return (
    <div className="flex flex-col gap-1.5">
      <input
        ref={inputRef}
        id={id}
        type="file"
        accept="image/*"
        onChange={handleChange}
        className="hidden"
      />

      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        className="w-56 h-56 rounded-[2rem] border-2 border-dashed border-[#B9CCF9] bg-[#F5F8FF] flex flex-col items-center justify-center gap-3 text-[#2059D6] transition hover:bg-[#EDF3FF] hover:border-[#1A6CFE] overflow-hidden"
        aria-label={`Upload ${label}`}
      >
        {preview ? (
          <img
            src={preview}
            alt={`${label} preview`}
            className="w-full h-full object-contain p-3"
          />
        ) : (
          <>
            <FiUpload size={34} strokeWidth={2.5} />
            <span className="text-2xl font-semibold">{label}</span>
          </>
        )}
      </button>

      {value && (
        <button
          type="button"
          onClick={() => {
            setValue(null);
            setPreview(null);
            if (inputRef.current) inputRef.current.value = "";
          }}
          className="text-sm text-red-600 hover:underline"
        >
          Remove image
        </button>
      )}
    </div>
  );
};
