'use client'

import { getUniqueTweets, groupTweetsByMonth } from '@/lib/tweets'
import TweetCard from './TweetCard'

export default function Timeline() {
  const tweets = getUniqueTweets()
  const groups = groupTweetsByMonth(tweets)

  return (
    <div className="timeline-container max-w-[620px] mx-auto px-4">
      {groups.map((group) => (
        <div key={group.month}>
          {/* Month header */}
          <div className="flex items-center justify-center gap-3 py-5">
            <div className="w-6 h-[1px] bg-white/10" />
            <span className="text-[10px] uppercase tracking-[0.25em] text-white/20 font-medium">
              {group.month}
            </span>
            <div className="w-6 h-[1px] bg-white/10" />
          </div>

          {group.tweets.map((tweet) => (
            <TweetCard
              key={tweet.id}
              tweetId={tweet.id}
              date={tweet.date}
            />
          ))}
        </div>
      ))}

      {/* Bottom fade */}
      <div className="flex justify-center py-8">
        <div className="w-[1px] h-16 bg-gradient-to-b from-white/10 to-transparent" />
      </div>
    </div>
  )
}
