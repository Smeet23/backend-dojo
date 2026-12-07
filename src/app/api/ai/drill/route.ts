import { generateText, Output } from "ai";
import { z } from "zod";
import { readJson } from "@/server/auth";
import { aiRoute, badRequest } from "@/server/ai/guard";
import { deepModel } from "@/server/ai/models";
import { getDrill } from "@/lib/drills";
import { drillReviewSchema } from "@/lib/ai-schemas";

const body = z.object({
  drillId: z.string().max(60),
  code: z.string().trim().min(40, "Paste your solution first").max(20_000),
  minutesUsed: z.number().int().min(0).max(600),
});

/** Reviews a pasted solution to an AI coding drill like an interviewer reading it at the end of the round. */
export const POST = aiRoute(async (req) => {
  const parsed = body.safeParse(await readJson(req));
  if (!parsed.success) return badRequest(parsed.error.issues[0]?.message ?? "Invalid request");
  const drill = getDrill(parsed.data.drillId);
  if (!drill) return badRequest("Unknown drill");
  const { output } = await generateText({
    model: deepModel(),
    maxRetries: 0,
    output: Output.object({ schema: drillReviewSchema }),
    instructions: `You are the interviewer at the end of a ${drill.minutes}-minute practical coding round ("${drill.title}").
Read the candidate's Python carefully and trace the given tests and the obvious edge cases by hand. Only report bugs you can show with
a concrete input. Working, readable, tested code beats clever code. Score: 85+ strong hire, 70-84 hire, 50-69 borderline, below 50 not yet.
They used ${parsed.data.minutesUsed} of ${drill.minutes} minutes; mention it only if it matters.`,
    prompt: `PROBLEM\n${drill.prompt}\n\nSIGNATURE\n${drill.signature}\n\nTESTS\n${drill.tests}\n\nCANDIDATE CODE\n${parsed.data.code}`,
  });
  return Response.json(output);
});
