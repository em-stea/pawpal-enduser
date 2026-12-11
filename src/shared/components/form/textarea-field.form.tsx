"use client";

import {Controller, FieldPath, FieldValues, useFormContext} from "react-hook-form";

import {Field, FieldError, FieldLabel} from "@/shared/components/field/field";
import {Textarea} from "@/shared/components/textarea/textarea";

interface TextareaFieldProps<T extends FieldValues> extends Omit<
  React.ComponentProps<typeof Textarea>,
  "name" | "value"
> {
  label?: string;
  name: FieldPath<T>;
  placeholder?: string;
}

export function TextareaField<T extends FieldValues>({
  label,
  name,
  placeholder,
  className,
  onChange,
  onBlur,
  ...props
}: TextareaFieldProps<T>) {
  const {control} = useFormContext<T>();

  return (
    <Controller
      control={control}
      name={name}
      render={({field, fieldState}) => (
        <Field data-invalid={fieldState.invalid}>
          {label && <FieldLabel htmlFor={field.name}>{label}</FieldLabel>}
          <Textarea
            {...props}
            ref={field.ref}
            aria-invalid={fieldState.invalid}
            className={className}
            id={field.name}
            name={field.name}
            placeholder={placeholder}
            value={field.value ?? ""}
            onBlur={(event) => {
              field.onBlur();
              onBlur?.(event);
            }}
            onChange={(event) => {
              field.onChange(event);
              onChange?.(event);
            }}
          />
          {fieldState.invalid && (
            <FieldError className="text-red-400" errors={[fieldState.error]} />
          )}
        </Field>
      )}
    />
  );
}
