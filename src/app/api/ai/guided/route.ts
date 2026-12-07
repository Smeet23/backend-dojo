import { generateText, Output } from "ai";
import { z } from "zod";
import { getLecture } from "@/content/catalog";
import { readJson } from "@/server/auth";
import { aiRoute, badRequest } from "@/server/ai/guard";
import { deepModel } from "@/server/ai/models";
import { lessonText } from "@/server/ai/lessons";
import { GENAI_SLUGS, stepsFor } from "@/lib/guided";
import { guidedStepSchema } from "@/lib/ai-schemas";

const body = z.object({
  courseId: z.string().max(40),
  slug: z.string().max(80),
  stepId: z.string().max(40),
  answer: z.string().trim().min(20, "Write a few lines for this step first").max(8_000),
  /** The learner's answers to earlier steps, for context. */
  earlier: z.array(z.object({ step: z.string().max(60), answer: z.string().max(8_000) })).max(6),
});

/** Grades one step of a guided design problem against the lesson's reference design. */
export const POST = aiRoute(async (req) => {
  const parsed = body.safeParse(await readJson(req));
  if (!parsed.success) return badRequest(parsed.error.issues[0]?.message ?? "Invalid request");
  const { courseId, slug, stepId, answer, earlier } = parsed.data;
  const lecture = getLecture(courseId, slug);
  if (!lecture?.available) return badRequest("Unknown design problem");
  const step = stepsFor(slug, GENAI_SLUGS.has(slug)).find((s) => s.id === stepId);
  if (!step) return badRequest("Unknown step");

  const { output } = await generateText({
    model: deepModel(),
    maxRetries: 0,
    output: Output.object({ schema: guidedStepSchema }),
    instructions: `You are a system design interviewer grading ONE step of a candidate's answer to "${lecture.title}".
The step is "${step.title}": ${step.prompt}
Grade only this step, against what a strong mid-level to senior candidate says at this point in a real interview.
Use the reference lesson as an answer key, but credit any sound alternative. Be specific and brief; don't restate the whole reference.
score: 85+ strong, 70-84 good with gaps, 50-69 thin, below 50 missing key points.`,
    prompt: `REFERENCE LESSON\n${lessonText(courseId, slug, 14_000)}\n\nEARLIER STEPS BY THE CANDIDATE\n${
      earlier.map((e) => `## ${e.step}\n${e.answer}`).join("\n\n") || "(none)"
    }\n\nTHIS STEP: ${step.title}\n${answer}`,
  });
  return Response.json(output);
});
