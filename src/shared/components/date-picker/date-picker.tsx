"use client";

import {useState, useSyncExternalStore} from "react";
import {format} from "date-fns";
import {CalendarIcon} from "lucide-react";

import {Calendar} from "@/shared/components/calendar/calendar";
import {inputVariants} from "@/shared/components/input/input.styles";
import {Popover, PopoverContent, PopoverTrigger} from "@/shared/components/popover/popover";
import {cn} from "@/shared/lib/tw-merge/utils";

function parseIsoDate(value: string | undefined) {
  if (!value) return undefined;

  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);

  if (!match) return undefined;

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const date = new Date(year, month - 1, day);

  if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) {
    return undefined;
  }

  return date;
}

let cachedToday: Date | undefined;

function subscribeToday() {
  return () => undefined;
}

function getToday() {
  cachedToday ??= new Date();

  return cachedToday;
}

function getServerToday() {
  return undefined;
}

function toIsoDate(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${String(year)}-${month}-${day}`;
}

interface DatePickerProps {
  id?: string;
  value?: string;
  placeholder?: string;
  disabled?: boolean;
  invalid?: boolean;
  disableFuture?: boolean;
  className?: string;
  ref?: React.Ref<HTMLButtonElement>;
  onBlur?: () => void;
  onChange?: (value: string) => void;
}

function DatePicker({
  id,
  value,
  placeholder = "DD/MM/AAAA",
  disabled,
  invalid,
  disableFuture = false,
  className,
  ref,
  onBlur,
  onChange,
}: DatePickerProps) {
  const [open, setOpen] = useState(false);
  const today = useSyncExternalStore(subscribeToday, getToday, getServerToday);
  const selected = parseIsoDate(value);

  return (
    <Popover
      open={open}
      onOpenChange={(nextOpen) => {
        setOpen(nextOpen);

        if (!nextOpen) {
          onBlur?.();
        }
      }}
    >
      <PopoverTrigger
        ref={ref}
        aria-invalid={invalid}
        className={cn(
          inputVariants(),
          "flex cursor-pointer items-center justify-between gap-2 text-left",
          !selected && "text-tertiary-500",
          invalid && "border-red-400",
          className,
        )}
        disabled={disabled}
        id={id}
      >
        <span>{selected ? format(selected, "dd/MM/yyyy") : placeholder}</span>
        <CalendarIcon className="size-5 shrink-0 text-tertiary-500" />
      </PopoverTrigger>
      <PopoverContent
        align="start"
        className="w-(--anchor-width) border-0 bg-transparent p-0 shadow-none"
        collisionAvoidance={{side: "shift", align: "shift", fallbackAxisSide: "none"}}
        collisionPadding={{top: 12, right: 12, bottom: 128, left: 12}}
      >
        <Calendar
          required
          className="w-full"
          defaultMonth={selected}
          disabled={disableFuture && today ? {after: today} : undefined}
          mode="single"
          selected={selected}
          onSelect={(date) => {
            onChange?.(toIsoDate(date));
            setOpen(false);
            onBlur?.();
          }}
        />
      </PopoverContent>
    </Popover>
  );
}

export {DatePicker};
