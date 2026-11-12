
type SelectOption = {
  label: string;
  value: string;
};

type SelectProps = {
  id: string;
  label: string;
  value: string;
  setValue: React.Dispatch<React.SetStateAction<string>>;
  options: SelectOption[];
  placeholder?: string;
};

export const Select = ({
  id,
  label,
  value,
  setValue,
  options,
  placeholder = "Select an option",
}: SelectProps) => {
  return (
    <div className="w-full flex flex-col gap-1.5">
      <label
        htmlFor={id}
        className="text-sm font-semibold text-[#34446A]"
      >
        {label}
      </label>

      <select
        id={id}
        value={value}
        onChange={(e) => setValue(e.currentTarget.value)}
        className="w-full py-1.5 px-4 rounded-xl border border-[#D5DFF0] bg-white text-base text-[#172554] outline-none transition-colors focus:border-[#1A6CFE] focus:ring-2 focus:ring-[#1A6CFE]/10"
      >
        <option value="" disabled>
          {placeholder}
        </option>

        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
};
