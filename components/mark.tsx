import { cn } from "@/lib/utils";

export function Mark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={cn("size-6", className)}
      aria-hidden="true"
    >
      <circle
        cx="16"
        cy="16"
        r="10"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <circle cx="16" cy="16" r="2.1" fill="currentColor" />
      <path
        d="M16 2.75v3.6M16 25.65v3.6M2.75 16h3.6M25.65 16h3.6"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  );
}
