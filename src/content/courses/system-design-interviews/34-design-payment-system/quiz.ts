import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "sd-design-payment-system-ledger-size",
    lectures: [34],
    tags: ["design-payment-system"],
    type: "number",
    prompt:
      "A marketplace processes 6 million payments per day. Each payment writes 5 ledger entries (capture, fee and payout legs), and each entry row takes 200 bytes. How much ledger storage accrues in one 365-day year, in GB (1 GB = 10^9 bytes)? Give a whole number.",
    answer: 2190,
    unit: "GB",
    explanation:
      "6M × 5 = 30M entries per day. 30M × 200 B = 6 GB per day. 6 × 365 = 2,190 GB, about 2.2 TB a year. That fits a sharded relational database, and entries are kept for years because they are the audit trail.",
    lessonAnchor: "estimates",
  },
  {
    id: "sd-design-payment-system-timeout",
    lectures: [34],
    tags: ["design-payment-system"],
    type: "mcq",
    prompt:
      "Your payment service calls the PSP to charge a card. After 10 seconds the call times out with no response. The customer is still on the checkout page. What should the service do?",
    options: [
      "Mark the attempt unknown, query the PSP's status API for that attempt, and retry only with the same PSP idempotency key",
      "Retry the charge immediately with a new idempotency key, since the first call failed",
      "Mark the payment failed and ask the customer to pay again",
      "Mark the payment succeeded, since most charges succeed, and fix it during reconciliation",
    ],
    answer:
      "Mark the attempt unknown, query the PSP's status API for that attempt, and retry only with the same PSP idempotency key",
    explanation:
      "A timeout does not mean the charge failed; the PSP may have charged the card. A new key or asking the customer to pay again risks a double charge. Assuming success ships goods without payment. Querying status and reusing the same key gives a safe answer.",
    lessonAnchor: "deep-dives",
  },
  {
    id: "sd-design-payment-system-backwards-state",
    lectures: [34],
    tags: ["design-payment-system"],
    type: "scenario",
    prompt:
      "Support reports a few orders cancelled even though customers were charged. For each, the logs show a payment.succeeded webhook processed at 10:00:02, then a payment.failed webhook for an earlier attempt processed at 10:00:05. The handler runs `UPDATE payments SET status = $new WHERE payment_id = $id`.",
    fields: [
      {
        label: "Cause",
        options: [
          "An out-of-order webhook overwrote a final state because updates are unconditional",
          "The PSP sent a duplicate webhook that should have been deduplicated by event ID",
          "The outbox relay published the payment events to Kafka twice",
        ],
        answer: "An out-of-order webhook overwrote a final state because updates are unconditional",
      },
      {
        label: "Fix",
        options: [
          "Make each transition a conditional update that only moves from allowed prior states",
          "Process webhooks in the order of their HTTP arrival time on a single thread",
          "Ignore failed webhooks and rely on the nightly reconciliation",
        ],
        answer: "Make each transition a conditional update that only moves from allowed prior states",
      },
    ],
    explanation:
      "The two events are different, so event-ID dedup does not catch them. Webhooks can arrive out of order, so the state machine must refuse to leave a final state. A conditional UPDATE with an allowed-from list makes stale events no-ops.",
    lessonAnchor: "failure-modes",
  },
  {
    id: "sd-design-payment-system-ledger",
    lectures: [34],
    tags: ["design-payment-system"],
    type: "multiple",
    prompt: "Which statements about the double-entry ledger in this design are correct? Select all that apply.",
    options: [
      "Every journal's debits must equal its credits, checked in the same transaction as the write",
      "A wrong entry is fixed by writing a reversing journal, not by updating the row",
      "Any account balance can be rebuilt by summing its entries",
      "Amounts should be stored as floating-point rupees so fractional fees are exact",
      "A stored balance column updated in place gives the same audit trail with fewer rows",
    ],
    answers: [
      "Every journal's debits must equal its credits, checked in the same transaction as the write",
      "A wrong entry is fixed by writing a reversing journal, not by updating the row",
      "Any account balance can be rebuilt by summing its entries",
    ],
    explanation:
      "Balanced, append-only journals are what make the ledger auditable and rebuildable. Floats cannot represent many decimal amounts exactly, so money uses integer minor units. An updated balance column keeps no history of how it got there.",
    lessonAnchor: "deep-dives",
  },
  {
    id: "sd-design-payment-system-stuck-upi",
    lectures: [34],
    tags: ["design-payment-system"],
    type: "mcq",
    prompt:
      "An interviewer asks: \"A customer approved a UPI payment and money left their bank account, but your webhook never arrived. How does your design make sure the order still completes?\"",
    options: [
      "A poller queries the PSP's status API for payments stuck in processing, and daily reconciliation against the settlement file catches anything left",
      "The customer's app retries the payment with a new idempotency key after 60 seconds",
      "The PSP guarantees webhook delivery, so this case cannot happen",
      "The order service waits for the webhook indefinitely and the customer contacts support",
    ],
    answer:
      "A poller queries the PSP's status API for payments stuck in processing, and daily reconciliation against the settlement file catches anything left",
    explanation:
      "PSPs retry webhooks, but a delivery can still fail for hours if your endpoint or their sender has problems. A status poller gives a fast backstop, and reconciliation is the final proof. A new idempotency key would risk charging the customer twice.",
    lessonAnchor: "high-level-design",
  },
];
