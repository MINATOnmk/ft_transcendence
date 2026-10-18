type InputProps = {
    id: string;
    label: string;
    type: string;
    value: string;
    setValue: React.Dispatch<React.SetStateAction<string>>;
};

export const Input = ({ id, label, type = "text", setValue, value, } : InputProps) => {
  return (
    <div className="w-full flex justify-between items-center gap-1 flex-col">
        <label htmlFor={id} className="text-base uppercase" >{label}</label>
        <input id={id} type={type} value={value} onChange={(e) => setValue(e.currentTarget.value)} />
    </div>
  );
};
