import {cva} from "class-variance-authority";

export const popoverPositionerVariants = cva("isolate z-[80]");

export const popoverContentVariants = cva(
  "z-[80] w-72 origin-(--transform-origin) rounded-md bg-tertiary-850 p-4 text-sm text-tertiary-50 shadow-md outline-hidden",
);
