import { generateSubjectLines } from "@/lib/mockAi";
import { createMockSSEStream, SSE_RESPONSE_HEADERS } from "@/lib/sse";
import { estimateTokens } from "@/lib/tokenEstimate";
import type { SubjectLinesRequestBody } from "@/types/ai";

/**
 * Mocked route handler -- no real Anthropic API call happens here. See
 * CLAUDE.md for exactly what would change to wire this to a real
 * `streamText()` call via the Vercel AI SDK.
 */
export async function POST(request: Request) {
  let payload: SubjectLinesRequestBody;
  try {
    payload = await request.json();
  } catch {
    return new Response(JSON.stringify({ error: "Invalid request body." }), {
      status: 400,
    });
  }

  if (payload.simulateOutage) {
    return new Response(
      JSON.stringify({ error: "AI features temporarily unavailable." }),
      { status: 503 }
    );
  }

  const body = payload.body ?? "";
  const subjectLines = generateSubjectLines(body);

  const usage = {
    inputTokens: estimateTokens(body),
    outputTokens: estimateTokens(subjectLines.join(" ")),
  };

  const stream = createMockSSEStream(subjectLines, usage);

  return new Response(stream, { headers: SSE_RESPONSE_HEADERS });
}
