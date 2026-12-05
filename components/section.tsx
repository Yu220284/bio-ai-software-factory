import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Section({
  id,
  children,
  tone = "paper",
  className,
}: {
  id?: string;
  children: ReactNode;
  tone?: "paper" | "sand";
  className?: string;
}) {
  return (
    <section
      id={id}
      className={cn(
        "scroll-mt-20 px-5 py-20 md:px-8 md:py-28",
        tone === "sand" ? "bg-sand" : "bg-paper",
        className,
      )}
    >
      <div className="mx-auto w-full min-w-0 max-w-6xl">{children}</div>
    </section>
  );
}

export function SectionIntro({
  kicker,
  title,
  lede,
}: {
  kicker: string;
  title: string;
  lede?: string;
}) {
  return (
    <div className="max-w-3xl">
      <p className="kicker">{kicker}</p>
      <h2 className="font-display mt-3 text-[2.35rem] leading-[1.08] text-balance text-ink md:text-5xl">
        {title}
      </h2>
      {lede ? (
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-soft">
          {lede}
        </p>
      ) : null}
    </div>
  );
}
