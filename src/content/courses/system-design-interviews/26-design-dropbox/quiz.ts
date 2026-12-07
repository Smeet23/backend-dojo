import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "sd-design-dropbox-part-size",
    lectures: [26],
    tags: ["design-dropbox"],
    type: "number",
    prompt:
      "You upload a 100 GiB file with S3 multipart upload, which allows at most 10,000 parts. All parts except the last must be the same size. What is the smallest whole number of MiB per part that fits the file within 10,000 parts? (1 GiB = 1,024 MiB.)",
    answer: 11,
    unit: "MiB",
    explanation:
      "100 GiB = 102,400 MiB. 102,400 ÷ 10,000 = 10.24 MiB, so 10 MiB parts would need 10,240 parts. Rounding up to 11 MiB gives 9,310 parts, which fits.",
    lessonAnchor: "uploading-large-files-chunking-and-presigned-urls",
  },
  {
    id: "sd-design-dropbox-blocks-vs-multipart",
    lectures: [26],
    tags: ["design-dropbox"],
    type: "mcq",
    prompt:
      "Your desktop sync client must upload edits to large files quickly. Users often change a few MB inside a 2 GB file, and the same files are often saved again unchanged. Which upload design fits best?",
    options: [
      "Split files into 4 MB blocks keyed by SHA-256 and upload only the blocks the server doesn't already have",
      "Upload the whole file as one S3 multipart upload on every save",
      "Stream the file through the API servers, which compress it before writing to storage",
      "Upload the file as a single presigned PUT on every save",
    ],
    answer: "Split files into 4 MB blocks keyed by SHA-256 and upload only the blocks the server doesn't already have",
    explanation:
      "Content-addressed blocks give dedup and delta sync, so an edit sends one or two blocks and an unchanged save sends none. Multipart and single PUTs resend the whole 2 GB, and proxying through API servers makes them carry every byte.",
    lessonAnchor: "uploading-large-files-chunking-and-presigned-urls",
  },
  {
    id: "sd-design-dropbox-missing-blocks",
    lectures: [26],
    tags: ["design-dropbox"],
    type: "scenario",
    prompt:
      "Downloads of some recently edited files fail with \"block not found\". In each case the version's block list names a hash that object storage doesn't have. Logs show the client called commit right after its upload connection dropped partway through.",
    fields: [
      {
        label: "Cause",
        options: [
          "Commit accepts a block list without checking that every block was actually stored",
          "Garbage collection deleted the blocks because their reference count was too high",
          "The CDN is caching an old version of the block list",
        ],
        answer: "Commit accepts a block list without checking that every block was actually stored",
      },
      {
        label: "Fix",
        options: [
          "Verify each block exists and matches its checksum before committing, and reject the commit otherwise",
          "Retry the download until the block appears",
          "Lengthen the presigned URL expiry from 15 minutes to 7 days",
        ],
        answer: "Verify each block exists and matches its checksum before committing, and reject the commit otherwise",
      },
    ],
    explanation:
      "The version points at blocks whose upload never finished, so the metadata got ahead of the bytes. Commit must check that the blocks exist before it writes the version. Retrying downloads can't fix missing data, and URL expiry isn't the problem here.",
    lessonAnchor: "failure-modes",
  },
  {
    id: "sd-design-dropbox-notify-hint",
    lectures: [26],
    tags: ["design-dropbox"],
    type: "mcq",
    prompt:
      "Why does the notification service send only \"namespace 42 changed\" and let the device fetch changes from its cursor, rather than pushing the changes themselves?",
    options: [
      "The journal and cursor are the source of truth, so a lost or duplicate hint is harmless and an offline device can always catch up",
      "Long polling can't carry more than a few bytes per response",
      "Pushing changes directly would require end-to-end encryption",
      "Cursors make the notification service strongly consistent with the metadata DB",
    ],
    answer:
      "The journal and cursor are the source of truth, so a lost or duplicate hint is harmless and an offline device can always catch up",
    explanation:
      "Making push a best-effort hint keeps the notification tier simple and stateless. Correctness comes from replaying the journal after the device's cursor. Long-poll responses can carry data, and the design isn't about encryption or making the hint consistent.",
    lessonAnchor: "sync-journals-cursors-and-notifications",
  },
  {
    id: "sd-design-dropbox-conflict",
    lectures: [26],
    tags: ["design-dropbox"],
    type: "multiple",
    prompt:
      "The interviewer asks: \"Two laptops edit the same spreadsheet offline and both reconnect. What happens?\" Which parts belong in a strong answer? Select all that apply.",
    options: [
      "Each commit carries the parent revision, and the server commits only if the current revision still matches",
      "The losing commit gets 409 Conflict and is saved as a conflicted copy, so no edit is lost",
      "A retried commit with the same upload ID returns the same revision instead of creating another version",
      "The server keeps whichever commit has the later client timestamp",
      "The server merges the two binary files block by block",
    ],
    answers: [
      "Each commit carries the parent revision, and the server commits only if the current revision still matches",
      "The losing commit gets 409 Conflict and is saved as a conflicted copy, so no edit is lost",
      "A retried commit with the same upload ID returns the same revision instead of creating another version",
    ],
    explanation:
      "Optimistic concurrency detects the conflict, a conflicted copy keeps both users' work, and idempotent commits stop retries from creating extra versions. Client timestamps silently drop one edit, and merging binary blocks produces a corrupt file.",
    lessonAnchor: "conflicts-and-versioning",
  },
];
