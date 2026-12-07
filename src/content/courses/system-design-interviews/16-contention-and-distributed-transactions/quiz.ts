import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "sd-contention-and-distributed-transactions-hot-row",
    lectures: [16],
    tags: ["contention-and-distributed-transactions"],
    type: "number",
    prompt:
      "A flash sale has one inventory row for a phone. Each purchase takes a row lock with SELECT ... FOR UPDATE and holds it for 15 ms. If 12,000 buyers hit the row at once and the locks are granted one after another, how many seconds until the last buyer gets the lock? Answer as a whole number of seconds.",
    answer: 180,
    unit: "seconds",
    explanation:
      "A row lock serialises its writers, so the row handles at most 1 ÷ 0.015 ≈ 66.7 purchases per second. 12,000 × 0.015 s = 180 s. Shrinking the hold time or splitting the stock into several slot rows raises the ceiling.",
    lessonAnchor: "numbers-to-know",
  },
  {
    id: "sd-contention-and-distributed-transactions-pick-locking",
    lectures: [16],
    tags: ["contention-and-distributed-transactions"],
    type: "mcq",
    prompt:
      "An internal wiki lets editors open a page, edit for several minutes, and save. Two editors rarely edit the same page, but when they do, neither should silently overwrite the other. Which approach fits best?",
    answer: "Optimistic locking: carry the page's version in the form and save with UPDATE ... WHERE id = ? AND version = n, showing a conflict if no row changes",
    options: [
      "Optimistic locking: carry the page's version in the form and save with UPDATE ... WHERE id = ? AND version = n, showing a conflict if no row changes",
      "SELECT ... FOR UPDATE when the editor opens the page, released when they save",
      "Run every save at serializable isolation with no version column",
      "A two-phase commit between the wiki service and its search index",
    ],
    explanation:
      "Conflicts are rare and the edit spans minutes of user think time, so a version check at save is ideal. A database lock cannot be held across minutes of editing. Serializable isolation only covers one transaction, and the read and the save happen in separate requests, so it would not catch the overwrite.",
    lessonAnchor: "trade-offs",
  },
  {
    id: "sd-contention-and-distributed-transactions-in-doubt",
    lectures: [16],
    tags: ["contention-and-distributed-transactions"],
    type: "scenario",
    prompt:
      "A legacy order system uses XA two-phase commit across an orders database and a stock database. After a transaction-manager host rebooted, updates to 40 stock rows hang until they time out. pg_prepared_xacts on the stock database lists 40 prepared transactions, all from the minute before the reboot.",
    fields: [
      {
        label: "Cause",
        options: [
          "Participants voted YES and are in doubt: they hold locks and cannot commit or abort until the coordinator delivers its decision",
          "The stock database hit a deadlock between the 40 transactions and is still resolving it",
          "Read committed isolation let other transactions see the uncommitted stock changes",
        ],
        answer: "Participants voted YES and are in doubt: they hold locks and cannot commit or abort until the coordinator delivers its decision",
      },
      {
        label: "Next step",
        options: [
          "Restore the coordinator so it reads its log and resends COMMIT or ABORT, or resolve each prepared transaction manually from its logged decision",
          "Restart the stock database to drop the prepared transactions",
          "Raise lock_timeout so the hanging updates eventually succeed",
        ],
        answer: "Restore the coordinator so it reads its log and resends COMMIT or ABORT, or resolve each prepared transaction manually from its logged decision",
      },
    ],
    explanation:
      "A prepared transaction is durable, so a restart keeps it and its locks. Only the coordinator's logged decision, or an operator applying it, can finish it. Deadlocks are detected and broken within seconds, and isolation level does not explain locks held after a coordinator crash.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "sd-contention-and-distributed-transactions-write-skew",
    lectures: [16],
    tags: ["contention-and-distributed-transactions"],
    type: "mcq",
    prompt:
      "Under Postgres repeatable read, two doctors each run: count doctors on call for the shift; if the count is at least 2, set my own on_call = false. Both commit and nobody is on call. Why did repeatable read not stop this?",
    answer: "Each transaction read a consistent snapshot and wrote a different row, so there was no write-write conflict to detect; this write skew needs serializable isolation or explicit locks",
    options: [
      "Each transaction read a consistent snapshot and wrote a different row, so there was no write-write conflict to detect; this write skew needs serializable isolation or explicit locks",
      "Repeatable read allows dirty reads, so each doctor saw the other's uncommitted change",
      "It was a phantom read, which Postgres repeatable read does not prevent",
      "The transactions deadlocked and Postgres committed both to break the cycle",
    ],
    explanation:
      "Snapshot isolation stops two writers on the same row, but here each writes its own row after reading the same facts. Postgres repeatable read prevents dirty reads and phantoms within the snapshot, and a deadlock aborts a transaction rather than committing it.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "sd-contention-and-distributed-transactions-cross-service",
    lectures: [16],
    tags: ["contention-and-distributed-transactions"],
    type: "order",
    prompt:
      "Interviewer: \"Seat inventory and payments are separate services, and the payment provider is a third-party API. Without two-phase commit, order the steps that sell one seat to one buyer.\"",
    steps: [
      "Hold the seat with an atomic conditional update that sets status 'held' and a 10-minute expiry, proceeding only if one row changed",
      "Charge the card through the provider with an idempotency key derived from the hold",
      "On payment success, mark the seat 'sold' with an update conditioned on the hold still belonging to this buyer",
      "On payment failure or hold expiry, release the seat back to 'available' and refund any captured charge",
    ],
    explanation:
      "The local hold settles contention inside one database, the idempotent charge survives retries, and confirm-or-release with compensation completes a short saga. No locks are held across the external call, and no participant has to support a prepare phase.",
    lessonAnchor: "example",
  },
];
