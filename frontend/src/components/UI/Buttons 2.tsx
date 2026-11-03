import type { IconType } from "react-icons";

type ButtonBlueProps = {
  text: string;
  action: () => void;
  Icon?: IconType | null;
  padding?: string
};

export const ButtonBlue = ({ text, action, Icon = null, padding = "py-1.5 px-4" }: ButtonBlueProps) => {
  return (
    <>
      <div
        className={`text-white bg-[#1a6cfe] ${padding} flex justify-center items-center gap-2 cursor-pointer shadow-2xl rounded-xl`}
        onClick={action}
      >
        {Icon && <Icon />}
        <p className="">{text}</p>
      </div>
    </>
  );
};

export const ButtonWhite = ({ text, action, Icon = null, padding = "py-1.5 px-4" }: ButtonBlueProps) => {
  return (
    <>
      <div
        className={`text-[#1a6cfe] bg-white ${padding} flex justify-center items-center gap-2 cursor-pointer shadow-2xl rounded-xl border border-stone-200`}
        onClick={action}
      >
        {Icon && <Icon />}
        <p className="font-bold">{text}</p>
      </div>
    </>
  );
};
