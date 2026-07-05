/**
 * Illustrative Claude Haiku pricing for this demo only. This project never
 * calls the real Anthropic API (see CLAUDE.md), so these numbers are not
 * fetched live -- they exist purely so the cost-tracking sidebar has
 * realistic-looking math to display. Update alongside real published Haiku
 * pricing if this project is ever wired to a real integration.
 */
export const HAIKU_INPUT_PRICE_PER_M_TOKENS = 1.0; // $ per 1,000,000 input tokens
export const HAIKU_OUTPUT_PRICE_PER_M_TOKENS = 5.0; // $ per 1,000,000 output tokens

/** Hard session spending limit, in USD. Crossing this disables both AI features. */
export const SPENDING_LIMIT_USD = 2.0;

export function calculateCost(inputTokens: number, outputTokens: number): number {
  const inputCost = (inputTokens / 1_000_000) * HAIKU_INPUT_PRICE_PER_M_TOKENS;
  const outputCost = (outputTokens / 1_000_000) * HAIKU_OUTPUT_PRICE_PER_M_TOKENS;
  return inputCost + outputCost;
}
