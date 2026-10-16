type ButtonBlueProps = {
  text: string;
  action: () => void;
};

export const ButtonBlue = ({ text, action }: ButtonBlueProps) => {
  return (
    <>
      <div
        className="bg-[#1a6cfe] rounded-xl py-1.5 px-4 flex justify-center items-center cursor-pointer"
        onClick={action}
      >
        <p className="text-white font-bold">{text}</p>
      </div>
    </>
  );
};

export const ButtonWhite = ({ text, action }: ButtonBlueProps) => {
  return (
    <>
      <div
        className="text-[#1a6cfe] bg-white border border-stone-200 rounded-xl py-1.5 px-4 flex justify-center items-center cursor-pointer shadow-2xl"
        onClick={action}
      >
        <p className="text-[#1a6cfe] font-bold">{text}</p>
      </div>
    </>
  );
};
