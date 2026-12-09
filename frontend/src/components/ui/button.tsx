import type { ComponentPropsWithoutRef } from "react";

const primaryButton =
  "cursor-pointer rounded-full bg-violet-700 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-violet-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-700 disabled:cursor-default disabled:opacity-50";

export function Button({ className, ...props }: ComponentPropsWithoutRef<"button">) {
  return (
    <button {...props} className={className ? `${className} ${primaryButton}` : primaryButton} />
  );
}
