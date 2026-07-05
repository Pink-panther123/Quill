/**
 * Rough token estimate using the common ~4-characters-per-token heuristic.
 * This is not a real tokenizer -- it exists only so the mocked AI routes can
 * report plausible-looking input/output token counts to the cost tracker.
 */
export function estimateTokens(text: string): number {
  if (!text) return 0;
  return Math.max(1, Math.ceil(text.length / 4));
}
