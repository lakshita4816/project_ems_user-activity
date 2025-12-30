import * as React from "react";
import { cn } from "./utils";

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "secondary";
}

function Badge({ className, variant = "default", ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-medium",
        variant === "default" && "bg-blue-100 text-blue-800 border-blue-200",
        variant === "secondary" && "bg-gray-100 text-gray-800 border-gray-200",
        className
      )}
      {...props}
    />
  );
}

export { Badge };

