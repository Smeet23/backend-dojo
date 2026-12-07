import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "shipping-error-analysis-kappa",
    lectures: [7],
    tags: ["error-analysis"],
    type: "number",
    prompt:
      "Two reviewers label 50 traces pass or fail. They agree on 42. Reviewer A passes 40 traces and reviewer B passes 38. Using P_e = p_A,pass × p_B,pass + p_A,fail × p_B,fail and κ = (P_o − P_e) / (1 − P_e), what is Cohen's kappa? Round to two decimal places.",
    answer: 0.53,
    unit: "kappa",
    explanation:
      "P_o = 42/50 = 0.84. P_e = 0.80 × 0.76 + 0.20 × 0.24 = 0.608 + 0.048 = 0.656. κ = (0.84 − 0.656) / 0.344 = 0.184 / 0.344 ≈ 0.53. That is moderate agreement despite 84% raw agreement, so the rubric needs an alignment session.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "shipping-error-analysis-synthetic-data",
    lectures: [7],
    tags: ["error-analysis"],
    type: "mcq",
    prompt:
      "A leasing assistant launches next month and has no production traffic. You need about 100 test queries for error analysis. Which approach do you choose?",
    answer: "Pick dimensions where you expect failures, sample tuples, turn each into a natural message, and review both steps by hand",
    options: [
      "Pick dimensions where you expect failures, sample tuples, turn each into a natural message, and review both steps by hand",
      "Ask a strong LLM once for 100 diverse user queries for a leasing assistant",
      "Few-shot an LLM from five queries the team wrote and generate 100 similar ones",
      "Wait for launch and run error analysis on the first week of real traffic only",
    ],
    explanation:
      "Tuples force coverage across the cases you suspect will break, and one query per tuple gives varied phrasing. A single prompt returns generic, repetitive queries, few-shot generation copies the seeds' style and topics, and waiting means launching blind.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "shipping-error-analysis-reschedule",
    lectures: [7],
    tags: ["error-analysis"],
    type: "scenario",
    prompt:
      "During open coding, a trace shows a resident writing \"can I move my Thursday tour to Friday?\". The agent calls schedule_tour for Friday and replies \"You're all set for Friday!\". Every tool call succeeded, and the reviewer marks it as a success. Later the leasing office reports double-booked tour slots.",
    fields: [
      {
        label: "What did the reviewer miss?",
        options: [
          "No reschedule or cancel tool exists, so the Thursday tour was never removed",
          "The schedule_tour tool returned a silent error that the trace did not record",
          "The resident was misidentified as a prospect, so the wrong calendar was used",
        ],
        answer: "No reschedule or cancel tool exists, so the Thursday tour was never removed",
      },
      {
        label: "Best fix to the error-analysis process",
        options: [
          "Have the reviewer read the system prompt and tool list first, and involve the domain expert in labeling",
          "Ask an LLM to re-review every trace marked as a success",
          "Switch to labeling every downstream symptom in each trace",
        ],
        answer: "Have the reviewer read the system prompt and tool list first, and involve the domain expert in labeling",
      },
    ],
    explanation:
      "Without product context, the booking looks successful. Knowing the tools and business rules reveals the failure. An LLM reviewer lacks the same context, and logging every downstream symptom does not supply it.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "shipping-error-analysis-open-coding",
    lectures: [7],
    tags: ["error-analysis"],
    type: "multiple",
    prompt: "Which of these are good open-coding practice for a beginner? Select all that apply.",
    answers: [
      "Note the first upstream failure in the trace and move on",
      "Write a specific note, such as \"used heavy cream in a vegan recipe\"",
      "Leave the note empty when the trace has no assistant failure",
    ],
    options: [
      "Note the first upstream failure in the trace and move on",
      "Write a specific note, such as \"used heavy cream in a vegan recipe\"",
      "Leave the note empty when the trace has no assistant failure",
      "Start from a fixed checklist like hallucination, verbosity and helpfulness",
      "Record the root cause in the prompt for each failure as you find it",
      "Note input problems such as typos in the user's message",
    ],
    explanation:
      "Downstream symptoms usually follow from the first failure, specific notes cluster well, and empty notes are data too. Fixed checklists miss app-specific failures, root-causing mid-review slows the pass, and typos describe the input, not the assistant.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "shipping-error-analysis-multiturn",
    lectures: [7],
    tags: ["error-analysis"],
    type: "mcq",
    prompt:
      "In a 6-turn conversation, a movie bot hears \"I love sci-fi\" in turn 1 and recommends a romantic comedy in turn 5. The interviewer asks how you would turn this into a test you can run on every change. What do you answer?",
    answer: "Keep the conversation up to just before turn 5, sample the next reply many times, and count how often it ignores the preference",
    options: [
      "Keep the conversation up to just before turn 5, sample the next reply many times, and count how often it ignores the preference",
      "Grade every turn of every conversation with an LLM judge and average the turn scores",
      "Ask a single-turn question, \"recommend a sci-fi movie\", and check the answer",
      "Write an LLM user simulator first and generate thousands of new multi-turn conversations",
    ],
    explanation:
      "Truncating to N − 1 turns and resampling gives a reproducible memory test with a measurable failure rate. A single-turn version removes the memory part that actually failed. Per-turn averages are costly and vague, and simulators should come after you know real user behavior.",
    lessonAnchor: "under-the-hood",
  },
];
