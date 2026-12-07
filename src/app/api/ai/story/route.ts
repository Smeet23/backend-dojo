import { generateText, Output } from "ai";
import { z } from "zod";
import { readJson } from "@/server/auth";
import { aiRoute, badRequest } from "@/server/ai/guard";
import { quickModel } from "@/server/ai/models";
import { storyReviewSchema } from "@/lib/ai-schemas";

const body = z.object({
  prompt: z.string().trim().min(5).max(300),
  story: z.string().trim().min(80, "Write a few sentences of the story first").max(6_000),
});

/** Critiques one behavioral story the way an interviewer would hear it. */
export const POST = aiRoute(async (req) => {
  const parsed = body.safeParse(await readJson(req));
  if (!parsed.success) return badRequest(parsed.error.issues[0]?.message ?? "Invalid request");
  const { output } = await generateText({
    model: quickModel(),
    maxRetries: 0,
    output: Output.object({ schema: storyReviewSchema }),
    instructions: `You are a hiring manager for an AI engineer role, hearing a behavioral answer. Judge it on STAR structure, what the candidate
personally did (not "we"), measurable results, how they knew an AI feature worked (evals, metrics), and reflection.
Never invent facts: the tightened version may only reorder, cut and sharpen what the candidate wrote, and may mark gaps as [add: …].
Score: 85+ strong, 70-84 good, 50-69 vague, below 50 not usable yet.`,
    prompt: `QUESTION: ${parsed.data.prompt}\n\nANSWER:\n${parsed.data.story}`,
  });
  return Response.json(output);
});
