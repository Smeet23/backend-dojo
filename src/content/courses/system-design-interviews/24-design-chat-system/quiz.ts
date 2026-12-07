import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "sd-design-chat-system-storage-estimate",
    lectures: [24],
    tags: ["design-chat-system"],
    type: "number",
    prompt:
      "A chat app has 300M daily active users who each send 50 messages a day. Each stored text message takes 200 bytes, and the server keeps messages for 90 days. How much storage does that need before replication, in TB (1 TB = 10^12 bytes)? Give a whole number.",
    answer: 270,
    unit: "TB",
    explanation:
      "300M × 50 = 15 billion messages a day. 15B × 200 bytes = 3 × 10^12 bytes = 3 TB a day. Over 90 days that is 270 TB, before replication and before media, which goes to object storage.",
    lessonAnchor: "estimates",
  },
  {
    id: "sd-design-chat-system-group-fanout",
    lectures: [24],
    tags: ["design-chat-system"],
    type: "mcq",
    prompt:
      "Your app has normal groups capped at 1,024 members and new broadcast channels where one admin posts to up to 5 million followers. How should each deliver messages?",
    options: [
      "Groups fan out on write to members' devices; channels store each post once and followers pull it when they open the channel",
      "Both fan out on write, pushing every post to every member's device immediately",
      "Both fan out on read, so a group member fetches new messages only when opening the chat",
      "Groups fan out on read; channels fan out on write because posts are rarer",
    ],
    answer:
      "Groups fan out on write to members' devices; channels store each post once and followers pull it when they open the channel",
    explanation:
      "Bounded groups make per-member delivery affordable and keep chats instant. Pushing one post to 5 million devices is a write storm, so huge audiences store once and fan out on read. Pull-only groups would lose the real-time feel of chat.",
    lessonAnchor: "groups-presence-and-media",
  },
  {
    id: "sd-design-chat-system-duplicates",
    lectures: [24],
    tags: ["design-chat-system"],
    type: "scenario",
    prompt:
      "After a release, users on trains report seeing some of their own messages twice in the chat, with consecutive sequence numbers. Logs show the client resent those messages after a socket timeout, and the server stored both copies.",
    fields: [
      {
        label: "Cause",
        options: [
          "The server isn't deduplicating retries on the sender's client message ID",
          "Two gateways assigned the same sequence number to different messages",
          "The recipient's device failed to ack, so the server redelivered the message",
        ],
        answer: "The server isn't deduplicating retries on the sender's client message ID",
      },
      {
        label: "Fix",
        options: [
          "Enforce a unique key on (sender, client_msg_id) and return the original ack for a retry",
          "Stop clients from retrying sends after a timeout",
          "Order messages by client timestamp so duplicates collapse",
        ],
        answer: "Enforce a unique key on (sender, client_msg_id) and return the original ack for a retry",
      },
    ],
    explanation:
      "Two stored copies with consecutive sequence numbers mean the retry was treated as a new message. Deduplicating on the client ID makes sends idempotent, so retries stay safe. Removing retries would lose messages, and timestamps don't identify duplicates.",
    lessonAnchor: "delivery-guarantees-and-ordering",
  },
  {
    id: "sd-design-chat-system-ordering",
    lectures: [24],
    tags: ["design-chat-system"],
    type: "mcq",
    prompt: "How should a chat system decide the order of messages within one conversation?",
    options: [
      "Route the conversation through one partition that assigns increasing sequence numbers, and render by sequence",
      "Sort by the timestamp each phone attaches when the user taps send",
      "Use one global counter across all conversations so every message has a total order",
      "Rely on the WebSocket connection, since TCP delivers bytes in order",
    ],
    answer:
      "Route the conversation through one partition that assigns increasing sequence numbers, and render by sequence",
    explanation:
      "A per-conversation sequence gives every device the same order and lets clients spot gaps. Phone clocks drift, a global counter is a needless bottleneck, and TCP orders bytes on one connection only, not messages from different senders.",
    lessonAnchor: "delivery-guarantees-and-ordering",
  },
  {
    id: "sd-design-chat-system-send-order",
    lectures: [24],
    tags: ["design-chat-system"],
    type: "order",
    prompt: "Alice sends a message to Bob, who is online. Put the server-side steps in the correct order.",
    steps: [
      "Deduplicate on Alice's client message ID",
      "Assign the next sequence number in the conversation",
      "Write the message durably to the message store",
      "Ack Alice so her app shows one tick",
      "Look up Bob's gateway in the session registry and push the message",
      "Receive Bob's delivery ack and send Alice a delivered receipt",
    ],
    explanation:
      "Dedup and sequencing come first so retries stay idempotent and order is fixed. The ack follows the durable write, because one tick promises the server has the message. Routing and receipts come after.",
    lessonAnchor: "high-level-design",
  },
];
