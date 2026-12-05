import { en, type Copy } from "@/lib/copy/en";
import { ja } from "@/lib/copy/ja";

export type { Copy };
export type Lang = "en" | "ja";

export const copy: Record<Lang, Copy> = { en, ja };
