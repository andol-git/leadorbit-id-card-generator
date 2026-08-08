import type { SelectHTMLAttributes } from "react";
import clsx from "clsx";

type SelectProps = SelectHTMLAttributes<HTMLSelectElement>;

export const Select = ({ className, children, ...props }: SelectProps) => {
  return (
    <select
      className={clsx(
        "w-full rounded-lg border border-slate-300 bg-white px-3 py-2",
        "focus:border-blue-500",
        "focus:outline-none",
        "focus:ring-2",
        "focus:ring-blue-500",
        className,
      )}
      {...props}
    >
      {children}
    </select>
  );
};
