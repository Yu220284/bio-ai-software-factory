"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";
import { createClient } from "@/lib/supabase/client";

export type AuthStatus = "unavailable" | "error" | null;

export function AuthButton({ onStatus }: { onStatus: (status: AuthStatus) => void }) {
  const { t } = useI18n();
  const account = t.account;
  const [signedIn, setSignedIn] = useState(false);

  useEffect(() => {
    const supabase = createClient();
    if (!supabase) return;
    supabase.auth.getUser().then(({ data }) => {
      setSignedIn(Boolean(data.user));
    });
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      setSignedIn(Boolean(session?.user));
    });
    return () => data.subscription.unsubscribe();
  }, []);

  async function signIn() {
    const supabase = createClient();
    if (!supabase) {
      onStatus("unavailable");
      return;
    }
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: `${window.location.origin}/auth/callback` },
    });
    if (error) onStatus("error");
  }

  async function signOut() {
    const supabase = createClient();
    if (!supabase) return;
    await supabase.auth.signOut();
    setSignedIn(false);
    onStatus(null);
  }

  return signedIn ? (
    <Button type="button" size="sm" variant="outline" onClick={signOut}>
      {account.signOut}
    </Button>
  ) : (
    <Button type="button" size="sm" variant="outline" aria-label={account.signInGoogle} onClick={signIn}>
      {account.signIn}
    </Button>
  );
}
