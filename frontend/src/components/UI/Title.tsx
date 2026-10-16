type TitleProps = {
  title: string;
  subTitle: string;
  place?: "start" | "center" | "end";
};

export const Title = ({ title, subTitle, place = "start" }: TitleProps) => {
  return (
    <div
      className={`flex justify-between flex-col ${place === "start" ? "items-start" : place === "center" ? "items-center" : "items-end"}`}
    >
      <div className="uppercase text-xs text-stone-600">{title}</div>
      <div className="capitalize text-5xl text-black font-extrabold">{subTitle}</div>
    </div>
  );
};
