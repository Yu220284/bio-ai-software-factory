"use client";

import Link from "next/link";
import { useI18n } from "@/lib/i18n";

export function BillingResult({ status }: { status: "success" | "cancel" | "error" }) {
  const { t } = useI18n();
  const title =
    status === "success"
      ? t.billing.successTitle
      : status === "cancel"
        ? t.billing.cancelTitle
        : t.account.callbackError;
  const body =
    status === "success"
      ? t.billing.successBody
      : status === "cancel"
        ? t.billing.cancelBody
        : t.account.unavailable;

  return (
    <section className="mx-auto w-full max-w-3xl px-5 py-24 md:px-8">
      <p className="kicker">{t.descriptor}</p>
      <h1 className="font-display mt-3 text-4xl text-ink md:text-5xl">{title}</h1>
      <p className="mt-5 text-lg leading-relaxed text-ink-soft">{body}</p>
      <Link href="/" className="mt-8 inline-flex text-sm text-ink underline">
        {t.billing.back}
      </Link>
    </section>
  );
}
