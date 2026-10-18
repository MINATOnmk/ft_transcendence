
type ButtonBlueProps = {
  text: string;
  action: () => void;
};

export const ButtonBlue = ({text, action}: ButtonBlueProps) => {
  return (
    <>
      <div
        className="bg-blue-600 rounded-xl py-1.5 px-4 flex justify-center items-center cursor-pointer"
        onClick={action}
      >
        <p className="text-white font-bold">{text}</p>
      </div>
    </>
  );
};

export const ButtonWhite = ({text, action}: ButtonBlueProps) => {
  return (
    <>
      <div
        className="text-blue-600 bg-white border-2 border-blue-600 rounded-xl py-1.5 px-4 flex justify-center items-center cursor-pointer"
        onClick={action}
      >
        <p className="text-blue-600 font-bold">{text}</p>
      </div>
    </>
  );
};
