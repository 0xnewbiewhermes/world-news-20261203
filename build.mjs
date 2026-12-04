// Generator for Thursday 3 December 2026 World News Broadsheet (1024x1024 PNG).
// Produces an editorial HTML/SVG broadsheet and renders it via headless Microsoft Edge.

import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, statSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const REPO_DIR = import.meta.dirname;
const WORK_DIR = resolve(REPO_DIR, '..', 'work');
mkdirSync(WORK_DIR, { recursive: true });

const REGIONS = [
  { id: 'europe', name: 'Europe', color: '#B91C1C', light: '#FEF2F2', count: 6 },
  { id: 'mideast', name: 'Middle East', color: '#C2410C', light: '#FFF7ED', count: 5 },
  { id: 'namerica', name: 'North America', color: '#1D4ED8', light: '#EFF6FF', count: 5 },
  { id: 'africa', name: 'Africa', color: '#B45309', light: '#FFFBEB', count: 4 },
  { id: 'sasia', name: 'South Asia', color: '#6D28D9', light: '#F5F3FF', count: 4 },
  { id: 'latam', name: 'Latin America', color: '#047857', light: '#ECFDF5', count: 3 },
  { id: 'seasia', name: 'Southeast Asia', color: '#0369A1', light: '#F0F9FF', count: 3 },
  { id: 'global', name: 'Global', color: '#0F766E', light: '#F0FDFA', count: 3 },
  { id: 'easia', name: 'East Asia', color: '#3730A3', light: '#EEF2FF', count: 2 },
  { id: 'oceania', name: 'Oceania', color: '#BE185D', light: '#FDF2F8', count: 2 },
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
  { value: '850 SEATS', label: 'India Rajya Sabha Bill', region: 'sasia' },
  { value: '-14% BTC', label: '$50.9K · AI Crypto Alert', region: 'global' },
  { value: '224 LOST', label: 'Mauritania Shipwreck', region: 'africa' },
  { value: '4 KILLED', label: 'Syria Navy Chief · Riyadh', region: 'mideast' },
];

const TIMELINE = [
  { t: '04:00', text: 'Aus 40°C+ Alert' },
  { t: '07:30', text: 'ASEAN Transport Pact' },
  { t: '08:00', text: 'Nov +2.05°C Data' },
  { t: '09:15', text: 'Kyiv Mall Strike' },
  { t: '12:40', text: 'India 850 Seats' },
  { t: '14:30', text: 'Senate Grills Nvidia' },
  { t: '16:30', text: 'EU 30K Migration' },
  { t: '19:00', text: 'BTC $50.9K Low' },
  { t: '21:30', text: 'France-Haiti 134-0' },
];

// Custom high-contrast flat-vector editorial illustrations for Leads 1-3
function svgLead1Kyiv() {
  return `<svg viewBox="0 0 326 116" xmlns="http://www.w3.org/2000/svg" width="326" height="116">
    <defs>
      <linearGradient id="sky1" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#1E293B"/>
        <stop offset="100%" stop-color="#475569"/>
      </linearGradient>
    </defs>
    <rect width="326" height="116" fill="url(#sky1)"/>
    <!-- Smoke plumes -->
    <circle cx="145" cy="40" r="26" fill="#64748B" opacity="0.75"/>
    <circle cx="172" cy="30" r="30" fill="#475569" opacity="0.85"/>
    <circle cx="198" cy="22" r="24" fill="#334155" opacity="0.8"/>
    <circle cx="156" cy="52" r="18" fill="#F97316" opacity="0.9"/>
    <polygon points="145,58 158,28 170,54 182,36 176,64" fill="#FACC15"/>
    <!-- Background Kyiv skyline -->
    <rect x="8" y="42" width="30" height="60" fill="#334155"/>
    <rect x="44" y="54" width="26" height="48" fill="#1E293B"/>
    <rect x="266" y="46" width="28" height="56" fill="#334155"/>
    <rect x="298" y="38" width="22" height="64" fill="#1E293B"/>
    <!-- Oasis Mall Facade (Obolon) -->
    <rect x="66" y="60" width="194" height="44" fill="#CBD5E1" stroke="#0F172A" stroke-width="1.5"/>
    <path d="M112,60 Q163,28 214,60 Z" fill="#94A3B8" stroke="#0F172A" stroke-width="1.5"/>
    <!-- Shattered breach in dome -->
    <polygon points="142,46 164,58 182,42 174,64 152,66 138,56" fill="#1E293B"/>
    <polygon points="150,50 163,56 173,48 166,62 154,60" fill="#EF4444"/>
    <!-- Mall windows -->
    <rect x="76" y="70" width="22" height="16" fill="#334155"/>
    <rect x="104" y="70" width="22" height="16" fill="#334155"/>
    <rect x="198" y="70" width="22" height="16" fill="#334155"/>
    <rect x="226" y="70" width="24" height="16" fill="#334155"/>
    <!-- Metro Heroiv Dnipra green M badge -->
    <circle cx="88" cy="96" r="9" fill="#16A34A" stroke="#FFFFFF" stroke-width="1.4"/>
    <text x="88" y="100" text-anchor="middle" fill="#FFFFFF" font-family="Arial,sans-serif" font-weight="900" font-size="11">M</text>
    <!-- Ambulance & street -->
    <rect x="0" y="102" width="326" height="14" fill="#0F172A"/>
    <rect x="206" y="90" width="34" height="13" rx="2" fill="#FFFFFF" stroke="#0F172A" stroke-width="1"/>
    <rect x="219" y="92" width="3" height="9" fill="#DC2626"/>
    <rect x="216" y="95" width="9" height="3" fill="#DC2626"/>
    <circle cx="214" cy="103" r="3" fill="#1E293B" stroke="#94A3B8" stroke-width="1"/>
    <circle cx="233" cy="103" r="3" fill="#1E293B" stroke="#94A3B8" stroke-width="1"/>
    <!-- Incoming missile trail -->
    <line x1="252" y1="8" x2="168" y2="52" stroke="#FCA5A5" stroke-width="2" stroke-dasharray="4 3"/>
    <!-- Location label -->
    <rect x="6" y="6" width="112" height="18" rx="2" fill="#0F172A" opacity="0.88"/>
    <text x="12" y="18" fill="#F8FAFC" font-family="Arial,sans-serif" font-weight="700" font-size="9.5">OBOLON · KYIV</text>
    <!-- High-contrast callout pill -->
    <rect x="184" y="6" width="136" height="22" rx="3" fill="#B91C1C" stroke="#FFFFFF" stroke-width="1.2"/>
    <text x="252" y="21" text-anchor="middle" fill="#FFFFFF" font-family="Arial,sans-serif" font-weight="900" font-size="11">5 DEAD · 26+ HURT</text>
  </svg>`;
}

function svgLead2Climate() {
  return `<svg viewBox="0 0 326 116" xmlns="http://www.w3.org/2000/svg" width="326" height="116">
    <rect width="326" height="116" fill="#0F172A"/>
    <!-- Subtle grid -->
    <line x1="36" y1="98" x2="316" y2="98" stroke="#334155" stroke-width="1"/>
    <line x1="36" y1="74" x2="316" y2="74" stroke="#334155" stroke-width="0.8"/>
    <line x1="36" y1="50" x2="316" y2="50" stroke="#F59E0B" stroke-width="1.2" stroke-dasharray="4 3"/>
    <line x1="36" y1="28" x2="316" y2="28" stroke="#EF4444" stroke-width="1.6" stroke-dasharray="5 3"/>
    <!-- Y-axis labels -->
    <text x="32" y="101" text-anchor="end" fill="#94A3B8" font-family="Arial,sans-serif" font-size="8.5" font-weight="700">1.0°</text>
    <text x="32" y="53" text-anchor="end" fill="#FBBF24" font-family="Arial,sans-serif" font-size="8.5" font-weight="700">1.5°</text>
    <text x="32" y="31" text-anchor="end" fill="#FCA5A5" font-family="Arial,sans-serif" font-size="8.5" font-weight="700">2.0°</text>
    <!-- Paris threshold text -->
    <text x="42" y="46" fill="#FCD34D" font-family="Arial,sans-serif" font-size="8" font-weight="700">1.5°C PARIS GOAL</text>
    <text x="42" y="23" fill="#FCA5A5" font-family="Arial,sans-serif" font-size="8.2" font-weight="800">2.0°C BREACHED</text>
    <!-- Temperature anomaly area & line -->
    <path d="M40,94 L72,88 L104,82 L136,76 L168,68 L200,56 L232,42 L264,46 L296,24 L296,98 L40,98 Z" fill="#DC2626" opacity="0.28"/>
    <polyline points="40,94 72,88 104,82 136,76 168,68 200,56 232,42 264,46 296,24" fill="none" stroke="#F97316" stroke-width="3" stroke-linejoin="round"/>
    <!-- Prior record dot (Dec 2023 +1.78C) -->
    <circle cx="232" cy="42" r="4" fill="#FBBF24" stroke="#0F172A" stroke-width="1"/>
    <text x="232" y="64" text-anchor="middle" fill="#CBD5E1" font-family="Arial,sans-serif" font-size="7.5" font-weight="700">Dec '23 +1.78°</text>
    <!-- Nov 2026 peak dot (+2.05C) -->
    <circle cx="296" cy="24" r="6" fill="#EF4444" stroke="#FFFFFF" stroke-width="1.8"/>
    <!-- X-axis years -->
    <text x="44" y="110" fill="#94A3B8" font-family="Arial,sans-serif" font-size="8">2016</text>
    <text x="168" y="110" fill="#94A3B8" font-family="Arial,sans-serif" font-size="8">2021</text>
    <text x="282" y="110" fill="#FFFFFF" font-family="Arial,sans-serif" font-size="8.5" font-weight="800">NOV '26</text>
    <!-- El Nino warm ocean badge -->
    <rect x="40" y="76" width="114" height="16" rx="2" fill="#1E293B" stroke="#F97316" stroke-width="1"/>
    <text x="97" y="87" text-anchor="middle" fill="#FDBA74" font-family="Arial,sans-serif" font-weight="700" font-size="8">15 DAYS >2°C · EL NIÑO</text>
    <!-- Callout pill -->
    <rect x="164" y="5" width="156" height="22" rx="3" fill="#0F766E" stroke="#FFFFFF" stroke-width="1.2"/>
    <text x="242" y="20" text-anchor="middle" fill="#FFFFFF" font-family="Arial,sans-serif" font-weight="900" font-size="10.8">+2.05°C · 1ST >2°C</text>
  </svg>`;
}

function svgLead3India() {
  return `<svg viewBox="0 0 326 116" xmlns="http://www.w3.org/2000/svg" width="326" height="116">
    <rect width="326" height="116" fill="#F5F3FF"/>
    <!-- Subtle Indian tricolor top strip -->
    <rect x="0" y="0" width="326" height="3.5" fill="#EA580C"/>
    <rect x="0" y="3.5" width="326" height="3" fill="#FFFFFF"/>
    <rect x="0" y="6.5" width="326" height="3.5" fill="#15803D"/>
    <!-- Hemicycle parliament arcs: inner 550, outer expanded 850 -->
    <path d="M52,102 A110,82 0 0,1 274,102" fill="none" stroke="#6D28D9" stroke-width="14"/>
    <path d="M72,102 A90,66 0 0,1 254,102" fill="none" stroke="#8B5CF6" stroke-width="11"/>
    <!-- 33% Women's quota highlighted right arc segment -->
    <path d="M214,34 A110,82 0 0,1 274,102" fill="none" stroke="#DB2777" stroke-width="14"/>
    <path d="M204,48 A90,66 0 0,1 254,102" fill="none" stroke="#EC4899" stroke-width="11"/>
    <!-- Inner prior 550-seat arc -->
    <path d="M96,102 A66,48 0 0,1 230,102" fill="none" stroke="#CBD5E1" stroke-width="8" stroke-dasharray="4 3"/>
    <!-- Center podium / speaker chair -->
    <rect x="148" y="92" width="30" height="14" rx="2" fill="#1E293B"/>
    <text x="163" y="84" text-anchor="middle" fill="#1E293B" font-family="Georgia,serif" font-weight="900" font-size="14">550 → 850</text>
    <text x="163" y="112" text-anchor="middle" fill="#4C1D95" font-family="Arial,sans-serif" font-weight="800" font-size="8.4">2026 CONST. (132ND AMEND.) BILL</text>
    <!-- 33% Women tag -->
    <rect x="234" y="42" width="84" height="18" rx="3" fill="#BE185D"/>
    <text x="276" y="54" text-anchor="middle" fill="#FFFFFF" font-family="Arial,sans-serif" font-weight="900" font-size="9">33% WOMEN</text>
    <!-- Left label -->
    <rect x="6" y="16" width="120" height="18" rx="2" fill="#1E293B"/>
    <text x="66" y="28" text-anchor="middle" fill="#FFFFFF" font-family="Arial,sans-serif" font-weight="700" font-size="8.8">132ND AMEND. · 2026</text>
    <!-- Callout pill -->
    <rect x="184" y="14" width="136" height="22" rx="3" fill="#6D28D9" stroke="#FFFFFF" stroke-width="1.2"/>
    <text x="252" y="29" text-anchor="middle" fill="#FFFFFF" font-family="Arial,sans-serif" font-weight="900" font-size="10.8">+50% SEATS · 850</text>
  </svg>`;
}

// Custom flat-vector banner illustrations for Minis 4-11 (240x48 viewBox)
const MINI_SVGS = {
  4: `<svg viewBox="0 0 240 46" xmlns="http://www.w3.org/2000/svg" width="240" height="46">
    <rect width="240" height="46" fill="#0F172A"/>
    <polyline points="8,12 46,14 74,10 102,22 128,18 156,38 182,34" fill="none" stroke="#EF4444" stroke-width="2.6"/>
    <circle cx="156" cy="38" r="3.5" fill="#FACC15"/>
    <rect x="18" y="24" width="16" height="14" rx="2" fill="#334155" stroke="#38BDF8" stroke-width="1.2"/>
    <path d="M22,24 V20 A4,4 0 0,1 30,20 V24" fill="none" stroke="#38BDF8" stroke-width="1.4"/>
    <line x1="20" y1="36" x2="32" y2="26" stroke="#EF4444" stroke-width="1.8"/>
    <text x="42" y="36" fill="#94A3B8" font-family="Arial,sans-serif" font-size="8" font-weight="700">AI + NSA ALERT</text>
    <rect x="148" y="4" width="88" height="17" rx="2.5" fill="#B91C1C"/>
    <text x="192" y="16" text-anchor="middle" fill="#FFFFFF" font-family="Arial,sans-serif" font-weight="900" font-size="9.5">-14% · $50.9K</text>
  </svg>`,
  5: `<svg viewBox="0 0 240 46" xmlns="http://www.w3.org/2000/svg" width="240" height="46">
    <rect width="240" height="46" fill="#1C1917"/>
    <!-- Radar arcs -->
    <circle cx="46" cy="42" r="24" fill="none" stroke="#FB923C" stroke-width="1" opacity="0.5"/>
    <circle cx="46" cy="42" r="14" fill="none" stroke="#FB923C" stroke-width="1" opacity="0.7"/>
    <!-- Riyadh skyline & intercepted burst -->
    <rect x="86" y="18" width="14" height="28" fill="#44403C"/>
    <rect x="104" y="12" width="16" height="34" fill="#57534E"/>
    <rect x="124" y="22" width="12" height="24" fill="#44403C"/>
    <path d="M18,34 Q64,6 108,16" fill="none" stroke="#F97316" stroke-width="2" stroke-dasharray="3 2"/>
    <polygon points="108,8 111,14 118,14 113,18 115,24 108,20 102,24 104,18 99,14 106,14" fill="#FACC15"/>
    <rect x="142" y="4" width="94" height="17" rx="2.5" fill="#C2410C"/>
    <text x="189" y="16" text-anchor="middle" fill="#FFFFFF" font-family="Arial,sans-serif" font-weight="900" font-size="9.2">4 DEAD · RIYADH</text>
    <text x="142" y="38" fill="#FDBA74" font-family="Arial,sans-serif" font-size="7.8" font-weight="700">SYRIA NAVY CHIEF</text>
  </svg>`,
  6: `<svg viewBox="0 0 240 46" xmlns="http://www.w3.org/2000/svg" width="240" height="46">
    <rect width="240" height="46" fill="#0C4A6E"/>
    <!-- Atlantic waves -->
    <path d="M0,32 Q20,25 40,32 T80,32 T120,32 T160,32 T200,32 T240,32 V46 H0 Z" fill="#0369A1"/>
    <path d="M0,38 Q20,33 40,38 T80,38 T120,38 T160,38 T200,38 T240,38 V46 H0 Z" fill="#075985"/>
    <!-- Tilted wooden pirogue -->
    <path d="M36,29 L96,21 L88,33 L42,35 Z" fill="#92400E" stroke="#FDE68A" stroke-width="1"/>
    <!-- Route dashed line -->
    <line x1="18" y1="16" x2="118" y2="12" stroke="#FDE68A" stroke-width="1.3" stroke-dasharray="3 2"/>
    <text x="16" y="12" fill="#E0F2FE" font-family="Arial,sans-serif" font-size="7.5" font-weight="700">SENEGAL → CANARIES</text>
    <rect x="134" y="4" width="102" height="17" rx="2.5" fill="#B45309"/>
    <text x="185" y="16" text-anchor="middle" fill="#FFFFFF" font-family="Arial,sans-serif" font-weight="900" font-size="9.2">224 FEARED DEAD</text>
  </svg>`,
  7: `<svg viewBox="0 0 240 46" xmlns="http://www.w3.org/2000/svg" width="240" height="46">
    <rect width="240" height="46" fill="#172554"/>
    <!-- Capitol dome silhouette -->
    <path d="M24,42 V28 H56 V42 Z" fill="#60A5FA"/>
    <path d="M28,28 A12,14 0 0,1 52,28 Z" fill="#93C5FD"/>
    <rect x="38" y="9" width="4" height="6" fill="#DBEAFE"/>
    <!-- AI GPU chip icon -->
    <rect x="76" y="11" width="26" height="26" rx="2" fill="#22C55E" stroke="#FFFFFF" stroke-width="1.3"/>
    <rect x="82" y="17" width="14" height="14" fill="#14532D"/>
    <text x="89" y="27" text-anchor="middle" fill="#86EFAC" font-family="Arial,sans-serif" font-size="7" font-weight="900">AI</text>
    <rect x="122" y="4" width="114" height="17" rx="2.5" fill="#1D4ED8"/>
    <text x="179" y="16" text-anchor="middle" fill="#FFFFFF" font-family="Arial,sans-serif" font-weight="900" font-size="9">SENATE CHIP GRILL</text>
    <text x="124" y="36" fill="#BFDBFE" font-family="Arial,sans-serif" font-size="7.8" font-weight="700">CHINA EXPORT LOOPHOLES</text>
  </svg>`,
  8: `<svg viewBox="0 0 240 46" xmlns="http://www.w3.org/2000/svg" width="240" height="46">
    <rect width="240" height="46" fill="#1E1B4B"/>
    <!-- Tianjin port cranes -->
    <line x1="22" y1="40" x2="22" y2="10" stroke="#F87171" stroke-width="2.2"/>
    <line x1="12" y1="14" x2="48" y2="14" stroke="#F87171" stroke-width="2"/>
    <line x1="58" y1="40" x2="58" y2="14" stroke="#FB923C" stroke-width="2.2"/>
    <line x1="48" y1="18" x2="82" y2="18" stroke="#FB923C" stroke-width="2"/>
    <!-- Armored train -->
    <rect x="14" y="33" width="96" height="9" rx="2" fill="#15803D" stroke="#FEF08A" stroke-width="1"/>
    <line x1="14" y1="38" x2="110" y2="38" stroke="#FACC15" stroke-width="1.2"/>
    <rect x="134" y="4" width="102" height="17" rx="2.5" fill="#3730A3"/>
    <text x="185" y="16" text-anchor="middle" fill="#FFFFFF" font-family="Arial,sans-serif" font-weight="900" font-size="9.2">TIANJIN · DAY 3</text>
    <text x="134" y="37" fill="#C7D2FE" font-family="Arial,sans-serif" font-size="7.8" font-weight="700">BEIJING–PYONGYANG</text>
  </svg>`,
  9: `<svg viewBox="0 0 240 46" xmlns="http://www.w3.org/2000/svg" width="240" height="46">
    <rect width="240" height="46" fill="#064E3B"/>
    <!-- Venezuela tricolor bars -->
    <rect x="0" y="38" width="240" height="2.8" fill="#FACC15"/>
    <rect x="0" y="40.8" width="240" height="2.6" fill="#1D4ED8"/>
    <rect x="0" y="43.4" width="240" height="2.6" fill="#DC2626"/>
    <!-- Return flight arc Spain -> Caracas -->
    <path d="M108,16 Q66,4 22,26" fill="none" stroke="#6EE7B7" stroke-width="2" stroke-dasharray="3 2"/>
    <circle cx="22" cy="26" r="4" fill="#FACC15"/>
    <circle cx="108" cy="16" r="3" fill="#A7F3D0"/>
    <text x="16" y="35" fill="#FFFFFF" font-family="Arial,sans-serif" font-size="7.5" font-weight="800">CARACAS</text>
    <text x="86" y="28" fill="#A7F3D0" font-family="Arial,sans-serif" font-size="7.5" font-weight="700">EXILE (ES)</text>
    <rect x="132" y="4" width="104" height="17" rx="2.5" fill="#047857" stroke="#A7F3D0" stroke-width="0.8"/>
    <text x="184" y="16" text-anchor="middle" fill="#FFFFFF" font-family="Arial,sans-serif" font-weight="900" font-size="9">RETURNS HOME</text>
  </svg>`,
  10: `<svg viewBox="0 0 240 46" xmlns="http://www.w3.org/2000/svg" width="240" height="46">
    <rect width="240" height="46" fill="#0C4A6E"/>
    <!-- Regional air-cargo flight arcs across SE Asia & China -->
    <path d="M16,36 Q54,10 108,24" fill="none" stroke="#38BDF8" stroke-width="2" stroke-dasharray="3 2"/>
    <path d="M26,38 Q68,26 112,16" fill="none" stroke="#FACC15" stroke-width="1.6"/>
    <!-- Stylized cargo plane silhouette -->
    <polygon points="56,17 74,20 70,23 58,22 52,27 49,26 53,21 44,19 46,17 54,18" fill="#FFFFFF"/>
    <circle cx="20" cy="36" r="3.5" fill="#FACC15"/>
    <circle cx="108" cy="24" r="3.5" fill="#38BDF8"/>
    <text x="16" y="12" fill="#BAE6FD" font-family="Arial,sans-serif" font-size="7.6" font-weight="800">TAGAYTAY · PH</text>
    <rect x="122" y="4" width="114" height="18" rx="2.5" fill="#0369A1" stroke="#BAE6FD" stroke-width="0.9"/>
    <text x="179" y="16.5" text-anchor="middle" fill="#FFFFFF" font-family="Arial,sans-serif" font-weight="900" font-size="9.2">32ND ASEAN PACT</text>
    <text x="124" y="36" fill="#E0F2FE" font-family="Arial,sans-serif" font-size="7.8" font-weight="700">AIR-CARGO &amp; CHINA LINKS</text>
  </svg>`,
  11: `<svg viewBox="0 0 240 46" xmlns="http://www.w3.org/2000/svg" width="240" height="46">
    <rect width="240" height="46" fill="#450A0A"/>
    <!-- Stylized Australia outline glowing red/orange -->
    <path d="M26,28 L34,15 L52,12 L68,14 L82,11 L94,20 L92,33 L76,38 L62,34 L42,35 Z" fill="#EF4444" stroke="#FDE047" stroke-width="1.3"/>
    <!-- Thermometer -->
    <rect x="108" y="8" width="6" height="24" rx="3" fill="#FFFFFF"/>
    <rect x="109.5" y="11" width="3" height="21" fill="#DC2626"/>
    <circle cx="111" cy="34" r="5" fill="#DC2626" stroke="#FFFFFF" stroke-width="1"/>
    <rect x="128" y="4" width="108" height="17" rx="2.5" fill="#BE185D"/>
    <text x="182" y="16" text-anchor="middle" fill="#FFFFFF" font-family="Arial,sans-serif" font-weight="900" font-size="9.2">40°C+ · 5 STATES</text>
    <text x="130" y="36" fill="#FECACA" font-family="Arial,sans-serif" font-size="7.8" font-weight="700">EXTREME FIRE DANGER</text>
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
      'Russian daytime ballistic missile & drone barrage hits Obolon’s Oasis shopping center above Heroiv Dnipra metro amid winter power-grid attacks.',
    source: 'Guardian, Kyiv Post, AP',
    why: 'Escalates daytime strikes on civilians even as E3 advisers meet US envoys in Washington.',
  },
  {
    num: 2,
    region: 'global',
    beat: 'CLIMATE MILESTONE',
    status: 'O',
    svg: svgLead2Climate(),
    headline: 'November Hits +2.05°C, First Month >2°C',
    summary:
      'EU Copernicus ERA5 data confirms Nov 2026 averaged +2.05°C above pre-industrial levels, with 15 daily breaches fueled by emissions and El Niño.',
    source: 'Copernicus C3S, CNN',
    why: 'Reaches a monthly threshold models projected for the 2030s, sharpening post-COP31 pressure.',
  },
  {
    num: 3,
    region: 'sasia',
    beat: 'CONSTITUTIONAL REFORM',
    status: 'O',
    svg: svgLead3India(),
    headline: 'India Upper House Clears 850-Seat Bill',
    summary:
      'Rajya Sabha passes the new 2026 Constitution (132nd Amendment) & delimitation bills raising Lok Sabha cap from 550 to 850 seats (linking 2023 women’s quota).',
    source: 'Sansad, Xinhua, AA',
    why: 'Biggest parliamentary expansion in Indian history; southern states warn of north-south shift.',
  },
];

const MINIS = [
  {
    num: 4,
    region: 'global',
    status: 'C',
    headline: 'Bitcoin Drops 14% to $50.9K on Crypto Alert',
    summary: 'BTC slides from ~$59K ($2B+ liquidated) after NSA post-quantum & Big Tech AI crypto alerts.',
    source: 'Guardian, Nasdaq',
  },
  {
    num: 5,
    region: 'mideast',
    status: 'O',
    headline: 'Houthi Strikes Hit Riyadh; 4 Syrians Dead',
    summary: 'Intercepted missile debris hurts 4 in Riyadh; naval-base strike kills Syria’s Navy chief & 3 officers.',
    source: 'Syrian MoD, CFR',
  },
  {
    num: 6,
    region: 'africa',
    status: 'R',
    headline: '224 Feared Dead in Mauritania Shipwreck',
    summary: 'Overloaded Senegal boat bound for Canary Islands capsizes; IOM urges Atlantic rescue pact.',
    source: 'IOM, El País',
  },
  {
    num: 7,
    region: 'namerica',
    status: 'O',
    headline: 'US Senate Grills Nvidia CEO on AI Chips',
    summary: 'Jensen Huang faces sharp Senate Banking questioning over China chip smuggling & export curbs.',
    source: 'The Hindu, AP',
  },
  {
    num: 8,
    region: 'easia',
    status: 'O',
    headline: 'Kim Jong Un Wraps China Trip in Tianjin',
    summary: 'North Korean leader tours Tianjin port & industrial sites before departing after Xi Jinping summit.',
    source: '38 North, CNA',
  },
  {
    num: 9,
    region: 'latam',
    status: 'C',
    headline: 'Edmundo González Returns to Venezuela',
    summary: 'Opposition leader & disputed 2024 election winner returns home from exile in Spain amid tensions.',
    source: 'Al Jazeera, Hindu',
  },
  {
    num: 10,
    region: 'seasia',
    status: 'O',
    headline: 'ASEAN & China Seal Air-Cargo Aviation Pact',
    summary: '32nd ASEAN Transport Ministers summit in Tagaytay, Philippines backs regional cargo & NZ links.',
    source: 'ASEAN Secretariat',
  },
  {
    num: 11,
    region: 'oceania',
    status: 'O',
    headline: '40°C+ Heatwave Triggers 5-State Fire Alerts',
    summary: 'Extreme heat grips WA, SA, NT, QLD & NSW; authorities issue urgent outdoor & bushfire alerts.',
    source: 'Guardian, BoM',
  },
];

// 26 additional 100% unique Thursday 3 Dec 2026 wire stories (#12-#37; 13 left + 13 right)
const WIRES = [
  { num: 12, region: 'europe', status: 'O', loc: 'Brussels', text: 'EU sets 2027 migration pool: 30K relocations or €600M; Poland exempt.', src: 'EU Council' },
  { num: 13, region: 'europe', status: 'O', loc: 'Paris', text: 'Assembly votes 134–0 for Haiti panel on 1825 independence ransom.', src: 'HaitiLibre' },
  { num: 14, region: 'europe', status: 'O', loc: 'Berlin', text: 'Germany summons Russian envoy Nechayev over Kyiv embassy damage.', src: 'Guardian' },
  { num: 15, region: 'europe', status: 'O', loc: 'Copenhagen', text: 'Denmark joins France’s nuclear deterrence pact; keeps non-nuclear soil.', src: 'NewsAsFacts' },
  { num: 16, region: 'europe', status: 'O', loc: 'The Hague', text: 'Europol raids in FR, DE, NL & UK arrest 12 Channel smugglers.', src: 'Europol' },
  { num: 17, region: 'mideast', status: 'C', loc: 'Beirut', text: 'Hezbollah roadblocks over van-blast case spark clashes; 1 soldier killed.', src: 'Guardian' },
  { num: 18, region: 'mideast', status: 'O', loc: 'Gaza', text: 'US Gen. Jeffers cites 500-troop pilot in 60 days; rains flood tents.', src: 'PBS, ReliefWeb' },
  { num: 19, region: 'mideast', status: 'CL', loc: 'Hormuz', text: 'Iran’s IRGC claims oil tanker exploded on naval mine amid US patrols.', src: 'DemNow' },
  { num: 20, region: 'mideast', status: 'R', loc: 'Jerusalem', text: 'Six lawmakers break from Bennett to negotiate Eisenkot coalition.', src: 'Hindu, WaPo' },
  { num: 21, region: 'namerica', status: 'O', loc: 'Ottawa', text: 'PM Carney unveils Net-Zero Agenda, admitting Canada misses 2030 goal.', src: 'PMO, CBC' },
  { num: 22, region: 'namerica', status: 'R', loc: 'Washington', text: 'E3 advisers meet US envoys on Ukraine; Rubio says Russia “not serious.”', src: 'Pravda' },
  { num: 23, region: 'namerica', status: 'O', loc: 'New York', text: 'Gold tops $3,730 & Brent drops 3% to $92.94 on 14.09M b/d US oil.', src: 'EurasiaBus' },
  { num: 24, region: 'namerica', status: 'O', loc: 'Miami / KC', text: 'NBA: Klay Thompson hits 3PM #2,975 (3rd all-time); NFL: Chiefs 17–10.', src: 'Fox, NFL' },
  { num: 25, region: 'latam', status: 'C', loc: 'Comodoro Riv.', text: 'Explosions ignite PECOM petrochemical plant fire, closing Route 3.', src: 'ChemAnalyst' },
  { num: 26, region: 'latam', status: 'O', loc: 'Buenos Aires', text: 'YPF seals record $1.7B syndicated loan for Vaca Muerta & LNG.', src: 'LatinFinance' },
  { num: 27, region: 'africa', status: 'O', loc: 'Johannesburg', text: 'South Africa takes 2027 Int’l IDEA chairship on election security.', src: 'IDEA' },
  { num: 28, region: 'africa', status: 'R', loc: 'South Kivu', text: 'Escalating drone attacks overwhelm hospitals in eastern DR Congo.', src: 'Africanews' },
  { num: 29, region: 'africa', status: 'O', loc: 'Témara, MA', text: 'Clinic treats world’s first patients with Accuray Helix radiotherapy.', src: 'PRNewswire' },
  { num: 30, region: 'sasia', status: 'O', loc: 'Kathmandu', text: 'Nepal declares 3,915 missing from Aug glacial floods dead for aid.', src: 'CNN, ToI' },
  { num: 31, region: 'sasia', status: 'O', loc: 'Colombo / DC', text: 'IMF clears 7th EFF review for Sri Lanka, unlocking ~$340M tranche.', src: 'IMF' },
  { num: 32, region: 'sasia', status: 'C', loc: 'Sylhet, BD', text: 'Shopping mall fire kills at least 1, hurts 15 as shoppers leap.', src: 'Local Media' },
  { num: 33, region: 'easia', status: 'O', loc: 'Seoul', text: 'Supreme Court upholds 5-year prison term for ex-first lady Kim Keon Hee.', src: 'Anadolu' },
  { num: 34, region: 'seasia', status: 'O', loc: 'Bali, ID', text: 'XPENG Aridge eVTOL prototype completes Bali demo flight; signs Garuda MoU.', src: 'Kompas' },
  { num: 35, region: 'seasia', status: 'O', loc: 'HCMC, VN', text: 'Singapore PM Lawrence Wong visits Vietnam to deepen trade ties.', src: 'SG MFA' },
  { num: 36, region: 'oceania', status: 'O', loc: 'Port Vila, VU', text: 'Pacific Fisheries Commission sets 56,096t albacore tuna catch cap.', src: 'WCPFC' },
  { num: 37, region: 'global', status: 'O', loc: 'Paris / Global', text: 'OECD lifts 2026 global growth forecast to 3.2% on AI capex boom.', src: 'OECD' },
];

// Audit mathematical consistency!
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

// World map SVG (336x178) with clean recognizable continent polygons, dedicated Global box, and pins 1-11
const MAP_PINS = [
  { num: 1, x: 191, y: 45, region: 'europe', label: 'Kyiv' },
  { num: 2, x: 24, y: 146, region: 'global', label: 'Global +2.05°C' },
  { num: 3, x: 238, y: 76, region: 'sasia', label: 'New Delhi' },
  { num: 4, x: 56, y: 146, region: 'global', label: 'Global Crypto' },
  { num: 5, x: 208, y: 78, region: 'mideast', label: 'Riyadh' },
  { num: 6, x: 150, y: 84, region: 'africa', label: 'Mauritania' },
  { num: 7, x: 84, y: 58, region: 'namerica', label: 'Washington' },
  { num: 8, x: 274, y: 58, region: 'easia', label: 'Tianjin' },
  { num: 9, x: 99, y: 97, region: 'latam', label: 'Caracas' },
  { num: 10, x: 281, y: 89, region: 'seasia', label: 'Tagaytay, PH' },
  { num: 11, x: 295, y: 138, region: 'oceania', label: 'Australia' },
];

function svgWorldMap() {
  const pinsSvg = MAP_PINS.map((p) => {
    const col = REGION_MAP[p.region].color;
    return `<g>
      <circle cx="${p.x}" cy="${p.y}" r="8.2" fill="${col}" stroke="#FFFFFF" stroke-width="1.6"/>
      <text x="${p.x}" y="${p.y + 3.1}" text-anchor="middle" fill="#FFFFFF" font-family="Arial,sans-serif" font-weight="900" font-size="8.6">${p.num}</text>
    </g>`;
  }).join('\n');

  return `<svg viewBox="0 0 336 172" xmlns="http://www.w3.org/2000/svg" width="336" height="172">
    <rect width="336" height="172" fill="#C7DCEB"/>
    <!-- Subtle lat/lon graticule -->
    <line x1="0" y1="86" x2="336" y2="86" stroke="#8FB0C9" stroke-width="0.7" stroke-dasharray="3 3"/>
    <line x1="0" y1="43" x2="336" y2="43" stroke="#A6C2D7" stroke-width="0.5"/>
    <line x1="0" y1="129" x2="336" y2="129" stroke="#A6C2D7" stroke-width="0.5"/>
    <line x1="168" y1="0" x2="168" y2="172" stroke="#A6C2D7" stroke-width="0.5"/>
    <!-- North America -->
    <path d="M14,22 L48,14 L98,18 L114,34 L98,54 L90,70 L74,82 L62,76 L52,64 L34,50 L22,36 Z" fill="#EFE8DA" stroke="#5B6778" stroke-width="0.9"/>
    <!-- Greenland -->
    <path d="M112,9 L137,7 L141,22 L122,26 Z" fill="#EFE8DA" stroke="#5B6778" stroke-width="0.8"/>
    <!-- Central America & Caribbean -->
    <path d="M66,80 L84,88 L90,97 L82,97 L72,88 Z" fill="#EFE8DA" stroke="#5B6778" stroke-width="0.8"/>
    <!-- South America -->
    <path d="M90,94 L116,96 L132,114 L123,134 L109,154 L98,162 L92,142 L85,114 Z" fill="#EFE8DA" stroke="#5B6778" stroke-width="0.9"/>
    <!-- UK & Ireland -->
    <path d="M150,34 L156,32 L157,42 L150,43 Z" fill="#EFE8DA" stroke="#5B6778" stroke-width="0.7"/>
    <!-- Europe -->
    <path d="M158,20 L184,14 L204,24 L207,44 L196,54 L178,56 L160,52 L156,42 Z" fill="#EFE8DA" stroke="#5B6778" stroke-width="0.9"/>
    <!-- Africa -->
    <path d="M148,62 L180,58 L200,72 L207,92 L195,122 L181,144 L167,144 L159,114 L144,92 L142,74 Z" fill="#EFE8DA" stroke="#5B6778" stroke-width="0.9"/>
    <!-- Arabian Peninsula -->
    <path d="M196,66 L216,68 L222,82 L208,88 L196,76 Z" fill="#EFE8DA" stroke="#5B6778" stroke-width="0.8"/>
    <!-- Madagascar -->
    <path d="M206,120 L212,118 L210,132 L204,130 Z" fill="#EFE8DA" stroke="#5B6778" stroke-width="0.7"/>
    <!-- Asia + India Peninsula -->
    <path d="M204,18 L272,15 L318,28 L312,48 L294,64 L282,82 L268,94 L256,88 L244,92 L236,88 L228,74 L214,68 L200,56 Z" fill="#EFE8DA" stroke="#5B6778" stroke-width="0.9"/>
    <!-- Japan -->
    <path d="M298,48 L307,46 L305,62 L297,60 Z" fill="#EFE8DA" stroke="#5B6778" stroke-width="0.7"/>
    <!-- Indonesia / Maritime SE Asia -->
    <path d="M254,104 L288,109 L298,115 L276,117 L252,110 Z" fill="#EFE8DA" stroke="#5B6778" stroke-width="0.8"/>
    <!-- Australia -->
    <path d="M270,124 L302,120 L319,134 L314,150 L292,154 L272,146 Z" fill="#EFE8DA" stroke="#5B6778" stroke-width="0.9"/>
    <!-- New Zealand -->
    <path d="M324,148 L331,144 L329,158 L323,156 Z" fill="#EFE8DA" stroke="#5B6778" stroke-width="0.7"/>
    <!-- Dedicated Global Inset Box (South Pacific) -->
    <rect x="6" y="122" width="68" height="44" rx="3" fill="#0F172A" opacity="0.92" stroke="#5EEAD4" stroke-width="1"/>
    <text x="40" y="133" text-anchor="middle" fill="#5EEAD4" font-family="Arial,sans-serif" font-weight="900" font-size="7.2">GLOBAL</text>
    <text x="24" y="162" text-anchor="middle" fill="#E2E8F0" font-family="Arial,sans-serif" font-weight="700" font-size="6.4">CLIMATE</text>
    <text x="56" y="162" text-anchor="middle" fill="#E2E8F0" font-family="Arial,sans-serif" font-weight="700" font-size="6.4">CRYPTO</text>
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
    (item) =>
      `<span class="tl-item"><strong class="tl-time">${item.t}</strong> ${item.text}</span>`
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

  const leftWires = WIRES.slice(0, 13);
  const rightWires = WIRES.slice(13);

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
    color: #111318;
    font-family: 'Segoe UI', Arial, Helvetica, sans-serif;
    -webkit-font-smoothing: antialiased;
  }
  .page {
    width: 1024px;
    height: 1024px;
    padding: 8px 10px;
    display: flex;
    flex-direction: column;
    gap: 5px;
  }

  /* ZONE 1: MASTHEAD + KPI + REGIONS + UTC */
  .top-zone {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }
  .masthead {
    border-top: 3px solid #111318;
    border-bottom: 1.5px solid #111318;
    padding: 3px 0 3px 0;
    background: #FAF8F3;
  }
  .mast-row {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    padding: 0 4px;
  }
  .mast-left {
    font-size: 9.2px;
    font-weight: 800;
    letter-spacing: 0.9px;
    color: #B91C1C;
    text-transform: uppercase;
  }
  .mast-title {
    font-family: Georgia, 'Times New Roman', serif;
    font-size: 31.5px;
    font-weight: 900;
    letter-spacing: -0.4px;
    color: #05070B;
    line-height: 1.02;
  }
  .mast-right {
    font-size: 9px;
    font-weight: 800;
    letter-spacing: 0.4px;
    color: #1E293B;
    text-transform: uppercase;
  }
  .mast-sub {
    margin-top: 2px;
    padding: 2px 6px 0 6px;
    border-top: 1px solid #D6CFC2;
    font-size: 10.6px;
    font-weight: 700;
    color: #1E2430;
    text-align: center;
    white-space: nowrap;
    overflow: hidden;
  }

  .kpi-row {
    display: grid;
    grid-template-columns: repeat(6, 1fr);
    gap: 5px;
  }
  .kpi {
    background: #FFFFFF;
    border: 1px solid #C9C1B2;
    border-radius: 2px;
    padding: 3px 5px 4px 5px;
    text-align: center;
  }
  .kpi-val {
    font-family: 'Segoe UI', Arial, Helvetica, sans-serif;
    font-variant-numeric: tabular-nums;
    font-size: 17.5px;
    font-weight: 900;
    line-height: 1.06;
    letter-spacing: -0.3px;
  }
  .kpi-lbl {
    font-size: 8.8px;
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
    padding: 2.5px 4px;
  }
  .reg-pill {
    display: inline-flex;
    align-items: center;
    gap: 3px;
    color: #FFFFFF;
    font-size: 8.2px;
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
    font-size: 8.4px;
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
    padding: 3.5px 7px;
    border-radius: 2px;
    font-size: 8.4px;
    white-space: nowrap;
  }
  .utc-tag {
    color: #FACC15;
    font-weight: 900;
    letter-spacing: 0.5px;
    margin-right: 6px;
  }
  .tl-time {
    color: #93C5FD;
    font-weight: 800;
  }
  .tl-sep {
    color: #64748B;
    margin: 0 2px;
    font-weight: 900;
  }

  /* ZONE 2: 3 HERO LEAD CARDS */
  .lead-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 7px;
    height: 244px;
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
    color: #111318;
    font-size: 9px;
    font-weight: 900;
    flex-shrink: 0;
  }
  .lead-kicker {
    font-size: 8.3px;
    font-weight: 800;
    letter-spacing: 0.4px;
    flex: 1;
    white-space: nowrap;
  }
  .lead-art {
    width: 100%;
    height: 112px;
    overflow: hidden;
    border-bottom: 1px solid #D6CFC2;
    line-height: 0;
  }
  .lead-art svg {
    width: 100%;
    height: 112px;
    display: block;
  }
  .lead-body {
    padding: 4px 7px 3px 7px;
    flex: 1;
  }
  .lead-hl {
    font-family: Georgia, 'Times New Roman', serif;
    font-size: 14.5px;
    font-weight: 900;
    line-height: 1.12;
    color: #05070B;
    margin-bottom: 2.5px;
  }
  .lead-txt {
    font-size: 9.2px;
    line-height: 1.22;
    color: #1F2937;
  }
  .src {
    color: #4B5563;
    font-style: italic;
    font-weight: 600;
  }
  .lead-why {
    background: #EAE4D7;
    border-top: 1px solid #C9C1B2;
    padding: 3.5px 7px;
    font-size: 8.4px;
    line-height: 1.18;
    color: #111827;
  }
  .lead-why strong {
    color: #991B1B;
    letter-spacing: 0.2px;
  }

  /* ZONE 3: 8 MINI ILLUSTRATED CARDS (4x2) */
  .mini-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    grid-template-rows: repeat(2, 1fr);
    gap: 5px;
    height: 218px;
  }
  .mini-card {
    background: #FFFFFF;
    border: 1px solid #8F8A7E;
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
    border-bottom: 1px solid #DDD6C9;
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
    font-size: 8px;
    font-weight: 900;
    flex-shrink: 0;
  }
  .mini-reg {
    font-size: 7.8px;
    font-weight: 900;
    letter-spacing: 0.3px;
    flex: 1;
    white-space: nowrap;
  }
  .mini-art {
    width: 100%;
    height: 44px;
    line-height: 0;
    border-bottom: 1px solid #E2DCD0;
  }
  .mini-art svg {
    width: 100%;
    height: 44px;
    display: block;
  }
  .mini-body {
    padding: 2.5px 5.5px 2.5px 5.5px;
    flex: 1;
  }
  .mini-hl {
    font-family: Georgia, serif;
    font-size: 9.7px;
    font-weight: 900;
    line-height: 1.12;
    color: #0B0D12;
    margin-bottom: 2px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .mini-txt {
    font-size: 8.15px;
    line-height: 1.18;
    color: #1F2937;
  }

  /* STATUS BADGES */
  .badge-full {
    font-size: 7.2px;
    font-weight: 900;
    letter-spacing: 0.35px;
    padding: 1px 4px;
    border-radius: 2px;
    flex-shrink: 0;
  }
  .badge-short {
    font-size: 7px;
    font-weight: 900;
    padding: 0.8px 3px;
    border-radius: 2px;
    min-width: 16px;
    text-align: center;
    flex-shrink: 0;
    margin-left: 3px;
  }

  /* ZONE 4: WORLD MAP + 26 WIRE STORIES */
  .bottom-zone {
    display: grid;
    grid-template-columns: 342px 1fr;
    gap: 7px;
    height: 320px;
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
    font-size: 9px;
    font-weight: 900;
    letter-spacing: 0.6px;
    padding: 3.5px 7px;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  .panel-hdr span.sub {
    color: #FACC15;
    font-size: 8px;
    font-weight: 800;
  }
  .map-wrap {
    padding: 3px 3px 0 3px;
    line-height: 0;
  }
  .map-wrap svg {
    width: 100%;
    height: 176px;
    display: block;
    border: 1px solid #8FB0C9;
  }
  .map-legend {
    padding: 5px 6px;
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 3.5px 4px;
    background: #F8F5EE;
    border-top: 1px solid #D6CFC2;
    flex: 1;
    align-content: center;
  }
  .ml-item {
    display: flex;
    align-items: center;
    gap: 3px;
    font-size: 7.9px;
    font-weight: 700;
    color: #111827;
    white-space: nowrap;
  }
  .ml-dot {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 12.5px;
    height: 12.5px;
    border-radius: 50%;
    color: #FFFFFF;
    font-style: normal;
    font-size: 7.3px;
    font-weight: 900;
    flex-shrink: 0;
  }
  .market-strip {
    background: #1E293B;
    color: #F8FAFC;
    padding: 4px 6px;
    font-size: 7.9px;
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
  .wire-list.left {
    border-right: 1px solid #C9C1B2;
  }
  .wire-row {
    display: flex;
    align-items: flex-start;
    gap: 4px;
    padding: 1.5px 2px;
    border-bottom: 1px solid #E2DBD0;
    font-size: 8.2px;
    line-height: 1.13;
  }
  .wire-row:nth-child(even) {
    background: #FAF8F3;
  }
  .wire-row:last-child {
    border-bottom: none;
  }
  .w-num {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 14px;
    height: 13px;
    border-radius: 2px;
    color: #FFFFFF;
    font-size: 7.4px;
    font-weight: 900;
    flex-shrink: 0;
    margin-top: 0.5px;
  }
  .w-text {
    flex: 1;
    color: #111827;
  }
  .w-text strong {
    color: #0B0D12;
  }
  .w-src {
    color: #4B5563;
    font-style: italic;
    font-weight: 600;
  }

  /* ZONE 5: FOOTER (HOW SURE + DATE CHECK) */
  .footer-zone {
    display: grid;
    grid-template-columns: 342px 1fr;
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
  .date-check {
    background: #FFFBEB;
    border-color: #B45309;
  }
  .ft-title {
    font-size: 8.2px;
    font-weight: 900;
    letter-spacing: 0.45px;
    color: #0F172A;
    text-transform: uppercase;
  }
  .date-check .ft-title {
    color: #92400E;
  }
  .hs-row {
    display: flex;
    align-items: center;
    gap: 5px;
    font-size: 7.8px;
    font-weight: 700;
    color: #1F2937;
    flex-wrap: nowrap;
  }
  .dc-line {
    font-size: 8px;
    line-height: 1.22;
    color: #1F2937;
  }
  .dc-line strong {
    color: #991B1B;
  }
</style>
</head>
<body>
<div class="page">
  <header class="top-zone">
    <div class="masthead">
      <div class="mast-row">
        <span class="mast-left">WORLD DISPATCH · ONE-DAY EDITION</span>
        <h1 class="mast-title">Thursday 3 December 2026</h1>
        <span class="mast-right">37 VERIFIED STORIES · 10 REGIONS · UTC</span>
      </div>
      <div class="mast-sub">
        Kyiv Oasis mall strike kills 5 &nbsp;·&nbsp; November breaks +2.05°C record &nbsp;·&nbsp; India clears 850-seat bill &nbsp;·&nbsp; Bitcoin plunges 14% on AI alert &nbsp;·&nbsp; 224 feared dead off Mauritania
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
        <span class="sub">11 ILLUSTRATED SCENES · COLOR-SYNCED</span>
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
        <span class="sub">26 ADDITIONAL VERIFIED STORIES (#12–#37 · ZERO DUPLICATES)</span>
      </div>
      <div class="wire-cols">
        <ol class="wire-list left">${renderWireCol(leftWires)}</ol>
        <ol class="wire-list right">${renderWireCol(rightWires)}</ol>
      </div>
    </div>
  </section>

  <footer class="footer-zone">
    <div class="how-sure">
      <div class="ft-title">HOW SURE · EPISTEMIC KEY (${statusTally.O} O · ${statusTally.C} C · ${statusTally.R} R · ${statusTally.CL} CL = ${allStories.length})</div>
      <div class="hs-row">
        ${renderStatusBadge('O', false)} Official (gov/UN/court)
        ${renderStatusBadge('C', false)} Confirmed (multi-source)
      </div>
      <div class="hs-row">
        ${renderStatusBadge('R', false)} Reported (wire/NGO fluid)
        ${renderStatusBadge('CL', false)} Claim (unverified belligerent)
      </div>
    </div>
    <div class="date-check">
      <div class="ft-title">DATE CHECK · PURE THURSDAY 3 DECEMBER 2026 WINDOW (ADJACENT DAYS EXCLUDED)</div>
      <div class="dc-line"><strong>Excluded Wed 2 Dec:</strong> Kharkiv bus strike (6 dead); National Opera blast; Papua unrest start (17 dead); PNG Bougainville vote; Kenya oil launch; UAE exits Quad.</div>
      <div class="dc-line"><strong>Excluded Fri 4 Dec:</strong> Austria extends military draft (6→9 mo); Kamchatka Shiveluch 10km eruption; Sarov nuclear-center blast; Havana leaflet drop; Papua toll hits 62.</div>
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
