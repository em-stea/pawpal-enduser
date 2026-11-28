import {cva, type VariantProps} from "class-variance-authority";

import {headingVariants} from "../heading/heading.styles";

export const cardVariants = cva(
  "group/card text-card-foreground flex flex-col overflow-hidden rounded-xl text-sm shadow-xs [--card-spacing:--spacing(6)] has-[>img:first-child]:pt-0 data-[size=sm]:[--card-spacing:--spacing(4)] *:[img:first-child]:rounded-t-xl *:[img:last-child]:rounded-b-xl",
  {
    variants: {
      variant: {
        default: "bg-card",
        petCard: "relative h-full gap-4 bg-tertiary-850 p-4",
        onCallServiceCard: "gap-0 border border-secondary-500 bg-tertiary-850 pt-3 pb-5",
        treatmentCard: "gap-0 bg-tertiary-850 px-4 pt-3 pb-5",
        shortcutCard: "flex h-40 flex-col justify-between overflow-visible bg-tertiary-850 p-4",
        guardStatusCard:
          "flex flex-row items-center justify-between gap-0 bg-tertiary-850 px-3 py-4",
        patientActivity:
          "flex flex-row items-center justify-between gap-0 gap-4 bg-tertiary-850 p-4",
        dailyCompletion:
          "flex-column flex items-center justify-between gap-0 gap-4 border border-tertiary-800 bg-tertiary-850 px-4 py-6",
        mediaSummary: "relative h-full gap-4 bg-tertiary-850 p-4",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export type CardVariantProps = VariantProps<typeof cardVariants>;

export const cardHeaderVariants = cva(
  "group/card-header @container/card-header gap-4 rounded-t-xl",
  {
    variants: {
      variant: {
        default:
          "grid auto-rows-min items-start has-data-[slot=card-action]:grid-cols-[1fr_auto] has-data-[slot=card-description]:grid-rows-[auto_auto]",
        petCard: "flex min-w-full flex-row items-center",
        onCallServiceCard:
          "grid auto-rows-min items-start px-4 has-data-[slot=card-action]:grid-cols-[1fr_auto] has-data-[slot=card-description]:grid-rows-[auto_auto]",
        treatmentCard: "flex flex-row justify-between",
        shortcutCard: "flex flex-row items-center justify-between",
        guardStatusCard: "",
        patientActivity:
          "flex h-18 w-18 min-w-18 items-center justify-center overflow-hidden rounded-lg",
        dailyCompletion: "flex w-full flex-col items-center justify-center gap-0",
        mediaSummary: "relative h-65 overflow-hidden rounded-md",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export const cardTitleVariants = cva(headingVariants({variant: "subtitle.3"}), {
  variants: {
    variant: {
      default: "text-base leading-normal font-medium group-data-[size=sm]/card:text-sm",
      petCard: "",
      onCallServiceCard: "",
      treatmentCard: "",
      shortcutCard: "",
      guardStatusCard: "",
      patientActivity: "",
      dailyCompletion: "",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

export const cardDescriptionVariants = cva("text-muted-foreground text-sm");

export const cardActionVariants = cva(
  "col-start-2 row-span-2 row-start-1 self-start justify-self-end",
);

export const cardContentVariants = cva("flex flex-col", {
  variants: {
    variant: {
      default: "flex flex-col gap-3 px-(--card-spacing)",
      petCard: "flex flex-col items-start",
      onCallServiceCard: "flex flex-row items-center px-4",
      treatmentCard: "mt-4 mb-8 flex flex-row items-center justify-between px-2",
      shortcutCard: "",
      guardStatusCard: "gap-1",
      patientActivity: "w-full",
      dailyCompletion: "flex w-full flex-row items-center justify-center gap-4",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

export const cardFooterVariants = cva("flex items-center rounded-b-xl", {
  variants: {
    variant: {
      default: "flex items-center rounded-b-xl px-(--card-spacing)",
      petCard: "flex flex-col items-start",
      onCallServiceCard: "mt-6 flex flex-row items-center gap-3 px-4",
      treatmentCard: "flex flex-row items-center gap-3",
      shortcutCard: "",
      guardStatusCard: "",
      patientActivity: "",
      dailyCompletion: "flex w-full flex-row items-center justify-center gap-4",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});
