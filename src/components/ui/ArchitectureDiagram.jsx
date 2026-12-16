export default function ArchitectureDiagram({ type }) {
  if (type === 'agentverse') {
    return (
      <div className="overflow-x-auto rounded-2xl border border-hairline bg-[#0b1220] p-4 sm:p-5">
        <svg
          viewBox="0 0 680 140"
          className="h-auto min-w-[520px] w-full"
          role="img"
          aria-label="AgentVerse AI Platform Architecture Diagram"
        >
          <rect x="16" y="42" width="140" height="56" rx="12" fill="#1e293b" stroke="#60a5fa" strokeWidth="1.4" />
          <text x="86" y="66" textAnchor="middle" fill="#f8fafc" fontSize="12" fontWeight="600" fontFamily="sans-serif">User Prompt UI</text>
          <text x="86" y="84" textAnchor="middle" fill="#93c5fd" fontSize="10" fontFamily="monospace">JavaScript Client</text>

          <path d="M156 70 L204 70" stroke="#38bdf8" strokeWidth="1.6" strokeDasharray="4 3" />

          <rect x="204" y="42" width="150" height="56" rx="12" fill="#1e1b4b" stroke="#a78bfa" strokeWidth="1.4" />
          <text x="279" y="66" textAnchor="middle" fill="#f8fafc" fontSize="12" fontWeight="600" fontFamily="sans-serif">Task Planner</text>
          <text x="279" y="84" textAnchor="middle" fill="#c4b5fd" fontSize="10" fontFamily="monospace">Python AI Logic</text>

          <path d="M354 70 L402 70" stroke="#38bdf8" strokeWidth="1.6" strokeDasharray="4 3" />

          <rect x="402" y="42" width="140" height="56" rx="12" fill="#0f172a" stroke="#22d3ee" strokeWidth="1.4" />
          <text x="472" y="66" textAnchor="middle" fill="#f8fafc" fontSize="12" fontWeight="600" fontFamily="sans-serif">Task Execution</text>
          <text x="472" y="84" textAnchor="middle" fill="#67e8f9" fontSize="10" fontFamily="monospace">Automated Steps</text>

          <path d="M542 70 L576 70" stroke="#34d399" strokeWidth="1.6" />

          <rect x="576" y="42" width="88" height="56" rx="12" fill="#064e3b" fillOpacity="0.6" stroke="#34d399" strokeWidth="1.4" />
          <text x="620" y="68" textAnchor="middle" fill="#ecfdf5" fontSize="11" fontWeight="600" fontFamily="sans-serif">Output</text>
          <text x="620" y="84" textAnchor="middle" fill="#a7f3d0" fontSize="10" fontFamily="monospace">Live Demo</text>
        </svg>
      </div>
    );
  }

  if (type === 'sentinel') {
    return (
      <div className="overflow-x-auto rounded-2xl border border-hairline bg-[#0b1220] p-4 sm:p-5">
        <svg
          viewBox="0 0 680 160"
          className="h-auto min-w-[540px] w-full"
          role="img"
          aria-label="Stagewise Sentinel AI Cybersecurity Platform Architecture Diagram"
        >
          <rect x="16" y="52" width="130" height="56" rx="12" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.4" />
          <text x="81" y="76" textAnchor="middle" fill="#f8fafc" fontSize="12" fontWeight="600" fontFamily="sans-serif">Host Telemetry</text>
          <text x="81" y="94" textAnchor="middle" fill="#7dd3fc" fontSize="10" fontFamily="monospace">Process / LotL</text>

          <path d="M146 80 L186 80" stroke="#38bdf8" strokeWidth="1.5" />

          <rect x="186" y="52" width="128" height="56" rx="12" fill="#1e293b" stroke="#60a5fa" strokeWidth="1.4" />
          <text x="250" y="76" textAnchor="middle" fill="#f8fafc" fontSize="12" fontWeight="600" fontFamily="sans-serif">Ingestion API</text>
          <text x="250" y="94" textAnchor="middle" fill="#93c5fd" fontSize="10" fontFamily="monospace">Express.js</text>

          <path d="M314 80 L354 80" stroke="#38bdf8" strokeWidth="1.5" />

          <rect x="354" y="20" width="152" height="54" rx="12" fill="#164e63" fillOpacity="0.65" stroke="#22d3ee" strokeWidth="1.4" />
          <text x="430" y="44" textAnchor="middle" fill="#f8fafc" fontSize="11.5" fontWeight="600" fontFamily="sans-serif">Behavioral AI Engine</text>
          <text x="430" y="61" textAnchor="middle" fill="#a5f3fc" fontSize="9.5" fontFamily="monospace">Python · Sigma/YAML</text>

          <rect x="354" y="92" width="152" height="50" rx="12" fill="#1e1b4b" fillOpacity="0.7" stroke="#a78bfa" strokeWidth="1.4" />
          <text x="430" y="114" textAnchor="middle" fill="#f8fafc" fontSize="11.5" fontWeight="600" fontFamily="sans-serif">MongoDB Store</text>
          <text x="430" y="130" textAnchor="middle" fill="#ddd6fe" fontSize="9.5" fontFamily="monospace">Alerts &amp; Kill Chain</text>

          <path d="M430 74 L430 92" stroke="#94a3b8" strokeWidth="1.3" strokeDasharray="3 3" />
          <path d="M506 47 L546 76" stroke="#34d399" strokeWidth="1.5" />

          <rect x="546" y="50" width="118" height="58" rx="12" fill="#064e3b" fillOpacity="0.6" stroke="#34d399" strokeWidth="1.4" />
          <text x="605" y="75" textAnchor="middle" fill="#ecfdf5" fontSize="12" fontWeight="600" fontFamily="sans-serif">SOC Dashboard</text>
          <text x="605" y="93" textAnchor="middle" fill="#a7f3d0" fontSize="10" fontFamily="monospace">Next.js Real-Time</text>
        </svg>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-2xl border border-hairline bg-[#0b1220] p-4 sm:p-5">
      <svg
        viewBox="0 0 680 165"
        className="h-auto min-w-[540px] w-full"
        role="img"
        aria-label="Spring Boot Microservices E-commerce Backend Architecture Diagram"
      >
        <rect x="16" y="54" width="118" height="56" rx="12" fill="#1e3a8a" fillOpacity="0.7" stroke="#60a5fa" strokeWidth="1.4" />
        <text x="75" y="78" textAnchor="middle" fill="#f8fafc" fontSize="12" fontWeight="600" fontFamily="sans-serif">API Gateway</text>
        <text x="75" y="96" textAnchor="middle" fill="#bfdbfe" fontSize="10" fontFamily="monospace">JWT Validation</text>

        <path d="M134 82 L182 36 M134 82 L182 82 M134 82 L182 128" stroke="#38bdf8" strokeWidth="1.4" strokeDasharray="4 3" />

        <rect x="182" y="14" width="144" height="40" rx="10" fill="#0f172a" stroke="#22d3ee" strokeWidth="1.3" />
        <text x="254" y="38" textAnchor="middle" fill="#67e8f9" fontSize="11" fontWeight="600" fontFamily="monospace">Eureka Registry</text>

        <rect x="182" y="64" width="144" height="38" rx="10" fill="#172554" stroke="#818cf8" strokeWidth="1.3" />
        <text x="254" y="87" textAnchor="middle" fill="#e0e7ff" fontSize="11" fontFamily="monospace">7 Domain Services</text>

        <rect x="182" y="112" width="144" height="38" rx="10" fill="#172554" stroke="#818cf8" strokeWidth="1.3" />
        <text x="254" y="135" textAnchor="middle" fill="#e0e7ff" fontSize="11" fontFamily="monospace">Spring Boot Apps</text>

        <path d="M326 82 L386 82" stroke="#38bdf8" strokeWidth="1.5" />

        <rect x="386" y="48" width="130" height="68" rx="12" fill="#0c4a6e" fillOpacity="0.65" stroke="#38bdf8" strokeWidth="1.4" />
        <text x="451" y="77" textAnchor="middle" fill="#f8fafc" fontSize="12" fontWeight="600" fontFamily="sans-serif">Docker</text>
        <text x="451" y="96" textAnchor="middle" fill="#bae6fd" fontSize="10" fontFamily="monospace">Containers</text>

        <path d="M516 82 L548 82" stroke="#34d399" strokeWidth="1.5" />

        <rect x="548" y="48" width="116" height="68" rx="12" fill="#312e81" fillOpacity="0.7" stroke="#a78bfa" strokeWidth="1.4" />
        <text x="606" y="77" textAnchor="middle" fill="#f8fafc" fontSize="12" fontWeight="600" fontFamily="sans-serif">Kubernetes</text>
        <text x="606" y="96" textAnchor="middle" fill="#ddd6fe" fontSize="10" fontFamily="monospace">Orchestration</text>
      </svg>
    </div>
  );
}
