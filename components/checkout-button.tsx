"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";

export function CheckoutButton() {
  const { t } = useI18n();
  const billing = t.billing;
  const [status, setStatus] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function onCheckout() {
    setPending(true);
    setStatus(null);
    try {
      const response = await fetch("/api/checkout", { method: "POST" });
      if (response.status === 503) {
        setStatus(billing.unavailable);
        return;
      }
      if (response.status === 400) {
        setStatus(billing.liveRefused);
        return;
      }
      if (!response.ok) {
        setStatus(billing.failed);
        return;
      }
      const payload = (await response.json()) as { url?: string };
      if (!payload.url) {
        setStatus(billing.failed);
        return;
      }
      window.location.assign(payload.url);
    } catch {
      setStatus(billing.failed);
    } finally {
      setPending(false);
    }
  }

  return (
    <div>
      <p className="text-sm leading-relaxed text-ink-soft">{billing.note}</p>
      <Button type="button" className="mt-4 w-full" disabled={pending} onClick={onCheckout}>
        {billing.checkout}
      </Button>
      {status ? (
        <p role="status" className="mt-3 text-sm text-ink-soft">
          {status}
        </p>
      ) : null}
    </div>
  );
}
