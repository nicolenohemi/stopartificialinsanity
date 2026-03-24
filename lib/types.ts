export interface Tweet {
  /** Twitter/X tweet ID */
  id: string
  /** Full URL to the tweet */
  url: string
  /** ISO date string (YYYY-MM-DD) */
  date: string
  /** Topic category for deduplication */
  topic: string
  /** Brief description of what this tweet is about */
  summary: string
  /** Author handle */
  author: string
}

export interface TweetGroup {
  /** Month label, e.g. "March 2026" */
  month: string
  tweets: Tweet[]
}
