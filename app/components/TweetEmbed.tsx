'use client'

import { useEffect, useRef, useState } from 'react'

declare global {
  interface Window {
    twttr?: {
      widgets: {
        createTweet: (
          id: string,
          el: HTMLElement,
          options?: Record<string, unknown>
        ) => Promise<HTMLElement>
        load: (el?: HTMLElement) => void
      }
      ready: (fn: () => void) => void
    }
  }
}

let scriptLoaded = false
let scriptLoading = false
const loadCallbacks: (() => void)[] = []

function loadTwitterScript(): Promise<void> {
  if (scriptLoaded && window.twttr) return Promise.resolve()

  return new Promise((resolve) => {
    if (scriptLoading) {
      loadCallbacks.push(resolve)
      return
    }

    scriptLoading = true
    loadCallbacks.push(resolve)

    const script = document.createElement('script')
    script.src = 'https://platform.twitter.com/widgets.js'
    script.async = true
    script.onload = () => {
      scriptLoaded = true
      window.twttr?.ready(() => {
        loadCallbacks.forEach((cb) => cb())
        loadCallbacks.length = 0
      })
    }
    document.head.appendChild(script)
  })
}

interface TweetEmbedProps {
  tweetId: string
}

export default function TweetEmbed({ tweetId }: TweetEmbedProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const rendered = useRef(false)

  useEffect(() => {
    if (rendered.current || !containerRef.current) return
    rendered.current = true

    loadTwitterScript().then(() => {
      if (!containerRef.current || !window.twttr) return

      window.twttr.widgets
        .createTweet(tweetId, containerRef.current, {
          theme: 'dark',
          dnt: true,
          align: 'center',
          conversation: 'none',
          width: 350,
        })
        .then((el) => {
          setLoading(false)
          if (!el) setError(true)
        })
        .catch(() => {
          setLoading(false)
          setError(true)
        })
    })
  }, [tweetId])

  return (
    <div className="tweet-embed-wrapper">
      {loading && (
        <div className="flex items-center justify-center py-8">
          <div className="tweet-skeleton">
            <div className="h-4 w-32 rounded bg-white/5 mb-3" />
            <div className="h-3 w-full rounded bg-white/5 mb-2" />
            <div className="h-3 w-3/4 rounded bg-white/5 mb-2" />
            <div className="h-3 w-1/2 rounded bg-white/5" />
          </div>
        </div>
      )}
      {error && (
        <div className="text-white/30 text-sm text-center py-8">
          Tweet unavailable
        </div>
      )}
      <div ref={containerRef} className={loading ? 'opacity-0 h-0' : 'opacity-100 transition-opacity duration-500'} />
    </div>
  )
}
