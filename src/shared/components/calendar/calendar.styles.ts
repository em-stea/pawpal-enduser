import {cva} from "class-variance-authority";

export const calendarVariants = cva(
  "w-full rounded-xl border border-tertiary-300 bg-tertiary-100 p-4 text-tertiary-900 shadow-md",
);

export const calendarMonthsVariants = cva("relative flex w-full flex-col gap-4");

export const calendarMonthVariants = cva("flex w-full flex-col gap-2");

export const calendarNavVariants = cva(
  "absolute inset-x-0 top-0 z-10 flex h-9 items-center justify-between",
);

export const calendarNavGroupVariants = cva("flex items-center gap-2");

export const calendarNavButtonVariants = cva(
  "inline-flex size-4 cursor-pointer items-center justify-center text-tertiary-800 disabled:cursor-not-allowed disabled:opacity-40",
);

export const calendarMonthCaptionVariants = cva(
  "flex h-9 w-full items-center justify-center px-16",
);

export const calendarCaptionLabelVariants = cva(
  "font-secondary text-4 leading-6 font-semibold text-primary-500 select-none",
);

export const calendarMonthGridVariants = cva("flex w-full flex-col gap-2");

export const calendarWeekdaysVariants = cva("grid w-full grid-cols-7");

export const calendarWeekdayVariants = cva(
  "flex h-9 w-full items-center justify-center font-secondary text-3 leading-4 font-semibold tracking-[0.48px] text-tertiary-600 uppercase select-none",
);

export const calendarWeeksVariants = cva("flex w-full flex-col gap-2");

export const calendarWeekVariants = cva("grid w-full grid-cols-7");

export const calendarDayVariants = cva(
  "relative flex h-9 w-full items-center justify-center p-0 text-center select-none",
);

export const calendarDayButtonVariants = cva(
  "mx-auto flex aspect-square w-full max-w-9 cursor-pointer items-center justify-center rounded-full border-2 border-transparent font-secondary text-3.5 leading-5 font-normal tracking-[0.28px] text-tertiary-900 outline-none hover:bg-primary-100 focus-visible:ring-2 focus-visible:ring-primary-500/40 disabled:cursor-not-allowed disabled:opacity-40",
);

export const calendarOutsideVariants = cva("text-tertiary-400");

export const calendarTodayVariants = cva("border-primary-500 text-tertiary-900");

export const calendarSelectedVariants = cva(
  "border-primary-500 bg-primary-500 text-tertiary-50 hover:bg-primary-500",
);

export const calendarDisabledVariants = cva("text-tertiary-400 opacity-50");

export const calendarHiddenVariants = cva("invisible");
