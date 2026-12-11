"use client";

import * as React from "react";
import {format} from "date-fns";
import {es} from "date-fns/locale";
import {ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight} from "lucide-react";
import {
  DayPicker,
  useDayPicker,
  type DayButtonProps,
  type DayPickerProps,
  type NavProps,
} from "react-day-picker";
import {es as esDayPicker} from "react-day-picker/locale";

import {cn} from "@/shared/lib/tw-merge/utils";

import {
  calendarCaptionLabelVariants,
  calendarDayButtonVariants,
  calendarDayVariants,
  calendarDisabledVariants,
  calendarHiddenVariants,
  calendarMonthCaptionVariants,
  calendarMonthGridVariants,
  calendarMonthVariants,
  calendarMonthsVariants,
  calendarNavButtonVariants,
  calendarNavGroupVariants,
  calendarNavVariants,
  calendarOutsideVariants,
  calendarSelectedVariants,
  calendarTodayVariants,
  calendarVariants,
  calendarWeekdayVariants,
  calendarWeekdaysVariants,
  calendarWeekVariants,
  calendarWeeksVariants,
} from "./calendar.styles";

const WEEKDAY_LABELS = ["dom", "lun", "mar", "mié", "jue", "vie", "sáb"] as const;

function CalendarNav({
  className,
  onPreviousClick: _onPreviousClick,
  onNextClick: _onNextClick,
  previousMonth,
  nextMonth,
  ...props
}: NavProps) {
  const {goToMonth, months} = useDayPicker();
  const currentMonth = months[0].date;

  const goByMonths = (amount: number) => {
    goToMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + amount, 1));
  };

  return (
    <nav className={cn(calendarNavVariants(), className)} {...props}>
      <div className={calendarNavGroupVariants()}>
        <button
          aria-label="Año anterior"
          className={calendarNavButtonVariants()}
          type="button"
          onClick={() => goByMonths(-12)}
        >
          <ChevronsLeft className="size-4" />
        </button>
        <button
          aria-label="Mes anterior"
          className={calendarNavButtonVariants()}
          disabled={!previousMonth}
          type="button"
          onClick={() => goByMonths(-1)}
        >
          <ChevronLeft className="size-4" />
        </button>
      </div>
      <div className={calendarNavGroupVariants()}>
        <button
          aria-label="Mes siguiente"
          className={calendarNavButtonVariants()}
          disabled={!nextMonth}
          type="button"
          onClick={() => goByMonths(1)}
        >
          <ChevronRight className="size-4" />
        </button>
        <button
          aria-label="Año siguiente"
          className={calendarNavButtonVariants()}
          type="button"
          onClick={() => goByMonths(12)}
        >
          <ChevronsRight className="size-4" />
        </button>
      </div>
    </nav>
  );
}

function CalendarDayButton({className, day: _day, modifiers, ...props}: DayButtonProps) {
  const ref = React.useRef<HTMLButtonElement>(null);

  React.useEffect(() => {
    if (modifiers.focused) {
      ref.current?.focus();
    }
  }, [modifiers.focused]);

  return (
    <button
      ref={ref}
      className={cn(
        calendarDayButtonVariants(),
        modifiers.outside && calendarOutsideVariants(),
        modifiers.today && !modifiers.selected && calendarTodayVariants(),
        modifiers.selected && calendarSelectedVariants(),
        modifiers.disabled && calendarDisabledVariants(),
        className,
      )}
      {...props}
    />
  );
}

function Calendar({
  className,
  classNames,
  showOutsideDays = true,
  captionLayout = "label",
  formatters,
  components,
  ...props
}: DayPickerProps) {
  return (
    <DayPicker
      fixedWeeks
      captionLayout={captionLayout}
      className={cn(calendarVariants(), className)}
      classNames={{
        months: cn(calendarMonthsVariants(), classNames?.months),
        month: cn(calendarMonthVariants(), classNames?.month),
        nav: cn(calendarNavVariants(), classNames?.nav),
        month_caption: cn(calendarMonthCaptionVariants(), classNames?.month_caption),
        caption_label: cn(calendarCaptionLabelVariants(), classNames?.caption_label),
        month_grid: cn(calendarMonthGridVariants(), classNames?.month_grid),
        weekdays: cn(calendarWeekdaysVariants(), classNames?.weekdays),
        weekday: cn(calendarWeekdayVariants(), classNames?.weekday),
        weeks: cn(calendarWeeksVariants(), classNames?.weeks),
        week: cn(calendarWeekVariants(), classNames?.week),
        day: cn(calendarDayVariants(), classNames?.day),
        outside: cn(calendarOutsideVariants(), classNames?.outside),
        disabled: cn(calendarDisabledVariants(), classNames?.disabled),
        hidden: cn(calendarHiddenVariants(), classNames?.hidden),
        ...classNames,
      }}
      components={{
        Nav: CalendarNav,
        DayButton: CalendarDayButton,
        ...components,
      }}
      formatters={{
        formatCaption: (month) => {
          const label = format(month, "LLLL yyyy", {locale: es});

          return label.charAt(0).toUpperCase() + label.slice(1);
        },
        formatWeekdayName: (weekday) => WEEKDAY_LABELS[weekday.getDay()] ?? "",
        ...formatters,
      }}
      locale={esDayPicker}
      showOutsideDays={showOutsideDays}
      weekStartsOn={1}
      {...props}
    />
  );
}

export {Calendar};
