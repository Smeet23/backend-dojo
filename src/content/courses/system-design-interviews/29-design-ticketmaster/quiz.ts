import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "sd-design-ticketmaster-admission",
    lectures: [29],
    tags: ["design-ticketmaster"],
    type: "number",
    prompt:
      "A stadium on-sale has 60,000 seats. Each order buys 4 tickets on average, and the waiting room admits 1,500 users per minute. Assume every admitted user completes one order and there are no abandoned holds. How many minutes until the event sells out? Give a whole number.",
    answer: 10,
    unit: "minutes",
    explanation:
      "60,000 ÷ 4 = 15,000 orders. 15,000 ÷ 1,500 per minute = 10 minutes. The admission rate is set from inventory and checkout capacity, not from crowd size.",
    lessonAnchor: "estimates",
  },
  {
    id: "sd-design-ticketmaster-hold",
    lectures: [29],
    tags: ["design-ticketmaster"],
    type: "mcq",
    prompt:
      "Users get 10 minutes to pay after selecting seats. Seats live in Postgres, sharded by event. Which hold mechanism do you choose?",
    options: [
      "A single conditional UPDATE that sets status HELD with a hold ID and held_until, succeeding only if every seat is available or its hold has expired",
      "SELECT ... FOR UPDATE on the seat rows when the user picks seats, committing after the payment succeeds",
      "Mark the seats HELD in application memory on the booking server that handled the request",
      "Let users pay first, then check whether the seats are still available and assign them",
    ],
    answer:
      "A single conditional UPDATE that sets status HELD with a hold ID and held_until, succeeding only if every seat is available or its hold has expired",
    explanation:
      "The conditional update holds row locks for milliseconds and treats expired holds as available, so no cron job is needed for correctness. A row lock held through checkout exhausts connections and leaks on crashes. Paying first produces mass refunds under contention.",
    lessonAnchor: "deep-dives",
  },
  {
    id: "sd-design-ticketmaster-paid-no-seat",
    lectures: [29],
    tags: ["design-ticketmaster"],
    type: "scenario",
    prompt:
      "Support reports a handful of users charged with no tickets. Logs show their payment webhooks arrived 11–14 minutes after their holds were created. Holds last 10 minutes, and the booking step runs UPDATE seats SET status = 'BOOKED' WHERE hold_id = :h AND status = 'HELD', which returned 0 rows for these users.",
    fields: [
      {
        label: "Cause",
        options: [
          "The holds expired during slow payments and other users took the seats, so the conditional booking update matched nothing",
          "The payment provider charged the users twice because the idempotency key was missing",
          "The webhook handler crashed before writing the booking row",
        ],
        answer:
          "The holds expired during slow payments and other users took the seats, so the conditional booking update matched nothing",
      },
      {
        label: "Next step",
        options: [
          "Refund automatically whenever the conditional booking update returns zero rows, alert on the rate, and consider extending a hold once while payment is in progress",
          "Remove the status check from the booking update so the paying user always gets the seats",
          "Lower the hold time to 5 minutes so payments finish sooner",
        ],
        answer:
          "Refund automatically whenever the conditional booking update returns zero rows, alert on the rate, and consider extending a hold once while payment is in progress",
      },
    ],
    explanation:
      "The conditional update did its job and prevented a double sale. The missing piece is the compensating refund and a hold that fits slow payment flows. Dropping the check would sell the same seat twice.",
    lessonAnchor: "failure-modes",
  },
  {
    id: "sd-design-ticketmaster-waiting-room",
    lectures: [29],
    tags: ["design-ticketmaster"],
    type: "mcq",
    prompt: "Why does a virtual waiting room help a hot on-sale more than adding database replicas and booking servers?",
    options: [
      "Inventory is fixed, so most requests can only fail; admitting users at checkout capacity keeps doomed traffic off the booking path and lets you control fairness",
      "Read replicas cannot serve seat maps, so the waiting room is the only way to show availability",
      "The waiting room makes the hold transaction faster by batching seat updates together",
      "Replicas would let two users book the same seat, while the waiting room serializes all bookings onto one server",
    ],
    answer:
      "Inventory is fixed, so most requests can only fail; admitting users at checkout capacity keeps doomed traffic off the booking path and lets you control fairness",
    explanation:
      "With one seat per 166 fans, scaling the backend mostly scales rejected requests, and the fastest clients, often bots, win. A queue with signed admission tokens bounds load and enables random ordering for early arrivals. Replicas do not cause double booking; writes still go to the primary.",
    lessonAnchor: "deep-dives",
  },
  {
    id: "sd-design-ticketmaster-booking-order",
    lectures: [29],
    tags: ["design-ticketmaster"],
    type: "order",
    prompt: "Put the steps of a safe checkout in order, from seat selection to ticket issue.",
    steps: [
      "Create a hold with one conditional update on the selected seats",
      "Create the payment with the provider using the hold ID as the idempotency key",
      "Receive the provider's success webhook",
      "Conditionally update the seats from HELD by this hold to BOOKED and insert the booking row",
      "Publish the booking event through an outbox to issue tickets and send email",
    ],
    explanation:
      "The hold reserves inventory before money moves. The idempotency key makes payment retries safe. The webhook, not the client redirect, confirms payment. The conditional update commits only if the hold is still valid, and the outbox keeps booking and ticket issue consistent.",
    lessonAnchor: "high-level-design",
  },
];
