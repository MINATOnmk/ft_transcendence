type InputProps = {
  id: string;
  label: string;
  row?: number;
  value: string;
  setValue: React.Dispatch<React.SetStateAction<string>>;
  placeholder: string;
};

export const Textarea = ({
  id,
  label,
  row = 4,
  setValue,
  value,
  placeholder
}: InputProps) => {
  return (
    <div className="w-full flex flex-col gap-1">
      <label htmlFor={id} className="text-sm font-semibold text-slate-600">
        {label}
      </label>

      <textarea
        id={id}
        placeholder={placeholder}
        rows={row}
        value={value}
        onChange={(e) => setValue(e.currentTarget.value)}
        className="w-full py-1.5 px-4 rounded-xl border border-[#D5DFF0] bg-white text-[#172554] text-base outline-none transition-colors placeholder:text-gray-400 focus:border-[#1A6CFE] focus:ring-2 focus:ring-[#1A6CFE]/10"
      />
    </div>
  );
};
