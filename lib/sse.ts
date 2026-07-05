import type { StreamEvent, TokenUsage } from "@/types/ai";

function randomDelay(minMs: number, maxMs: number): Promise<void> {
  const ms = minMs + Math.random() * (maxMs - minMs);
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function encodeEvent(event: StreamEvent): Uint8Array {
  return new TextEncoder().encode(`data: ${JSON.stringify(event)}\n\n`);
}

/**
 * Builds a real ReadableStream that emits Server-Sent-Events-shaped chunks,
 * word by word, for each item in `items`, followed by a final "done" event
 * carrying fabricated token usage. This mirrors the envelope a real Vercel AI
 * SDK `streamText().toDataStreamResponse()` call would produce, so a future
 * real integration only needs to change what feeds into this helper -- not
 * how the client consumes it.
 */
export function createMockSSEStream(
  items: string[],
  usage: TokenUsage,
  options?: { minChunkDelayMs?: number; maxChunkDelayMs?: number }
): ReadableStream<Uint8Array> {
  const minDelay = options?.minChunkDelayMs ?? 40;
  const maxDelay = options?.maxChunkDelayMs ?? 90;

  return new ReadableStream<Uint8Array>({
    async start(controller) {
      try {
        for (let index = 0; index < items.length; index++) {
          const words = items[index].split(" ");
          for (const word of words) {
            controller.enqueue(
              encodeEvent({ type: "chunk", index, text: word + " " })
            );
            await randomDelay(minDelay, maxDelay);
          }
          controller.enqueue(encodeEvent({ type: "line-done", index }));
        }
        controller.enqueue(encodeEvent({ type: "done", usage }));
      } catch {
        controller.enqueue(
          encodeEvent({ type: "error", message: "Stream generation failed." })
        );
      } finally {
        controller.close();
      }
    },
  });
}

export const SSE_RESPONSE_HEADERS = {
  "Content-Type": "text/event-stream",
  "Cache-Control": "no-cache, no-transform",
  Connection: "keep-alive",
};
