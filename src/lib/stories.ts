/** Behavioral prompts an AI engineer should have a story ready for. */
export type StoryPrompt = { id: string; prompt: string; hint: string };

export const STORY_PROMPTS: StoryPrompt[] = [
  { id: "shipped-genai", prompt: "Tell me about a GenAI feature you shipped. How did you know it worked?", hint: "Name the eval: the dataset, the metric, the before/after number, and what users did differently." },
  { id: "model-misbehaved", prompt: "Tell me about a time the model misbehaved in production.", hint: "Symptom, how you noticed, the root cause (prompt, retrieval, data, provider), the fix, and the guard you added." },
  { id: "tradeoff", prompt: "Describe a technical trade-off you owned: quality vs latency vs cost.", hint: "The options with numbers, who you consulted, what you chose and what you gave up." },
  { id: "disagreement", prompt: "Tell me about a disagreement with a teammate or PM.", hint: "Their view stated fairly, the data you brought, how it was decided, and the relationship after." },
  { id: "failure", prompt: "Tell me about a failure or a project that didn't go to plan.", hint: "Own your part. What you'd do differently, and evidence that you since did." },
  { id: "ambiguity", prompt: "Tell me about a time you worked with an ambiguous or changing problem.", hint: "How you narrowed it: questions asked, a prototype, an eval set, a decision log." },
  { id: "learned-fast", prompt: "Tell me about something you had to learn quickly.", hint: "What, why, how (sources, small experiments) and what you shipped with it." },
  { id: "why-ai", prompt: "Why AI engineering, and why this company?", hint: "One real reason from your work, one specific thing about the company's product or stack." },
];
