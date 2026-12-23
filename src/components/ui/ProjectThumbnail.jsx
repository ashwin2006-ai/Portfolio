export default function ProjectThumbnail({ type }) {
  if (type === 'microservices') {
    return (
      <div className="relative h-48 w-full overflow-hidden border-b border-hairline bg-gradient-to-br from-[#071124] via-[#0b1733] to-[#121636] p-4">
        <div className="bg-linear-grid absolute inset-0 opacity-40" />
        <div className="relative flex h-full flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="rounded-md border border-blue-400/30 bg-blue-500/15 px-2 py-0.5 font-mono text-[10px] text-blue-300">
              API GATEWAY + EUREKA
            </span>
            <span className="font-mono text-[10px] text-cyan-300">
              7 SPRING SERVICES
            </span>
          </div>

          <svg
            viewBox="0 0 320 110"
            className="h-28 w-full"
            aria-hidden="true"
          >
            {/* Gateway Node */}
            <rect x="18" y="38" width="66" height="34" rx="8" fill="#1e3a8a" fillOpacity="0.65" stroke="#60a5fa" strokeWidth="1.2" />
            <text x="51" y="54" textAnchor="middle" fill="#e2e8f0" fontSize="8" fontFamily="monospace">Gateway</text>
            <text x="51" y="65" textAnchor="middle" fill="#93c5fd" fontSize="7" fontFamily="monospace">JWT Auth</text>

            {/* Discovery Node */}
            <rect x="115" y="10" width="84" height="26" rx="7" fill="#0f172a" stroke="#22d3ee" strokeWidth="1.2" />
            <text x="157" y="26" textAnchor="middle" fill="#67e8f9" fontSize="8" fontFamily="monospace">Eureka Registry</text>

            {/* Lines */}
            <path d="M84 55 L115 23 M84 55 L125 58 M84 55 L125 88 M199 23 L235 23 M199 58 L235 58 M199 88 L235 88" stroke="#38bdf8" strokeOpacity="0.45" strokeWidth="1.2" strokeDasharray="3 2" />

            {/* Microservice pods */}
            <rect x="125" y="45" width="74" height="24" rx="6" fill="#172554" stroke="#818cf8" strokeWidth="1" />
            <text x="162" y="60" textAnchor="middle" fill="#e0e7ff" fontSize="7.5" fontFamily="monospace">Order / Cart</text>

            <rect x="125" y="76" width="74" height="24" rx="6" fill="#172554" stroke="#818cf8" strokeWidth="1" />
            <text x="162" y="91" textAnchor="middle" fill="#e0e7ff" fontSize="7.5" fontFamily="monospace">Catalog / Pay</text>

            <rect x="235" y="10" width="68" height="26" rx="6" fill="#0c4a6e" fillOpacity="0.6" stroke="#38bdf8" strokeWidth="1" />
            <text x="269" y="26" textAnchor="middle" fill="#bae6fd" fontSize="7.5" fontFamily="monospace">Docker</text>

            <rect x="235" y="46" width="68" height="24" rx="6" fill="#0c4a6e" fillOpacity="0.6" stroke="#38bdf8" strokeWidth="1" />
            <text x="269" y="61" textAnchor="middle" fill="#bae6fd" fontSize="7.5" fontFamily="monospace">Kubernetes</text>

            <rect x="235" y="76" width="68" height="24" rx="6" fill="#312e81" fillOpacity="0.6" stroke="#a78bfa" strokeWidth="1" />
            <text x="269" y="91" textAnchor="middle" fill="#ddd6fe" fontSize="7.5" fontFamily="monospace">7 Services</text>
          </svg>
        </div>
      </div>
    );
  }

  if (type === 'sentinel') {
    return (
      <div className="relative h-48 w-full overflow-hidden border-b border-hairline bg-gradient-to-br from-[#06131d] via-[#091b2e] to-[#0f172a] p-4">
        <div className="bg-linear-grid absolute inset-0 opacity-40" />
        <div className="relative flex h-full flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="rounded-md border border-cyan-400/30 bg-cyan-500/15 px-2 py-0.5 font-mono text-[10px] text-cyan-300">
              STAGEWISE SENTINEL · SOC
            </span>
            <span className="flex items-center gap-1.5 font-mono text-[10px] text-emerald-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              REAL-TIME
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <div className="rounded-lg border border-cyan-400/20 bg-slate-950/70 p-2">
              <p className="font-mono text-[9px] text-slate-400">DETECTION</p>
              <p className="mt-1 font-mono text-[11px] font-semibold text-cyan-300">
                Zero-Day
              </p>
              <p className="text-[9px] text-slate-400">Behavioral AI</p>
            </div>
            <div className="rounded-lg border border-blue-400/20 bg-slate-950/70 p-2">
              <p className="font-mono text-[9px] text-slate-400">ANALYSIS</p>
              <p className="mt-1 font-mono text-[11px] font-semibold text-blue-300">
                Fileless / LotL
              </p>
              <p className="text-[9px] text-slate-400">Process Graph</p>
            </div>
            <div className="rounded-lg border border-purple-400/20 bg-slate-950/70 p-2">
              <p className="font-mono text-[9px] text-slate-400">RULESET</p>
              <p className="mt-1 font-mono text-[11px] font-semibold text-purple-300">
                Sigma / YAML
              </p>
              <p className="text-[9px] text-slate-400">Kill Chain Map</p>
            </div>
          </div>

          <div className="flex items-center justify-between rounded-lg border border-white/10 bg-slate-950/60 px-3 py-1.5 font-mono text-[10px] text-slate-300">
            <span>Kill Chain: Recon → Delivery → Execution</span>
            <span className="text-cyan-400">Next.js · Python</span>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'agentverse') {
    return (
      <div className="relative h-48 w-full overflow-hidden border-b border-hairline bg-gradient-to-br from-[#130b29] via-[#171238] to-[#0a1328] p-4">
        <div className="bg-linear-grid absolute inset-0 opacity-40" />
        <div className="relative flex h-full flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="rounded-md border border-purple-400/30 bg-purple-500/15 px-2 py-0.5 font-mono text-[10px] text-purple-300">
              AGENTVERSE AI
            </span>
            <span className="font-mono text-[10px] text-amber-300">
              24H HACKATHON SPRINT
            </span>
          </div>

          <div className="flex items-stretch justify-between gap-2">
            {['Prompt Input', 'Task Planner', 'AI Execution'].map((node, idx) => (
              <div
                key={node}
                className="flex flex-1 flex-col justify-center rounded-xl border border-purple-400/25 bg-slate-950/65 p-2.5 text-center"
              >
                <span className="font-mono text-[9px] text-purple-300">
                  0{idx + 1}
                </span>
                <p className="mt-1 text-[11px] font-semibold text-white">
                  {node}
                </p>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between rounded-lg border border-white/10 bg-slate-950/60 px-3 py-1.5 font-mono text-[10px] text-slate-300">
            <span>AI-Powered Task Automation</span>
            <span className="text-purple-300">Rapid Prototype</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-48 w-full overflow-hidden border-b border-hairline bg-gradient-to-br from-[#081229] via-[#0c1b3a] to-[#131936] p-4">
      <div className="bg-linear-grid absolute inset-0 opacity-40" />
      <div className="relative flex h-full flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="rounded-md border border-blue-400/30 bg-blue-500/15 px-2 py-0.5 font-mono text-[10px] text-blue-300">
            SMART INDIA HACKATHON 2025
          </span>
          <span className="rounded-full border border-emerald-400/30 bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] text-emerald-300">
            NATIONAL FINALIST
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-lg border border-white/10 bg-slate-950/65 p-2.5">
            <p className="font-mono text-[9px] text-cyan-300">PHASE 01</p>
            <p className="mt-0.5 text-xs font-semibold text-white">
              Requirement &amp; System Design
            </p>
          </div>
          <div className="rounded-lg border border-white/10 bg-slate-950/65 p-2.5">
            <p className="font-mono text-[9px] text-blue-300">PHASE 02</p>
            <p className="mt-0.5 text-xs font-semibold text-white">
              Build &amp; Jury Presentation
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between rounded-lg border border-white/10 bg-slate-950/60 px-3 py-1.5 font-mono text-[10px] text-slate-300">
          <span>National-Level Innovation Team</span>
          <span className="text-cyan-300">Finalist</span>
        </div>
      </div>
    </div>
  );
}
