import type { InputHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
};

export function Input({ className, id, label, ...props }: InputProps) {
  const inputId = id ?? props.name ?? label.toLowerCase().replaceAll(" ", "-");

  return (
    <label className="block space-y-2 text-sm font-medium text-slate-800" htmlFor={inputId}>
      <span>{label}</span>
      <input
        className={cn(
          "block min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-base outline-none transition focus:border-blue-700 focus:ring-2 focus:ring-blue-700/20",
          className,
        )}
        id={inputId}
        {...props}
      />
    </label>
  );
}
