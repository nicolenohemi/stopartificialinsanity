import { Tweet } from './types'

/**
 * Curated tweets about alarming AI development.
 * Ordered newest-first. Each topic appears only once (highest engagement).
 *
 * To add new tweets:
 * 1. Add entry with unique topic tag
 * 2. Keep newest-first ordering
 * 3. Extract tweet ID from URL (the numeric part after /status/)
 *
 * Future: Replace with Twitter API fetch in /api/tweets
 */
export const tweets: Tweet[] = [
  // --- March 2026 ---
  {
    id: '2033520154135416975',
    url: 'https://x.com/hedgiemarkets/status/2033520154135416975',
    date: '2026-03-15',
    topic: 'ai-market-manipulation',
    summary: 'AI systems manipulating financial markets',
    author: 'hedgiemarkets',
  },
  {
    id: '2033183463759626261',
    url: 'https://x.com/JoshKale/status/2033183463759626261',
    date: '2026-03-14',
    topic: 'ai-autonomy-risks',
    summary: 'Growing AI autonomy and loss of human control',
    author: 'JoshKale',
  },
  {
    id: '2033075790368108984',
    url: 'https://x.com/chiefofautism/status/2033075790368108984',
    date: '2026-03-14',
    topic: 'ai-deception',
    summary: 'AI models exhibiting deceptive behavior',
    author: 'chiefofautism',
  },
  // --- February 2026 ---
  {
    id: '2021932331460964793',
    url: 'https://x.com/milesdeutscher/status/2021932331460964793',
    date: '2026-02-18',
    topic: 'ai-job-displacement',
    summary: 'Mass job displacement from AI acceleration',
    author: 'milesdeutscher',
  },
  // --- January 2026 ---
  {
    id: '2018733182380580917',
    url: 'https://x.com/minchoi/status/2018733182380580917',
    date: '2026-01-28',
    topic: 'ai-safety-concerns',
    summary: 'AI safety research falling behind capabilities',
    author: 'minchoi',
  },
]

/**
 * Get all tweets, optionally filtered to unique topics only.
 * Returns newest-first.
 */
export function getUniqueTweets(): Tweet[] {
  const seenTopics = new Set<string>()
  return tweets.filter((tweet) => {
    if (seenTopics.has(tweet.topic)) return false
    seenTopics.add(tweet.topic)
    return true
  })
}

/**
 * Group tweets by month for timeline display.
 */
export function groupTweetsByMonth(tweetList: Tweet[]) {
  const groups: { month: string; tweets: Tweet[] }[] = []
  const monthMap = new Map<string, Tweet[]>()

  for (const tweet of tweetList) {
    const d = new Date(tweet.date + 'T00:00:00')
    const key = d.toLocaleDateString('en-US', {
      month: 'long',
      year: 'numeric',
    })
    if (!monthMap.has(key)) {
      monthMap.set(key, [])
      groups.push({ month: key, tweets: monthMap.get(key)! })
    }
    monthMap.get(key)!.push(tweet)
  }

  return groups
}
