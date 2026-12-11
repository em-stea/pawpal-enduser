"use client";

import {Controller, FieldPath, FieldValues, useFormContext} from "react-hook-form";

import {DatePicker} from "@/shared/components/date-picker/date-picker";
import {Field, FieldError, FieldLabel} from "@/shared/components/field/field";

interface DatePickerFieldProps<T extends FieldValues> {
  label?: string;
  name: FieldPath<T>;
  placeholder?: string;
  className?: string;
  disabled?: boolean;
  disableFuture?: boolean;
}

export function DatePickerField<T extends FieldValues>({
  label,
  name,
  placeholder,
  className,
  disabled,
  disableFuture,
}: DatePickerFieldProps<T>) {
  const {control} = useFormContext<T>();

  return (
    <Controller
      control={control}
      name={name}
      render={({field, fieldState}) => (
        <Field data-invalid={fieldState.invalid}>
          {label && <FieldLabel htmlFor={field.name}>{label}</FieldLabel>}
          <DatePicker
            ref={field.ref}
            className={className}
            disableFuture={disableFuture}
            disabled={disabled}
            id={field.name}
            invalid={fieldState.invalid}
            placeholder={placeholder}
            value={typeof field.value === "string" ? field.value : ""}
            onBlur={field.onBlur}
            onChange={field.onChange}
          />
          {fieldState.invalid && (
            <FieldError className="text-red-400" errors={[fieldState.error]} />
          )}
        </Field>
      )}
    />
  );
}
