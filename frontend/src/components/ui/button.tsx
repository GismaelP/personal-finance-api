import type { ComponentPropsWithoutRef } from "react";

const primaryButton =
  "px-4 py-2.5 rounded-lg bg-indigo-700 text-sm font-semibold text-white hover:bg-indigo-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-700 disabled:opacity-50";

export function Button({ className, ...props }: ComponentPropsWithoutRef<"button">) {
  return (
    <button {...props} className={className ? `${className} ${primaryButton}` : primaryButton} />
  );
}
