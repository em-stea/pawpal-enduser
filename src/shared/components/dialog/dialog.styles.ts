import {cva} from "class-variance-authority";

export const dialogOverlayVariants = cva(
  "data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0 fixed inset-0 isolate z-[60] bg-black/75 duration-100",
);

export const dialogContentVariants = cva(
  "data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95 fixed top-1/2 left-1/2 z-[60] grid h-[65%] w-full max-w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 gap-4 rounded-xl border border-tertiary-800 bg-tertiary-850 px-4 py-6 text-sm text-tertiary-50 shadow-lg duration-100 outline-none sm:max-w-lg",
);

export const dialogHeaderVariants = cva("flex flex-col gap-2");

export const dialogFooterVariants = cva("flex flex-col-reverse gap-2 sm:flex-row sm:justify-end");

export const dialogTitleVariants = cva("font-primary leading-none font-medium");

export const dialogDescriptionVariants = cva("text-sm text-tertiary-500");
