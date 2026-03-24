import Timeline from './components/Timeline'

export default function Home() {
  return (
    <main className="min-h-screen bg-black">
      {/* Header */}
      <header className="pt-20 pb-16 text-center">
        <h1 className="text-white text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-tight">
          What&apos;s Actually Happening
        </h1>
        <p className="text-white/25 text-sm sm:text-base mt-4 font-light max-w-md mx-auto leading-relaxed">
          A timeline of AI developments people are talking about
        </p>
        <div className="mt-8 w-[1px] h-12 bg-gradient-to-b from-white/0 to-white/15 mx-auto" />
      </header>

      {/* Timeline */}
      <Timeline />

      {/* Footer */}
      <footer className="py-20 text-center">
        <p className="text-white/15 text-xs tracking-widest uppercase">
          Updated as it happens
        </p>
      </footer>
    </main>
  )
}
