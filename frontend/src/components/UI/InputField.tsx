import type { IconType } from "react-icons";

type inputField = {
  id: string,
  label: string,
  type?: string,
  placeholder: string,
  value: string,
  onChange: () => void,
  icon: IconType,
  labelRight: string,
  rightSlot: string,
  autoComplete: string,
}

export default function InputField({
  id,
  label,
  type = "text",
  placeholder,
  value,
  onChange,
  icon: Icon,
  labelRight,
  rightSlot,
  autoComplete,
}: inputField) {
  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between">
        <label htmlFor={id} className="text-[13px] font-medium text-[#0B1B3F]">
          {label}
        </label>
        {labelRight}
      </div>

      <div className="relative">
        {Icon && (
          <Icon
            size={15}
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500"
          />
        )}
        <input
          id={id}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          autoComplete={autoComplete}
          className="h-9.5 w-full rounded-xl border border-slate-200 bg-[#F5F8FF] pl-10 pr-10 text-[13px] text-slate-800 placeholder:text-slate-400 transition focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-100"
        />
        {rightSlot && (
          <div className="absolute right-3.5 top-1/2 -translate-y-1/2">{rightSlot}</div>
        )}
      </div>
    </div>
  );
}