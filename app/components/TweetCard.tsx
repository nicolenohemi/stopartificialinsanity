'use client'

import TweetEmbed from './TweetEmbed'

interface TweetCardProps {
  tweetId: string
  date: string
}

function formatDate(dateStr: string) {
  const d = new Date(dateStr + 'T00:00:00')
  const month = d.toLocaleDateString('en-US', { month: 'short' })
  const day = d.getDate()
  return `${month} ${day}`
}

export default function TweetCard({ tweetId, date }: TweetCardProps) {
  const dateLabel = formatDate(date)

  return (
    <div className="tweet-card relative flex flex-col items-center">
      {/* Date label */}
      <div className="flex items-center gap-3 mb-2">
        <span className="text-white/35 text-[13px] font-light tabular-nums leading-none">
          {dateLabel}
        </span>
      </div>

      {/* Dot */}
      <div className="w-[5px] h-[5px] rounded-full bg-white/30 mb-2" />

      {/* Tweet embed */}
      <div className="w-full flex justify-center pb-2">
        <TweetEmbed tweetId={tweetId} />
      </div>

      {/* Connecting line segment */}
      <div className="w-[1px] h-6 bg-white/[0.08]" />
    </div>
  )
}
