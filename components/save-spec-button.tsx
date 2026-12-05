"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";
import { saveSpec, type SpecKind } from "@/lib/specs";

export function SaveSpecButton({
  kind,
  name,
  yaml,
  tone = "paper",
}: {
  kind: SpecKind;
  name: string;
  yaml: string;
  tone?: "paper" | "dark";
}) {
  const { t } = useI18n();
  const account = t.account;
  const [status, setStatus] = useState<string | null>(null);

  async function onSave() {
    const result = await saveSpec({ kind, name, yaml });
    if (result.ok) {
      setStatus(account.saved);
      return;
    }
    if (result.reason === "unconfigured") setStatus(account.saveUnavailable);
    else if (result.reason === "signed-out") setStatus(account.saveNeedsAuth);
    else setStatus(account.saveFailed);
  }

  return (
    <div className="mt-4">
      <Button
        type="button"
        size="sm"
        variant={tone === "dark" ? "outlineLight" : "outline"}
        onClick={onSave}
      >
        {account.save}
      </Button>
      {status ? (
        <p
          role="status"
          className={tone === "dark" ? "mt-2 text-sm text-cream-dim" : "mt-2 text-sm text-ink-soft"}
        >
          {status}
        </p>
      ) : null}
    </div>
  );
}
