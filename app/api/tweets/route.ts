import { NextResponse } from 'next/server'
import { getUniqueTweets, groupTweetsByMonth } from '@/lib/tweets'

/**
 * GET /api/tweets
 *
 * Returns curated tweets grouped by month.
 *
 * Future: Replace the data source with Twitter API v2 fetch.
 * You'll need:
 * - TWITTER_BEARER_TOKEN env var
 * - Search query: "AI scary OR alarming OR dangerous min_faves:1000"
 * - Rate limiting + caching (Redis or in-memory)
 */
export async function GET() {
  const tweets = getUniqueTweets()
  const grouped = groupTweetsByMonth(tweets)

  return NextResponse.json({
    tweets,
    grouped,
    meta: {
      total: tweets.length,
      source: 'curated', // Change to 'twitter-api' when integrated
      lastUpdated: new Date().toISOString(),
    },
  })
}
