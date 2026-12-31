export function Logo() {
  return (
    <div className="logo">
      <svg width="36" height="36" viewBox="0 0 36 36" fill="currentColor" aria-hidden="true">
        <path d="M2 6q9 0 14 6v20Q11 27 2 27M19 16l6-3v12l9-3v5q-9 0-15 5M28 0q1 7 8 8-7 1-8 8-1-7-8-8 7-1 8-8" />
      </svg>
      DocMind
    </div>
  );
}
export function Illustration() {
  return (
    <svg className="art" viewBox="0 0 520 370" aria-hidden="true" fill="#173931">
      <defs>
        <radialGradient id="halo">
          <stop stopColor="#6deaba" stopOpacity=".4" />
          <stop offset="1" stopColor="#6deaba" stopOpacity="0" />
        </radialGradient>
        <filter id="shadow" x="-30%" y="-40%" width="170%" height="200%">
          <feDropShadow dx="0" dy="12" stdDeviation="12" floodColor="#002c27" floodOpacity=".32" />
        </filter>
      </defs>
      <ellipse cx="260" cy="183" rx="260" ry="182" fill="url(#halo)" />
      <g transform="translate(30 32)" filter="url(#shadow)">
        <rect width="314" height="243" rx="16" transform="rotate(-7 157 121)" fill="#a5dacc" />
        <rect width="314" height="243" rx="16" transform="rotate(-3 157 121)" fill="#d6efe7" />
        <rect width="314" height="243" rx="16" fill="#fffefb" />
        <path
          d="M24 17h14l7 7v20H24zM37 18v8h7M29 32h11m-11 5h8"
          fill="none"
          stroke="#126455"
          strokeWidth="2"
        />
        <text x="57" y="36" fontSize="17" fontWeight="600">
          Hợp đồng dịch vụ
        </text>
        <text x="237" y="36" fontSize="14" fill="#536963">
          Trang 3
        </text>
        <path stroke="#d4e3df" d="M0 60H314" />
        <text x="22" y="92" fontSize="17" fontWeight="bold">
          Điều 3. Thanh toán
        </text>
        <text x="22" y="122">
          Bên A thanh toán trong vòng
        </text>
        <rect x="18" y="130" width="251" height="27" rx="4" fill="#a2f1c9" />
        <text x="22" y="149">
          <tspan fontWeight="bold">15 ngày</tspan> kể từ khi nhận đủ hồ sơ.
        </text>
        <path
          d="M24 179H242M24 197H137M24 215H118"
          stroke="#dce6e2"
          strokeWidth="7"
          strokeLinecap="round"
        />
      </g>
      <path
        d="M308 175H426Q440 175 440 189V219"
        stroke="#9affe0"
        strokeWidth="2.5"
        strokeDasharray="5 4"
        fill="none"
      />
      <circle cx="308" cy="175" r="7" fill="#126455" stroke="#98ffd4" strokeWidth="3" />
      <g transform="translate(155 216)" filter="url(#shadow)">
        <rect width="342" height="132" fill="#f6fffc" stroke="#bbefdb" rx="18" />
        <rect x="18" y="16" width="31" height="31" rx="10" fill="#126455" />
        <path d="M33 20Q34 30 45 31Q34 32 33 43Q32 32 22 31Q32 30 33 20" fill="white" />
        <text x="59" y="38" fontWeight="bold" fill="#126455">
          DocMind
        </text>
        <text x="19" y="72" fontSize="17">
          Bên A có <tspan fontWeight="bold">15 ngày</tspan> để thanh toán.
        </text>
        <rect x="18" y="87" width="160" height="31" rx="9" fill="#daf4e8" />
        <path d="M31 96h10v13H31zM34 100h4m-4 4h4" stroke="#126455" fill="none" strokeWidth="1.5" />
        <text x="50" y="108" fontSize="15" fontWeight="600" fill="#126455">
          Trang 3 · Điều 3
        </text>
      </g>
    </svg>
  );
}

export function FieldIcon({ mail = false }: { mail?: boolean }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {mail ? (
        <>
          <rect x="2" y="4" width="20" height="16" rx="3" />
          <path d="m3 6 9 7 9-7" />
        </>
      ) : (
        <>
          <rect x="4" y="10" width="16" height="11" rx="3" />
          <path d="M7 10V7a5 5 0 0 1 10 0v3m-5 4v3" />
        </>
      )}
    </svg>
  );
}
