"use client";

import {Controller, FieldPath, FieldValues, useFormContext} from "react-hook-form";

import {Field, FieldError, FieldLabel} from "@/shared/components/field/field";
import {Input} from "@/shared/components/input/input";
import {Text} from "@/shared/components/text/text";

function isFile(value: unknown): value is File {
  return value instanceof File;
}

interface FileFieldProps<T extends FieldValues> extends Omit<
  React.ComponentProps<typeof Input>,
  "name" | "type" | "value"
> {
  label?: string;
  name: FieldPath<T>;
  description?: string;
}

export function FileField<T extends FieldValues>({
  label,
  name,
  description,
  className,
  onChange,
  onBlur,
  ...props
}: FileFieldProps<T>) {
  const {control} = useFormContext<T>();

  return (
    <Controller
      control={control}
      name={name}
      render={({field, fieldState}) => (
        <Field data-invalid={fieldState.invalid}>
          {label && <FieldLabel htmlFor={field.name}>{label}</FieldLabel>}
          <Input
            {...props}
            ref={field.ref}
            aria-invalid={fieldState.invalid}
            className={
              className ??
              "cursor-pointer file:mr-3 file:cursor-pointer file:rounded-md file:border-0 file:bg-tertiary-850 file:px-3 file:py-1 file:text-primary-300"
            }
            id={field.name}
            name={field.name}
            type="file"
            onBlur={(event) => {
              field.onBlur();
              onBlur?.(event);
            }}
            onChange={(event) => {
              field.onChange(event.target.files?.[0]);
              onChange?.(event);
            }}
          />
          {description && (
            <Text className="text-tertiary-500" variant="caption.1">
              {description}
            </Text>
          )}
          {isFile(field.value) && (
            <Text className="text-tertiary-400" variant="body.1">
              {field.value.name}
            </Text>
          )}
          {fieldState.invalid && (
            <FieldError className="text-red-400" errors={[fieldState.error]} />
          )}
        </Field>
      )}
    />
  );
}
