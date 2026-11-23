interface DashTitleProps {
  title: string;
  subtitle: string;
  Description: string;
}

export const DashTitle = ({ subtitle, title, Description }: DashTitleProps) => {
  const titleWithSpan = title.split(" ").map((word, index, array) => {
    if (array.at(-1) === word) {
      return (
        <span key={index} className="text-(--primary-color)">
          {word}
        </span>
      );
    }
    return word + " ";
  });
  return (
    <section className="w-full bg-[#e9f1ff] px-6 pb-22 pt-16 md:px-12">
      <div className="text-xs font-semibold tracking-[0.12em] text-(--text-secondary-color) uppercase">
        {subtitle}
      </div>
      <h1 className="mb-3.5 mt-3 text-[40px] font-extrabold leading-[1.1] tracking-tight md:text-5xl">
        {/* Clinic <span className="text-[#1a6cfe]">Overview</span> */}
        {titleWithSpan}
      </h1>
      <p className="max-w-full text-base leading-relaxed text-ink-soft">
        {Description}
      </p>
    </section>
  );
};
