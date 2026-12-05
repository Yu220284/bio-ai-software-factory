import { createClient } from "@/lib/supabase/client";

export type SpecKind = "lab" | "clinic";

export type SaveSpecInput = {
  kind: SpecKind;
  name: string;
  yaml: string;
};

export type SaveSpecResult =
  | { ok: true }
  | { ok: false; reason: "unconfigured" | "signed-out" | "failed" };

/**
 * Client-only helper. Import it from a Client Component.
 * Do not call it from a Server Component, a route handler, or `proxy.ts`.
 * It uses the browser Supabase client and inserts into `public.specs`.
 *
 * The dashboard semi-bespoke spec calls:
 *
 *   await saveSpec({ kind: "lab", name, yaml })
 *
 * The clinic configurator is not in this branch. When it exists, call:
 *
 *   await saveSpec({ kind: "clinic", name, yaml })
 *
 * `name` is the spec title and `yaml` is the spec text.
 * Returns `{ ok: false, reason: "unconfigured" }` when the Supabase URL or
 * anon key is missing, `"signed-out"` when there is no session, and
 * `"failed"` when the insert errors. RLS keeps the row on the signed-in
 * user (`user_id` defaults to `auth.uid()`).
 */
export async function saveSpec(input: SaveSpecInput): Promise<SaveSpecResult> {
  const supabase = createClient();
  if (!supabase) return { ok: false, reason: "unconfigured" };
  const { data } = await supabase.auth.getUser();
  if (!data.user) return { ok: false, reason: "signed-out" };
  const { error } = await supabase.from("specs").insert({
    user_id: data.user.id,
    kind: input.kind,
    name: input.name,
    yaml: input.yaml,
  });
  return error ? { ok: false, reason: "failed" } : { ok: true };
}
