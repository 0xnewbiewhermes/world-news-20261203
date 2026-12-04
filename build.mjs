// Generator for Thursday 3 December 2026 World News Broadsheet (1024x1024 PNG) - v8.
// Synthesizes crisp, informative flat-vector editorial SVG art & data graphics (sharp at 300px)
// with OCR-proof >=9.5px pure-black typography, 24 spacious single-line wire briefs (35 stories, 10 regions),
// strictly geographic world map, UTC chronology strip, epistemic key, and 2/4 Dec date check.

import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, statSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const REPO_DIR = import.meta.dirname;
const WORK_DIR = resolve(REPO_DIR, '..', 'work');
mkdirSync(WORK_DIR, { recursive: true });

const REGIONS = [
  { id: 'europe', name: 'Europe', color: '#991B1B', count: 6 },
  { id: 'mideast', name: 'Middle East', color: '#B45309', count: 5 },
  { id: 'namerica', name: 'North America', color: '#1E40AF', count: 5 },
  { id: 'sasia', name: 'South Asia', color: '#5B21B6', count: 4 },
  { id: 'africa', name: 'Africa', color: '#92400E', count: 3 },
  { id: 'latam', name: 'Latin America', color: '#065F46', count: 3 },
  { id: 'global', name: 'Global', color: '#115E59', count: 3 },
  { id: 'seasia', name: 'Southeast Asia', color: '#075985', count: 2 },
  { id: 'easia', name: 'East Asia', color: '#3730A3', count: 2 },
  { id: 'oceania', name: 'Oceania', color: '#9D174D', count: 2 },
];

const REGION_MAP = Object.fromEntries(REGIONS.map((r) => [r.id, r]));

const STATUS_META = {
  O: { label: 'OFFICIAL', short: 'O', bg: '#1E3A5F', fg: '#FFFFFF' },
  C: { label: 'CONFIRMED', short: 'C', bg: '#166534', fg: '#FFFFFF' },
  R: { label: 'REPORTED', short: 'R', bg: '#B45309', fg: '#FFFFFF' },
  CL: { label: 'CLAIM', short: 'CL', bg: '#991B1B', fg: '#FFFFFF' },
};

const KPIS = [
  { value: '5 DEAD', label: 'Kyiv Oasis Mall Strike', region: 'europe' },
  { value: '+2.05°C', label: 'Nov Record (1st >2°C)', region: 'global' },
  { value: '850 SEATS', label: 'India Parliament Bill', region: 'sasia' },
  { value: '-14% BTC', label: 'Bitcoin Drops to $50.9K', region: 'global' },
  { value: '224 FEARED', label: 'Boat Off Mauritania', region: 'africa' },
  { value: '4 KILLED', label: 'Saudi Base · Riyadh Hit', region: 'mideast' },
];

const TIMELINE = [
  { t: '04:00', text: 'Australia Heat' },
  { t: '07:30', text: 'ASEAN Air Pact' },
  { t: '08:00', text: 'Nov +2.05°C' },
  { t: '09:15', text: 'Kyiv Mall Hit' },
  { t: '12:40', text: 'India 850 Bill' },
  { t: '14:30', text: 'Senate Nvidia' },
  { t: '16:30', text: 'EU 30K Pact' },
  { t: '19:00', text: 'BTC $50.9K' },
  { t: '21:30', text: 'France-Haiti' },
];

// Crisp, informative flat-vector editorial illustrations for Leads 1-3 (328x118)
function svgLead1Kyiv() {
  return `<svg viewBox="0 0 328 118" xmlns="http://www.w3.org/2000/svg" width="328" height="118">
    <defs>
      <linearGradient id="kSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#1E293B"/>
        <stop offset="100%" stop-color="#475569"/>
      </linearGradient>
    </defs>
    <rect width="328" height="118" fill="url(#kSky)"/>
    <!-- Modern Kyiv Obolon apartment blocks (no church domes) -->
    <rect x="8" y="42" width="32" height="62" fill="#334155"/>
    <rect x="13" y="48" width="5" height="6" fill="#64748B"/><rect x="22" y="48" width="5" height="6" fill="#64748B"/><rect x="31" y="48" width="5" height="6" fill="#64748B"/>
    <rect x="13" y="59" width="5" height="6" fill="#64748B"/><rect x="22" y="59" width="5" height="6" fill="#64748B"/>
    <rect x="44" y="54" width="22" height="50" fill="#1E293B"/>
    <rect x="266" y="44" width="28" height="60" fill="#334155"/>
    <rect x="298" y="50" width="24" height="54" fill="#1E293B"/>
    <!-- Smoke plume from mall atrium -->
    <circle cx="152" cy="36" r="22" fill="#64748B" opacity="0.82"/>
    <circle cx="176" cy="24" r="26" fill="#475569" opacity="0.82"/>
    <circle cx="204" cy="18" r="20" fill="#334155" opacity="0.78"/>
    <!-- Modern Oasis Shopping Mall facade with glass atrium dome -->
    <rect x="68" y="60" width="192" height="44" fill="#E2E8F0" stroke="#0F172A" stroke-width="1.5"/>
    <path d="M112,60 Q164,26 216,60 Z" fill="#94A3B8" stroke="#0F172A" stroke-width="1.5"/>
    <!-- Shattered atrium breach & restrained flame -->
    <polygon points="142,46 164,58 184,43 176,65 150,66 138,56" fill="#0F172A"/>
    <polygon points="150,58 160,38 168,54 174,42 174,62" fill="#F97316"/>
    <polygon points="155,60 163,46 170,60" fill="#FACC15"/>
    <!-- Mall storefronts -->
    <rect x="78" y="69" width="26" height="17" fill="#334155"/>
    <rect x="110" y="69" width="26" height="17" fill="#334155"/>
    <rect x="192" y="69" width="26" height="17" fill="#334155"/>
    <rect x="224" y="69" width="26" height="17" fill="#334155"/>
    <!-- Snow-lined street & emergency responders -->
    <rect x="0" y="102" width="328" height="16" fill="#0F172A"/>
    <circle cx="104" cy="94" r="3.2" fill="#FACC15"/>
    <rect x="100.5" y="97" width="7" height="9" rx="1" fill="#EA580C"/>
    <circle cx="117" cy="94" r="3.2" fill="#FACC15"/>
    <rect x="113.5" y="97" width="7" height="9" rx="1" fill="#EA580C"/>
    <!-- Ambulance -->
    <rect x="194" y="88" width="40" height="15" rx="2" fill="#FFFFFF" stroke="#0F172A" stroke-width="1.2"/>
    <rect x="223" y="90" width="9" height="6" fill="#38BDF8"/>
    <rect x="206" y="90" width="3.4" height="9.5" fill="#DC2626"/>
    <rect x="203" y="93" width="9.5" height="3.4" fill="#DC2626"/>
    <circle cx="204" cy="104" r="3.2" fill="#1E293B" stroke="#CBD5E1" stroke-width="1"/>
    <circle cx="225" cy="104" r="3.2" fill="#1E293B" stroke="#CBD5E1" stroke-width="1"/>
    <!-- Incoming trajectory -->
    <line x1="252" y1="6" x2="170" y2="50" stroke="#FCA5A5" stroke-width="2" stroke-dasharray="5 3"/>
    <!-- Crisp editorial tags -->
    <rect x="6" y="6" width="102" height="18" rx="2" fill="#0F172A" opacity="0.9"/>
    <text x="57" y="18.5" text-anchor="middle" fill="#F8FAFC" font-family="Arial,sans-serif" font-weight="800" font-size="9">KYIV · OBOLON</text>
    <rect x="184" y="91" width="138" height="21" rx="2.5" fill="#0F172A" stroke="#F8FAFC" stroke-width="1.1"/>
    <text x="253" y="105" text-anchor="middle" fill="#FEF9C3" font-family="Arial,sans-serif" font-weight="900" font-size="10.2">5 DEAD · 26+ INJURED</text>
  </svg>`;
}

function svgLead2Climate() {
  return `<svg viewBox="0 0 328 118" xmlns="http://www.w3.org/2000/svg" width="328" height="118">
    <rect width="328" height="118" fill="#0F172A"/>
    <!-- Clean horizontal grid & Paris benchmark lines -->
    <line x1="48" y1="96" x2="316" y2="96" stroke="#475569" stroke-width="1"/>
    <line x1="48" y1="62" x2="316" y2="62" stroke="#FBBF24" stroke-width="1.5" stroke-dasharray="5 3"/>
    <line x1="48" y1="34" x2="316" y2="34" stroke="#EF4444" stroke-width="1.8" stroke-dasharray="6 3"/>
    <!-- Large, 100% OCR-proof Y-axis labels -->
    <text x="43" y="99" text-anchor="end" fill="#94A3B8" font-family="Arial,sans-serif" font-size="10" font-weight="800">1.0°C</text>
    <text x="43" y="66" text-anchor="end" fill="#FCD34D" font-family="Arial,sans-serif" font-size="10.5" font-weight="900">1.5°C</text>
    <text x="43" y="38" text-anchor="end" fill="#FCA5A5" font-family="Arial,sans-serif" font-size="10.5" font-weight="900">2.0°C</text>
    <!-- Threshold captions -->
    <text x="54" y="57" fill="#FCD34D" font-family="Arial,sans-serif" font-size="9.2" font-weight="800">PARIS 1.5°C BENCHMARK</text>
    <text x="54" y="29" fill="#FCA5A5" font-family="Arial,sans-serif" font-size="9.2" font-weight="800">2.0°C THRESHOLD</text>
    <!-- Global monthly anomaly curve -->
    <path d="M54,92 L92,85 L130,78 L168,69 L206,57 L240,47 L272,51 L302,28 L302,96 L54,96 Z" fill="#EF4444" opacity="0.26"/>
    <polyline points="54,92 92,85 130,78 168,69 206,57 240,47 272,51 302,28" fill="none" stroke="#FB923C" stroke-width="3.2" stroke-linejoin="round"/>
    <!-- Dec 2023 prior peak -->
    <circle cx="240" cy="47" r="4.2" fill="#FBBF24" stroke="#0F172A" stroke-width="1.2"/>
    <text x="234" y="76" text-anchor="middle" fill="#CBD5E1" font-family="Arial,sans-serif" font-size="8.8" font-weight="700">Dec 2023 (+1.78°C)</text>
    <!-- Nov 2026 record point -->
    <circle cx="302" cy="28" r="6" fill="#EF4444" stroke="#FFFFFF" stroke-width="2"/>
    <!-- X-axis years -->
    <text x="54" y="111" fill="#CBD5E1" font-family="Arial,sans-serif" font-size="9" font-weight="700">2016</text>
    <text x="172" y="111" fill="#CBD5E1" font-family="Arial,sans-serif" font-size="9" font-weight="700">2021</text>
    <text x="288" y="111" text-anchor="middle" fill="#FFFFFF" font-family="Arial,sans-serif" font-size="9.2" font-weight="900">NOV 2026</text>
    <!-- Callout pill -->
    <rect x="180" y="5" width="142" height="22" rx="2.5" fill="#115E59" stroke="#FFFFFF" stroke-width="1.2"/>
    <text x="251" y="19.5" text-anchor="middle" fill="#FFFFFF" font-family="Arial,sans-serif" font-weight="900" font-size="10.5">+2.05°C · FIRST >2°C</text>
  </svg>`;
}

function svgLead3India() {
  return `<svg viewBox="0 0 328 118" xmlns="http://www.w3.org/2000/svg" width="328" height="118">
    <defs>
      <linearGradient id="inSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#FEF3C7"/>
        <stop offset="100%" stop-color="#F5F3FF"/>
      </linearGradient>
    </defs>
    <rect width="328" height="118" fill="url(#inSky)"/>
    <!-- Subtle Indian tricolor bar -->
    <rect x="0" y="0" width="328" height="3.5" fill="#EA580C"/>
    <rect x="0" y="3.5" width="328" height="3" fill="#FFFFFF"/>
    <rect x="0" y="6.5" width="328" height="3.5" fill="#15803D"/>
    <!-- Left Sandstone Parliament Colonnade -->
    <rect x="10" y="54" width="106" height="46" fill="#D97706" stroke="#78350F" stroke-width="1.2"/>
    <path d="M35,54 A28,20 0 0,1 91,54 Z" fill="#B45309" stroke="#78350F" stroke-width="1.2"/>
    <rect x="18" y="62" width="8" height="30" fill="#FEF3C7"/>
    <rect x="34" y="62" width="8" height="30" fill="#FEF3C7"/>
    <rect x="50" y="62" width="8" height="30" fill="#FEF3C7"/>
    <rect x="66" y="62" width="8" height="30" fill="#FEF3C7"/>
    <rect x="82" y="62" width="8" height="30" fill="#FEF3C7"/>
    <rect x="98" y="62" width="8" height="30" fill="#FEF3C7"/>
    <rect x="6" y="99" width="114" height="8" fill="#78350F"/>
    <!-- Right Expanded 850-Seat Hemicycle -->
    <path d="M138,101 A86,66 0 0,1 310,101" fill="none" stroke="#5B21B6" stroke-width="15"/>
    <path d="M156,101 A68,52 0 0,1 292,101" fill="none" stroke="#7C3AED" stroke-width="11"/>
    <!-- 33% Women quota highlight -->
    <path d="M262,46 A86,66 0 0,1 310,101" fill="none" stroke="#9D174D" stroke-width="15"/>
    <path d="M252,59 A68,52 0 0,1 292,101" fill="none" stroke="#DB2777" stroke-width="11"/>
    <text x="224" y="88" text-anchor="middle" fill="#1E1B4B" font-family="Arial,sans-serif" font-weight="900" font-size="14.5">543 → 850</text>
    <text x="224" y="111" text-anchor="middle" fill="#4C1D95" font-family="Arial,sans-serif" font-weight="800" font-size="8.8">LOK SABHA SEATS · 33% WOMEN</text>
    <!-- Badges -->
    <rect x="6" y="14" width="108" height="19" rx="2" fill="#0F172A"/>
    <text x="60" y="27" text-anchor="middle" fill="#FFFFFF" font-family="Arial,sans-serif" font-weight="800" font-size="9">NEW DELHI, INDIA</text>
    <rect x="172" y="13" width="150" height="22" rx="2.5" fill="#0F172A" stroke="#FFFFFF" stroke-width="1.2"/>
    <text x="247" y="27.5" text-anchor="middle" fill="#FEF9C3" font-family="Arial,sans-serif" font-weight="900" font-size="10">850 SEATS · 33% WOMEN</text>
  </svg>`;
}

// Crisp, informative flat-vector editorial illustrations for Minis 4-11 (240x58)
const MINI_SVGS = {
  4: `<svg viewBox="0 0 240 58" xmlns="http://www.w3.org/2000/svg" width="240" height="58">
    <rect width="240" height="58" fill="#0F172A"/>
    <line x1="12" y1="48" x2="228" y2="48" stroke="#334155" stroke-width="1"/>
    <path d="M12,14 L48,16 L76,12 L104,26 L128,22 L158,45 L186,41 L186,48 L12,48 Z" fill="#DC2626" opacity="0.28"/>
    <polyline points="12,14 48,16 76,12 104,26 128,22 158,45 186,41" fill="none" stroke="#EF4444" stroke-width="2.8" stroke-linejoin="round"/>
    <circle cx="158" cy="45" r="4" fill="#FACC15" stroke="#0F172A" stroke-width="1"/>
    <circle cx="28" cy="36" r="11" fill="#F59E0B" stroke="#FEF08A" stroke-width="1.3"/>
    <text x="28" y="40.5" text-anchor="middle" fill="#0F172A" font-family="Arial,sans-serif" font-weight="900" font-size="13">₿</text>
    <text x="46" y="42" fill="#E2E8F0" font-family="Arial,sans-serif" font-size="9" font-weight="800">AI ENCRYPTION ALERT</text>
    <rect x="142" y="5" width="93" height="20" rx="2.5" fill="#0F172A" stroke="#FEF9C3" stroke-width="1"/>
    <text x="188.5" y="18.5" text-anchor="middle" fill="#FEF9C3" font-family="Arial,sans-serif" font-weight="900" font-size="9.8">-14% · $50.9K</text>
  </svg>`,
  5: `<svg viewBox="0 0 240 58" xmlns="http://www.w3.org/2000/svg" width="240" height="58">
    <defs><linearGradient id="m5g" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#1C1917"/><stop offset="100%" stop-color="#7C2D12"/></linearGradient></defs>
    <rect width="240" height="58" fill="url(#m5g)"/>
    <!-- Riyadh skyline with iconic arched Kingdom Centre -->
    <rect x="56" y="30" width="12" height="28" fill="#292524"/>
    <path d="M76,58 L79,13 L91,13 L94,58 Z" fill="#44403C" stroke="#FDBA74" stroke-width="0.9"/>
    <ellipse cx="85" cy="22" rx="3.8" ry="6.5" fill="#7C2D12"/>
    <rect x="100" y="34" width="14" height="24" fill="#292524"/>
    <!-- Clean radar & intercept burst ring (no ambiguous 5-point star) -->
    <path d="M12,46 Q50,12 96,18" fill="none" stroke="#FB923C" stroke-width="2.2" stroke-dasharray="4 2"/>
    <circle cx="96" cy="18" r="8" fill="none" stroke="#FACC15" stroke-width="1.6" stroke-dasharray="3 2"/>
    <circle cx="96" cy="18" r="3.5" fill="#FEF08A"/>
    <rect x="128" y="5" width="107" height="20" rx="2.5" fill="#0F172A" stroke="#FEF9C3" stroke-width="1"/>
    <text x="181.5" y="18.5" text-anchor="middle" fill="#FEF9C3" font-family="Arial,sans-serif" font-weight="900" font-size="9.6">SAUDI · 4 KILLED</text>
    <text x="130" y="46" fill="#FED7AA" font-family="Arial,sans-serif" font-size="8.6" font-weight="800">BASE &amp; RIYADH HIT</text>
  </svg>`,
  6: `<svg viewBox="0 0 240 58" xmlns="http://www.w3.org/2000/svg" width="240" height="58">
    <defs><linearGradient id="m6g" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#0F172A"/><stop offset="55%" stop-color="#0C4A6E"/><stop offset="100%" stop-color="#0369A1"/></linearGradient></defs>
    <rect width="240" height="58" fill="url(#m6g)"/>
    <polygon points="10,4 100,40 58,44" fill="#FEF08A" opacity="0.22"/>
    <path d="M36,38 L104,28 L94,42 L44,45 Z" fill="#92400E" stroke="#FDE68A" stroke-width="1.2"/>
    <path d="M0,42 Q22,34 44,42 T88,42 T132,42 T176,42 T240,42 V58 H0 Z" fill="#0284C7"/>
    <path d="M0,49 Q24,43 48,49 T96,49 T144,49 T192,49 T240,49 V58 H0 Z" fill="#075985"/>
    <text x="10" y="16" fill="#E0F2FE" font-family="Arial,sans-serif" font-size="8.6" font-weight="800">ATLANTIC ROUTE</text>
    <rect x="122" y="5" width="113" height="20" rx="2.5" fill="#0F172A" stroke="#FEF9C3" stroke-width="1"/>
    <text x="178.5" y="18.5" text-anchor="middle" fill="#FEF9C3" font-family="Arial,sans-serif" font-weight="900" font-size="9.6">224 FEARED DEAD</text>
  </svg>`,
  7: `<svg viewBox="0 0 240 58" xmlns="http://www.w3.org/2000/svg" width="240" height="58">
    <defs><linearGradient id="m7g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#1E3A8A"/><stop offset="100%" stop-color="#0F172A"/></linearGradient></defs>
    <rect width="240" height="58" fill="url(#m7g)"/>
    <!-- US Capitol dome -->
    <rect x="14" y="34" width="44" height="22" fill="#93C5FD"/>
    <path d="M20,34 A16,18 0 0,1 52,34 Z" fill="#DBEAFE"/>
    <rect x="34" y="9" width="4" height="8" fill="#FFFFFF"/>
    <!-- Clean semiconductor wafer die (no meme text) -->
    <rect x="72" y="14" width="32" height="32" rx="3" fill="#15803D" stroke="#BBF7D0" stroke-width="1.4"/>
    <rect x="79" y="21" width="18" height="18" fill="#052E16" stroke="#4ADE80" stroke-width="1"/>
    <line x1="72" y1="22" x2="66" y2="22" stroke="#86EFAC" stroke-width="1.5"/>
    <line x1="72" y1="30" x2="66" y2="30" stroke="#86EFAC" stroke-width="1.5"/>
    <line x1="72" y1="38" x2="66" y2="38" stroke="#86EFAC" stroke-width="1.5"/>
    <line x1="104" y1="22" x2="110" y2="22" stroke="#86EFAC" stroke-width="1.5"/>
    <line x1="104" y1="30" x2="110" y2="30" stroke="#86EFAC" stroke-width="1.5"/>
    <line x1="104" y1="38" x2="110" y2="38" stroke="#86EFAC" stroke-width="1.5"/>
    <rect x="118" y="5" width="117" height="20" rx="2.5" fill="#0F172A" stroke="#FEF9C3" stroke-width="1"/>
    <text x="176.5" y="18.5" text-anchor="middle" fill="#FEF9C3" font-family="Arial,sans-serif" font-weight="900" font-size="9.5">SENATE HEARING</text>
    <text x="120" y="45" fill="#BFDBFE" font-family="Arial,sans-serif" font-size="8.6" font-weight="800">CHINA EXPORT RULES</text>
  </svg>`,
  8: `<svg viewBox="0 0 240 58" xmlns="http://www.w3.org/2000/svg" width="240" height="58">
    <defs><linearGradient id="m8g" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#312E81"/><stop offset="100%" stop-color="#991B1B"/></linearGradient></defs>
    <rect width="240" height="58" fill="url(#m8g)"/>
    <!-- Tianjin port gantry cranes -->
    <line x1="24" y1="48" x2="24" y2="10" stroke="#FDE047" stroke-width="2.4"/>
    <line x1="10" y1="15" x2="54" y2="15" stroke="#FDE047" stroke-width="2.2"/>
    <line x1="66" y1="48" x2="66" y2="14" stroke="#FB923C" stroke-width="2.4"/>
    <line x1="52" y1="19" x2="94" y2="19" stroke="#FB923C" stroke-width="2.2"/>
    <!-- Olive-green armored train with yellow stripe -->
    <rect x="10" y="42" width="108" height="12" rx="2" fill="#14532D" stroke="#FEF08A" stroke-width="1.2"/>
    <line x1="10" y1="48" x2="118" y2="48" stroke="#FACC15" stroke-width="1.6"/>
    <rect x="128" y="5" width="107" height="20" rx="2.5" fill="#0F172A" stroke="#FEF9C3" stroke-width="1"/>
    <text x="181.5" y="18.5" text-anchor="middle" fill="#FEF9C3" font-family="Arial,sans-serif" font-weight="900" font-size="9.6">TIANJIN · DAY 3</text>
    <text x="130" y="45" fill="#E0E7FF" font-family="Arial,sans-serif" font-size="8.6" font-weight="800">WRAPS CHINA VISIT</text>
  </svg>`,
  9: `<svg viewBox="0 0 240 58" xmlns="http://www.w3.org/2000/svg" width="240" height="58">
    <defs><linearGradient id="m9g" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#065F46"/><stop offset="100%" stop-color="#064E3B"/></linearGradient></defs>
    <rect width="240" height="58" fill="url(#m9g)"/>
    <polygon points="0,48 28,24 58,36 86,20 120,48" fill="#047857"/>
    <rect x="0" y="48" width="240" height="3.4" fill="#FACC15"/>
    <rect x="0" y="51.4" width="240" height="3.3" fill="#1D4ED8"/>
    <rect x="0" y="54.7" width="240" height="3.3" fill="#DC2626"/>
    <path d="M112,18 Q68,4 22,30" fill="none" stroke="#6EE7B7" stroke-width="2.2" stroke-dasharray="4 2"/>
    <circle cx="22" cy="30" r="4.5" fill="#FACC15" stroke="#064E3B" stroke-width="1"/>
    <text x="16" y="43" fill="#FFFFFF" font-family="Arial,sans-serif" font-size="8.6" font-weight="900">CARACAS</text>
    <rect x="128" y="5" width="107" height="20" rx="2.5" fill="#0F172A" stroke="#FEF9C3" stroke-width="1"/>
    <text x="181.5" y="18.5" text-anchor="middle" fill="#FEF9C3" font-family="Arial,sans-serif" font-weight="900" font-size="9.6">EXILE RETURN</text>
    <text x="130" y="40" fill="#A7F3D0" font-family="Arial,sans-serif" font-size="8.6" font-weight="800">RETURNS FROM SPAIN</text>
  </svg>`,
  10: `<svg viewBox="0 0 240 58" xmlns="http://www.w3.org/2000/svg" width="240" height="58">
    <defs><linearGradient id="m10g" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#0369A1"/><stop offset="100%" stop-color="#0C4A6E"/></linearGradient></defs>
    <rect width="240" height="58" fill="url(#m10g)"/>
    <ellipse cx="42" cy="48" rx="36" ry="9" fill="#38BDF8" opacity="0.25"/>
    <path d="M14,45 Q58,12 114,28" fill="none" stroke="#FACC15" stroke-width="2.2" stroke-dasharray="4 2"/>
    <polygon points="54,21 78,24 74,28 58,27 50,34 46,32 52,26 40,23 43,20 53,22" fill="#FFFFFF"/>
    <circle cx="18" cy="44" r="4" fill="#FACC15"/>
    <circle cx="112" cy="28" r="4" fill="#38BDF8"/>
    <text x="10" y="16" fill="#E0F2FE" font-family="Arial,sans-serif" font-size="8.5" font-weight="800">PHILIPPINES</text>
    <rect x="122" y="5" width="113" height="20" rx="2.5" fill="#0F172A" stroke="#FEF9C3" stroke-width="1"/>
    <text x="178.5" y="18.5" text-anchor="middle" fill="#FEF9C3" font-family="Arial,sans-serif" font-weight="900" font-size="9.5">ASEAN AIR PACT</text>
    <text x="124" y="45" fill="#BAE6FD" font-family="Arial,sans-serif" font-size="8.6" font-weight="800">32ND ASEAN SUMMIT</text>
  </svg>`,
  11: `<svg viewBox="0 0 240 58" xmlns="http://www.w3.org/2000/svg" width="240" height="58">
    <defs><linearGradient id="m11g" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#7F1D1D"/><stop offset="100%" stop-color="#EA580C"/></linearGradient></defs>
    <rect width="240" height="58" fill="url(#m11g)"/>
    <path d="M22,35 L32,18 L52,14 L70,16 L84,13 L98,24 L95,40 L78,46 L62,41 L40,43 Z" fill="#FACC15" stroke="#FFFFFF" stroke-width="1.4"/>
    <rect x="107" y="10" width="7" height="30" rx="3.5" fill="#FFFFFF"/>
    <rect x="109" y="13" width="3" height="27" fill="#DC2626"/>
    <circle cx="110.5" cy="43" r="5.5" fill="#DC2626" stroke="#FFFFFF" stroke-width="1.2"/>
    <rect x="124" y="5" width="111" height="20" rx="2.5" fill="#0F172A" stroke="#FEF9C3" stroke-width="1"/>
    <text x="179.5" y="18.5" text-anchor="middle" fill="#FEF9C3" font-family="Arial,sans-serif" font-weight="900" font-size="9.6">40°C+ · 5 STATES</text>
    <text x="126" y="45" fill="#FEF08A" font-family="Arial,sans-serif" font-size="8.6" font-weight="800">EXTREME FIRE ALERTS</text>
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
      'Russian daytime missile barrage hits the Oasis mall in Kyiv’s Obolon district amid winter grid attacks.',
    source: 'Guardian, AP',
    why: 'Escalates daytime strikes on civilians as European advisers meet US envoys.',
  },
  {
    num: 2,
    region: 'global',
    beat: 'CLIMATE RECORD',
    status: 'O',
    svg: svgLead2Climate(),
    headline: 'November Hits +2.05°C — First >2°C',
    summary:
      'Preliminary EU Copernicus ERA5 data shows Nov 2026 averaged +2.05°C above pre-industrial levels amid El Niño.',
    source: 'Copernicus, CNN',
    why: 'Crosses a monthly mark models saw in the 2030s, reviving global climate talks.',
  },
  {
    num: 3,
    region: 'sasia',
    beat: 'PARLIAMENT REFORM',
    status: 'O',
    svg: svgLead3India(),
    headline: 'India Upper House Clears 850-Seat Bill',
    summary:
      'Rajya Sabha approves delimitation legislation raising the Lok Sabha ceiling to 850 seats with a 33% women’s quota.',
    source: 'Reuters, Anadolu',
    why: 'India’s largest parliamentary expansion; southern states warn of power shift.',
  },
];

const MINIS = [
  {
    num: 4,
    region: 'global',
    status: 'C',
    headline: 'Bitcoin Falls 14% to $50.9K on AI Alert',
    summary: '$2B+ in leveraged longs liquidated as BTC drops on AI crypto warnings.',
    source: 'Guardian, Reuters',
  },
  {
    num: 5,
    region: 'mideast',
    status: 'O',
    headline: 'Houthi Strikes Hit Saudi Base & Riyadh',
    summary: '4 Syrian officers killed at Saudi coastal base; missile debris hurts 4 in Riyadh.',
    source: 'Reuters, AP',
  },
  {
    num: 6,
    region: 'africa',
    status: 'R',
    headline: '224 Feared Dead Off Mauritania Coast',
    summary: 'Overloaded Senegal boat sinks in Atlantic; IOM urges rescue pact.',
    source: 'IOM, El País',
  },
  {
    num: 7,
    region: 'namerica',
    status: 'O',
    headline: 'US Senate Grills Nvidia CEO on AI Chips',
    summary: 'Jensen Huang faces Senate questioning on China chip export controls.',
    source: 'AP, Reuters',
  },
  {
    num: 8,
    region: 'easia',
    status: 'O',
    headline: 'Kim Jong Un Wraps China Visit in Tianjin',
    summary: 'North Korean leader tours Tianjin port before departing after Xi talks.',
    source: 'Reuters, CNA',
  },
  {
    num: 9,
    region: 'latam',
    status: 'C',
    headline: 'Edmundo González Returns to Venezuela',
    summary: 'Opposition leader returns home from exile in Spain amid tensions.',
    source: 'Al Jazeera, AP',
  },
  {
    num: 10,
    region: 'seasia',
    status: 'O',
    headline: 'ASEAN & China Seal Air-Cargo Pact',
    summary: 'ASEAN ministers in the Philippines agree to expand regional air-cargo links.',
    source: 'ASEAN, CNA',
  },
  {
    num: 11,
    region: 'oceania',
    status: 'O',
    headline: '40°C+ Heatwave Triggers Fire Alerts',
    summary: 'Extreme heat grips five Australian states; officials issue fire alerts.',
    source: 'Guardian, BoM',
  },
];

// 24 crisp SINGLE-LINE OCR-proof Thursday 3 Dec 2026 wire briefs (#12-#35; 12 left + 12 right)
const WIRES = [
  { num: 12, region: 'europe', status: 'O', loc: 'Brussels', text: 'EU approves 30,000 migration pool', src: 'EU' },
  { num: 13, region: 'europe', status: 'O', loc: 'Paris', text: 'Assembly votes 134-0 for Haiti panel', src: 'Reuters' },
  { num: 14, region: 'europe', status: 'O', loc: 'Berlin', text: 'Summons Russian envoy on Kyiv blast', src: 'Guardian' },
  { num: 15, region: 'europe', status: 'O', loc: 'Denmark', text: 'Joins France nuclear umbrella pact', src: 'AFP' },
  { num: 16, region: 'europe', status: 'O', loc: 'The Hague', text: 'Europol raids arrest 12 smugglers', src: 'Europol' },
  { num: 17, region: 'mideast', status: 'C', loc: 'Beirut', text: 'Hezbollah clashes kill 1 soldier', src: 'Guardian' },
  { num: 18, region: 'mideast', status: 'O', loc: 'Gaza', text: 'US general cites 500-troop pilot plan', src: 'PBS' },
  { num: 19, region: 'mideast', status: 'CL', loc: 'Hormuz', text: 'IRGC claims tanker hit naval mine', src: 'CBS' },
  { num: 20, region: 'mideast', status: 'R', loc: 'Israel', text: '6 MPs split to back Eisenkot talks', src: 'AP' },
  { num: 21, region: 'namerica', status: 'O', loc: 'Ottawa', text: 'Carney admits 2030 climate miss', src: 'CBC' },
  { num: 22, region: 'namerica', status: 'R', loc: 'Washington', text: 'E3-US talks; Rubio says Russia stalls', src: 'Reuters' },
  { num: 23, region: 'namerica', status: 'O', loc: 'New York', text: 'Gold $3,730/oz; Brent down 3% ($93)', src: 'Reuters' },
  { num: 24, region: 'namerica', status: 'O', loc: 'US Sports', text: 'NFL: Chiefs beat Rams 17-10', src: 'NFL' },
  { num: 25, region: 'africa', status: 'O', loc: 'S. Africa', text: 'Assumes 2027 Int’l IDEA chairship', src: 'IDEA' },
  { num: 26, region: 'africa', status: 'R', loc: 'DR Congo', text: 'Drone strikes strain eastern hospitals', src: 'AFP' },
  { num: 27, region: 'global', status: 'O', loc: 'Global', text: 'OECD lifts 2026 growth to 3.2%', src: 'OECD' },
  { num: 28, region: 'sasia', status: 'O', loc: 'Nepal', text: 'Declares 3,915 flood missing dead', src: 'CNN' },
  { num: 29, region: 'sasia', status: 'O', loc: 'Sri Lanka', text: 'IMF clears $340M 7th aid review', src: 'IMF' },
  { num: 30, region: 'sasia', status: 'C', loc: 'Bangladesh', text: 'Sylhet mall fire kills 1, hurts 15', src: 'AP' },
  { num: 31, region: 'latam', status: 'C', loc: 'Argentina', text: 'Patagonia plant blast shuts Hwy 3', src: 'Reuters' },
  { num: 32, region: 'latam', status: 'O', loc: 'Buenos Aires', text: 'YPF signs $1.7B Vaca Muerta loan', src: 'Reuters' },
  { num: 33, region: 'seasia', status: 'O', loc: 'Vietnam', text: 'Singapore PM Wong visits for trade', src: 'CNA' },
  { num: 34, region: 'easia', status: 'O', loc: 'Seoul', text: 'Court upholds ex-first lady 5-yr term', src: 'AP' },
  { num: 35, region: 'oceania', status: 'O', loc: 'Vanuatu', text: 'Pacific tuna catch capped at 56,096t', src: 'Reuters' },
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

const GEO_PINS = [
  { num: 1, x: 191, y: 45, region: 'europe', label: 'Kyiv' },
  { num: 3, x: 238, y: 76, region: 'sasia', label: 'New Delhi' },
  { num: 5, x: 208, y: 78, region: 'mideast', label: 'Riyadh' },
  { num: 6, x: 148, y: 84, region: 'africa', label: 'Off Mauritania' },
  { num: 7, x: 84, y: 58, region: 'namerica', label: 'Washington' },
  { num: 8, x: 274, y: 58, region: 'easia', label: 'Tianjin' },
  { num: 9, x: 99, y: 97, region: 'latam', label: 'Caracas' },
  { num: 10, x: 281, y: 89, region: 'seasia', label: 'Philippines' },
  { num: 11, x: 295, y: 138, region: 'oceania', label: 'Australia' },
];

function svgWorldMap() {
  const pinsSvg = GEO_PINS.map((p) => {
    const col = REGION_MAP[p.region].color;
    return `<g>
      <circle cx="${p.x}" cy="${p.y}" r="9" fill="${col}" stroke="#FFFFFF" stroke-width="1.8"/>
      <text x="${p.x}" y="${p.y + 3.4}" text-anchor="middle" fill="#FFFFFF" font-family="Arial,sans-serif" font-weight="900" font-size="9.5">${p.num}</text>
    </g>`;
  }).join('\n');

  return `<svg viewBox="0 0 336 176" xmlns="http://www.w3.org/2000/svg" width="336" height="176">
    <rect width="336" height="176" fill="#C4DBEC"/>
    <line x1="0" y1="88" x2="336" y2="88" stroke="#89ACC7" stroke-width="0.7" stroke-dasharray="3 3"/>
    <line x1="0" y1="44" x2="336" y2="44" stroke="#A3C1D7" stroke-width="0.5"/>
    <line x1="0" y1="132" x2="336" y2="132" stroke="#A3C1D7" stroke-width="0.5"/>
    <line x1="168" y1="0" x2="168" y2="176" stroke="#A3C1D7" stroke-width="0.5"/>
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

  const mapLegendHtml = GEO_PINS.map((p) => {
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
    color: #05070B;
    font-family: Arial, Helvetica, sans-serif;
    -webkit-font-smoothing: antialiased;
  }
  .page {
    width: 1024px;
    height: 1024px;
    padding: 6px 10px;
    display: flex;
    flex-direction: column;
    gap: 4.5px;
  }

  /* ZONE 1: MASTHEAD + KPI + REGIONS + UTC */
  .top-zone { display: flex; flex-direction: column; gap: 3px; }
  .masthead {
    border-top: 3px solid #0B0D12;
    border-bottom: 1.5px solid #0B0D12;
    padding: 2px 0 2.5px 0;
    background: #FAF8F3;
  }
  .mast-row {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    padding: 0 4px;
  }
  .mast-left {
    font-size: 9.8px;
    font-weight: 800;
    letter-spacing: 0.65px;
    color: #991B1B;
    text-transform: uppercase;
  }
  .mast-title {
    font-family: Georgia, 'Times New Roman', serif;
    font-size: 33.5px;
    font-weight: 900;
    letter-spacing: -0.4px;
    color: #05070B;
    line-height: 1.0;
  }
  .mast-right {
    font-size: 9.5px;
    font-weight: 800;
    letter-spacing: 0.3px;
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
    padding: 2.5px 4px 3px 4px;
    text-align: center;
  }
  .kpi-val {
    font-family: Arial, Helvetica, sans-serif;
    font-variant-numeric: tabular-nums;
    font-size: 17.5px;
    font-weight: 900;
    line-height: 1.06;
    letter-spacing: -0.3px;
  }
  .kpi-lbl {
    font-size: 9.1px;
    font-weight: 700;
    color: #0B0D12;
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
    font-size: 8.6px;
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
    font-size: 8.8px;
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
    font-size: 9px;
    white-space: nowrap;
  }
  .utc-tag { color: #FACC15; font-weight: 900; letter-spacing: 0.4px; margin-right: 5px; }
  .tl-time { color: #93C5FD; font-weight: 800; }
  .tl-sep { color: #64748B; margin: 0 2px; font-weight: 900; }

  /* ZONE 2: 3 HERO LEAD CARDS */
  .lead-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 7px;
    height: 242px;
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
    height: 20px;
  }
  .pin-num {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 14.5px;
    height: 14.5px;
    border-radius: 50%;
    background: #FFFFFF;
    color: #0B0D12;
    font-size: 9.2px;
    font-weight: 900;
    flex-shrink: 0;
  }
  .lead-kicker {
    font-size: 8.8px;
    font-weight: 800;
    letter-spacing: 0.35px;
    flex: 1;
    white-space: nowrap;
  }
  .lead-art {
    width: 100%;
    height: 118px;
    overflow: hidden;
    border-bottom: 1px solid #C9C1B2;
    line-height: 0;
  }
  .lead-art svg { width: 100%; height: 118px; display: block; }
  .lead-body { padding: 4px 7px 2px 7px; flex: 1; }
  .lead-hl {
    font-family: Georgia, 'Times New Roman', serif;
    font-size: 15px;
    font-weight: 900;
    line-height: 1.08;
    color: #05070B;
    margin-bottom: 3px;
  }
  .lead-txt { font-size: 10.4px; line-height: 1.2; color: #05070B; }
  .src { color: #374151; font-style: italic; font-weight: 700; }
  .lead-why {
    background: #EAE4D7;
    border-top: 1px solid #C9C1B2;
    padding: 3.5px 7px;
    font-size: 9.4px;
    line-height: 1.16;
    color: #05070B;
  }
  .lead-why strong { color: #7F1D1D; }

  /* ZONE 3: 8 MINI ILLUSTRATED CARDS (4x2) */
  .mini-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    grid-template-rows: repeat(2, 1fr);
    gap: 5px;
    height: 248px;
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
    height: 17px;
  }
  .mini-pin {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 13.5px;
    height: 13.5px;
    border-radius: 50%;
    color: #FFFFFF;
    font-size: 8.5px;
    font-weight: 900;
    flex-shrink: 0;
  }
  .mini-reg {
    font-size: 8.2px;
    font-weight: 900;
    letter-spacing: 0.25px;
    flex: 1;
    white-space: nowrap;
  }
  .mini-art {
    width: 100%;
    height: 58px;
    overflow: hidden;
    border-bottom: 1px solid #D6CFC2;
    line-height: 0;
  }
  .mini-art svg { width: 100%; height: 58px; display: block; }
  .mini-body { padding: 3px 5.5px 2px 5.5px; flex: 1; }
  .mini-hl {
    font-family: Georgia, serif;
    font-size: 10.6px;
    font-weight: 900;
    line-height: 1.1;
    color: #05070B;
    margin-bottom: 2px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .mini-txt { font-size: 9.5px; line-height: 1.16; color: #05070B; }

  /* STATUS BADGES */
  .badge-full {
    font-size: 7.7px;
    font-weight: 900;
    letter-spacing: 0.35px;
    padding: 1px 4.5px;
    border-radius: 2px;
    flex-shrink: 0;
  }
  .badge-short {
    font-size: 8.2px;
    font-weight: 900;
    letter-spacing: 0.5px;
    padding: 1px 4px;
    border-radius: 2px;
    min-width: 20px;
    text-align: center;
    flex-shrink: 0;
    margin-left: 3px;
  }

  /* ZONE 4: WORLD MAP + 24 SINGLE-LINE OCR-PROOF WIRE STORIES */
  .bottom-zone {
    display: grid;
    grid-template-columns: 332px 1fr;
    gap: 7px;
    height: 300px;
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
    font-size: 9.5px;
    font-weight: 900;
    letter-spacing: 0.5px;
    padding: 3.5px 7px;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  .panel-hdr span.sub { color: #FACC15; font-size: 8.5px; font-weight: 800; }
  .map-wrap { padding: 3px 3px 0 3px; line-height: 0; }
  .map-wrap svg {
    width: 100%;
    height: 174px;
    display: block;
    border: 1px solid #89ACC7;
  }
  .map-legend {
    padding: 4px 6px;
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 4px 3px;
    background: #FAF8F3;
    border-top: 1px solid #D6CFC2;
    flex: 1;
    align-content: center;
  }
  .ml-item {
    display: flex;
    align-items: center;
    gap: 3px;
    font-size: 8.8px;
    font-weight: 800;
    color: #05070B;
    white-space: nowrap;
  }
  .ml-dot {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 14px;
    height: 14px;
    border-radius: 50%;
    color: #FFFFFF;
    font-style: normal;
    font-size: 8px;
    font-weight: 900;
    flex-shrink: 0;
  }
  .global-note {
    background: #EAE4D7;
    border-top: 1px solid #C9C1B2;
    padding: 4px 6px;
    font-size: 8.7px;
    font-weight: 800;
    color: #115E59;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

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
    align-items: center;
    gap: 4px;
    padding: 2px 1.5px;
    border-bottom: 1px solid #E5DFD5;
    font-size: 9.95px;
    line-height: 1.15;
    white-space: nowrap;
  }
  .wire-row:last-child { border-bottom: none; }
  .w-num {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 17px;
    height: 15px;
    border-radius: 2px;
    color: #FFFFFF;
    font-size: 8.6px;
    font-weight: 900;
    flex-shrink: 0;
  }
  .w-text {
    flex: 1;
    color: #05070B;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .w-text strong { color: #000000; }
  .w-src { color: #374151; font-style: italic; font-weight: 700; font-size: 9.2px; }

  /* ZONE 5: FOOTER */
  .footer-zone {
    display: grid;
    grid-template-columns: 332px 1fr;
    gap: 7px;
    height: 55px;
  }
  .how-sure, .date-check {
    background: #FAF8F3;
    border: 1.2px solid #2A3140;
    border-radius: 2px;
    padding: 3.5px 7px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 2.5px;
  }
  .date-check { background: #FFFBEB; border-color: #B45309; }
  .ft-title {
    font-size: 8.6px;
    font-weight: 900;
    letter-spacing: 0.3px;
    color: #0F172A;
    text-transform: uppercase;
  }
  .date-check .ft-title { color: #92400E; }
  .hs-row {
    display: flex;
    align-items: center;
    gap: 5px;
    font-size: 8.8px;
    font-weight: 700;
    color: #05070B;
    white-space: nowrap;
  }
  .dc-line { font-size: 9.3px; line-height: 1.18; color: #05070B; white-space: nowrap; }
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
        War escalation in Ukraine &amp; the Gulf · Historic climate breach · Parliamentary overhaul in India · Global crypto sell-off · Atlantic migrant tragedy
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
        <span class="sub">9 GEOGRAPHIC PINS · 2 GLOBAL</span>
      </div>
      <div class="map-wrap">${svgWorldMap()}</div>
      <div class="map-legend">${mapLegendHtml}</div>
      <div class="global-note">
        <span>GLOBAL (NON-GEO):</span>
        <span>#2 Climate +2.05°C · #4 Bitcoin -14%</span>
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
      <div class="ft-title">HOW SURE (${statusTally.O} OFF · ${statusTally.C} CONF · ${statusTally.R} REP · ${statusTally.CL} CLAIM)</div>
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
      <div class="ft-title">DATE CHECK · 3 DECEMBER 2026 ONLY (ADJACENT DAYS EXCLUDED)</div>
      <div class="dc-line"><strong>Excluded 2 Dec:</strong> Kharkiv bus strike (6 dead); Papua clashes start; Bougainville vote; Kenya oil launch.</div>
      <div class="dc-line"><strong>Excluded 4 Dec:</strong> Austria 9-mo draft; Kamchatka eruption; Sarov facility blast; Havana leaflets.</div>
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
  const htmlPath = join(WORK_DIR, 'broadsheet_v8.html');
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
  console.log(`Rendered lossless PNG ${outPng} (${bytes} bytes, ${allStories.length} stories across ${REGIONS.length} regions)`);
}

main();
