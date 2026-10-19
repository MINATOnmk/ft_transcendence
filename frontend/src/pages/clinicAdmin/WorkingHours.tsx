export default function WorkingHours() {
  return (
    <>
      <div className="p-3 sm:p-5 flex flex-col justify-between items-center gap-10">
        <div className="flex w-full flex-col items-start justify-between gap-5 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6 lg:flex-row lg:items-center">
          <div className="flex w-full flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">
            <div className="flex min-w-0 items-center gap-4 sm:items-start sm:gap-5">
              <div className="flex min-w-0 flex-col items-start justify-start gap-1.5 sm:gap-2">
                <h1 className="text-3xl font-bold capitalize leading-tight tracking-tight text-slate-900 sm:text-4xl">
                  Working <span className="text-[#1a6cff]">hours</span>
                </h1>
                <p className="max-w-md text-sm text-slate-500 sm:text-base">
                  Set when the clinic is open and when each employee works. Patients can only book inside these hours.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
