
type TimeInputProps = {
  id: string;
  label: string;
  value: string;
  setValue: React.Dispatch<React.SetStateAction<string>>;
  required?: boolean;
  disabled?: boolean;
};

export const TimeInput = ({
  id,
  label,
  value,
  setValue,
  required = false,
  disabled = false,
}: TimeInputProps) => {
  return (
    <div className="w-full flex flex-col gap-1.5">
      <label
        htmlFor={id}
        className="text-sm font-semibold text-[#34446A]"
      >
        {label}
      </label>

      <input
        id={id}
        type="time"
        value={value}
        onChange={(e) => setValue(e.currentTarget.value)}
        required={required}
        disabled={disabled}
        className="w-full h-13 px-4.5 rounded-xl border border-[#D5DFF0] bg-white text-base text-[#172554] outline-none transition-colors focus:border-[#1A6CFE] focus:ring-2 focus:ring-[#1A6CFE]/10 disabled:bg-gray-100 disabled:cursor-not-allowed"
      />
    </div>
  );
};
