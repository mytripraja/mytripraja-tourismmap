import React from 'react';

export const BikeIllustration = (props) => (
  <svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg" {...props}>
    <style>
      {`
        .wheel { transform-origin: center; animation: spin 0.8s linear infinite; }
        .wheel-1 { transform-origin: 40px 90px; }
        .wheel-2 { transform-origin: 160px 90px; }
        .bike-body { animation: bounce 2s ease-in-out infinite alternate; }
        .exhaust { animation: smoke 1.5s linear infinite; opacity: 0; }
        .exhaust-1 { animation-delay: 0s; }
        .exhaust-2 { animation-delay: 0.5s; }
        .exhaust-3 { animation-delay: 1s; }
        @keyframes spin { 100% { transform: rotate(360deg); } }
        @keyframes bounce { 0% { transform: translateY(0); } 100% { transform: translateY(-3px); } }
        @keyframes smoke { 0% { transform: translate(0, 0) scale(0.5); opacity: 0.8; } 100% { transform: translate(-30px, -10px) scale(1.5); opacity: 0; } }
      `}
    </style>
    <g className="bike-body">
      {/* Body */}
      <path d="M40 90 L60 50 L90 50 L120 70 L160 70 L150 90 Z" fill="#d97706" />
      <path d="M60 50 L90 50 L110 30 L80 30 Z" fill="#f59e0b" />
      <path d="M110 30 L120 70 L90 50 Z" fill="#fcd34d" />
      {/* Handlebars */}
      <path d="M120 40 L130 20 L140 25" stroke="#94a3b8" strokeWidth="4" fill="none" strokeLinecap="round" />
      {/* Seat */}
      <path d="M70 45 L100 45 L95 55 L75 55 Z" fill="#1e293b" />
      {/* Exhaust Pipe */}
      <rect x="25" y="75" width="40" height="6" rx="3" fill="#cbd5e1" />
    </g>
    
    {/* Smoke */}
    <circle cx="20" cy="78" r="4" fill="#94a3b8" className="exhaust exhaust-1" />
    <circle cx="20" cy="78" r="5" fill="#94a3b8" className="exhaust exhaust-2" />
    <circle cx="20" cy="78" r="3" fill="#94a3b8" className="exhaust exhaust-3" />

    {/* Rear Wheel */}
    <g className="wheel wheel-1">
      <circle cx="40" cy="90" r="20" fill="#1e293b" />
      <circle cx="40" cy="90" r="16" fill="none" stroke="#cbd5e1" strokeWidth="2" />
      <circle cx="40" cy="90" r="5" fill="#94a3b8" />
      <line x1="40" y1="74" x2="40" y2="106" stroke="#cbd5e1" strokeWidth="2" />
      <line x1="24" y1="90" x2="56" y2="90" stroke="#cbd5e1" strokeWidth="2" />
      <line x1="29" y1="79" x2="51" y2="101" stroke="#cbd5e1" strokeWidth="2" />
      <line x1="29" y1="101" x2="51" y2="79" stroke="#cbd5e1" strokeWidth="2" />
    </g>
    {/* Front Wheel */}
    <g className="wheel wheel-2">
      <circle cx="160" cy="90" r="20" fill="#1e293b" />
      <circle cx="160" cy="90" r="16" fill="none" stroke="#cbd5e1" strokeWidth="2" />
      <circle cx="160" cy="90" r="5" fill="#94a3b8" />
      <line x1="160" y1="74" x2="160" y2="106" stroke="#cbd5e1" strokeWidth="2" />
      <line x1="144" y1="90" x2="176" y2="90" stroke="#cbd5e1" strokeWidth="2" />
      <line x1="149" y1="79" x2="171" y2="101" stroke="#cbd5e1" strokeWidth="2" />
      <line x1="149" y1="101" x2="171" y2="79" stroke="#cbd5e1" strokeWidth="2" />
    </g>
  </svg>
);

export const CarPetrolIllustration = (props) => (
  <svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg" {...props}>
    <style>
      {`
        .wheel-cp-1 { transform-origin: 50px 95px; animation: spin 1s linear infinite; }
        .wheel-cp-2 { transform-origin: 150px 95px; animation: spin 1s linear infinite; }
        .car-body { animation: bounce 2.5s ease-in-out infinite alternate; }
        .exhaust { animation: smoke 1.5s linear infinite; opacity: 0; }
        .exhaust-1 { animation-delay: 0s; }
        .exhaust-2 { animation-delay: 0.7s; }
        @keyframes spin { 100% { transform: rotate(360deg); } }
        @keyframes bounce { 0% { transform: translateY(0); } 100% { transform: translateY(-2px); } }
        @keyframes smoke { 0% { transform: translate(0, 0) scale(0.5); opacity: 0.6; } 100% { transform: translate(-40px, -15px) scale(2); opacity: 0; } }
      `}
    </style>
    <g className="car-body">
      {/* Top Roof */}
      <path d="M60 45 L90 25 L130 25 L160 45 Z" fill="#d97706" />
      {/* Windows */}
      <path d="M65 45 L92 30 L110 30 L110 45 Z" fill="#1e293b" />
      <path d="M115 45 L115 30 L128 30 L155 45 Z" fill="#1e293b" />
      {/* Lower Body */}
      <path d="M25 65 L40 45 L170 45 L190 70 L190 95 L25 95 Z" fill="#f59e0b" rx="5" />
      <rect x="25" y="70" width="165" height="15" fill="#d97706" />
      {/* Headlight */}
      <path d="M185 65 L190 65 L190 75 L180 75 Z" fill="#fef08a" />
      {/* Taillight */}
      <path d="M25 65 L30 65 L30 75 L25 75 Z" fill="#ef4444" />
      {/* Exhaust Pipe */}
      <rect x="15" y="85" width="10" height="5" fill="#94a3b8" />
    </g>

    {/* Smoke */}
    <circle cx="10" cy="87" r="6" fill="#cbd5e1" className="exhaust exhaust-1" />
    <circle cx="10" cy="87" r="8" fill="#cbd5e1" className="exhaust exhaust-2" />

    {/* Rear Wheel */}
    <g className="wheel-cp-1">
      <circle cx="50" cy="95" r="18" fill="#0f172a" />
      <circle cx="50" cy="95" r="10" fill="#94a3b8" />
      <circle cx="50" cy="95" r="4" fill="#cbd5e1" />
      <circle cx="50" cy="95" r="14" fill="none" stroke="#475569" strokeWidth="2" strokeDasharray="4 4" />
    </g>
    {/* Front Wheel */}
    <g className="wheel-cp-2">
      <circle cx="150" cy="95" r="18" fill="#0f172a" />
      <circle cx="150" cy="95" r="10" fill="#94a3b8" />
      <circle cx="150" cy="95" r="4" fill="#cbd5e1" />
      <circle cx="150" cy="95" r="14" fill="none" stroke="#475569" strokeWidth="2" strokeDasharray="4 4" />
    </g>
  </svg>
);

export const CarDieselIllustration = (props) => (
  <svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg" {...props}>
    <style>
      {`
        .wheel-cd-1 { transform-origin: 50px 95px; animation: spin 1s linear infinite; }
        .wheel-cd-2 { transform-origin: 155px 95px; animation: spin 1s linear infinite; }
        .suv-body { animation: bounce 3s ease-in-out infinite alternate; }
        .exhaust { animation: smoke 1.2s linear infinite; opacity: 0; }
        .exhaust-1 { animation-delay: 0s; }
        .exhaust-2 { animation-delay: 0.6s; }
        @keyframes spin { 100% { transform: rotate(360deg); } }
        @keyframes bounce { 0% { transform: translateY(0); } 100% { transform: translateY(-2px); } }
        @keyframes smoke { 0% { transform: translate(0, 0) scale(0.6); opacity: 0.8; } 100% { transform: translate(-45px, -20px) scale(2.5); opacity: 0; } }
      `}
    </style>
    <g className="suv-body">
      {/* Roof Rack */}
      <rect x="55" y="15" width="80" height="5" fill="#334155" />
      <rect x="65" y="20" width="4" height="5" fill="#334155" />
      <rect x="120" y="20" width="4" height="5" fill="#334155" />
      {/* Top Roof */}
      <path d="M45 45 L55 25 L140 25 L165 45 Z" fill="#047857" />
      {/* Windows */}
      <path d="M52 45 L62 30 L100 30 L100 45 Z" fill="#0f172a" />
      <path d="M105 45 L105 30 L135 30 L155 45 Z" fill="#0f172a" />
      {/* Lower Body */}
      <path d="M20 60 L45 45 L175 45 L190 65 L190 95 L20 95 Z" fill="#10b981" />
      <rect x="20" y="75" width="170" height="20" fill="#047857" />
      {/* Grille & Lights */}
      <rect x="185" y="60" width="5" height="15" fill="#fef08a" />
      <rect x="175" y="65" width="10" height="20" fill="#334155" />
      <rect x="20" y="60" width="5" height="15" fill="#ef4444" />
      {/* Bumpers */}
      <rect x="15" y="85" width="10" height="10" fill="#1e293b" />
      <rect x="185" y="85" width="10" height="10" fill="#1e293b" />
      {/* Exhaust Pipe */}
      <rect x="10" y="88" width="8" height="6" fill="#64748b" />
    </g>

    {/* Smoke (heavier for diesel) */}
    <circle cx="5" cy="91" r="7" fill="#64748b" className="exhaust exhaust-1" />
    <circle cx="5" cy="91" r="9" fill="#64748b" className="exhaust exhaust-2" />

    {/* Wheels (larger for SUV) */}
    <g className="wheel-cd-1">
      <circle cx="50" cy="95" r="22" fill="#020617" />
      <circle cx="50" cy="95" r="14" fill="#94a3b8" />
      <circle cx="50" cy="95" r="6" fill="#cbd5e1" />
      <path d="M50 81 L50 109 M36 95 L64 95 M40 85 L60 105 M40 105 L60 85" stroke="#475569" strokeWidth="3" />
    </g>
    <g className="wheel-cd-2">
      <circle cx="155" cy="95" r="22" fill="#020617" />
      <circle cx="155" cy="95" r="14" fill="#94a3b8" />
      <circle cx="155" cy="95" r="6" fill="#cbd5e1" />
      <path d="M155 81 L155 109 M141 95 L169 95 M145 85 L165 105 M145 105 L165 85" stroke="#475569" strokeWidth="3" />
    </g>
  </svg>
);

export const CarEVIllustration = (props) => (
  <svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg" {...props}>
    <style>
      {`
        .wheel-ev-1 { transform-origin: 50px 95px; animation: spin 0.8s linear infinite; }
        .wheel-ev-2 { transform-origin: 150px 95px; animation: spin 0.8s linear infinite; }
        .ev-body { animation: hover 3s ease-in-out infinite alternate; }
        .lightning { animation: flash 2s infinite; opacity: 0; }
        .lightning-1 { animation-delay: 0.2s; }
        .lightning-2 { animation-delay: 1.1s; }
        .glow { animation: pulseGlow 2s infinite alternate; }
        @keyframes spin { 100% { transform: rotate(360deg); } }
        @keyframes hover { 0% { transform: translateY(0); } 100% { transform: translateY(-2px); } }
        @keyframes flash { 0%, 90% { opacity: 0; transform: scale(0.9); } 95% { opacity: 1; transform: scale(1.2); } 100% { opacity: 0; transform: scale(1); } }
        @keyframes pulseGlow { 0% { opacity: 0.3; } 100% { opacity: 0.8; } }
      `}
    </style>
    
    {/* Underglow */}
    <ellipse cx="100" cy="115" rx="80" ry="5" fill="#3b82f6" className="glow" filter="blur(4px)" />

    <g className="ev-body">
      {/* Sleek Roof */}
      <path d="M45 55 L80 30 L120 30 L165 55 Z" fill="#2563eb" />
      {/* Windows */}
      <path d="M55 55 L83 35 L100 35 L100 55 Z" fill="#0f172a" />
      <path d="M105 55 L105 35 L117 35 L152 55 Z" fill="#0f172a" />
      <path d="M100 35 L105 35 L105 55 L100 55 Z" fill="#1d4ed8" /> {/* Pillar */}
      {/* Main Body */}
      <path d="M20 70 L45 55 L170 55 L190 75 L185 95 L25 95 Z" fill="#3b82f6" />
      <path d="M25 80 L185 80 L185 95 L25 95 Z" fill="#1d4ed8" />
      {/* Futuristic Lights */}
      <rect x="180" y="70" width="10" height="4" fill="#60a5fa" rx="2" className="glow" />
      <rect x="180" y="76" width="10" height="2" fill="#93c5fd" rx="1" />
      <rect x="15" y="70" width="10" height="4" fill="#f43f5e" rx="2" />
      
      {/* Clean Energy Accents */}
      <path d="M70 70 L130 70 L120 75 L80 75 Z" fill="#60a5fa" opacity="0.5" />
    </g>

    {/* Lightning Particles */}
    <path d="M20 40 L25 30 L22 30 L30 15 L25 25 L28 25 Z" fill="#60a5fa" className="lightning lightning-1" />
    <path d="M170 30 L175 20 L172 20 L180 5 L175 15 L178 15 Z" fill="#60a5fa" className="lightning lightning-2" />

    {/* High-tech Wheels */}
    <g className="wheel-ev-1">
      <circle cx="50" cy="95" r="18" fill="#0f172a" />
      <circle cx="50" cy="95" r="12" fill="#1e293b" stroke="#3b82f6" strokeWidth="2" />
      <circle cx="50" cy="95" r="4" fill="#60a5fa" />
      <path d="M50 83 L50 107 M38 95 L62 95 M41 86 L59 104 M41 104 L59 86" stroke="#3b82f6" strokeWidth="1" />
    </g>
    <g className="wheel-ev-2">
      <circle cx="150" cy="95" r="18" fill="#0f172a" />
      <circle cx="150" cy="95" r="12" fill="#1e293b" stroke="#3b82f6" strokeWidth="2" />
      <circle cx="150" cy="95" r="4" fill="#60a5fa" />
      <path d="M150 83 L150 107 M138 95 L162 95 M141 86 L159 104 M141 104 L159 86" stroke="#3b82f6" strokeWidth="1" />
    </g>
  </svg>
);

export const BusIllustration = (props) => (
  <svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg" {...props}>
    <style>
      {`
        .wheel-bus { animation: spin 1.2s linear infinite; }
        .wheel-b-1 { transform-origin: 40px 95px; }
        .wheel-b-2 { transform-origin: 150px 95px; }
        .bus-body { animation: busBounce 2s ease-in-out infinite alternate; }
        .window-shine { animation: shine 3s infinite; }
        @keyframes spin { 100% { transform: rotate(360deg); } }
        @keyframes busBounce { 0% { transform: translateY(0); } 100% { transform: translateY(-1.5px); } }
        @keyframes shine { 0% { transform: translateX(-20px); opacity: 0; } 20% { opacity: 0.5; } 100% { transform: translateX(40px); opacity: 0; } }
      `}
    </style>
    <g className="bus-body">
      {/* Main Body */}
      <rect x="15" y="25" width="170" height="70" rx="8" fill="#f59e0b" />
      <rect x="15" y="65" width="170" height="10" fill="#ffffff" />
      {/* Front Windshield */}
      <path d="M165 30 L180 30 L182 60 L165 60 Z" fill="#1e293b" />
      {/* Windows */}
      <rect x="25" y="35" width="25" height="20" rx="2" fill="#1e293b" />
      <rect x="55" y="35" width="25" height="20" rx="2" fill="#1e293b" />
      <rect x="85" y="35" width="25" height="20" rx="2" fill="#1e293b" />
      <rect x="115" y="35" width="25" height="20" rx="2" fill="#1e293b" />
      {/* Window Shine Effect (using mask/clip theoretically, but simplified here) */}
      <rect x="25" y="35" width="10" height="20" fill="#ffffff" opacity="0.2" className="window-shine" />
      <rect x="55" y="35" width="10" height="20" fill="#ffffff" opacity="0.2" className="window-shine" style={{ animationDelay: '0.2s' }} />
      <rect x="85" y="35" width="10" height="20" fill="#ffffff" opacity="0.2" className="window-shine" style={{ animationDelay: '0.4s' }} />
      
      {/* Door */}
      <rect x="145" y="35" width="15" height="55" rx="2" fill="#0f172a" />
      <line x1="152.5" y1="35" x2="152.5" y2="90" stroke="#334155" strokeWidth="1" />
      
      {/* Lights */}
      <rect x="180" y="75" width="5" height="10" rx="1" fill="#fef08a" />
      <rect x="15" y="75" width="5" height="10" rx="1" fill="#ef4444" />
      
      {/* Bumpers */}
      <rect x="10" y="85" width="10" height="8" rx="2" fill="#334155" />
      <rect x="180" y="85" width="10" height="8" rx="2" fill="#334155" />
    </g>

    {/* Wheels */}
    <g className="wheel-bus wheel-b-1">
      <circle cx="40" cy="95" r="16" fill="#0f172a" />
      <circle cx="40" cy="95" r="10" fill="#64748b" />
      <circle cx="40" cy="95" r="3" fill="#cbd5e1" />
      <circle cx="40" cy="95" r="7" fill="none" stroke="#334155" strokeWidth="2" strokeDasharray="3 3" />
    </g>
    <g className="wheel-bus wheel-b-2">
      <circle cx="150" cy="95" r="16" fill="#0f172a" />
      <circle cx="150" cy="95" r="10" fill="#64748b" />
      <circle cx="150" cy="95" r="3" fill="#cbd5e1" />
      <circle cx="150" cy="95" r="7" fill="none" stroke="#334155" strokeWidth="2" strokeDasharray="3 3" />
    </g>
  </svg>
);

export const TrainIllustration = (props) => (
  <svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg" {...props}>
    <style>
      {`
        .wheel-t { animation: spin 0.6s linear infinite; }
        .wheel-t-1 { transform-origin: 50px 95px; }
        .wheel-t-2 { transform-origin: 90px 95px; }
        .wheel-t-3 { transform-origin: 130px 95px; }
        .train-body { animation: trainRumble 0.5s infinite alternate; }
        .motion-line { animation: speedLine 0.8s linear infinite; stroke-linecap: round; }
        @keyframes spin { 100% { transform: rotate(360deg); } }
        @keyframes trainRumble { 0% { transform: translateY(0); } 100% { transform: translateY(-1px); } }
        @keyframes speedLine { 0% { transform: translateX(0); opacity: 1; } 100% { transform: translateX(-100px); opacity: 0; } }
      `}
    </style>
    
    {/* Motion Lines */}
    <line x1="60" y1="40" x2="20" y2="40" stroke="#cbd5e1" strokeWidth="2" className="motion-line" />
    <line x1="80" y1="60" x2="30" y2="60" stroke="#94a3b8" strokeWidth="2" className="motion-line" style={{ animationDelay: '0.3s' }} />
    <line x1="50" y1="80" x2="10" y2="80" stroke="#64748b" strokeWidth="2" className="motion-line" style={{ animationDelay: '0.6s' }} />

    <g className="train-body">
      {/* Carriages */}
      <rect x="0" y="35" width="40" height="55" fill="#3b82f6" />
      <rect x="42" y="35" width="70" height="55" fill="#3b82f6" />
      {/* Engine Nose */}
      <path d="M112 35 L160 35 C175 35, 185 50, 185 70 L185 90 L112 90 Z" fill="#3b82f6" />
      
      {/* Accent Strip */}
      <rect x="0" y="65" width="185" height="8" fill="#e2e8f0" />
      <path d="M160 65 L180 65 C182 65, 184 66, 184 69 L184 73 L160 73 Z" fill="#e2e8f0" />
      
      {/* Windows */}
      <rect x="5" y="45" width="12" height="10" rx="2" fill="#0f172a" />
      <rect x="23" y="45" width="12" height="10" rx="2" fill="#0f172a" />
      
      <rect x="50" y="45" width="15" height="10" rx="2" fill="#0f172a" />
      <rect x="75" y="45" width="15" height="10" rx="2" fill="#0f172a" />
      <rect x="100" y="45" width="15" height="10" rx="2" fill="#0f172a" />
      
      <path d="M125 45 L150 45 C155 45, 158 48, 160 52 L160 55 L125 55 Z" fill="#0f172a" />

      {/* Underbelly */}
      <rect x="0" y="90" width="170" height="5" fill="#1e293b" />
    </g>

    {/* Wheels */}
    {[50, 90, 130].map((cx, i) => (
      <g key={i} className={`wheel-t wheel-t-${i+1}`}>
        <circle cx={cx} cy="95" r="12" fill="#0f172a" />
        <circle cx={cx} cy="95" r="8" fill="#cbd5e1" />
        <circle cx={cx} cy="95" r="3" fill="#475569" />
        <line x1={cx-8} y1="95" x2={cx+8} y2="95" stroke="#475569" strokeWidth="2" />
        <line x1={cx} y1="87" x2={cx} y2="103" stroke="#475569" strokeWidth="2" />
      </g>
    ))}
  </svg>
);

export const FlightIllustration = (props) => (
  <svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg" {...props}>
    <style>
      {`
        .plane-body { animation: fly 4s ease-in-out infinite alternate; }
        .cloud { animation: drift 3s linear infinite; }
        @keyframes fly { 0% { transform: translateY(-3px) rotate(1deg); } 100% { transform: translateY(3px) rotate(-1deg); } }
        @keyframes drift { 0% { transform: translateX(200px); opacity: 0; } 10% { opacity: 0.6; } 90% { opacity: 0.6; } 100% { transform: translateX(-50px); opacity: 0; } }
      `}
    </style>
    
    {/* Clouds */}
    <path d="M0 20 Q10 10, 20 20 T40 20" fill="none" stroke="#e2e8f0" strokeWidth="3" className="cloud" style={{ animationDelay: '0s' }} strokeLinecap="round" />
    <path d="M0 100 Q15 90, 30 100 T60 100" fill="none" stroke="#cbd5e1" strokeWidth="4" className="cloud" style={{ animationDelay: '1.5s', animationDuration: '4s' }} strokeLinecap="round" />
    <path d="M0 60 Q5 55, 10 60 T20 60" fill="none" stroke="#94a3b8" strokeWidth="2" className="cloud" style={{ animationDelay: '0.8s', animationDuration: '2.5s' }} strokeLinecap="round" />

    <g className="plane-body">
      {/* Far Wing */}
      <path d="M90 60 L120 20 L135 20 L110 60 Z" fill="#94a3b8" />
      
      {/* Fuselage */}
      <path d="M20 60 C20 50, 40 45, 120 45 C160 45, 185 55, 185 60 C185 65, 160 75, 120 75 C40 75, 20 70, 20 60 Z" fill="#ffffff" />
      
      {/* Tail */}
      <path d="M25 60 L40 25 L60 25 L45 60 Z" fill="#f59e0b" />
      <path d="M30 60 L15 50 L25 50 L25 60 Z" fill="#d97706" />

      {/* Near Wing */}
      <path d="M85 60 L130 95 L110 95 L75 60 Z" fill="#e2e8f0" />
      
      {/* Engine */}
      <rect x="95" y="70" width="20" height="10" rx="4" fill="#cbd5e1" />
      <ellipse cx="115" cy="75" rx="3" ry="5" fill="#1e293b" />
      
      {/* Cockpit Window */}
      <path d="M165 55 C170 55, 175 56, 178 58 L165 58 Z" fill="#0f172a" />
      
      {/* Passenger Windows */}
      {[...Array(8)].map((_, i) => (
        <circle key={i} cx={70 + i*10} cy="58" r="2" fill="#0f172a" />
      ))}

      {/* Accent Stripe */}
      <path d="M25 65 C40 65, 100 65, 165 65" fill="none" stroke="#f59e0b" strokeWidth="2" />
    </g>
  </svg>
);

export const VEHICLE_ILLUSTRATIONS = {
  bike_petrol: BikeIllustration,
  car_petrol: CarPetrolIllustration,
  car_diesel: CarDieselIllustration,
  car_ev: CarEVIllustration,
  bus: BusIllustration,
  train: TrainIllustration,
  flight: FlightIllustration,
};
