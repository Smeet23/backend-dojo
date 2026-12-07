import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "sd-design-youtube-and-reels-egress",
    lectures: [27],
    tags: ["design-youtube-and-reels"],
    type: "number",
    prompt:
      "A short-video app has 100 million daily active users. Each watches 20 videos a day, and each view delivers 5 MB on average. What is the average egress bandwidth in Gbps? Use decimal units (1 MB = 10^6 bytes, 1 Gbps = 10^9 bits per second), spread traffic evenly over 86,400 seconds and round to the nearest whole number.",
    answer: 926,
    unit: "Gbps",
    explanation:
      "100M × 20 = 2B views; 2B × 5 MB = 10^16 bytes per day. 10^16 × 8 ÷ 86,400 ≈ 9.26 × 10^11 bits/s ≈ 926 Gbps on average, with peaks 2–3× higher. Only a CDN can serve that.",
    lessonAnchor: "estimates",
  },
  {
    id: "sd-design-youtube-and-reels-transcode-plan",
    lectures: [27],
    tags: ["design-youtube-and-reels"],
    type: "mcq",
    prompt:
      "Creators upload 2-hour 4K videos. Today one worker transcodes each whole file into five renditions, which takes about 6 hours, and a worker crash restarts the job from zero. Creators want videos live within 30 minutes. What do you change?",
    options: [
      "Split the source at keyframe boundaries and encode each chunk and rendition as an independent, idempotent task, encoding the low rungs first",
      "Move transcoding to a single larger machine with more CPU cores and keep one job per file",
      "Skip transcoding and serve the original 4K file to every device through the CDN",
      "Transcode on the viewer's device the first time someone plays the video",
    ],
    answer:
      "Split the source at keyframe boundaries and encode each chunk and rendition as an independent, idempotent task, encoding the low rungs first",
    explanation:
      "Chunk-level parallelism turns hours into minutes across many workers, and a crash retries one small task. Publishing low rungs first gets the video live quickly. A bigger machine still has one failure domain and scales poorly. Serving the raw file breaks playback on weak networks and small devices.",
    lessonAnchor: "deep-dives",
  },
  {
    id: "sd-design-youtube-and-reels-origin-storm",
    lectures: [27],
    tags: ["design-youtube-and-reels"],
    type: "scenario",
    prompt:
      "Minutes after a celebrity posts, object storage returns 503 Slow Down errors on that video's segment paths. CDN logs show the edge hit ratio for the video at 40%, and thousands of edge locations each fetching the same segments from origin. Other videos play normally.",
    fields: [
      {
        label: "Cause",
        options: [
          "Many edges miss at once and each fetches the same segments from origin, so the hot objects overload storage",
          "The transcoding pipeline wrote corrupt segments for this one video",
          "The feed service is returning the video to too many users",
        ],
        answer:
          "Many edges miss at once and each fetches the same segments from origin, so the hot objects overload storage",
      },
      {
        label: "Next step",
        options: [
          "Put an origin shield with request collapsing between edges and storage, and pre-warm edges for big launches",
          "Lower the CDN cache TTL so edges refresh the segments more often",
          "Re-run transcoding for the video so new segment files are written",
        ],
        answer:
          "Put an origin shield with request collapsing between edges and storage, and pre-warm edges for big launches",
      },
    ],
    explanation:
      "The pattern is a cold-cache stampede on a few hot objects. A shield tier turns thousands of edge misses into one origin fetch per segment. A shorter TTL would cause more origin traffic, not less.",
    lessonAnchor: "failure-modes",
  },
  {
    id: "sd-design-youtube-and-reels-abr",
    lectures: [27],
    tags: ["design-youtube-and-reels"],
    type: "mcq",
    prompt: "Why is every rendition in the bitrate ladder cut into segments at exactly the same timestamps?",
    options: [
      "So the player can switch to a different bitrate at any segment boundary without a gap or repeat in playback",
      "So the CDN can merge the renditions into a single cached file",
      "Because HLS requires every segment of every video to be exactly 10 seconds long",
      "So the server can detect the viewer's bandwidth and push the right rendition",
    ],
    answer: "So the player can switch to a different bitrate at any segment boundary without a gap or repeat in playback",
    explanation:
      "In adaptive bitrate streaming the client, not the server, measures throughput and picks the rendition for each next segment. Aligned boundaries make those switches seamless. Segment length is a tuning choice, commonly 2–6 seconds, not a fixed 10.",
    lessonAnchor: "deep-dives",
  },
  {
    id: "sd-design-youtube-and-reels-likes",
    lectures: [27],
    tags: ["design-youtube-and-reels"],
    type: "multiple",
    prompt:
      "A viral video receives 100,000 likes per minute, and the shard holding its stats row is timing out. Which changes belong in your answer? Select all that apply.",
    options: [
      "Insert one row per like keyed by (video_id, user_id) so double likes are impossible",
      "Publish like events to a stream and flush batched count increments every few seconds",
      "Serve the displayed count from Redis, accepting a few seconds of lag",
      "Wrap each like's counter update in a SERIALIZABLE transaction to stop lost updates",
      "Replicate the stats row to more read replicas so writes spread out",
    ],
    answers: [
      "Insert one row per like keyed by (video_id, user_id) so double likes are impossible",
      "Publish like events to a stream and flush batched count increments every few seconds",
      "Serve the displayed count from Redis, accepting a few seconds of lag",
    ],
    explanation:
      "Separate recording who liked from counting. Distinct-key inserts spread evenly, and batching turns thousands of increments into one write. Stronger isolation makes the hot row slower, and read replicas do nothing for write contention.",
    lessonAnchor: "deep-dives",
  },
];
