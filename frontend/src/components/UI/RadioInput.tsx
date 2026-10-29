
type RadioOption = {
  label: string;
  value: string;
};

type RadioInputProps = {
  id: string;
  label: string;
  value: string;
  setValue: React.Dispatch<React.SetStateAction<string>>;
  options: RadioOption[];
  direction?: "row" | "col";
};

export const RadioInput = ({
  id,
  label,
  value,
  setValue,
  options,
  direction = "row",
}: RadioInputProps) => {
  return (
    <fieldset className="w-full flex flex-col gap-1">
      <label className="text-sm font-semibold text-[#34446A]">
        {label}
      </label>

      <div
        className={`flex gap-4 ${
          direction === "col" ? "flex-col" : "flex-row flex-wrap"
        }`}
      >
        {options.map((option) => (
          <label
            key={option.value}
            className="flex items-center gap-2 cursor-pointer text-[#172554]"
          >
            <input
              type="radio"
              name={id}
              value={option.value}
              checked={value === option.value}
              onChange={() => setValue(option.value)}
              className="h-4 w-4 accent-[#1A6CFE] cursor-pointer"
            />

            <span className="text-sm">{option.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
};
