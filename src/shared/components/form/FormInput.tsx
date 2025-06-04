import {
  ChangeEvent,
  forwardRef,
  HTMLInputTypeAttribute,
  KeyboardEvent,
} from "react";
import { FormDescription, FormItem } from "./Form";
import { Input, InputProps } from "./Input";
import { Label } from "./Label";
import { cn } from "@/shared/utils";

export type FormInputProps = InputProps & {
  id?: string;
  name?: string;
  type?: HTMLInputTypeAttribute;
  label?: string;
  value?: string | number;
  placeholder?: string;
  description?: string;
  className?: string;
  error?: string;
  autoFocus?: boolean;
  inline?: boolean;
  fitContent?: boolean;
  onChange?: (e: ChangeEvent<HTMLInputElement>) => void;
  onKeyDown?: (e: KeyboardEvent<HTMLInputElement>) => void;
};

type FormInputRef = HTMLInputElement;

const FormInput = forwardRef<FormInputRef, FormInputProps>((props, ref) => {
  const {
    id,
    name,
    label,
    description,
    className,
    error,
    inline,
    fitContent,
    ...otherProps
  } = props || {};

  return (
    <FormItem
      className={cn(
        "flex flex-col gap-2",
        inline && " flex-row space-y-0 items-center",
        !fitContent && "grow"
      )}
    >
      {label && (
        <Label className="" htmlFor={id || name}>
          {label}
        </Label>
      )}

      <section className="flex flex-col gap-2 grow">
        <Input
          id={id || name}
          name={name}
          ref={ref}
          className={cn({ " border-2 border-destructive": error }, className)}
          fitContent={fitContent}
          {...otherProps}
        />
        {description && <FormDescription>{description}</FormDescription>}
        {error && <p className="text-sm font-bold text-destructive">{error}</p>}
      </section>
    </FormItem>
  );
});

export { FormInput };
