"use client";

import type { ReactNode } from "react";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function ExternalLink({
  href,
  children,
  className,
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  const { t } = useI18n();
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "underline decoration-ink/30 underline-offset-4 hover:decoration-ink",
        className,
      )}
    >
      {children}
      <span className="sr-only"> ({t.opensNew})</span>
      <span aria-hidden="true"> ↗</span>
    </a>
  );
}
