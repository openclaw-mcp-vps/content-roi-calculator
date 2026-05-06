export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold uppercase tracking-widest">
          Content ROI Calculator
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-6">
          Calculate the exact ROI of{" "}
          <span className="text-[#58a6ff]">every content piece</span>
        </h1>
        <p className="text-lg text-[#8b949e] mb-10 max-w-xl mx-auto">
          Stop guessing which content drives revenue. Track performance across platforms, attribute conversions, and see the real dollar value of each article, video, or post.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-4 rounded-lg text-base transition-colors duration-150"
        >
          Start Tracking — $15/mo
        </a>
        <p className="mt-4 text-sm text-[#6e7681]">No contracts. Cancel anytime.</p>

        {/* Social proof strip */}
        <div className="mt-16 grid grid-cols-3 gap-6 border border-[#21262d] rounded-xl p-6 bg-[#161b22]">
          <div>
            <p className="text-2xl font-bold text-white">12k+</p>
            <p className="text-xs text-[#8b949e] mt-1">Content pieces tracked</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-white">$2.4M</p>
            <p className="text-xs text-[#8b949e] mt-1">Revenue attributed</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-white">340%</p>
            <p className="text-xs text-[#8b949e] mt-1">Avg. ROI improvement</p>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple pricing</h2>
        <div className="border border-[#58a6ff] rounded-2xl p-8 bg-[#161b22] text-center">
          <p className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-2">Pro</p>
          <p className="text-5xl font-bold text-white mb-1">$15</p>
          <p className="text-[#8b949e] text-sm mb-8">/month · billed monthly</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Unlimited content pieces",
              "Multi-platform tracking (blog, YouTube, social)",
              "Revenue attribution engine",
              "ROI dashboard & reports",
              "Analytics API integrations",
              "CSV export",
              "Email support"
            ].map((f) => (
              <li key={f} className="flex items-center gap-3 text-sm">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span>{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg text-sm transition-colors duration-150"
          >
            Get started now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-10">FAQ</h2>
        <div className="space-y-6">
          <div className="border border-[#21262d] rounded-xl p-6 bg-[#161b22]">
            <h3 className="font-semibold text-white mb-2">How does revenue attribution work?</h3>
            <p className="text-sm text-[#8b949e]">You connect your analytics and payment tools. Our engine traces conversion paths back to the content piece a visitor first engaged with, giving each piece a dollar value based on the revenue it influenced.</p>
          </div>
          <div className="border border-[#21262d] rounded-xl p-6 bg-[#161b22]">
            <h3 className="font-semibold text-white mb-2">Which platforms are supported?</h3>
            <p className="text-sm text-[#8b949e]">We support blogs (via UTM or pixel), YouTube, Twitter/X, LinkedIn, and any platform where you can add a tracking link. More integrations are added regularly.</p>
          </div>
          <div className="border border-[#21262d] rounded-xl p-6 bg-[#161b22]">
            <h3 className="font-semibold text-white mb-2">Can I cancel anytime?</h3>
            <p className="text-sm text-[#8b949e]">Yes. Cancel from your account dashboard at any time. You keep access until the end of your billing period with no questions asked.</p>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#21262d] py-8 text-center text-xs text-[#6e7681]">
        © {new Date().getFullYear()} Content ROI Calculator. All rights reserved.
      </footer>
    </main>
  );
}
