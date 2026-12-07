import { readJson } from "@/server/auth";
import { aiRoute, badRequest } from "@/server/ai/guard";
import { chatMessages, streamChat } from "@/server/ai/chat";
import { interviewerInstructions, interviewMaterial, interviewSetup, roundInstructions } from "@/server/ai/interview";
import { getRound } from "@/lib/rounds";

const body = interviewSetup.extend({ messages: chatMessages });

/** Mock interview: the AI interviewer's next turn. */
export const POST = aiRoute(async (req) => {
  const parsed = body.safeParse(await readJson(req));
  if (!parsed.success) return badRequest(parsed.error.issues[0]?.message ?? "Invalid request");
  const material = interviewMaterial(parsed.data);
  if (!material) return badRequest("Pick lectures from this course");
  const round = parsed.data.round ? getRound(parsed.data.round) : undefined;
  const instructions = round ? roundInstructions(round, material) : interviewerInstructions(parsed.data, material);
  return streamChat(instructions, parsed.data.messages);
});
