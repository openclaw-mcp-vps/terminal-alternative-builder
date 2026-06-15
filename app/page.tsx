export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 pt-24 pb-20 text-center">
        <div className="inline-block mb-4 px-3 py-1 rounded-full border border-[#58a6ff]/30 bg-[#58a6ff]/10 text-[#58a6ff] text-xs font-mono tracking-widest uppercase">
          Fintech Tools
        </div>
        <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight mb-6">
          Build Bloomberg Terminal{' '}
          <span className="text-[#58a6ff]">Alternatives</span>{' '}
          for Any Niche
        </h1>
        <p className="text-lg md:text-xl text-[#8b949e] max-w-2xl mx-auto mb-10">
          No-code platform to create specialized financial and data terminals for specific industries. Connect APIs, configure widgets, deploy branded terminals — no engineering team required.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={checkoutUrl}
            className="inline-block px-8 py-4 rounded-lg bg-[#58a6ff] text-[#0d1117] font-bold text-lg hover:bg-[#79b8ff] transition-colors"
          >
            Start Building — $199/mo
          </a>
          <a
            href="#faq"
            className="inline-block px-8 py-4 rounded-lg border border-[#30363d] text-[#c9d1d9] font-semibold text-lg hover:border-[#58a6ff] hover:text-[#58a6ff] transition-colors"
          >
            Learn More
          </a>
        </div>
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
          {[
            { label: 'Drag-and-Drop Builder', desc: 'Assemble terminal layouts visually with pre-built financial widgets.' },
            { label: 'Live Data Feeds', desc: 'Connect any REST or WebSocket API to power real-time charts and tables.' },
            { label: 'White-Label Deploy', desc: 'Publish branded terminals under your own domain in minutes.' },
          ].map((f) => (
            <div key={f.label} className="p-5 rounded-xl border border-[#21262d] bg-[#161b22]">
              <div className="w-2 h-2 rounded-full bg-[#58a6ff] mb-3" />
              <h3 className="font-semibold text-white mb-1">{f.label}</h3>
              <p className="text-sm text-[#8b949e]">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="rounded-2xl border border-[#58a6ff]/40 bg-[#161b22] p-8 text-center shadow-lg shadow-[#58a6ff]/5">
          <div className="text-sm text-[#58a6ff] font-mono uppercase tracking-widest mb-2">Pro Plan</div>
          <div className="text-5xl font-bold text-white mb-1">$199</div>
          <div className="text-[#8b949e] mb-6">per month</div>
          <ul className="text-left space-y-3 mb-8">
            {[
              'Unlimited terminals',
              'Up to 20 API integrations',
              'Real-time data streaming',
              'Custom branding & domain',
              'Priority support',
            ].map((item) => (
              <li key={item} className="flex items-center gap-3 text-sm">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full py-4 rounded-lg bg-[#58a6ff] text-[#0d1117] font-bold text-lg hover:bg-[#79b8ff] transition-colors"
          >
            Get Started Now
          </a>
          <p className="mt-4 text-xs text-[#8b949e]">Cancel anytime. No setup fees.</p>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {[
            {
              q: 'Do I need coding skills to build a terminal?',
              a: 'No. The drag-and-drop builder lets you assemble and configure widgets entirely through a visual interface. API credentials are entered via form fields — no code required.',
            },
            {
              q: 'Which data sources can I connect?',
              a: 'Any REST or WebSocket API works out of the box. We also provide pre-built connectors for popular financial data providers so you can get live data in seconds.',
            },
            {
              q: 'Can I white-label the terminal for my clients?',
              a: 'Yes. Every terminal can be published under a custom domain with your logo, color scheme, and branding. Your clients see your product, not ours.',
            },
          ].map((item) => (
            <div key={item.q} className="rounded-xl border border-[#21262d] bg-[#161b22] p-6">
              <h3 className="font-semibold text-white mb-2">{item.q}</h3>
              <p className="text-sm text-[#8b949e] leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-8 text-xs text-[#8b949e]">
        © {new Date().getFullYear()} Terminal Builder. All rights reserved.
      </footer>
    </main>
  )
}
