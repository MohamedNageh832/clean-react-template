import { FC, ReactNode, useRef } from "react";
import { Button } from "../ui";
import { Input, InputProps } from "./Input";
import { ButtonProps } from "../ui/Button";

export type FileInputProps = InputProps & {
  variant?: ButtonProps["variant"];
  children: ReactNode;
  dataTour?: string;
};

export const FileInput: FC<FileInputProps> = (props) => {
  const { children, variant, className, dataTour, ...otherProps } = props;
  const inputRef = useRef<HTMLInputElement>(null);

  const handleClick = () => {
    if (!inputRef.current) return;
    inputRef.current.click();
  };

  return (
    <section className="relative" data-tour={dataTour}>
      <Input type="file" ref={inputRef} className="hidden" {...otherProps} />
      <Button onClick={handleClick} variant={variant} className={className}>
        {children}
      </Button>
    </section>
  );
};
