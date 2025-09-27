import React from "react";
import { motion } from "framer-motion";
import { Cloud, Github } from "lucide-react";

// single-file React component for a small landing page
// Tailwind utility classes assumed available in the host project

export default function SpecliftGone() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-800 to-black text-slate-100 font-sans">
      <header className="max-w-5xl mx-auto px-6 py-8 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ rotate: -8, scale: 1.05 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            className="w-12 h-12 bg-gradient-to-tr from-pink-500 via-purple-500 to-indigo-500 rounded-2xl flex items-center justify-center shadow-2xl"
            aria-hidden
          >
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M3 21c0-4 4-8 9-8s9 4 9 8" stroke="white" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" opacity="0.9" />
              <path d="M8 12l8-8" stroke="white" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </motion.div>
          <div>
            <h1 className="text-xl font-bold lowercase">speclift</h1>
            <p className="text-xs text-slate-400">project status • public notice</p>
          </div>
        </div>

        <nav className="flex items-center gap-4 text-sm text-slate-300">
          <a className="opacity-80 hover:opacity-100">why</a>
          <a className="opacity-80 hover:opacity-100">timeline</a>
          <a className="opacity-80 hover:opacity-100">faq</a>
          <a className="flex items-center gap-2 px-3 py-1 bg-slate-700 rounded-md opacity-90">archive <Cloud className="w-4 h-4" /></a>
        </nav>
      </header>

      <main className="max-w-5xl mx-auto px-6 pb-16">
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center mt-6">
          <div>
            <motion.h2
              className="text-5xl md:text-6xl leading-tight font-extrabold lowercase"
              initial={{ x: -40, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.1 }}
            >
              speclift, gone.
            </motion.h2>

            <motion.p
              className="mt-4 text-lg text-slate-300 lowercase"
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              ykkk bro — we tried, we pushed, and we failed to launch speclift. this page explains what happened, why it ended, and where the files/archives live. no hype, no sugarcoat, just the raw details.
            </motion.p>

            <div className="mt-6 flex gap-3">
              <button disabled className="px-4 py-2 rounded-lg bg-slate-700 text-sm opacity-60 cursor-not-allowed">
                official release (canceled)
              </button>

              <a href="#archive" className="px-4 py-2 rounded-lg bg-gradient-to-r from-indigo-500 to-pink-500 text-sm shadow-lg">
                view archive
              </a>
            </div>

            <div className="mt-10 text-slate-400 text-sm">
              <strong className="lowercase">quick tl;dr:</strong>
              <ul className="list-disc ml-5 mt-2">
                <li>we ran into legal + hosting issues</li>
                <li>some performance claims didn’t hold up reliably across hardware</li>
                <li>we couldn’t secure funding to keep dev rolling</li>
                <li>so: we’re shutting it down, cleaning up, and sharing what we can</li>
              </ul>
            </div>
          </div>

          <div className="relative">
            <motion.div
              initial={{ y: -10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="p-6 rounded-2xl bg-gradient-to-tr from-slate-800/60 to-slate-700/30 backdrop-blur border border-slate-700"
            >
              <div className="flex items-center gap-4">
                <div className="w-20 h-20 rounded-xl bg-slate-900 flex items-center justify-center">
                  <motion.div
                    animate={{ rotate: [0, -6, 6, -10, 0], y: [0, -4, 4, 6, 0] }}
                    transition={{ repeat: Infinity, duration: 4 }}
                    className="w-12 h-12"
                  >
                    <svg viewBox="0 0 64 64" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <circle cx="32" cy="32" r="30" stroke="url(#g)" strokeWidth="2" opacity="0.9" />
                      <path d="M18 42c6-8 22-22 34-20" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" opacity="0.95" />
                      <defs>
                        <linearGradient id="g" x1="0" x2="1">
                          <stop offset="0" stopColor="#f472b6" />
                          <stop offset="1" stopColor="#a78bfa" />
                        </linearGradient>
                      </defs>
                    </svg>
                  </motion.div>
                </div>

                <div>
                  <div className="text-sm text-slate-300 lowercase">speclift — status</div>
                  <div className="text-lg font-semibold lowercase text-rose-400">shut down</div>
                </div>
              </div>

              <div className="mt-6 text-slate-300 text-sm lowercase">
                we cleaned servers, revoked keys, and archived the last working build. you can grab the archive below if u want to poke around, but it’s not a supported release.
              </div>

              <div className="mt-6 flex gap-3">
                <a href="#download" className="px-4 py-2 bg-slate-600 rounded-md">download archive</a>
                <a href="#logs" className="px-4 py-2 border border-slate-600 rounded-md">view logs</a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="absolute -bottom-8 right-4 w-40 h-40"
            >
              {/* subtle falling rocket */}
              <svg viewBox="0 0 200 200" className="w-full h-full">
                <defs>
                  <linearGradient id="r" x1="0" x2="1">
                    <stop offset="0" stopColor="#fbcfe8" />
                    <stop offset="1" stopColor="#c7b3ff" />
                  </linearGradient>
                </defs>
                <motion.g animate={{ y: [0, 6, 0], rotate: [-6, 6, -4] }} transition={{ repeat: Infinity, duration: 3 }}>
                  <motion.path d="M100 20 L120 80 L80 80 Z" fill="url(#r)" stroke="#fff" strokeWidth="1" />
                  <motion.ellipse cx="100" cy="90" rx="22" ry="8" fill="#0f172a" opacity="0.7" />
                </motion.g>
              </svg>
            </motion.div>
          </div>
        </section>

        <section className="mt-16 bg-slate-900/40 rounded-2xl p-6 border border-slate-700">
          <h3 className="text-2xl font-bold lowercase">why we failed</h3>
          <p className="mt-3 text-slate-300 lowercase">short answer: mix of tech limits, legal headaches, and cashflow. long answer below — we kept the receipts so ppl can learn from our mistakes.</p>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-lg border border-slate-700 bg-slate-800/30">
              <div className="font-semibold lowercase">technical</div>
              <div className="mt-2 text-slate-400 text-sm lowercase">some optimizations worked on a handful of rigs but caused instability on others. driver interaction and vendor tools made it messy.</div>
            </div>

            <div className="p-4 rounded-lg border border-slate-700 bg-slate-800/30">
              <div className="font-semibold lowercase">legal</div>
              <div className="mt-2 text-slate-400 text-sm lowercase">claims about "boosting fps" raised flags. third-party drivers and vendor APIs complicate redistribution and support.</div>
            </div>

            <div className="p-4 rounded-lg border border-slate-700 bg-slate-800/30">
              <div className="font-semibold lowercase">funding</div>
              <div className="mt-2 text-slate-400 text-sm lowercase">we burned runway and couldn’t secure enough to finish testing, sign vendor deals, or pay devs long term.</div>
            </div>
          </div>
        </section>

        <section id="timeline" className="mt-12">
          <h3 className="text-2xl font-bold lowercase">project timeline</h3>
          <div className="mt-6 space-y-4">
            {[
              { date: "jan 2025", title: "idea + prototype", note: "first alpha, promise of fps boost on select devices" },
              { date: "mar 2025", title: "first external tests", note: "conflicting results across GPUs" },
              { date: "may 2025", title: "legal review", note: "concerns over claims, started pausing features" },
              { date: "sep 2025", title: "shutdown", note: "funds exhausted, servers archived" },
            ].map((item, idx) => (
              <div key={idx} className="p-4 rounded-lg bg-slate-900/40 border border-slate-700 flex items-start gap-4">
                <div className="w-14 text-xs text-slate-400">{item.date}</div>
                <div>
                  <div className="font-semibold lowercase">{item.title}</div>
                  <div className="text-slate-400 text-sm lowercase mt-1">{item.note}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="faq" className="mt-12">
          <h3 className="text-2xl font-bold lowercase">faq</h3>
          <div className="mt-4 space-y-3 text-slate-300 text-sm lowercase">
            <details className="bg-slate-900/40 p-3 rounded-md border border-slate-700">
              <summary className="cursor-pointer">why arent u supporting it anymore?</summary>
              <p className="mt-2 text-slate-400">short: not enough money and legal risk. long: we don’t wanna risk users' systems or legal trouble flexing unverified claims.</p>
            </details>

            <details className="bg-slate-900/40 p-3 rounded-md border border-slate-700">
              <summary className="cursor-pointer">is the code open?</summary>
              <p className="mt-2 text-slate-400">we’re putting an archive in the repo. it’s not a supported release, use at ur own risk. check the archive link above.</p>
            </details>

            <details className="bg-slate-900/40 p-3 rounded-md border border-slate-700">
              <summary className="cursor-pointer">can i fork it or continue?</summary>
              <p className="mt-2 text-slate-400">yuh, we actually want ppl to learn from this. if u fork, be careful with claims and vendor interactions.</p>
            </details>
          </div>
        </section>

        <section id="contact" className="mt-12 mb-8 p-6 rounded-2xl bg-slate-900/30 border border-slate-700">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div>
              <div className="text-lg font-semibold lowercase">wanna talk or collab?</div>
              <div className="text-sm text-slate-400 lowercase mt-1">email: team@speclift.example (archived)</div>
            </div>

            <div className="flex gap-3">
              <a href="https://github.com/" className="px-4 py-2 bg-slate-700 rounded-md flex items-center gap-2"><Github className="w-4 h-4"/> github</a>
              <a href="#" className="px-4 py-2 bg-slate-700 rounded-md">support archive</a>
            </div>
          </div>
        </section>

      </main>

      <footer className="py-8 border-t border-slate-800 mt-8">
        <div className="max-w-5xl mx-auto px-6 text-center text-slate-500 text-sm lowercase">© speclift archive • not a functioning product • made by the team that learned the hard way</div>
      </footer>

      {/* small floating decorative confetti using css */}
      <style>{`
        @keyframes confettiFall { 0% { transform: translateY(-10vh) rotate(0deg); opacity: 0 } 10% { opacity: 1 } 100% { transform: translateY(120vh) rotate(360deg); opacity: 0.9 } }
        .confetti { position: fixed; left: 10%; top: -10vh; width: 8px; height: 12px; background: #f472b6; animation: confettiFall 6s linear infinite; border-radius: 2px; transform-origin: center; }
      `}</style>

      <div aria-hidden>
        <div className="confetti" style={{ left: '15%', animationDelay: '0s' }} />
        <div className="confetti" style={{ left: '30%', background: '#60a5fa', animationDelay: '1.2s' }} />
        <div className="confetti" style={{ left: '45%', background: '#facc15', animationDelay: '2.1s' }} />
        <div className="confetti" style={{ left: '70%', background: '#34d399', animationDelay: '3s' }} />
      </div>
    </div>
  );
}
