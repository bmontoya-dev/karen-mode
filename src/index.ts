import { templates, KarenMode } from "./templates";

/**
 * Transforms any message into a Karen-style complaint.
 *
 * @param message - The issue to complain about
 * @param mode - Style of complaint: "default" | "passive" | "yelp"
 * @returns A Karen-ified version of the message
 *
 * @example
 * ```ts
 * karenify("connection timeout");
 * // → "EXCUSE ME?! Connection timeout?! I have been a LOYAL customer..."
 *
 * karenify("null pointer", "passive");
 * // → "Oh no, it's FINE. Null pointer. It's totally fine..."
 *
 * karenify("slow response", "yelp");
 * // → "⭐ 1/5 — Slow response. WORST experience of my life..."
 * ```
 */
export function karenify(message: string, mode: KarenMode = "default"): string {
  const modeTemplates = templates[mode];
  const template = modeTemplates[Math.floor(Math.random() * modeTemplates.length)];
  return template.replace(/{issue}/g, message);
}

export { KarenMode } from "./templates";
