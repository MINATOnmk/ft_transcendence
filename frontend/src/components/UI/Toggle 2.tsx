type ToggleProps = {
  value: boolean;
  setValue: (val: boolean) => void;
};

export const Toggle = ({ value, setValue }: ToggleProps) => {
  return (
    <label className="relative inline-block h-7 w-13 cursor-pointer rounded-full bg-gray-300 transition [-webkit-tap-highlight-color:transparent] has-checked:bg-[#1a6cff]">
      <input type="checkbox" id="AcceptConditions" className="peer sr-only" checked={value} onChange={(e) => {setValue(e.currentTarget.checked); console.log(value);}} />
      <span className="absolute inset-y-0 inset-s-0 m-1 size-5 rounded-full bg-gray-200 ring-[5px] ring-inset ring-white transition-all peer-checked:inset-s-7 peer-checked:w-2 peer-checked:bg-white peer-checked:ring-transparent"></span>
    </label>
  );
};
