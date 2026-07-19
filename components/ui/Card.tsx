import clsx from "clsx";
import type { HTMLAttributes } from "react";

export function Card({
  className,
  interactive = false,
  ...props
}: HTMLAttributes<HTMLDivElement> & { interactive?: boolean }) {
  return (
    <div
      className={clsx(
        "rounded-lg border border-line bg-surface",
        interactive &&
          "transition-all duration-150 hover:border-line-input hover:shadow-card cursor-pointer",
        className,
      )}
      {...props}
    />
  );
}
