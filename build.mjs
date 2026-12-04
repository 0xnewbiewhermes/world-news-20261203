// Generator for Thursday 3 December 2026 World News Broadsheet (1024x1024 PNG) - v5.
// High-contrast editorial front page with rich layered vector scenes, OCR-proof typography,
// 35 unique verified stories across 10 regions, world map, UTC bar, epistemic key, and date check.

import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, statSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const REPO_DIR = import.meta.dirname;
const WORK_DIR = resolve(REPO_DIR, '..', 'work');
mkdirSync(WORK_DIR, { recursive: true });

const REGIONS = [
  { id: 'europe', name: 'Europe', color: '#B91C1C', count: 6 },
  { id: 'mideast', name: 'Middle East', color: '#C2410C', count: 5 },
  { id: 'namerica', name: 'North America', color: '#1D4ED8', count: 5 },
  { id: 'sasia', name: 'South Asia', color: '#6D28D9', count: 4 },
  { id: 'africa', name: 'Africa', color: '#B45309', count: 3 },
  { id: 'latam', name: 'Latin America', color: '#047857', count: 3 },
  { id: 'global', name: 'Global', color: '#0F766E', count: 3 },
  { id: 'seasia', name: 'Southeast Asia', color: '#0369A1', count: 2 },
  { id: 'easia', name: 'East Asia', color: '#3730A3', count: 2 },
  { id: 'oceania', name: 'Oceania', color: '#BE185D', count: 2 },
];

const REGION_MAP = Object.fromEntries(REGIONS.map((r) => [r.id, r]));

const STATUS_META = {
  O: { label: 'OFFICIAL', short: 'O', bg: '#1E3A5F', fg: '#FFFFFF' },
  C: { label: 'CONFIRMED', short: 'C', bg: '#15803D', fg: '#FFFFFF' },
  R: { label: 'REPORTED', short: 'R', bg: '#D97706', fg: '#FFFFFF' },
  CL: { label: 'CLAIM', short: 'CL', bg: '#991B1B', fg: '#FFFFFF' },
};

const KPIS = [
  { value: '5 DEAD', label: 'Kyiv Oasis Mall Strike', region: 'europe' },
  { value: '+2.05°C', label: 'Nov Record (1st >2°C)', region: 'global' },
  { value: '850 SEATS', label: 'India Parliament Bill', region: 'sasia' },
  { value: '-14% BTC', label: '$50.9K · AI Risk Alert', region: 'global' },
  { value: '224 LOST', label: 'Mauritania Shipwreck', region: 'africa' },
  { value: '4 KILLED', label: 'Syria Navy · Riyadh Hit', region: 'mideast' },
];

const TIMELINE = [
  { t: '04:00', text: 'Aus 40°C Alert' },
  { t: '07:30', text: 'ASEAN Air Pact' },
  { t: '08:00', text: 'Nov +2.05°C' },
  { t: '09:15', text: 'Kyiv Mall Hit' },
  { t: '12:40', text: 'India 850 Bill' },
  { t: '14:30', text: 'Senate Nvidia' },
  { t: '16:30', text: 'EU 30K Pact' },
  { t: '19:00', text: 'BTC $50.9K' },
  { t: '21:30', text: 'France-Haiti' },
];

// Rich, layered editorial vector scenes for Leads 1-3 (328x116)
function svgLead1Kyiv() {
  return `<svg viewBox="0 0 328 116" xmlns="http://www.w3.org/2000/svg" width="328" height="116">
    <defs>
      <linearGradient id="kyivSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#1E293B"/>
        <stop offset="55%" stop-color="#475569"/>
        <stop offset="100%" stop-color="#9A3412"/>
      </linearGradient>
      <radialGradient id="blastGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#FEF08A"/>
        <stop offset="45%" stop-color="#F97316"/>
        <stop offset="100%" stop-color="#EA580C" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect width="328" height="116" fill="url(#kyivSky)"/>
    <!-- Distant golden-domed Kyiv skyline silhouette -->
    <rect x="6" y="48" width="24" height="54" fill="#1E293B"/>
    <rect x="34" y="56" width="22" height="46" fill="#334155"/>
    <path d="M40,56 Q45,44 50,56 Z" fill="#EAB308"/>
    <rect x="272" y="44" width="26" height="58" fill="#1E293B"/>
    <rect x="301" y="52" width="22" height="50" fill="#334155"/>
    <!-- Rising smoke column -->
    <circle cx="152" cy="36" r="24" fill="#334155" opacity="0.82"/>
    <circle cx="176" cy="24" r="28" fill="#475569" opacity="0.78"/>
    <circle cx="204" cy="18" r="22" fill="#64748B" opacity="0.72"/>
    <circle cx="164" cy="54" r="28" fill="url(#blastGlow)"/>
    <!-- Oasis Mall Facade (Obolon) -->
    <rect x="62" y="60" width="204" height="42" fill="#E2E8F0" stroke="#0F172A" stroke-width="1.5"/>
    <path d="M108,60 Q164,26 220,60 Z" fill="#94A3B8" stroke="#0F172A" stroke-width="1.5"/>
    <!-- Roof breach & flames -->
    <polygon points="140,46 164,58 186,42 178,66 150,67 136,56" fill="#0F172A"/>
    <polygon points="148,58 158,34 167,54 176,38 175,62" fill="#FACC15"/>
    <polygon points="154,60 163,44 171,60" fill="#EF4444"/>
    <!-- Shattered storefront glass -->
    <rect x="72" y="69" width="26" height="17" fill="#334155"/>
    <rect x="104" y="69" width="26" height="17" fill="#334155"/>
    <rect x="198" y="69" width="26" height="17" fill="#334155"/>
    <rect x="230" y="69" width="26" height="17" fill="#334155"/>
    <!-- Street & emergency response -->
    <rect x="0" y="101" width="328" height="15" fill="#0F172A"/>
    <!-- Rescue responder silhouettes -->
    <circle cx="136" cy="94" r="3" fill="#FACC15"/>
    <rect x="133" y="97" width="6" height="8" rx="1" fill="#EA580C"/>
    <circle cx="148" cy="94" r="3" fill="#FACC15"/>
    <rect x="145" y="97" width="6" height="8" rx="1" fill="#EA580C"/>
    <!-- Ambulance -->
    <rect x="208" y="88" width="38" height="14" rx="2" fill="#FFFFFF" stroke="#0F172A" stroke-width="1.2"/>
    <rect x="236" y="90" width="8" height="6" fill="#38BDF8"/>
    <rect x="220" y="90" width="3.2" height="9" fill="#DC2626"/>
    <rect x="217" y="93" width="9" height="3.2" fill="#DC2626"/>
    <circle cx="217" cy="103" r="3.2" fill="#1E293B" stroke="#CBD5E1" stroke-width="1"/>
    <circle cx="238" cy="103" r="3.2" fill="#1E293B" stroke="#CBD5E1" stroke-width="1"/>
    <!-- Incoming ballistic trajectory -->
    <line x1="258" y1="6" x2="170" y2="50" stroke="#FCA5A5" stroke-width="2" stroke-dasharray="5 3"/>
    <!-- Labels -->
    <rect x="6" y="6" width="108" height="19" rx="2" fill="#0F172A" opacity="0.92"/>
    <text x="60" y="19" text-anchor="middle" fill="#F8FAFC" font-family="Arial,sans-serif" font-weight="800" font-size="9.5">KYIV · OBOLON</text>
    <rect x="180" y="6" width="142" height="23" rx="3" fill="#B91C1C" stroke="#FFFFFF" stroke-width="1.3"/>
    <text x="251" y="21.5" text-anchor="middle" fill="#FFFFFF" font-family="Arial,sans-serif" font-weight="900" font-size="11.5">5 DEAD · 26+ HURT</text>
  </svg>`;
}

function svgLead2Climate() {
  return `<svg viewBox="0 0 328 116" xmlns="http://www.w3.org/2000/svg" width="328" height="116">
    <defs>
      <linearGradient id="climBg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#0F172A"/>
        <stop offset="100%" stop-color="#1E1B4B"/>
      </linearGradient>
      <radialGradient id="hotEarth" cx="45%" cy="52%" r="55%">
        <stop offset="0%" stop-color="#EF4444"/>
        <stop offset="55%" stop-color="#EA580C"/>
        <stop offset="100%" stop-color="#1D4ED8"/>
      </radialGradient>
    </defs>
    <rect width="328" height="116" fill="url(#climBg)"/>
    <!-- Left Editorial Globe showing fiery equatorial El Nino band -->
    <circle cx="50" cy="60" r="36" fill="url(#hotEarth)" stroke="#93C5FD" stroke-width="1.4"/>
    <ellipse cx="50" cy="62" rx="35" ry="10" fill="#FACC15" opacity="0.45"/>
    <path d="M26,44 Q42,36 58,45 Q70,40 76,52 L64,56 Q48,50 32,54 Z" fill="#FDE68A" opacity="0.35"/>
    <text x="52" y="109" text-anchor="middle" fill="#FDBA74" font-family="Arial,sans-serif" font-weight="800" font-size="7.6">EL NIÑO · EMISSIONS</text>
    <!-- Right Clean Surge Chart -->
    <line x1="112" y1="96" x2="318" y2="96" stroke="#475569" stroke-width="1"/>
    <line x1="112" y1="62" x2="318" y2="62" stroke="#FBBF24" stroke-width="1.3" stroke-dasharray="4 3"/>
    <line x1="112" y1="36" x2="318" y2="36" stroke="#EF4444" stroke-width="1.8" stroke-dasharray="5 3"/>
    <text x="108" y="65" text-anchor="end" fill="#FCD34D" font-family="Arial,sans-serif" font-size="8.8" font-weight="800">1.5°</text>
    <text x="108" y="39" text-anchor="end" fill="#FCA5A5" font-family="Arial,sans-serif" font-size="8.8" font-weight="800">2.0°</text>
    <text x="116" y="57" fill="#FCD34D" font-family="Arial,sans-serif" font-size="8.2" font-weight="800">1.5°C PARIS GOAL</text>
    <path d="M116,92 L148,84 L180,76 L212,68 L244,48 L274,52 L304,30 L304,96 L116,96 Z" fill="#EF4444" opacity="0.3"/>
    <polyline points="116,92 148,84 180,76 212,68 244,48 274,52 304,30" fill="none" stroke="#FB923C" stroke-width="3.2" stroke-linejoin="round"/>
    <circle cx="244" cy="48" r="4" fill="#FBBF24" stroke="#0F172A" stroke-width="1"/>
    <text x="244" y="76" text-anchor="middle" fill="#E2E8F0" font-family="Arial,sans-serif" font-size="8" font-weight="700">Dec 2023 +1.78°</text>
    <circle cx="304" cy="30" r="6" fill="#EF4444" stroke="#FFFFFF" stroke-width="2"/>
    <text x="120" y="109" fill="#CBD5E1" font-family="Arial,sans-serif" font-size="8.2" font-weight="700">2016</text>
    <text x="292" y="109" text-anchor="middle" fill="#FFFFFF" font-family="Arial,sans-serif" font-size="8.6" font-weight="900">NOV 2026</text>
    <!-- High-contrast callout pill -->
    <rect x="166" y="5" width="156" height="23" rx="3" fill="#0F766E" stroke="#FFFFFF" stroke-width="1.3"/>
    <text x="244" y="20.5" text-anchor="middle" fill="#FFFFFF" font-family="Arial,sans-serif" font-weight="900" font-size="11.2">+2.05°C · 1ST >2°C</text>
  </svg>`;
}

function svgLead3India() {
  return `<svg viewBox="0 0 328 116" xmlns="http://www.w3.org/2000/svg" width="328" height="116">
    <defs>
      <linearGradient id="indiaSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#FEF3C7"/>
        <stop offset="100%" stop-color="#F5F3FF"/>
      </linearGradient>
    </defs>
    <rect width="328" height="116" fill="url(#indiaSky)"/>
    <!-- Tricolor top architectural ribbon -->
    <rect x="0" y="0" width="328" height="3.5" fill="#EA580C"/>
    <rect x="0" y="3.5" width="328" height="3" fill="#FFFFFF"/>
    <rect x="0" y="6.5" width="328" height="3.5" fill="#15803D"/>
    <!-- Left Sandstone Parliament Colonnade (Sansad Bhavan) -->
    <rect x="10" y="54" width="108" height="46" fill="#D97706" stroke="#78350F" stroke-width="1.2"/>
    <path d="M36,54 A28,20 0 0,1 92,54 Z" fill="#B45309" stroke="#78350F" stroke-width="1.2"/>
    <rect x="18" y="62" width="8" height="30" fill="#FEF3C7"/>
    <rect x="34" y="62" width="8" height="30" fill="#FEF3C7"/>
    <rect x="50" y="62" width="8" height="30" fill="#FEF3C7"/>
    <rect x="66" y="62" width="8" height="30" fill="#FEF3C7"/>
    <rect x="82" y="62" width="8" height="30" fill="#FEF3C7"/>
    <rect x="98" y="62" width="8" height="30" fill="#FEF3C7"/>
    <rect x="6" y="98" width="116" height="8" fill="#78350F"/>
    <!-- Right Expanded 850-Seat Hemicycle -->
    <path d="M138,100 A86,66 0 0,1 310,100" fill="none" stroke="#6D28D9" stroke-width="15"/>
    <path d="M156,100 A68,52 0 0,1 292,100" fill="none" stroke="#8B5CF6" stroke-width="11"/>
    <!-- 33% Women quota magenta highlight -->
    <path d="M262,45 A86,66 0 0,1 310,100" fill="none" stroke="#BE185D" stroke-width="15"/>
    <path d="M252,58 A68,52 0 0,1 292,100" fill="none" stroke="#EC4899" stroke-width="11"/>
    <text x="224" y="88" text-anchor="middle" fill="#1E1B4B" font-family="Arial,sans-serif" font-weight="900" font-size="14">543 → 850</text>
    <text x="224" y="109" text-anchor="middle" fill="#4C1D95" font-family="Arial,sans-serif" font-weight="800" font-size="8.4">LOK SABHA SEATS · 33% WOMEN</text>
    <!-- Badges -->
    <rect x="6" y="14" width="118" height="19" rx="2" fill="#1E293B"/>
    <text x="65" y="27" text-anchor="middle" fill="#FFFFFF" font-family="Arial,sans-serif" font-weight="800" font-size="9">NEW DELHI · VOTE</text>
    <rect x="172" y="13" width="150" height="23" rx="3" fill="#6D28D9" stroke="#FFFFFF" stroke-width="1.3"/>
    <text x="247" y="28" text-anchor="middle" fill="#FFFFFF" font-family="Arial,sans-serif" font-weight="900" font-size="10">850 SEATS · 33% WOMEN</text>
  </svg>`;
}

// Taller, richer atmospheric editorial vector scenes for Minis 4-11 (240x56)
const MINI_SVGS = {
  4: `<svg viewBox="0 0 240 56" xmlns="http://www.w3.org/2000/svg" width="240" height="56">
    <defs><linearGradient id="m4" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0F172A"/><stop offset="100%" stop-color="#1E293B"/></linearGradient></defs>
    <rect width="240" height="56" fill="url(#m4)"/>
    <!-- Trading chart plunge -->
    <path d="M8,16 L40,18 L66,13 L92,26 L114,22 L144,46 L166,42 L166,56 L8,56 Z" fill="#DC2626" opacity="0.28"/>
    <polyline points="8,16 40,18 66,13 92,26 114,22 144,46 166,42" fill="none" stroke="#EF4444" stroke-width="2.8"/>
    <circle cx="144" cy="46" r="4" fill="#FACC15" stroke="#0F172A" stroke-width="1"/>
    <!-- Glowing Bitcoin coin + AI warning pulse -->
    <circle cx="28" cy="38" r="11" fill="#F59E0B" stroke="#FEF08A" stroke-width="1.4"/>
    <text x="28" y="42.5" text-anchor="middle" fill="#0F172A" font-family="Arial,sans-serif" font-weight="900" font-size="13">₿</text>
    <text x="48" y="46" fill="#CBD5E1" font-family="Arial,sans-serif" font-size="8.2" font-weight="800">$59K → $50.9K</text>
    <rect x="140" y="5" width="95" height="20" rx="3" fill="#B91C1C" stroke="#FFFFFF" stroke-width="1"/>
    <text x="187.5" y="18.5" text-anchor="middle" fill="#FFFFFF" font-family="Arial,sans-serif" font-weight="900" font-size="10">-14% · $50.9K</text>
  </svg>`,
  5: `<svg viewBox="0 0 240 56" xmlns="http://www.w3.org/2000/svg" width="240" height="56">
    <defs><linearGradient id="m5" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#1C1917"/><stop offset="100%" stop-color="#7C2D12"/></linearGradient></defs>
    <rect width="240" height="56" fill="url(#m5)"/>
    <!-- Riyadh Kingdom Centre tower silhouette + skyline -->
    <rect x="64" y="28" width="12" height="28" fill="#292524"/>
    <path d="M84,56 L87,12 L97,12 L100,56 Z" fill="#44403C" stroke="#FDBA74" stroke-width="0.8"/>
    <ellipse cx="92" cy="21" rx="3.5" ry="6" fill="#7C2D12"/>
    <rect x="106" y="32" width="14" height="24" fill="#292524"/>
    <!-- Interceptor arc & star burst -->
    <path d="M12,44 Q54,8 96,18" fill="none" stroke="#F97316" stroke-width="2.2" stroke-dasharray="4 2"/>
    <polygon points="96,9 99,16 107,16 101,20 103,27 96,23 89,27 91,20 85,16 93,16" fill="#FACC15"/>
    <rect x="130" y="5" width="105" height="20" rx="3" fill="#C2410C" stroke="#FFFFFF" stroke-width="1"/>
    <text x="182.5" y="18.5" text-anchor="middle" fill="#FFFFFF" font-family="Arial,sans-serif" font-weight="900" font-size="9.8">RIYADH · 4 DEAD</text>
    <text x="132" y="45" fill="#FED7AA" font-family="Arial,sans-serif" font-size="8.2" font-weight="800">SYRIA NAVY CHIEF</text>
  </svg>`,
  6: `<svg viewBox="0 0 240 56" xmlns="http://www.w3.org/2000/svg" width="240" height="56">
    <defs><linearGradient id="m6" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#0F172A"/><stop offset="55%" stop-color="#0C4A6E"/><stop offset="100%" stop-color="#0369A1"/></linearGradient></defs>
    <rect width="240" height="56" fill="url(#m6)"/>
    <!-- Rescue spotlight beam -->
    <polygon points="10,4 98,38 56,42" fill="#FEF08A" opacity="0.22"/>
    <!-- Tilted wooden pirogue in rough Atlantic swell -->
    <path d="M36,36 L104,26 L94,40 L44,43 Z" fill="#92400E" stroke="#FDE68A" stroke-width="1.2"/>
    <path d="M0,40 Q22,32 44,40 T88,40 T132,40 T176,40 T240,40 V56 H0 Z" fill="#0284C7"/>
    <path d="M0,47 Q24,41 48,47 T96,47 T144,47 T192,47 T240,47 V56 H0 Z" fill="#075985"/>
    <text x="10" y="15" fill="#E0F2FE" font-family="Arial,sans-serif" font-size="8" font-weight="800">ATLANTIC ROUTE</text>
    <rect x="126" y="5" width="109" height="20" rx="3" fill="#B45309" stroke="#FFFFFF" stroke-width="1"/>
    <text x="180.5" y="18.5" text-anchor="middle" fill="#FFFFFF" font-family="Arial,sans-serif" font-weight="900" font-size="9.8">224 FEARED DEAD</text>
  </svg>`,
  7: `<svg viewBox="0 0 240 56" xmlns="http://www.w3.org/2000/svg" width="240" height="56">
    <defs><linearGradient id="m7" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#1E3A8A"/><stop offset="100%" stop-color="#0F172A"/></linearGradient></defs>
    <rect width="240" height="56" fill="url(#m7)"/>
    <!-- US Capitol dome silhouette -->
    <rect x="14" y="34" width="44" height="20" fill="#93C5FD"/>
    <path d="M20,34 A16,18 0 0,1 52,34 Z" fill="#DBEAFE"/>
    <rect x="34" y="9" width="4" height="8" fill="#FFFFFF"/>
    <!-- Glowing green Nvidia-style GPU chip die -->
    <rect x="74" y="13" width="32" height="32" rx="3" fill="#16A34A" stroke="#FFFFFF" stroke-width="1.4"/>
    <rect x="81" y="20" width="18" height="18" fill="#052E16"/>
    <text x="90" y="32" text-anchor="middle" fill="#86EFAC" font-family="Arial,sans-serif" font-size="8.5" font-weight="900">GPU</text>
    <rect x="120" y="5" width="115" height="20" rx="3" fill="#1D4ED8" stroke="#FFFFFF" stroke-width="1"/>
    <text x="177.5" y="18.5" text-anchor="middle" fill="#FFFFFF" font-family="Arial,sans-serif" font-weight="900" font-size="9.5">SENATE AI HEARING</text>
    <text x="122" y="44" fill="#BFDBFE" font-family="Arial,sans-serif" font-size="8.2" font-weight="800">CHINA EXPORT CURBS</text>
  </svg>`,
  8: `<svg viewBox="0 0 240 56" xmlns="http://www.w3.org/2000/svg" width="240" height="56">
    <defs><linearGradient id="m8" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#312E81"/><stop offset="100%" stop-color="#991B1B"/></linearGradient></defs>
    <rect width="240" height="56" fill="url(#m8)"/>
    <!-- Tianjin port gantry cranes -->
    <line x1="24" y1="46" x2="24" y2="10" stroke="#FDE047" stroke-width="2.4"/>
    <line x1="10" y1="15" x2="54" y2="15" stroke="#FDE047" stroke-width="2.2"/>
    <line x1="66" y1="46" x2="66" y2="14" stroke="#FB923C" stroke-width="2.4"/>
    <line x1="52" y1="19" x2="94" y2="19" stroke="#FB923C" stroke-width="2.2"/>
    <!-- Olive-green armored train with yellow stripe -->
    <rect x="10" y="40" width="108" height="12" rx="2" fill="#14532D" stroke="#FEF08A" stroke-width="1.2"/>
    <line x1="10" y1="46" x2="118" y2="46" stroke="#FACC15" stroke-width="1.6"/>
    <rect x="130" y="5" width="105" height="20" rx="3" fill="#3730A3" stroke="#FFFFFF" stroke-width="1"/>
    <text x="182.5" y="18.5" text-anchor="middle" fill="#FFFFFF" font-family="Arial,sans-serif" font-weight="900" font-size="9.8">TIANJIN · DAY 3</text>
    <text x="132" y="44" fill="#E0E7FF" font-family="Arial,sans-serif" font-size="8.2" font-weight="800">WRAPS CHINA VISIT</text>
  </svg>`,
  9: `<svg viewBox="0 0 240 56" xmlns="http://www.w3.org/2000/svg" width="240" height="56">
    <defs><linearGradient id="m9" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#065F46"/><stop offset="100%" stop-color="#064E3B"/></linearGradient></defs>
    <rect width="240" height="56" fill="url(#m9)"/>
    <!-- Caracas mountain silhouette -->
    <polygon points="0,46 28,24 58,36 86,20 120,46" fill="#047857"/>
    <!-- Venezuela tricolor ribbon -->
    <rect x="0" y="46" width="240" height="3.4" fill="#FACC15"/>
    <rect x="0" y="49.4" width="240" height="3.3" fill="#1D4ED8"/>
    <rect x="0" y="52.7" width="240" height="3.3" fill="#DC2626"/>
    <!-- Flight arc Spain -> Caracas -->
    <path d="M112,18 Q68,4 22,30" fill="none" stroke="#6EE7B7" stroke-width="2.2" stroke-dasharray="4 2"/>
    <circle cx="22" cy="30" r="4.5" fill="#FACC15" stroke="#064E3B" stroke-width="1"/>
    <text x="16" y="42" fill="#FFFFFF" font-family="Arial,sans-serif" font-size="8.2" font-weight="900">CARACAS</text>
    <rect x="128" y="5" width="107" height="20" rx="3" fill="#047857" stroke="#FFFFFF" stroke-width="1"/>
    <text x="181.5" y="18.5" text-anchor="middle" fill="#FFFFFF" font-family="Arial,sans-serif" font-weight="900" font-size="9.6">RETURNS HOME</text>
    <text x="130" y="39" fill="#A7F3D0" font-family="Arial,sans-serif" font-size="8.2" font-weight="800">ENDS SPAIN EXILE</text>
  </svg>`,
  10: `<svg viewBox="0 0 240 56" xmlns="http://www.w3.org/2000/svg" width="240" height="56">
    <defs><linearGradient id="m10" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#0369A1"/><stop offset="100%" stop-color="#0C4A6E"/></linearGradient></defs>
    <rect width="240" height="56" fill="url(#m10)"/>
    <!-- Pacific clouds & cargo flight corridor -->
    <ellipse cx="42" cy="48" rx="36" ry="9" fill="#38BDF8" opacity="0.25"/>
    <path d="M14,44 Q58,12 114,28" fill="none" stroke="#FACC15" stroke-width="2.2" stroke-dasharray="4 2"/>
    <!-- Cargo jet silhouette -->
    <polygon points="54,21 78,24 74,28 58,27 50,34 46,32 52,26 40,23 43,20 53,22" fill="#FFFFFF"/>
    <circle cx="18" cy="43" r="4" fill="#FACC15"/>
    <circle cx="112" cy="28" r="4" fill="#38BDF8"/>
    <text x="10" y="15" fill="#E0F2FE" font-family="Arial,sans-serif" font-size="8" font-weight="800">TAGAYTAY, PH</text>
    <rect x="122" y="5" width="113" height="20" rx="3" fill="#0284C7" stroke="#FFFFFF" stroke-width="1"/>
    <text x="178.5" y="18.5" text-anchor="middle" fill="#FFFFFF" font-family="Arial,sans-serif" font-weight="900" font-size="9.5">ASEAN AIR PACT</text>
    <text x="124" y="44" fill="#BAE6FD" font-family="Arial,sans-serif" font-size="8.2" font-weight="800">32ND ASEAN SUMMIT</text>
  </svg>`,
  11: `<svg viewBox="0 0 240 56" xmlns="http://www.w3.org/2000/svg" width="240" height="56">
    <defs><linearGradient id="m11" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#7F1D1D"/><stop offset="100%" stop-color="#EA580C"/></linearGradient></defs>
    <rect width="240" height="56" fill="url(#m11)"/>
    <!-- Glowing Australia continent -->
    <path d="M22,34 L32,17 L52,13 L70,15 L84,12 L98,23 L95,39 L78,45 L62,40 L40,42 Z" fill="#FACC15" stroke="#FFFFFF" stroke-width="1.4"/>
    <!-- Thermometer -->
    <rect x="108" y="10" width="7" height="29" rx="3.5" fill="#FFFFFF"/>
    <rect x="110" y="13" width="3" height="26" fill="#DC2626"/>
    <circle cx="111.5" cy="42" r="5.5" fill="#DC2626" stroke="#FFFFFF" stroke-width="1.2"/>
    <rect x="126" y="5" width="109" height="20" rx="3" fill="#BE185D" stroke="#FFFFFF" stroke-width="1"/>
    <text x="180.5" y="18.5" text-anchor="middle" fill="#FFFFFF" font-family="Arial,sans-serif" font-weight="900" font-size="9.8">40°C+ · 5 STATES</text>
    <text x="128" y="44" fill="#FEF08A" font-family="Arial,sans-serif" font-size="8.2" font-weight="800">EXTREME FIRE ALERTS</text>
  </svg>`,
};

const LEADS = [
  {
    num: 1,
    region: 'europe',
    beat: 'WAR & CIVILIAN TOLL',
    status: 'C',
    svg: svgLead1Kyiv(),
    headline: 'Kyiv Oasis Mall Strike Kills 5, Hurts 26+',
    summary:
      'Russian daytime missile and drone barrage strikes the Oasis shopping center in Kyiv’s Obolon district amid winter grid attacks.',
    source: 'Guardian, AP',
    why: 'Escalates daytime strikes on civilians even as European advisers meet US envoys in Washington.',
  },
  {
    num: 2,
    region: 'global',
    beat: 'CLIMATE RECORD',
    status: 'O',
    svg: svgLead2Climate(),
    headline: 'November Hits +2.05°C — First >2°C',
    summary:
      'EU Copernicus ERA5 confirms November 2026 averaged +2.05°C above pre-industrial levels, with 15 daily breaches fueled by El Niño.',
    source: 'Copernicus, CNN',
    why: 'Crosses a monthly threshold models projected for the 2030s, intensifying post-COP31 pressure.',
  },
  {
    num: 3,
    region: 'sasia',
    beat: 'PARLIAMENT REFORM',
    status: 'O',
    svg: svgLead3India(),
    headline: 'India Upper House Clears 850-Seat Bill',
    summary:
      'Rajya Sabha passes constitutional delimitation legislation expanding the Lok Sabha ceiling to 850 seats and linking the 33% women’s quota.',
    source: 'Xinhua, Anadolu',
    why: 'Largest parliamentary expansion in Indian history; southern states warn of a north-south power shift.',
  },
];

const MINIS = [
  {
    num: 4,
    region: 'global',
    status: 'C',
    headline: 'Bitcoin Drops 14% to $50.9K on AI Alert',
    summary: 'BTC slides from $59K ($2B+ liquidated) after NSA post-quantum & Big Tech crypto warnings.',
    source: 'Guardian, Reuters',
  },
  {
    num: 5,
    region: 'mideast',
    status: 'O',
    headline: 'Houthi Strikes Hit Riyadh; 4 Syrians Dead',
    summary: 'Missile debris injures 4 in Riyadh; naval-base strike kills Syria’s Navy chief and 3 officers.',
    source: 'Syrian Defense Min., CFR',
  },
  {
    num: 6,
    region: 'africa',
    status: 'R',
    headline: '224 Feared Dead in Mauritania Shipwreck',
    summary: 'Overloaded Senegal boat bound for Spain’s Canary Islands capsizes; IOM urges Atlantic rescue pact.',
    source: 'IOM, El País',
  },
  {
    num: 7,
    region: 'namerica',
    status: 'O',
    headline: 'US Senate Grills Nvidia CEO on AI Chips',
    summary: 'Jensen Huang faces sharp Senate Banking questioning over China chip smuggling and export curbs.',
    source: 'AP, Reuters',
  },
  {
    num: 8,
    region: 'easia',
    status: 'O',
    headline: 'Kim Jong Un Wraps China Visit in Tianjin',
    summary: 'North Korean leader tours Tianjin port and factories before departing after Beijing summit with Xi.',
    source: '38 North, CNA',
  },
  {
    num: 9,
    region: 'latam',
    status: 'C',
    headline: 'Edmundo González Returns to Venezuela',
    summary: 'Opposition leader and disputed 2024 election winner returns home from exile in Spain amid tensions.',
    source: 'Al Jazeera, AP',
  },
  {
    num: 10,
    region: 'seasia',
    status: 'O',
    headline: 'ASEAN & China Seal Air-Cargo Aviation Pact',
    summary: '32nd ASEAN Transport Ministers summit in Tagaytay, Philippines expands regional air-cargo links.',
    source: 'ASEAN',
  },
  {
    num: 11,
    region: 'oceania',
    status: 'O',
    headline: '40°C+ Heatwave Triggers 5-State Fire Alerts',
    summary: 'Extreme heat grips five Australian states and NT; officials issue urgent outdoor and bushfire alerts.',
    source: 'Guardian, BoM',
  },
];

// 24 additional unique Thursday 3 Dec 2026 stories (#12-#35; 12 left + 12 right — crisp, OCR-proof!)
const WIRES = [
  { num: 12, region: 'europe', status: 'O', loc: 'Brussels', text: 'EU ministers approve 2027 migration pool: 30,000 relocations or €600M fund.', src: 'EU Council' },
  { num: 13, region: 'europe', status: 'O', loc: 'Paris', text: 'National Assembly votes 134–0 for Haiti panel on 1825 independence debt.', src: 'Reuters' },
  { num: 14, region: 'europe', status: 'O', loc: 'Berlin', text: 'Germany summons Russian envoy over Kyiv embassy damage from drone strike.', src: 'Guardian' },
  { num: 15, region: 'europe', status: 'O', loc: 'Copenhagen', text: 'Denmark signs agreement joining France’s nuclear deterrence framework.', src: 'AFP' },
  { num: 16, region: 'europe', status: 'O', loc: 'The Hague', text: 'Europol raids across France, Germany, Netherlands and UK arrest 12 smugglers.', src: 'Europol' },
  { num: 17, region: 'mideast', status: 'C', loc: 'Beirut', text: 'Hezbollah roadblocks over explosives-van prosecution spark clashes; 1 soldier dead.', src: 'Guardian' },
  { num: 18, region: 'mideast', status: 'O', loc: 'Gaza', text: 'US Gen. Jeffers cites 500-troop pilot in 60 days as winter rains flood tents.', src: 'PBS, UN' },
  { num: 19, region: 'mideast', status: 'CL', loc: 'Hormuz', text: 'Iran’s IRGC claims oil tanker exploded on a naval mine amid US naval patrols.', src: 'CBS News' },
  { num: 20, region: 'mideast', status: 'R', loc: 'Jerusalem', text: 'Six lawmakers break from Bennett to negotiate minority coalition with Eisenkot.', src: 'WashPost' },
  { num: 21, region: 'namerica', status: 'O', loc: 'Ottawa', text: 'PM Mark Carney unveils Net-Zero Agenda, admitting Canada misses 2030 goal.', src: 'CBC' },
  { num: 22, region: 'namerica', status: 'R', loc: 'Washington', text: 'E3 advisers meet US envoys on Ukraine; Rubio warns NATO Russia “not serious.”', src: 'Reuters' },
  { num: 23, region: 'namerica', status: 'O', loc: 'New York', text: 'Gold tops $3,730/oz & Brent falls 3% to $92.94 on record 14.09M b/d US oil.', src: 'Reuters' },
  { num: 24, region: 'namerica', status: 'O', loc: 'Miami / KC', text: 'NBA: Klay Thompson hits 2,975th three (3rd all-time); NFL: Chiefs beat Rams 17–10.', src: 'NBA, NFL' },
  { num: 25, region: 'africa', status: 'O', loc: 'Johannesburg', text: 'South Africa assumes 2027 Chairship of International IDEA on election security.', src: 'Int’l IDEA' },
  { num: 26, region: 'africa', status: 'R', loc: 'DR Congo', text: 'Escalating drone strikes overwhelm hospitals in eastern South Kivu province.', src: 'Africanews' },
  { num: 27, region: 'global', status: 'O', loc: 'Paris / Global', text: 'OECD lifts 2026 global growth forecast to 3.2% on AI investment surge.', src: 'OECD' },
  { num: 28, region: 'sasia', status: 'O', loc: 'Kathmandu', text: 'Nepal formally declares 3,915 missing from August glacial floods deceased.', src: 'CNN' },
  { num: 29, region: 'sasia', status: 'O', loc: 'Sri Lanka', text: 'IMF board completes 7th EFF review, unlocking $340M stabilization tranche.', src: 'IMF' },
  { num: 30, region: 'sasia', status: 'C', loc: 'Bangladesh', text: 'Shopping mall fire in Sylhet kills 1 and injures 15 as shoppers leap to escape.', src: 'AP' },
  { num: 31, region: 'latam', status: 'C', loc: 'Argentina', text: 'Explosions ignite PECOM petrochemical fire in Comodoro Rivadavia, shutting Hwy 3.', src: 'Reuters' },
  { num: 32, region: 'latam', status: 'O', loc: 'Buenos Aires', text: 'State energy firm YPF secures record $1.7B loan for Vaca Muerta & LNG push.', src: 'LatinFinance' },
  { num: 33, region: 'seasia', status: 'O', loc: 'Vietnam', text: 'Singapore PM Lawrence Wong visits Ho Chi Minh City to expand bilateral trade.', src: 'CNA' },
  { num: 34, region: 'easia', status: 'O', loc: 'Seoul', text: 'South Korea Supreme Court upholds 5-year prison term for ex-first lady Kim Keon Hee.', src: 'AP' },
  { num: 35, region: 'oceania', status: 'O', loc: 'Vanuatu', text: 'Pacific Fisheries Commission sets 56,096-tonne albacore tuna catch cap for 2027–29.', src: 'WCPFC' },
];

// Audit mathematical consistency
const allStories = [...LEADS, ...MINIS, ...WIRES];
const regionTally = {};
const statusTally = { O: 0, C: 0, R: 0, CL: 0 };
for (const s of allStories) {
  regionTally[s.region] = (regionTally[s.region] || 0) + 1;
  statusTally[s.status] = (statusTally[s.status] || 0) + 1;
}
for (const r of REGIONS) {
  if (regionTally[r.id] !== r.count) {
    throw new Error(`Region count mismatch for ${r.id}: declared ${r.count}, actual ${regionTally[r.id]}`);
  }
}
const sumRegions = REGIONS.reduce((acc, r) => acc + r.count, 0);
if (sumRegions !== allStories.length) {
  throw new Error(`Total mismatch: regions=${sumRegions}, stories=${allStories.length}`);
}

const MAP_PINS = [
  { num: 1, x: 191, y: 45, region: 'europe', label: 'Kyiv' },
  { num: 2, x: 24, y: 146, region: 'global', label: 'Climate +2.05°C' },
  { num: 3, x: 238, y: 76, region: 'sasia', label: 'New Delhi' },
  { num: 4, x: 56, y: 146, region: 'global', label: 'Bitcoin -14%' },
  { num: 5, x: 208, y: 78, region: 'mideast', label: 'Riyadh' },
  { num: 6, x: 150, y: 84, region: 'africa', label: 'Mauritania' },
  { num: 7, x: 84, y: 58, region: 'namerica', label: 'Washington' },
  { num: 8, x: 274, y: 58, region: 'easia', label: 'Tianjin' },
  { num: 9, x: 99, y: 97, region: 'latam', label: 'Caracas' },
  { num: 10, x: 281, y: 89, region: 'seasia', label: 'Tagaytay' },
  { num: 11, x: 295, y: 138, region: 'oceania', label: 'Australia' },
];

function svgWorldMap() {
  const pinsSvg = MAP_PINS.map((p) => {
    const col = REGION_MAP[p.region].color;
    return `<g>
      <circle cx="${p.x}" cy="${p.y}" r="8.6" fill="${col}" stroke="#FFFFFF" stroke-width="1.8"/>
      <text x="${p.x}" y="${p.y + 3.2}" text-anchor="middle" fill="#FFFFFF" font-family="Arial,sans-serif" font-weight="900" font-size="9">${p.num}</text>
    </g>`;
  }).join('\n');

  return `<svg viewBox="0 0 336 172" xmlns="http://www.w3.org/2000/svg" width="336" height="172">
    <rect width="336" height="172" fill="#C4DBEC"/>
    <line x1="0" y1="86" x2="336" y2="86" stroke="#89ACC7" stroke-width="0.7" stroke-dasharray="3 3"/>
    <line x1="0" y1="43" x2="336" y2="43" stroke="#A3C1D7" stroke-width="0.5"/>
    <line x1="0" y1="129" x2="336" y2="129" stroke="#A3C1D7" stroke-width="0.5"/>
    <line x1="168" y1="0" x2="168" y2="172" stroke="#A3C1D7" stroke-width="0.5"/>
    <!-- Continents -->
    <path d="M14,22 L48,14 L98,18 L114,34 L98,54 L90,70 L74,82 L62,76 L52,64 L34,50 L22,36 Z" fill="#F1EADC" stroke="#475569" stroke-width="0.9"/>
    <path d="M112,9 L137,7 L141,22 L122,26 Z" fill="#F1EADC" stroke="#475569" stroke-width="0.8"/>
    <path d="M66,80 L84,88 L90,97 L82,97 L72,88 Z" fill="#F1EADC" stroke="#475569" stroke-width="0.8"/>
    <path d="M90,94 L116,96 L132,114 L123,134 L109,154 L98,162 L92,142 L85,114 Z" fill="#F1EADC" stroke="#475569" stroke-width="0.9"/>
    <path d="M150,34 L156,32 L157,42 L150,43 Z" fill="#F1EADC" stroke="#475569" stroke-width="0.7"/>
    <path d="M158,20 L184,14 L204,24 L207,44 L196,54 L178,56 L160,52 L156,42 Z" fill="#F1EADC" stroke="#475569" stroke-width="0.9"/>
    <path d="M148,62 L180,58 L200,72 L207,92 L195,122 L181,144 L167,144 L159,114 L144,92 L142,74 Z" fill="#F1EADC" stroke="#475569" stroke-width="0.9"/>
    <path d="M196,66 L216,68 L222,82 L208,88 L196,76 Z" fill="#F1EADC" stroke="#475569" stroke-width="0.8"/>
    <path d="M206,120 L212,118 L210,132 L204,130 Z" fill="#F1EADC" stroke="#475569" stroke-width="0.7"/>
    <path d="M204,18 L272,15 L318,28 L312,48 L294,64 L282,82 L268,94 L256,88 L244,92 L236,88 L228,74 L214,68 L200,56 Z" fill="#F1EADC" stroke="#475569" stroke-width="0.9"/>
    <path d="M298,48 L307,46 L305,62 L297,60 Z" fill="#F1EADC" stroke="#475569" stroke-width="0.7"/>
    <path d="M254,104 L288,109 L298,115 L276,117 L252,110 Z" fill="#F1EADC" stroke="#475569" stroke-width="0.8"/>
    <path d="M270,124 L302,120 L319,134 L314,150 L292,154 L272,146 Z" fill="#F1EADC" stroke="#475569" stroke-width="0.9"/>
    <path d="M324,148 L331,144 L329,158 L323,156 Z" fill="#F1EADC" stroke="#475569" stroke-width="0.7"/>
    <!-- Global Inset Box -->
    <rect x="6" y="122" width="68" height="44" rx="3" fill="#0F172A" opacity="0.94" stroke="#5EEAD4" stroke-width="1.1"/>
    <text x="40" y="133" text-anchor="middle" fill="#5EEAD4" font-family="Arial,sans-serif" font-weight="900" font-size="7.5">GLOBAL</text>
    <text x="24" y="162" text-anchor="middle" fill="#E2E8F0" font-family="Arial,sans-serif" font-weight="800" font-size="6.5">CLIMATE</text>
    <text x="56" y="162" text-anchor="middle" fill="#E2E8F0" font-family="Arial,sans-serif" font-weight="800" font-size="6.5">CRYPTO</text>
    ${pinsSvg}
  </svg>`;
}

function renderStatusBadge(code, full = true) {
  const m = STATUS_META[code];
  const txt = full ? m.label : m.short;
  const cls = full ? 'badge-full' : 'badge-short';
  return `<span class="${cls}" style="background:${m.bg};color:${m.fg}">${txt}</span>`;
}

function buildHtml() {
  const kpiHtml = KPIS.map((k) => {
    const r = REGION_MAP[k.region];
    return `<div class="kpi" style="border-top:3.5px solid ${r.color}">
      <div class="kpi-val" style="color:${r.color}">${k.value}</div>
      <div class="kpi-lbl">${k.label}</div>
    </div>`;
  }).join('');

  const regionBarHtml = REGIONS.map(
    (r) =>
      `<span class="reg-pill" style="background:${r.color}"><span class="reg-name">${r.name}</span><span class="reg-cnt">${r.count}</span></span>`
  ).join('');

  const timelineHtml = TIMELINE.map(
    (item) => `<span class="tl-item"><strong class="tl-time">${item.t}</strong> ${item.text}</span>`
  ).join('<span class="tl-sep">›</span>');

  const leadsHtml = LEADS.map((l) => {
    const r = REGION_MAP[l.region];
    return `<article class="lead-card" style="border-top:3px solid ${r.color}">
      <div class="lead-bar" style="background:${r.color}">
        <span class="pin-num">${l.num}</span>
        <span class="lead-kicker">${r.name.toUpperCase()} · ${l.beat}</span>
        ${renderStatusBadge(l.status, true)}
      </div>
      <div class="lead-art">${l.svg}</div>
      <div class="lead-body">
        <h2 class="lead-hl">${l.headline}</h2>
        <p class="lead-txt">${l.summary} <em class="src">(${l.source})</em></p>
      </div>
      <div class="lead-why"><strong>WHY IT MATTERS:</strong> ${l.why}</div>
    </article>`;
  }).join('');

  const minisHtml = MINIS.map((m) => {
    const r = REGION_MAP[m.region];
    return `<article class="mini-card" style="border-top:2.5px solid ${r.color}">
      <div class="mini-top">
        <span class="mini-pin" style="background:${r.color}">${m.num}</span>
        <span class="mini-reg" style="color:${r.color}">${r.name.toUpperCase()}</span>
        ${renderStatusBadge(m.status, true)}
      </div>
      <div class="mini-art">${MINI_SVGS[m.num]}</div>
      <div class="mini-body">
        <h3 class="mini-hl">${m.headline}</h3>
        <p class="mini-txt">${m.summary} <em class="src">(${m.source})</em></p>
      </div>
    </article>`;
  }).join('');

  const leftWires = WIRES.slice(0, 12);
  const rightWires = WIRES.slice(12);

  const renderWireCol = (items) =>
    items
      .map((w) => {
        const r = REGION_MAP[w.region];
        return `<li class="wire-row">
          <span class="w-num" style="background:${r.color}">${w.num}</span>
          <span class="w-text"><strong>${w.loc}:</strong> ${w.text} <em class="w-src">(${w.src})</em></span>
          ${renderStatusBadge(w.status, false)}
        </li>`;
      })
      .join('');

  const mapLegendHtml = MAP_PINS.map((p) => {
    const r = REGION_MAP[p.region];
    return `<span class="ml-item"><i class="ml-dot" style="background:${r.color}">${p.num}</i>${p.label}</span>`;
  }).join('');

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8"/>
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body {
    width: 1024px;
    height: 1024px;
    overflow: hidden;
    background: #F6F2E9;
    color: #0B0D12;
    font-family: 'Segoe UI', Arial, Helvetica, sans-serif;
    -webkit-font-smoothing: antialiased;
  }
  .page {
    width: 1024px;
    height: 1024px;
    padding: 7px 10px;
    display: flex;
    flex-direction: column;
    gap: 4.5px;
  }

  /* ZONE 1: MASTHEAD + KPI + REGIONS + UTC */
  .top-zone { display: flex; flex-direction: column; gap: 3.5px; }
  .masthead {
    border-top: 3px solid #0B0D12;
    border-bottom: 1.5px solid #0B0D12;
    padding: 2px 0 3px 0;
    background: #FAF8F3;
  }
  .mast-row {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    padding: 0 4px;
  }
  .mast-left {
    font-size: 9.5px;
    font-weight: 800;
    letter-spacing: 0.7px;
    color: #B91C1C;
    text-transform: uppercase;
  }
  .mast-title {
    font-family: Georgia, 'Times New Roman', serif;
    font-size: 33px;
    font-weight: 900;
    letter-spacing: -0.4px;
    color: #05070B;
    line-height: 1.0;
  }
  .mast-right {
    font-size: 9.2px;
    font-weight: 800;
    letter-spacing: 0.35px;
    color: #1E293B;
    text-transform: uppercase;
  }
  .mast-sub {
    margin-top: 2px;
    padding: 2px 6px 0 6px;
    border-top: 1px solid #D6CFC2;
    font-size: 10.6px;
    font-weight: 700;
    color: #111827;
    text-align: center;
    white-space: nowrap;
  }

  .kpi-row {
    display: grid;
    grid-template-columns: repeat(6, 1fr);
    gap: 5px;
  }
  .kpi {
    background: #FFFFFF;
    border: 1px solid #BDB5A5;
    border-radius: 2px;
    padding: 2.5px 4px 3.5px 4px;
    text-align: center;
  }
  .kpi-val {
    font-family: 'Segoe UI', Arial, Helvetica, sans-serif;
    font-variant-numeric: tabular-nums;
    font-size: 18px;
    font-weight: 900;
    line-height: 1.05;
    letter-spacing: -0.3px;
  }
  .kpi-lbl {
    font-size: 9px;
    font-weight: 800;
    color: #111827;
    margin-top: 1px;
    white-space: nowrap;
  }

  .region-bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 3px;
    background: #EAE4D7;
    border: 1px solid #C9C1B2;
    padding: 2px 4px;
  }
  .reg-pill {
    display: inline-flex;
    align-items: center;
    gap: 3px;
    color: #FFFFFF;
    font-size: 8.5px;
    font-weight: 800;
    padding: 1.5px 4.5px;
    border-radius: 2px;
    white-space: nowrap;
  }
  .reg-cnt {
    background: rgba(0,0,0,0.28);
    padding: 0 3px;
    border-radius: 1.5px;
    font-weight: 900;
  }
  .reg-total {
    font-size: 8.6px;
    font-weight: 900;
    color: #0F172A;
    padding-left: 3px;
    white-space: nowrap;
  }

  .utc-bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    background: #141923;
    color: #F8FAFC;
    padding: 3px 7px;
    border-radius: 2px;
    font-size: 8.8px;
    white-space: nowrap;
  }
  .utc-tag {
    color: #FACC15;
    font-weight: 900;
    letter-spacing: 0.4px;
    margin-right: 5px;
  }
  .tl-time { color: #93C5FD; font-weight: 800; }
  .tl-sep { color: #64748B; margin: 0 2px; font-weight: 900; }

  /* ZONE 2: 3 HERO LEAD CARDS */
  .lead-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 7px;
    height: 230px;
  }
  .lead-card {
    background: #FFFFFF;
    border: 1.2px solid #2A3140;
    border-radius: 2px;
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }
  .lead-bar {
    display: flex;
    align-items: center;
    gap: 5px;
    padding: 2px 6px;
    color: #FFFFFF;
    height: 19px;
  }
  .pin-num {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 14px;
    height: 14px;
    border-radius: 50%;
    background: #FFFFFF;
    color: #0B0D12;
    font-size: 9px;
    font-weight: 900;
    flex-shrink: 0;
  }
  .lead-kicker {
    font-size: 8.5px;
    font-weight: 800;
    letter-spacing: 0.35px;
    flex: 1;
    white-space: nowrap;
  }
  .lead-art {
    width: 100%;
    height: 110px;
    overflow: hidden;
    border-bottom: 1px solid #C9C1B2;
    line-height: 0;
  }
  .lead-art svg { width: 100%; height: 110px; display: block; }
  .lead-body { padding: 4px 7px 2px 7px; flex: 1; }
  .lead-hl {
    font-family: Georgia, 'Times New Roman', serif;
    font-size: 14.8px;
    font-weight: 900;
    line-height: 1.1;
    color: #05070B;
    margin-bottom: 2.5px;
  }
  .lead-txt { font-size: 9.6px; line-height: 1.22; color: #111827; }
  .src { color: #374151; font-style: italic; font-weight: 700; }
  .lead-why {
    background: #EAE4D7;
    border-top: 1px solid #C9C1B2;
    padding: 3.5px 7px;
    font-size: 8.8px;
    line-height: 1.18;
    color: #0B0D12;
  }
  .lead-why strong { color: #991B1B; }

  /* ZONE 3: 8 MINI ILLUSTRATED CARDS (4x2) - TALLER 52px EDITORIAL ART! */
  .mini-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    grid-template-rows: repeat(2, 1fr);
    gap: 5px;
    height: 232px;
  }
  .mini-card {
    background: #FFFFFF;
    border: 1px solid #7E796E;
    border-radius: 2px;
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }
  .mini-top {
    display: flex;
    align-items: center;
    gap: 4px;
    padding: 1.5px 5px;
    background: #F4F1EA;
    border-bottom: 1px solid #D6CFC2;
    height: 16px;
  }
  .mini-pin {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 13px;
    height: 13px;
    border-radius: 50%;
    color: #FFFFFF;
    font-size: 8.2px;
    font-weight: 900;
    flex-shrink: 0;
  }
  .mini-reg {
    font-size: 8px;
    font-weight: 900;
    letter-spacing: 0.3px;
    flex: 1;
    white-space: nowrap;
  }
  .mini-art {
    width: 100%;
    height: 51px;
    line-height: 0;
    border-bottom: 1px solid #D6CFC2;
  }
  .mini-art svg { width: 100%; height: 51px; display: block; }
  .mini-body { padding: 2.5px 5.5px 2px 5.5px; flex: 1; }
  .mini-hl {
    font-family: Georgia, serif;
    font-size: 10.1px;
    font-weight: 900;
    line-height: 1.1;
    color: #05070B;
    margin-bottom: 2px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .mini-txt { font-size: 8.6px; line-height: 1.18; color: #111827; }

  /* STATUS BADGES */
  .badge-full {
    font-size: 7.5px;
    font-weight: 900;
    letter-spacing: 0.3px;
    padding: 1px 4.5px;
    border-radius: 2px;
    flex-shrink: 0;
  }
  .badge-short {
    font-size: 7.8px;
    font-weight: 900;
    padding: 1px 3.5px;
    border-radius: 2px;
    min-width: 18px;
    text-align: center;
    flex-shrink: 0;
    margin-left: 3px;
  }

  /* ZONE 4: WORLD MAP + 24 OCR-PROOF WIRE STORIES */
  .bottom-zone {
    display: grid;
    grid-template-columns: 340px 1fr;
    gap: 7px;
    height: 326px;
  }
  .map-panel {
    background: #FFFFFF;
    border: 1.2px solid #2A3140;
    border-radius: 2px;
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }
  .panel-hdr {
    background: #141923;
    color: #FFFFFF;
    font-size: 9.2px;
    font-weight: 900;
    letter-spacing: 0.55px;
    padding: 3.5px 7px;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  .panel-hdr span.sub { color: #FACC15; font-size: 8.2px; font-weight: 800; }
  .map-wrap { padding: 3px 3px 0 3px; line-height: 0; }
  .map-wrap svg {
    width: 100%;
    height: 170px;
    display: block;
    border: 1px solid #89ACC7;
  }
  .map-legend {
    padding: 4px 6px;
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 3px 4px;
    background: #F8F5EE;
    border-top: 1px solid #D6CFC2;
    flex: 1;
    align-content: center;
  }
  .ml-item {
    display: flex;
    align-items: center;
    gap: 3px;
    font-size: 8.2px;
    font-weight: 800;
    color: #0B0D12;
    white-space: nowrap;
  }
  .ml-dot {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 13px;
    height: 13px;
    border-radius: 50%;
    color: #FFFFFF;
    font-style: normal;
    font-size: 7.6px;
    font-weight: 900;
    flex-shrink: 0;
  }
  .market-strip {
    background: #1E293B;
    color: #F8FAFC;
    padding: 3.5px 6px;
    font-size: 8.1px;
    font-weight: 800;
    display: flex;
    justify-content: space-between;
    border-top: 1px solid #0F172A;
  }
  .mkt-up { color: #86EFAC; }
  .mkt-dn { color: #FCA5A5; }

  .wire-panel {
    background: #FFFFFF;
    border: 1.2px solid #2A3140;
    border-radius: 2px;
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }
  .wire-cols {
    display: grid;
    grid-template-columns: 1fr 1fr;
    flex: 1;
    min-height: 0;
  }
  .wire-list {
    list-style: none;
    padding: 2px 5px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    min-height: 0;
  }
  .wire-list.left { border-right: 1px solid #BDB5A5; }
  .wire-row {
    display: flex;
    align-items: flex-start;
    gap: 4px;
    padding: 1.5px 2px;
    border-bottom: 1px solid #E2DBD0;
    font-size: 8.7px;
    line-height: 1.13;
  }
  .wire-row:nth-child(even) { background: #FAF8F3; }
  .wire-row:last-child { border-bottom: none; }
  .w-num {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 15px;
    height: 14px;
    border-radius: 2px;
    color: #FFFFFF;
    font-size: 7.9px;
    font-weight: 900;
    flex-shrink: 0;
    margin-top: 0.5px;
  }
  .w-text { flex: 1; color: #0B0D12; }
  .w-text strong { color: #05070B; }
  .w-src { color: #374151; font-style: italic; font-weight: 700; }

  /* ZONE 5: FOOTER (HOW SURE + DATE CHECK) */
  .footer-zone {
    display: grid;
    grid-template-columns: 340px 1fr;
    gap: 7px;
    height: 52px;
  }
  .how-sure, .date-check {
    background: #FAF8F3;
    border: 1.2px solid #2A3140;
    border-radius: 2px;
    padding: 3px 7px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 2.5px;
  }
  .date-check { background: #FFFBEB; border-color: #B45309; }
  .ft-title {
    font-size: 8.4px;
    font-weight: 900;
    letter-spacing: 0.4px;
    color: #0F172A;
    text-transform: uppercase;
  }
  .date-check .ft-title { color: #92400E; }
  .hs-row {
    display: flex;
    align-items: center;
    gap: 5px;
    font-size: 8.2px;
    font-weight: 700;
    color: #111827;
    white-space: nowrap;
  }
  .dc-line { font-size: 8.6px; line-height: 1.18; color: #111827; }
  .dc-line strong { color: #991B1B; }
</style>
</head>
<body>
<div class="page">
  <header class="top-zone">
    <div class="masthead">
      <div class="mast-row">
        <span class="mast-left">WORLD DISPATCH · DAILY EDITION</span>
        <h1 class="mast-title">Thursday 3 December 2026</h1>
        <span class="mast-right">35 STORIES · 10 REGIONS · UTC</span>
      </div>
      <div class="mast-sub">
        Kyiv Oasis mall strike kills 5 &nbsp;·&nbsp; November hits +2.05°C record &nbsp;·&nbsp; India clears 850-seat bill &nbsp;·&nbsp; Bitcoin falls 14% on AI alert &nbsp;·&nbsp; 224 feared dead off Mauritania
      </div>
    </div>

    <div class="kpi-row">${kpiHtml}</div>

    <div class="region-bar">
      ${regionBarHtml}
      <span class="reg-total">TOTAL ${sumRegions}</span>
    </div>

    <div class="utc-bar">
      <span class="utc-tag">THE DAY IN UTC</span>
      ${timelineHtml}
    </div>
  </header>

  <section class="lead-grid">${leadsHtml}</section>

  <section class="mini-grid">${minisHtml}</section>

  <section class="bottom-zone">
    <div class="map-panel">
      <div class="panel-hdr">
        <span>WHERE IT HAPPENED</span>
        <span class="sub">11 ILLUSTRATED STORIES</span>
      </div>
      <div class="map-wrap">${svgWorldMap()}</div>
      <div class="map-legend">${mapLegendHtml}</div>
      <div class="market-strip">
        <span>S&amp;P <b class="mkt-up">7,405 +0.1%</b></span>
        <span>GOLD <b class="mkt-up">$3,730</b></span>
        <span>BRENT <b class="mkt-dn">$92.94 -3%</b></span>
        <span>BTC <b class="mkt-dn">$50.9K -14%</b></span>
      </div>
    </div>

    <div class="wire-panel">
      <div class="panel-hdr">
        <span>ALSO ON THURSDAY 3 DECEMBER</span>
        <span class="sub">24 ADDITIONAL STORIES (#12–#35)</span>
      </div>
      <div class="wire-cols">
        <ol class="wire-list left">${renderWireCol(leftWires)}</ol>
        <ol class="wire-list right">${renderWireCol(rightWires)}</ol>
      </div>
    </div>
  </section>

  <footer class="footer-zone">
    <div class="how-sure">
      <div class="ft-title">HOW SURE (${statusTally.O} O · ${statusTally.C} C · ${statusTally.R} R · ${statusTally.CL} CL = ${allStories.length})</div>
      <div class="hs-row">
        ${renderStatusBadge('O', false)} Official (gov/UN/court)
        ${renderStatusBadge('C', false)} Confirmed (multi-source)
      </div>
      <div class="hs-row">
        ${renderStatusBadge('R', false)} Reported (wire/NGO)
        ${renderStatusBadge('CL', false)} Claim (unverified side)
      </div>
    </div>
    <div class="date-check">
      <div class="ft-title">DATE CHECK · 3 DECEMBER 2026 WINDOW (ADJACENT DAYS EXCLUDED)</div>
      <div class="dc-line"><strong>Excluded 2 Dec:</strong> Kharkiv bus strike (6 dead); Papua clashes start (17 dead); PNG Bougainville vote; Kenya oil launch; UAE exits Quad.</div>
      <div class="dc-line"><strong>Excluded 4 Dec:</strong> Austria extends draft (6→9 mo); Kamchatka volcano eruption; Sarov facility blast; Havana leaflets; Papua toll hits 62.</div>
    </div>
  </footer>
</div>
</body>
</html>`;
}

function findEdge() {
  const candidates = [
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
  ];
  for (const p of candidates) {
    if (existsSync(p)) return p;
  }
  throw new Error('Microsoft Edge not found for headless rendering.');
}

function main() {
  const html = buildHtml();
  const htmlPath = join(WORK_DIR, 'broadsheet.html');
  const outPng = join(REPO_DIR, 'entry.png');
  writeFileSync(htmlPath, html, 'utf8');

  const edge = findEdge();
  const fileUrl = 'file:///' + htmlPath.replace(/\\/g, '/');
  execFileSync(
    edge,
    [
      '--headless=new',
      '--disable-gpu',
      '--hide-scrollbars',
      '--force-device-scale-factor=1',
      '--window-size=1024,1024',
      `--screenshot=${outPng}`,
      fileUrl,
    ],
    { stdio: 'pipe' }
  );

  const bytes = statSync(outPng).size;
  console.log(`Rendered ${outPng} (${bytes} bytes, ${allStories.length} stories across ${REGIONS.length} regions)`);
}

main();
