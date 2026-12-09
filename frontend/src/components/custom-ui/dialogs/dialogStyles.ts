export const dialogStyle = {
  content:
    "flex max-h-[90dvh] flex-col gap-0 overflow-hidden rounded-3xl p-0 [&>[data-slot=dialog-close]]:top-6 [&>[data-slot=dialog-close]]:right-5",

  header:
    "flex-row items-center gap-4 border-b border-slate-200 px-6 py-5 pr-14 text-left",
  icon: "flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-full bg-blue-50 text-lg font-bold text-(--primary-color)",
  dangerIcon:
    "flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-red-50 text-red-500",
  title: "text-lg font-bold text-slate-900",
  description: "mt-0.5 text-sm text-slate-500",

  body: "flex-1 overflow-y-auto px-6 py-6 text-[15px] leading-7 text-slate-700",

  footer:
    "m-0 flex-row items-center justify-end gap-2 rounded-none border-t border-slate-200 bg-transparent px-6 py-4",

  row: "grid gap-1 border-t border-slate-200 py-4 first:border-t-0 first:pt-0 sm:grid-cols-[8rem_1fr] sm:gap-6",
  rowLabel: "text-sm font-medium text-slate-500",
  rowValue: "text-[15px] leading-7 wrap-break-word text-slate-700",
};
