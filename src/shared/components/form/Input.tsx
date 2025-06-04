import * as React from "react";
import { cn } from "@/shared/utils";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  fitContent?: boolean;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, fitContent, type, onChange, onInput, ...props }, ref) => {
    const handleFitContent = (e: React.ChangeEvent<HTMLInputElement>) => {
      e.target.style.width = `${e.target.value.length}ch`;
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      if (onChange) onChange(e);
      if (fitContent) handleFitContent(e);
    };

    const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
      if (onInput) onInput(e);
      if (fitContent) handleFitContent(e);
    };

    return (
      <input
        type={type}
        className={cn(
          "flex h-10 w-full rounded-full border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
          fitContent && "min-w-[100px] w-[100px]",
          className
        )}
        ref={ref}
        {...props}
        onChange={handleChange}
        onInput={handleInput}
      />
    );
  }
);
Input.displayName = "Input";

export { Input };
