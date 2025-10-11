import type { HTMLAttributes } from "react";
import { cn } from "../../lib/utils";

interface ProgressProps extends HTMLAttributes<HTMLDivElement> {
  value: number;
  className?: string;
}

export function Progress({ value, className, ...props }: ProgressProps) {
  return (
    <div className={cn("w-full bg-gray-200 rounded-full h-2", className)} {...props}>
      <div
        className="bg-blue-600 h-2 rounded-full transition-all duration-300"
        style={{ width: `${value}%` }}
      />
    </div>
  );
} 