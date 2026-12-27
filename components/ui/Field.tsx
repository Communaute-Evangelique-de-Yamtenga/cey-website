import type { InputHTMLAttributes, TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

const CONTROL =
  "mt-2 w-full rounded-2xl border border-border-strong bg-white px-4 py-3.5 text-base text-ink outline-none transition-shadow focus:border-blue focus:ring-4 focus:ring-blue/15";

type FieldProps = { label: string; className?: string } & (
  | ({ multiline?: false } & InputHTMLAttributes<HTMLInputElement>)
  | ({ multiline: true } & TextareaHTMLAttributes<HTMLTextAreaElement>)
);

export function Field({ label, className, ...props }: FieldProps) {
  return (
    <label className={cn("block text-[15px] font-medium text-ink", className)}>
      {label}
      {props.multiline ? (
        <TextareaControl {...props} />
      ) : (
        <InputControl {...props} />
      )}
    </label>
  );
}

function TextareaControl({ multiline, ...rest }: { multiline: true } & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  void multiline;
  return <textarea className={cn(CONTROL, "resize-y")} {...rest} />;
}

function InputControl({ multiline, ...rest }: { multiline?: false } & InputHTMLAttributes<HTMLInputElement>) {
  void multiline;
  return <input className={CONTROL} {...rest} />;
}
