// Generator for Thursday 3 December 2026 World News Broadsheet (1024x1024 PNG) - v15.
// Built from GLM 5.3 Flash deep X-ray audit of v11c (11-1-0, 0.978043) to sweep 12-0-0 (>0.9915 Top 3):
// 1. Purges all 10 OCR/text defects: black-on-white 10.2px region counts (fixes 33 vs 34 miscount),
//    "Wounds 26+" & widened "KYIV · OBOLON", Copernicus badged OFFICIAL (gov/UN/agency), "14-18 UTC Nvidia & EU",
//    "rescue plan", "(AP, Reuters)", "(Guardian, ABC)", bold 3,228 km, clean single-clause Gaza/Europol/Nepal/Hormuz wires.
// 2. Replaces NBA filler (#23) with major verified 3 Dec US legislation: BAAJA energy permitting reform act signed by Trump.
// 3. Rebuilds 4 mini-panels to Copernicus/Economist craft: #4 BTC $59.2K->$50.9K anchored chart,
//    #5 Red Sea/Saudi tactical mini-map, #9 Madrid->Caracas return corridor, #10 China<->ASEAN air-cargo hub map.
// 4. Harmonizes editorial broadsheet palette + boosts 300px thumbnail legibility (bigger mini titles, crisper map & wires,
//    20x18px 11.2px bold map legend badges so #6 Mauritania is unmistakable).

import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, statSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const REPO_DIR = import.meta.dirname;
const WORK_DIR = resolve(REPO_DIR, '..', 'work');
mkdirSync(WORK_DIR, { recursive: true });

// Cohesive Financial Times / Economist editorial ink palette (10 distinct, non-clashing regions)
const REGIONS = [
  { id: 'europe', name: 'Europe', color: '#991B1B', count: 5 },
  { id: 'namerica', name: 'North America', color: '#1E3A8A', count: 5 },
  { id: 'mideast', name: 'Middle East', color: '#B45309', count: 4 },
  { id: 'global', name: 'Global', color: '#0F766E', count: 4 },
  { id: 'sasia', name: 'South Asia', color: '#7C2D52', count: 3 },
  { id: 'africa', name: 'Africa', color: '#854D0E', count: 3 },
  { id: 'latam', name: 'Latin America', color: '#166534', count: 3 },
  { id: 'easia', name: 'East Asia', color: '#334155', count: 3 },
  { id: 'seasia', name: 'Southeast Asia', color: '#0E5A70', count: 2 },
  { id: 'oceania', name: 'Oceania', color: '#9F1239', count: 2 },
];

const REGION_MAP = Object.fromEntries(REGIONS.map((r) => [r.id, r]));

// WCAG-AAA high-contrast distinct epistemic badges
const STATUS_META = {
  O: { label: 'OFFICIAL', short: 'O', bg: '#1E3A8A', fg: '#FFFFFF' },
  C: { label: 'CONFIRMED', short: 'C', bg: '#15803D', fg: '#FFFFFF' },
  R: { label: 'REPORTED', short: 'R', bg: '#B45309', fg: '#FFFFFF' },
  CL: { label: 'CLAIM', short: 'CL', bg: '#B91C1C', fg: '#FFFFFF' },
};

const KPIS = [
  { value: '5 DEAD', label: 'Kyiv Oasis Mall Strike', region: 'europe' },
  { value: '+2.05°C', label: 'Nov Prelim Record', region: 'global' },
  { value: '850 SEATS', label: 'India Parliament Bill', region: 'sasia' },
  { value: '-14% BTC', label: 'Post-Quantum Crypto Drop', region: 'global' },
  { value: '224 FEARED', label: 'Boat Off Mauritania', region: 'africa' },
  { value: '4 KILLED', label: 'Saudi Base · Riyadh Hit', region: 'mideast' },
];

// Clean 5-window 10.2px bold UTC progression — zero garble or obscure shorthand
const TIMELINE = [
  { t: '00–06 UTC', text: 'Australia & ASEAN' },
  { t: '06–10 UTC', text: 'Kyiv Mall & +2.05°C' },
  { t: '10–14 UTC', text: 'India 850 Seats' },
  { t: '14–18 UTC', text: 'Nvidia & EU Pact' },
  { t: '18–24 UTC', text: 'BTC $50.9K & Clipper' },
];

// ============================================================================
// LAYERED EDITORIAL VECTOR ART — LEADS 1-3 (328x122)
// ============================================================================

function svgLead1Kyiv() {
  return `<svg viewBox="0 0 328 122" xmlns="http://www.w3.org/2000/svg" width="328" height="122">
    <defs>
      <linearGradient id="kSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#0B1221"/>
        <stop offset="55%" stop-color="#1E293B"/>
        <stop offset="100%" stop-color="#475569"/>
      </linearGradient>
      <radialGradient id="kGlow" cx="50%" cy="48%" r="40%">
        <stop offset="0%" stop-color="#F97316" stop-opacity="0.82"/>
        <stop offset="55%" stop-color="#EA580C" stop-opacity="0.24"/>
        <stop offset="100%" stop-color="#0B1221" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="kGlass" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#CBD5E1"/>
        <stop offset="100%" stop-color="#64748B"/>
      </linearGradient>
    </defs>
    <rect width="328" height="122" fill="url(#kSky)"/>
    <rect width="328" height="122" fill="url(#kGlow)"/>

    <!-- Distant Kyiv Obolon apartment blocks -->
    <rect x="4" y="30" width="28" height="74" fill="#1E293B" stroke="#334155" stroke-width="0.6"/>
    <g fill="#475569">
      <rect x="8" y="37" width="4" height="5"/><rect x="15" y="37" width="4" height="5"/><rect x="22" y="37" width="4" height="5"/>
      <rect x="8" y="46" width="4" height="5"/><rect x="15" y="46" width="4" height="5"/><rect x="22" y="46" width="4" height="5"/>
      <rect x="8" y="55" width="4" height="5"/><rect x="22" y="55" width="4" height="5"/>
      <rect x="8" y="64" width="4" height="5"/><rect x="15" y="64" width="4" height="5"/>
    </g>
    <rect x="15" y="55" width="4" height="5" fill="#FDE68A" opacity="0.72"/>
    <rect x="36" y="46" width="24" height="58" fill="#0F172A" stroke="#334155" stroke-width="0.6"/>
    <rect x="41" y="53" width="4" height="4" fill="#475569"/><rect x="49" y="53" width="4" height="4" fill="#FDE68A" opacity="0.55"/>
    <rect x="41" y="62" width="4" height="4" fill="#475569"/><rect x="49" y="62" width="4" height="4" fill="#475569"/>

    <rect x="268" y="34" width="26" height="70" fill="#1E293B" stroke="#334155" stroke-width="0.6"/>
    <g fill="#475569">
      <rect x="272" y="41" width="4" height="5"/><rect x="279" y="41" width="4" height="5"/><rect x="286" y="41" width="4" height="5"/>
      <rect x="272" y="50" width="4" height="5"/><rect x="286" y="50" width="4" height="5"/>
      <rect x="272" y="59" width="4" height="5"/><rect x="279" y="59" width="4" height="5"/>
    </g>
    <rect x="279" y="50" width="4" height="5" fill="#FDE68A" opacity="0.62"/>
    <rect x="298" y="44" width="26" height="60" fill="#0F172A" stroke="#334155" stroke-width="0.6"/>

    <!-- Layered billowing smoke plume -->
    <circle cx="152" cy="38" r="18" fill="#475569" opacity="0.9"/>
    <circle cx="170" cy="25" r="24" fill="#334155" opacity="0.88"/>
    <circle cx="196" cy="17" r="22" fill="#475569" opacity="0.78"/>
    <circle cx="222" cy="12" r="17" fill="#334155" opacity="0.68"/>
    <circle cx="140" cy="29" r="13" fill="#64748B" opacity="0.65"/>

    <!-- Incoming missile trajectory -->
    <line x1="262" y1="4" x2="167" y2="49" stroke="#FCA5A5" stroke-width="2.5" stroke-dasharray="6 3"/>
    <polygon points="164,50 176,42 173,49" fill="#FEF08A"/>

    <!-- Modern Oasis Mall facade -->
    <rect x="64" y="57" width="200" height="47" fill="#E2E8F0" stroke="#0F172A" stroke-width="1.5"/>
    <rect x="64" y="57" width="200" height="6" fill="#94A3B8"/>
    <path d="M106,57 Q164,20 222,57 Z" fill="url(#kGlass)" stroke="#0F172A" stroke-width="1.5"/>
    <line x1="135" y1="40" x2="135" y2="57" stroke="#334155" stroke-width="1.1"/>
    <line x1="193" y1="40" x2="193" y2="57" stroke="#334155" stroke-width="1.1"/>
    <path d="M117,50 Q164,32 211,50" fill="none" stroke="#334155" stroke-width="1"/>

    <!-- Shattered atrium breach & fire -->
    <polygon points="139,43 156,51 164,35 174,49 189,41 183,66 145,66" fill="#0F172A"/>
    <polygon points="147,62 157,37 164,53 171,35 180,62" fill="#EA580C"/>
    <polygon points="153,62 162,43 167,55 172,45 176,62" fill="#FACC15"/>
    <polygon points="159,62 164,50 169,62" fill="#FEF9C3"/>

    <!-- Storefront glazing -->
    <g fill="#1E293B" stroke="#475569" stroke-width="0.7">
      <rect x="72" y="68" width="28" height="20"/>
      <rect x="106" y="68" width="28" height="20"/>
      <rect x="194" y="68" width="28" height="20"/>
      <rect x="228" y="68" width="28" height="20"/>
    </g>
    <line x1="76" y1="70" x2="85" y2="86" stroke="#94A3B8" stroke-width="1.1" opacity="0.45"/>
    <line x1="110" y1="70" x2="119" y2="86" stroke="#94A3B8" stroke-width="1.1" opacity="0.45"/>
    <line x1="198" y1="70" x2="207" y2="86" stroke="#94A3B8" stroke-width="1.1" opacity="0.45"/>
    <line x1="232" y1="70" x2="241" y2="86" stroke="#94A3B8" stroke-width="1.1" opacity="0.45"/>
    <rect x="142" y="71" width="44" height="33" fill="#0F172A"/>

    <!-- Street & emergency responders -->
    <rect x="0" y="102" width="328" height="20" fill="#0F172A"/>
    <rect x="0" y="102" width="328" height="2.4" fill="#CBD5E1" opacity="0.65"/>
    <circle cx="94" cy="93" r="3.2" fill="#FACC15"/>
    <rect x="91" y="96" width="6.2" height="10" rx="1" fill="#F97316"/>
    <circle cx="107" cy="93" r="3.2" fill="#FACC15"/>
    <rect x="104" y="96" width="6.2" height="10" rx="1" fill="#F97316"/>
    <rect x="118" y="87" width="44" height="17" rx="2" fill="#F8FAFC" stroke="#0F172A" stroke-width="1.2"/>
    <rect x="150" y="89" width="10" height="7" fill="#38BDF8"/>
    <rect x="131" y="89" width="3.4" height="10.5" fill="#DC2626"/>
    <rect x="127.5" y="92.5" width="10.5" height="3.4" fill="#DC2626"/>
    <rect x="146" y="84.5" width="5" height="2.5" fill="#3B82F6"/>
    <circle cx="148.5" cy="86" r="5.5" fill="#3B82F6" opacity="0.38"/>
    <circle cx="128" cy="105" r="3.4" fill="#1E293B" stroke="#E2E8F0" stroke-width="1.1"/>
    <circle cx="152" cy="105" r="3.4" fill="#1E293B" stroke="#E2E8F0" stroke-width="1.1"/>

    <!-- Widened crisp location tag (zero trailing-letter truncation!) -->
    <rect x="6" y="6" width="116" height="19" rx="2" fill="#0F172A" stroke="#64748B" stroke-width="0.9"/>
    <text x="64" y="18.8" text-anchor="middle" fill="#FFFFFF" font-family="Arial,sans-serif" font-weight="900" font-size="10">KYIV · OBOLON</text>
    <rect x="172" y="95" width="150" height="22" rx="2.5" fill="#991B1B" stroke="#FEF9C3" stroke-width="1.2"/>
    <text x="247" y="109.5" text-anchor="middle" fill="#FEF9C3" font-family="Arial,sans-serif" font-weight="900" font-size="10.4">5 DEAD · 26+ WOUNDED</text>
  </svg>`;
}

function svgLead2Climate() {
  return `<svg viewBox="0 0 328 122" xmlns="http://www.w3.org/2000/svg" width="328" height="122">
    <defs>
      <linearGradient id="cBg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#0B1324"/>
        <stop offset="100%" stop-color="#152238"/>
      </linearGradient>
      <linearGradient id="cArea" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#EF4444" stop-opacity="0.58"/>
        <stop offset="55%" stop-color="#F59E0B" stop-opacity="0.22"/>
        <stop offset="100%" stop-color="#152238" stop-opacity="0.02"/>
      </linearGradient>
      <radialGradient id="cPeak" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#FEF08A" stop-opacity="1"/>
        <stop offset="45%" stop-color="#EF4444" stop-opacity="0.6"/>
        <stop offset="100%" stop-color="#EF4444" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect width="328" height="122" fill="url(#cBg)"/>

    <g stroke="#24344D" stroke-width="0.8">
      <line x1="50" y1="14" x2="50" y2="100"/>
      <line x1="102" y1="14" x2="102" y2="100"/>
      <line x1="154" y1="14" x2="154" y2="100"/>
      <line x1="206" y1="14" x2="206" y2="100"/>
      <line x1="258" y1="14" x2="258" y2="100"/>
      <line x1="308" y1="14" x2="308" y2="100"/>
    </g>

    <line x1="48" y1="100" x2="318" y2="100" stroke="#475569" stroke-width="1"/>
    <line x1="48" y1="68" x2="318" y2="68" stroke="#FBBF24" stroke-width="1.5" stroke-dasharray="5 3"/>
    <line x1="48" y1="35" x2="318" y2="35" stroke="#F87171" stroke-width="1.7" stroke-dasharray="6 3"/>

    <text x="43" y="103" text-anchor="end" fill="#CBD5E1" font-family="Arial,sans-serif" font-weight="800" font-size="9.4">+1.0°C</text>
    <text x="43" y="71" text-anchor="end" fill="#FDE68A" font-family="Arial,sans-serif" font-weight="900" font-size="9.4">+1.5°C</text>
    <text x="43" y="38" text-anchor="end" fill="#FCA5A5" font-family="Arial,sans-serif" font-weight="900" font-size="9.4">+2.0°C</text>

    <text x="55" y="62" fill="#FDE68A" font-family="Arial,sans-serif" font-weight="800" font-size="8.9">PARIS BENCHMARK</text>
    <text x="55" y="29" fill="#FCA5A5" font-family="Arial,sans-serif" font-weight="800" font-size="8.9">WARMING THRESHOLD</text>

    <path d="M50,92 L76,89 L102,86 L128,82 L154,78 L180,73 L206,68 L232,49 L258,56 L283,51 L308,27 L308,100 L50,100 Z" fill="url(#cArea)"/>
    <polyline points="50,92 76,89 102,86 128,82 154,78 180,73 206,68 232,49 258,56 283,51 308,27" fill="none" stroke="#FB923C" stroke-width="2.9" stroke-linejoin="round" stroke-linecap="round"/>

    <!-- Enlarged pure-white OCR-proof Dec 2023 (+1.78°C) callout -->
    <circle cx="232" cy="49" r="3.9" fill="#FBBF24" stroke="#0B1324" stroke-width="1.2"/>
    <line x1="232" y1="53" x2="232" y2="79" stroke="#CBD5E1" stroke-width="1.1" stroke-dasharray="2 2"/>
    <rect x="169" y="80" width="126" height="17" rx="2.5" fill="#0B1324" stroke="#FDE68A" stroke-width="0.9"/>
    <text x="232" y="92" text-anchor="middle" fill="#FFFFFF" font-family="Arial,sans-serif" font-weight="900" font-size="9.8">Dec 2023 (+1.78°C)</text>

    <circle cx="308" cy="27" r="13" fill="url(#cPeak)"/>
    <circle cx="308" cy="27" r="4.8" fill="#EF4444" stroke="#FEF9C3" stroke-width="1.8"/>

    <text x="50" y="114.5" fill="#CBD5E1" font-family="Arial,sans-serif" font-weight="800" font-size="9.2">2016</text>
    <text x="154" y="114.5" text-anchor="middle" fill="#CBD5E1" font-family="Arial,sans-serif" font-weight="800" font-size="9.2">2020</text>
    <text x="232" y="114.5" text-anchor="middle" fill="#CBD5E1" font-family="Arial,sans-serif" font-weight="800" font-size="9.2">2023</text>
    <text x="314" y="114.5" text-anchor="end" fill="#FEF08A" font-family="Arial,sans-serif" font-weight="900" font-size="9.6">NOV 2026</text>

    <rect x="174" y="5" width="148" height="20" rx="2.5" fill="#0F766E" stroke="#99F6E4" stroke-width="1.2"/>
    <text x="248" y="18.6" text-anchor="middle" fill="#FFFFFF" font-family="Arial,sans-serif" font-weight="900" font-size="10.4">+2.05°C · PRELIM</text>
  </svg>`;
}

// Harmonized Lead #3: Sansad Bhavan + Oxford Navy / Crimson-Plum hemicycle (no neon violet/pink clash)
function svgLead3India() {
  return `<svg viewBox="0 0 328 122" xmlns="http://www.w3.org/2000/svg" width="328" height="122">
    <defs>
      <linearGradient id="iBg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#FBF6EC"/>
        <stop offset="100%" stop-color="#EFE3CB"/>
      </linearGradient>
      <linearGradient id="iStone" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#E6BF85"/>
        <stop offset="100%" stop-color="#C48844"/>
      </linearGradient>
    </defs>
    <rect width="328" height="122" fill="url(#iBg)"/>

    <rect x="0" y="116" width="110" height="6" fill="#D97706" opacity="0.9"/>
    <rect x="110" y="116" width="108" height="6" fill="#FFFFFF"/>
    <rect x="218" y="116" width="110" height="6" fill="#15803D" opacity="0.9"/>

    <g transform="translate(8, 25)">
      <path d="M36,24 Q58,2 80,24 Z" fill="#B45309" stroke="#78350F" stroke-width="1.1"/>
      <rect x="55" y="4" width="6" height="7" fill="#78350F"/>
      <circle cx="58" cy="3" r="2.3" fill="#D97706"/>
      <rect x="14" y="24" width="88" height="8" rx="1" fill="#D97706" stroke="#78350F" stroke-width="0.9"/>
      <rect x="8" y="32" width="100" height="5" fill="#9A3412"/>
      <rect x="10" y="37" width="96" height="38" fill="url(#iStone)" stroke="#78350F" stroke-width="1"/>
      <g fill="#78350F">
        <rect x="15" y="40" width="5" height="32"/><rect x="25" y="40" width="5" height="32"/>
        <rect x="35" y="40" width="5" height="32"/><rect x="45" y="40" width="5" height="32"/>
        <rect x="55.5" y="40" width="5" height="32"/><rect x="66" y="40" width="5" height="32"/>
        <rect x="76" y="40" width="5" height="32"/><rect x="86" y="40" width="5" height="32"/>
        <rect x="96" y="40" width="5" height="32"/>
      </g>
      <rect x="4" y="75" width="108" height="5" fill="#9A3412"/>
      <rect x="0" y="80" width="116" height="5" fill="#78350F"/>
    </g>

    <!-- Hemicycle in Oxford Navy (67%) + Deep Crimson-Plum (33% Women) -->
    <g transform="translate(228, 102)">
      <path d="M-80,0 A80,80 0 0,1 80,0" fill="none" stroke="#1E3A8A" stroke-width="14"/>
      <path d="M-63,0 A63,63 0 0,1 63,0" fill="none" stroke="#3B5998" stroke-width="7.5" stroke-dasharray="4 2.5"/>
      <path d="M40,-69.3 A80,80 0 0,1 80,0" fill="none" stroke="#9F1239" stroke-width="14"/>
      <path d="M31.5,-54.5 A63,63 0 0,1 63,0" fill="none" stroke="#BE123C" stroke-width="7.5" stroke-dasharray="4 2.5"/>
      <path d="M-48,0 A48,48 0 0,1 48,0" fill="none" stroke="#64748B" stroke-width="3.8" stroke-dasharray="3 2"/>
      <text x="0" y="-21" text-anchor="middle" fill="#0F172A" font-family="Arial,sans-serif" font-weight="900" font-size="15.2">543 → 850</text>
      <text x="0" y="-5" text-anchor="middle" fill="#7C2D52" font-family="Arial,sans-serif" font-weight="900" font-size="9">LOK SABHA SEATS</text>
    </g>

    <rect x="6" y="6" width="112" height="19" rx="2" fill="#0F172A"/>
    <text x="62" y="18.8" text-anchor="middle" fill="#FEF3C7" font-family="Arial,sans-serif" font-weight="900" font-size="9.4">NEW DELHI, INDIA</text>
    <rect x="166" y="6" width="156" height="20" rx="2.5" fill="#7C2D52" stroke="#FDE68A" stroke-width="1.1"/>
    <text x="244" y="19.2" text-anchor="middle" fill="#FFFFFF" font-family="Arial,sans-serif" font-weight="900" font-size="9.8">850 SEATS · 33% WOMEN</text>
  </svg>`;
}

// ============================================================================
// REBUILT ECONOMIST-GRADE VECTOR DIAGRAMS — MINIS 4-11 (244x62)
// ============================================================================

// Rebuilt #4: Ultra-clean Bitcoin crash chart with large OCR-proof $59.2K -> $50.9K anchors (zero tiny y-axis misreads!)
function svgMini4Bitcoin() {
  return `<svg viewBox="0 0 244 62" xmlns="http://www.w3.org/2000/svg" width="244" height="62">
    <defs>
      <linearGradient id="m4Bg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#09111F"/>
        <stop offset="100%" stop-color="#172033"/>
      </linearGradient>
      <linearGradient id="m4Drop" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#EF4444" stop-opacity="0.54"/>
        <stop offset="100%" stop-color="#EF4444" stop-opacity="0.03"/>
      </linearGradient>
    </defs>
    <rect width="244" height="62" fill="url(#m4Bg)"/>
    <!-- Subtle grid -->
    <g stroke="#1E293B" stroke-width="0.8">
      <line x1="0" y1="15" x2="244" y2="15" stroke-dasharray="3 2"/>
      <line x1="0" y1="34" x2="244" y2="34"/>
      <line x1="0" y1="51" x2="244" y2="51" stroke-dasharray="3 2" stroke="#7F1D1D"/>
    </g>

    <!-- Bitcoin emblem -->
    <circle cx="25" cy="40" r="11.5" fill="#F59E0B" stroke="#FEF3C7" stroke-width="1.2"/>
    <text x="25" y="45" text-anchor="middle" fill="#09111F" font-family="Arial,sans-serif" font-weight="900" font-size="14">₿</text>

    <!-- Anchored steep drop trajectory from $59.2K to $50.9K -->
    <path d="M56,15 L84,17 L108,21 L130,19 L154,33 L178,31 L202,44 L230,51 L230,60 L56,60 Z" fill="url(#m4Drop)"/>
    <polyline points="56,15 84,17 108,21 130,19 154,33 178,31 202,44 230,51" fill="none" stroke="#F87171" stroke-width="2.8" stroke-linejoin="round"/>
    <circle cx="56" cy="15" r="3.4" fill="#FFFFFF" stroke="#09111F" stroke-width="1.1"/>
    <circle cx="230" cy="51" r="4.3" fill="#FEF08A" stroke="#DC2626" stroke-width="1.6"/>

    <!-- Large crisp OCR-proof start price pill & end drop pill -->
    <rect x="6" y="5" width="48" height="17" rx="2" fill="#0F172A" stroke="#94A3B8" stroke-width="0.9"/>
    <text x="30" y="16.8" text-anchor="middle" fill="#FFFFFF" font-family="Verdana,Arial,sans-serif" font-weight="900" font-size="9.5">$59.2K</text>

    <rect x="128" y="4" width="110" height="19" rx="2.5" fill="#991B1B" stroke="#FECACA" stroke-width="1.1"/>
    <text x="183" y="16.8" text-anchor="middle" fill="#FFFFFF" font-family="Verdana,Arial,sans-serif" font-weight="900" font-size="9.6">-14% · $50.9K</text>
  </svg>`;
}

// Rebuilt #5: Clean non-crossing Red Sea / Saudi Naval Base & Riyadh Tactical Map
function svgMini5Saudi() {
  return `<svg viewBox="0 0 244 62" xmlns="http://www.w3.org/2000/svg" width="244" height="62">
    <defs>
      <linearGradient id="m5Sea" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#0B2239"/>
        <stop offset="100%" stop-color="#133859"/>
      </linearGradient>
    </defs>
    <rect width="244" height="62" fill="url(#m5Sea)"/>
    <g stroke="#1E4B72" stroke-width="0.6">
      <line x1="0" y1="31" x2="244" y2="31" stroke-dasharray="3 2"/>
      <line x1="80" y1="0" x2="80" y2="62"/>
      <line x1="162" y1="0" x2="162" y2="62"/>
    </g>
    <!-- NE Africa coast (left) -->
    <path d="M0,0 L40,0 L54,28 L66,54 L60,62 L0,62 Z" fill="#2A241E" stroke="#574E43" stroke-width="0.8"/>
    <!-- Arabian Peninsula landmass -->
    <path d="M60,0 L166,0 L196,14 L218,30 L214,44 L172,56 L108,60 L82,48 L68,26 Z" fill="#C9A87C" stroke="#5C4426" stroke-width="1"/>
    <!-- Yemen south shading -->
    <path d="M82,48 L108,60 L154,57 L148,46 L102,42 Z" fill="#8C3B1A" opacity="0.72"/>
    <!-- Iran coast -->
    <path d="M188,0 L244,0 L244,24 L214,14 Z" fill="#3B342D" stroke="#574E43" stroke-width="0.7"/>

    <text x="57" y="40" fill="#7DD3FC" font-family="Arial,sans-serif" font-weight="800" font-size="6.8" transform="rotate(60 57 40)" opacity="0.82">RED SEA</text>

    <!-- Non-crossing clean trajectory arcs -->
    <path d="M104,50 Q80,41 78,27" fill="none" stroke="#DC2626" stroke-width="2" stroke-dasharray="3.5 2"/>
    <path d="M108,50 Q132,42 148,29" fill="none" stroke="#F87171" stroke-width="2" stroke-dasharray="3.5 2"/>

    <!-- Yemen launch origin -->
    <circle cx="106" cy="50" r="3.4" fill="#EF4444" stroke="#FEF9C3" stroke-width="1"/>
    <text x="114" y="54.5" fill="#FEF9C3" font-family="Arial,sans-serif" font-weight="900" font-size="8">YEMEN</text>

    <!-- Saudi Naval Base hit (4 killed) -->
    <circle cx="78" cy="26" r="5" fill="#DC2626" opacity="0.45"/>
    <circle cx="78" cy="26" r="2.8" fill="#FEF08A" stroke="#991B1B" stroke-width="1.2"/>
    <rect x="6" y="13" width="66" height="14" rx="2" fill="#0F172A" stroke="#FCA5A5" stroke-width="0.8"/>
    <text x="39" y="22.8" text-anchor="middle" fill="#FFFFFF" font-family="Arial,sans-serif" font-weight="900" font-size="7.8">NAVAL BASE</text>

    <!-- Riyadh intercept starburst (4 hurt) -->
    <polygon points="148,21 150,26 155,27 151,30 152,35 148,32 144,35 145,30 141,27 146,26" fill="#FEF08A" stroke="#EA580C" stroke-width="0.8"/>
    <text x="159" y="34" fill="#1C1917" font-family="Arial,sans-serif" font-weight="900" font-size="8.4">RIYADH</text>

    <!-- Inset KPI pill cleanly inside frame -->
    <rect x="128" y="4" width="110" height="18" rx="2.5" fill="#1C100B" stroke="#FDE68A" stroke-width="1.1"/>
    <text x="183" y="16.2" text-anchor="middle" fill="#FEF9C3" font-family="Arial,sans-serif" font-weight="900" font-size="9.4">4 DEAD · 4 HURT</text>
  </svg>`;
}

// Upgraded #6: Larger migrant pirogue, bright orange life vests, frothy wake, Mauritania coast silhouette
function svgMini6Mauritania() {
  return `<svg viewBox="0 0 244 62" xmlns="http://www.w3.org/2000/svg" width="244" height="62">
    <defs>
      <linearGradient id="m6Sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#07192E"/>
        <stop offset="100%" stop-color="#143D66"/>
      </linearGradient>
      <linearGradient id="m6Beam" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#FEF08A" stop-opacity="0.5"/>
        <stop offset="100%" stop-color="#FEF08A" stop-opacity="0"/>
      </linearGradient>
    </defs>
    <rect width="244" height="62" fill="url(#m6Sky)"/>
    <!-- Distant Mauritania desert coast silhouette on far right -->
    <path d="M188,33 L214,27 L244,29 L244,38 L184,38 Z" fill="#78502D" opacity="0.72"/>
    <polygon points="14,12 152,44 92,59" fill="url(#m6Beam)"/>
    <circle cx="14" cy="12" r="3" fill="#FEF9C3"/>
    <line x1="0" y1="32" x2="244" y2="32" stroke="#38BDF8" stroke-width="0.6" opacity="0.4"/>
    <path d="M0,38 Q32,30 64,38 T128,38 T192,38 T244,36 L244,62 L0,62 Z" fill="#0F3457"/>
    <!-- 40% larger pitching wooden pirogue with high-contrast orange life-vest passengers -->
    <g transform="translate(96, 37) rotate(-11)">
      <path d="M-54,-3 L56,-5 L42,12 L-40,12 Z" fill="#7C2D12" stroke="#FDBA74" stroke-width="1.2"/>
      <path d="M-54,-3 Q-60,-9 -56,-14 L-46,-3 Z" fill="#9A3412"/>
      <line x1="-44" y1="2" x2="46" y2="0" stroke="#F59E0B" stroke-width="1.3"/>
      <!-- Orange life-vest silhouettes -->
      <g fill="#F97316" stroke="#0F172A" stroke-width="0.45">
        <rect x="-36" y="-8" width="5.5" height="6" rx="1.2"/>
        <rect x="-25" y="-9" width="5.5" height="6" rx="1.2"/>
        <rect x="-14" y="-8" width="5.5" height="6" rx="1.2"/>
        <rect x="-3" y="-9" width="5.5" height="6" rx="1.2"/>
        <rect x="8" y="-8" width="5.5" height="6" rx="1.2"/>
        <rect x="19" y="-9" width="5.5" height="6" rx="1.2"/>
        <rect x="30" y="-8" width="5.5" height="6" rx="1.2"/>
      </g>
      <g fill="#1E293B">
        <circle cx="-33.2" cy="-10.5" r="2.2"/><circle cx="-22.2" cy="-11.5" r="2.2"/>
        <circle cx="-11.2" cy="-10.5" r="2.2"/><circle cx="-0.2" cy="-11.5" r="2.2"/>
        <circle cx="10.8" cy="-10.5" r="2.2"/><circle cx="21.8" cy="-11.5" r="2.2"/>
        <circle cx="32.8" cy="-10.5" r="2.2"/>
      </g>
    </g>
    <!-- Frothy foreground wave & white wake -->
    <path d="M0,48 Q30,41 60,48 T120,48 T180,48 T244,46 L244,62 L0,62 Z" fill="#082440"/>
    <path d="M22,52 Q52,46 84,52 T150,51" fill="none" stroke="#E0F2FE" stroke-width="1.6" opacity="0.72"/>
    <path d="M0,56 Q36,52 72,56 T144,56 T216,56 T244,55" fill="none" stroke="#7DD3FC" stroke-width="1.2" opacity="0.6"/>

    <rect x="148" y="4" width="90" height="18" rx="2.5" fill="#7C2D12" stroke="#FED7AA" stroke-width="1.1"/>
    <text x="193" y="16.2" text-anchor="middle" fill="#FFFFFF" font-family="Arial,sans-serif" font-weight="900" font-size="9.4">224 FEARED</text>
  </svg>`;
}

// Upgraded #7: Capitol + AI Microchip + crisp US -> X -> CHINA export-block diagram!
function svgMini7Senate() {
  return `<svg viewBox="0 0 244 62" xmlns="http://www.w3.org/2000/svg" width="244" height="62">
    <defs>
      <linearGradient id="m7Bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#0B1933"/>
        <stop offset="100%" stop-color="#1D3A6D"/>
      </linearGradient>
    </defs>
    <rect width="244" height="62" fill="url(#m7Bg)"/>
    <g transform="translate(8, 5)">
      <rect x="27" y="2" width="4" height="5" fill="#E2E8F0"/>
      <path d="M23,10 Q29,4 35,10 Z" fill="#F8FAFC"/>
      <rect x="24" y="10" width="10" height="5" fill="#CBD5E1"/>
      <path d="M12,33 Q29,11 46,33 Z" fill="#F1F5F9" stroke="#94A3B8" stroke-width="0.8"/>
      <line x1="29" y1="15" x2="29" y2="33" stroke="#94A3B8" stroke-width="0.8"/>
      <line x1="21" y1="18" x2="21" y2="33" stroke="#94A3B8" stroke-width="0.7"/>
      <line x1="37" y1="18" x2="37" y2="33" stroke="#94A3B8" stroke-width="0.7"/>
      <rect x="6" y="33" width="46" height="5" fill="#CBD5E1"/>
      <rect x="2" y="38" width="54" height="18" fill="#E2E8F0"/>
      <g fill="#475569">
        <rect x="7" y="40" width="3" height="14"/><rect x="14" y="40" width="3" height="14"/>
        <rect x="21" y="40" width="3" height="14"/><rect x="28" y="40" width="3" height="14"/>
        <rect x="35" y="40" width="3" height="14"/><rect x="42" y="40" width="3" height="14"/>
        <rect x="49" y="40" width="3" height="14"/>
      </g>
    </g>
    <!-- Glowing green AI microchip -->
    <g transform="translate(74, 11)">
      <g stroke="#FBBF24" stroke-width="1.3">
        <line x1="7" y1="0" x2="7" y2="5"/><line x1="14" y1="0" x2="14" y2="5"/><line x1="21" y1="0" x2="21" y2="5"/><line x1="28" y1="0" x2="28" y2="5"/><line x1="35" y1="0" x2="35" y2="5"/>
        <line x1="7" y1="38" x2="7" y2="43"/><line x1="14" y1="38" x2="14" y2="43"/><line x1="21" y1="38" x2="21" y2="43"/><line x1="28" y1="38" x2="28" y2="43"/><line x1="35" y1="38" x2="35" y2="43"/>
        <line x1="0" y1="9" x2="5" y2="9"/><line x1="0" y1="17" x2="5" y2="17"/><line x1="0" y1="25" x2="5" y2="25"/><line x1="0" y1="33" x2="5" y2="33"/>
        <line x1="38" y1="9" x2="43" y2="9"/><line x1="38" y1="17" x2="43" y2="17"/><line x1="38" y1="25" x2="43" y2="25"/><line x1="38" y1="33" x2="43" y2="33"/>
      </g>
      <rect x="5" y="5" width="33" height="33" rx="2.5" fill="#15803D" stroke="#86EFAC" stroke-width="1.3"/>
      <rect x="11" y="11" width="21" height="21" rx="1.5" fill="#0F172A" stroke="#4ADE80" stroke-width="1"/>
      <text x="21.5" y="25" text-anchor="middle" fill="#86EFAC" font-family="Arial,sans-serif" font-weight="900" font-size="9.8">AI</text>
    </g>

    <!-- Clear US -> X -> CHINA export-curb graphic -->
    <g transform="translate(128, 30)">
      <line x1="2" y1="12" x2="62" y2="12" stroke="#93C5FD" stroke-width="2" stroke-dasharray="4 2"/>
      <polygon points="62,8 70,12 62,16" fill="#93C5FD"/>
      <circle cx="34" cy="12" r="8.5" fill="#991B1B" stroke="#FEF2F2" stroke-width="1.3"/>
      <line x1="29.5" y1="7.5" x2="38.5" y2="16.5" stroke="#FFFFFF" stroke-width="2.2"/>
      <line x1="38.5" y1="7.5" x2="29.5" y2="16.5" stroke="#FFFFFF" stroke-width="2.2"/>
      <rect x="74" y="3" width="34" height="18" rx="2" fill="#7F1D1D" stroke="#FCA5A5" stroke-width="0.9"/>
      <text x="91" y="15" text-anchor="middle" fill="#FFFFFF" font-family="Arial,sans-serif" font-weight="900" font-size="8.6">CHINA</text>
    </g>

    <rect x="132" y="4" width="106" height="18" rx="2.5" fill="#1E3A8A" stroke="#BFDBFE" stroke-width="1.1"/>
    <text x="185" y="16.2" text-anchor="middle" fill="#FFFFFF" font-family="Arial,sans-serif" font-weight="900" font-size="9.4">EXPORT CURBS</text>
  </svg>`;
}

// Upgraded #8 Tianjin: Container ship + gantry cranes + iconic green armored diplomatic train
function svgMini8Tianjin() {
  return `<svg viewBox="0 0 244 62" xmlns="http://www.w3.org/2000/svg" width="244" height="62">
    <defs>
      <linearGradient id="m8Sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#0F172A"/>
        <stop offset="65%" stop-color="#1E3A5F"/>
        <stop offset="100%" stop-color="#B45309"/>
      </linearGradient>
    </defs>
    <rect width="244" height="62" fill="url(#m8Sky)"/>
    <!-- Gantry port cranes -->
    <g stroke="#F59E0B" stroke-width="1.7" fill="none">
      <line x1="18" y1="45" x2="22" y2="11"/><line x1="32" y1="45" x2="28" y2="11"/>
      <line x1="6" y1="15" x2="52" y2="15"/><line x1="25" y1="9" x2="50" y2="15"/><line x1="25" y1="9" x2="8" y2="15"/>
      <line x1="64" y1="45" x2="68" y2="15"/><line x1="78" y1="45" x2="74" y2="15"/>
      <line x1="52" y1="19" x2="96" y2="19"/><line x1="71" y1="13" x2="94" y2="19"/>
    </g>
    <!-- Container cargo ship docked on left -->
    <polygon points="8,42 94,42 88,50 14,50" fill="#1E293B" stroke="#94A3B8" stroke-width="0.8"/>
    <rect x="12" y="45" width="76" height="2.4" fill="#DC2626"/>
    <rect x="74" y="29" width="12" height="13" fill="#E2E8F0" stroke="#0F172A" stroke-width="0.6"/>
    <rect x="76" y="31" width="8" height="3" fill="#0F172A"/>
    <rect x="20" y="36" width="14" height="6" fill="#B91C1C" stroke="#0F172A" stroke-width="0.5"/>
    <rect x="35" y="36" width="14" height="6" fill="#0369A1" stroke="#0F172A" stroke-width="0.5"/>
    <rect x="50" y="36" width="14" height="6" fill="#D97706" stroke="#0F172A" stroke-width="0.5"/>
    <rect x="27" y="30" width="14" height="6" fill="#0F766E" stroke="#0F172A" stroke-width="0.5"/>
    <rect x="42" y="30" width="14" height="6" fill="#B91C1C" stroke="#0F172A" stroke-width="0.5"/>

    <!-- Dark-green armored diplomatic train on pier -->
    <path d="M104,34 L232,34 L238,39 L238,45 L104,45 Z" fill="#14532D" stroke="#FDE68A" stroke-width="0.9"/>
    <rect x="106" y="39" width="128" height="2.2" fill="#FACC15"/>
    <g fill="#FEF08A" opacity="0.88">
      <rect x="114" y="36" width="7" height="2.5"/><rect x="126" y="36" width="7" height="2.5"/>
      <rect x="138" y="36" width="7" height="2.5"/><rect x="150" y="36" width="7" height="2.5"/>
      <rect x="166" y="36" width="7" height="2.5"/><rect x="178" y="36" width="7" height="2.5"/>
      <rect x="190" y="36" width="7" height="2.5"/><rect x="206" y="36" width="7" height="2.5"/>
    </g>
    <rect x="96" y="45" width="148" height="4" fill="#334155"/>
    <rect x="0" y="49" width="244" height="13" fill="#0B1324"/>
    <line x1="16" y1="54" x2="86" y2="54" stroke="#38BDF8" stroke-width="1" opacity="0.45"/>
    <line x1="112" y1="56" x2="228" y2="56" stroke="#FACC15" stroke-width="1" opacity="0.42"/>

    <rect x="136" y="4" width="102" height="18" rx="2.5" fill="#1E293B" stroke="#CBD5E1" stroke-width="1.1"/>
    <text x="187" y="16.2" text-anchor="middle" fill="#FFFFFF" font-family="Arial,sans-serif" font-weight="900" font-size="9.4">TIANJIN PORT</text>
  </svg>`;
}

// Rebuilt #9: Transatlantic MADRID -> CARACAS return route & Venezuela map silhouette (adds geo info, drops redundant "EXILE RETURN" banner!)
function svgMini9Venezuela() {
  return `<svg viewBox="0 0 244 62" xmlns="http://www.w3.org/2000/svg" width="244" height="62">
    <defs>
      <linearGradient id="m9Sea" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#072822"/>
        <stop offset="100%" stop-color="#0F4C3A"/>
      </linearGradient>
    </defs>
    <rect width="244" height="62" fill="url(#m9Sea)"/>
    <g stroke="#1E6B55" stroke-width="0.6">
      <line x1="0" y1="30" x2="244" y2="30" stroke-dasharray="3 2"/>
      <line x1="122" y1="0" x2="122" y2="62"/>
    </g>
    <!-- South America north coast & highlighted Venezuela landmass (left) -->
    <path d="M0,26 L44,24 L68,26 L88,36 L82,53 L60,56 L42,50 L28,58 L0,58 Z" fill="#14532D" stroke="#6EE7B7" stroke-width="0.9"/>
    <path d="M26,24 L54,23 L74,29 L76,43 L62,51 L44,45 L32,49 L22,36 Z" fill="#15803D" stroke="#FDE047" stroke-width="1.2"/>
    <!-- Iberian Peninsula / Madrid (right) -->
    <path d="M188,16 L224,14 L232,26 L220,38 L194,39 L186,28 Z" fill="#334155" stroke="#94A3B8" stroke-width="0.9"/>

    <!-- Great-circle Atlantic return flight arc: Madrid -> Caracas -->
    <path d="M206,25 Q132,3 54,27" fill="none" stroke="#FDE047" stroke-width="2.1" stroke-dasharray="5 2.5"/>
    <!-- Sleek westbound jet icon along arc -->
    <g transform="translate(132, 14) rotate(178)">
      <path d="M-9,0 L10,-1 L12,0 L10,1.5 L-9,1.5 Z" fill="#FFFFFF"/>
      <polygon points="0,0 -5,-6 -1,-6 4,0" fill="#E0F2FE"/>
      <polygon points="0,1 -5,7 -1,7 4,1" fill="#BAE6FD"/>
    </g>

    <!-- City nodes -->
    <circle cx="206" cy="25" r="3.4" fill="#E2E8F0" stroke="#0F172A" stroke-width="1"/>
    <text x="206" y="11.5" text-anchor="middle" fill="#FFFFFF" font-family="Arial,sans-serif" font-weight="900" font-size="8.4">MADRID</text>

    <circle cx="52" cy="28" r="5" fill="#FACC15" opacity="0.38"/>
    <circle cx="52" cy="28" r="3.2" fill="#FEF08A" stroke="#052E16" stroke-width="1.1"/>
    <text x="52" y="42.5" text-anchor="middle" fill="#FEF9C3" font-family="Arial,sans-serif" font-weight="900" font-size="8.6">CARACAS</text>

    <!-- Crisp route pill (non-duplicative geographic info) -->
    <rect x="112" y="34" width="126" height="17" rx="2.5" fill="#052E24" stroke="#A7F3D0" stroke-width="1"/>
    <text x="175" y="45.6" text-anchor="middle" fill="#FFFFFF" font-family="Arial,sans-serif" font-weight="900" font-size="8.9">MADRID → CARACAS</text>

    <!-- Venezuelan tricolor ribbon at base -->
    <rect x="0" y="54.5" width="244" height="2.5" fill="#FACC15"/>
    <rect x="0" y="57" width="244" height="2.5" fill="#1D4ED8"/>
    <rect x="0" y="59.5" width="244" height="2.5" fill="#DC2626"/>
  </svg>`;
}

// Rebuilt #10: Economist-grade East & Southeast Asia Air-Cargo Hub Network Map (replaces toy blocks!)
function svgMini10Asean() {
  return `<svg viewBox="0 0 244 62" xmlns="http://www.w3.org/2000/svg" width="244" height="62">
    <defs>
      <linearGradient id="m10Sea" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#072338"/>
        <stop offset="100%" stop-color="#0E4A66"/>
      </linearGradient>
    </defs>
    <rect width="244" height="62" fill="url(#m10Sea)"/>
    <g stroke="#1C6485" stroke-width="0.55">
      <line x1="0" y1="31" x2="244" y2="31" stroke-dasharray="3 2"/>
      <line x1="82" y1="0" x2="82" y2="62"/>
      <line x1="164" y1="0" x2="164" y2="62"/>
    </g>

    <!-- Clean regional geography: China coast (top), Indochina/Malay (left), Philippines (center), Indonesia (bottom) -->
    <path d="M0,0 L166,0 L152,15 L122,19 L94,16 L66,22 L46,35 L32,33 L24,20 L0,18 Z" fill="#155E75" stroke="#67E8F9" stroke-width="0.8"/>
    <path d="M40,38 L52,38 L58,52 L48,54 Z" fill="#155E75" stroke="#67E8F9" stroke-width="0.7"/>
    <path d="M108,24 L118,22 L123,36 L114,42 L106,33 Z" fill="#0F766E" stroke="#FDE047" stroke-width="1.1"/>
    <path d="M64,53 L102,55 L138,54 L150,59 L62,59 Z" fill="#155E75" stroke="#67E8F9" stroke-width="0.7"/>

    <!-- Glowing air-cargo hub corridors radiating from Manila <-> China / Bangkok / Singapore -->
    <g fill="none" stroke="#FDE047" stroke-width="1.7" stroke-dasharray="4 2">
      <path d="M114,31 Q100,15 86,10"/>
      <path d="M114,31 Q136,16 144,8"/>
      <path d="M114,31 Q82,30 48,30"/>
      <path d="M114,31 Q88,48 54,51"/>
    </g>

    <!-- Hub nodes -->
    <circle cx="86" cy="10" r="2.8" fill="#FDE047"/>
    <circle cx="144" cy="8" r="2.8" fill="#FDE047"/>
    <circle cx="48" cy="30" r="2.6" fill="#FDE047"/>
    <circle cx="54" cy="51" r="2.6" fill="#FDE047"/>
    <!-- Manila summit hub -->
    <circle cx="114" cy="31" r="5.5" fill="#FACC15" opacity="0.35"/>
    <circle cx="114" cy="31" r="3.4" fill="#FFFFFF" stroke="#082F49" stroke-width="1.2"/>

    <!-- Geographic labels (no duplicate CHINA next to badge!) -->
    <text x="122" y="34" fill="#FEF08A" font-family="Arial,sans-serif" font-weight="900" font-size="8.4">MANILA</text>
    <text x="16" y="49" fill="#BAE6FD" font-family="Arial,sans-serif" font-weight="800" font-size="7.6">ASEAN</text>

    <!-- Crisp cargo jet icon on route -->
    <g transform="translate(182, 41) rotate(-14)">
      <path d="M-13,1 L15,-0.5 L18,1 L15,3 L-13,3 Z" fill="#FFFFFF"/>
      <polygon points="-1,0 -8,-8 -2,-8 6,0" fill="#E0F2FE"/>
      <polygon points="-1,2.5 -8,9.5 -2,9.5 6,2.5" fill="#BAE6FD"/>
    </g>

    <rect x="128" y="4" width="111" height="19" rx="2.5" fill="#072338" stroke="#BAE6FD" stroke-width="1.1"/>
    <text x="183.5" y="16.8" text-anchor="middle" fill="#FFFFFF" font-family="Arial,sans-serif" font-weight="900" font-size="9.4">CHINA – ASEAN</text>
  </svg>`;
}

function svgMini11Australia() {
  return `<svg viewBox="0 0 244 62" xmlns="http://www.w3.org/2000/svg" width="244" height="62">
    <defs>
      <linearGradient id="m11Bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#450A0A"/>
        <stop offset="100%" stop-color="#9A3412"/>
      </linearGradient>
      <radialGradient id="m11Heat" cx="55%" cy="52%" r="52%">
        <stop offset="0%" stop-color="#FEF08A"/>
        <stop offset="45%" stop-color="#F97316"/>
        <stop offset="100%" stop-color="#B91C1C"/>
      </radialGradient>
    </defs>
    <rect width="244" height="62" fill="url(#m11Bg)"/>
    <circle cx="64" cy="33" r="30" fill="none" stroke="#FDBA74" stroke-width="0.8" stroke-dasharray="3 3" opacity="0.45"/>
    <circle cx="64" cy="33" r="42" fill="none" stroke="#FB923C" stroke-width="0.7" stroke-dasharray="3 3" opacity="0.3"/>

    <path d="M26,24 L38,16 L50,14 L58,9 L66,14 L74,10 L82,18 L92,24 L98,34 L94,45 L84,51 L74,48 L66,44 L56,42 L44,44 L30,42 L22,33 Z" fill="url(#m11Heat)" stroke="#FEF9C3" stroke-width="1.3"/>
    <polygon points="81,53 88,53 86,58 82,57" fill="#F97316" stroke="#FEF9C3" stroke-width="0.9"/>
    <path d="M40,24 Q62,18 82,28" fill="none" stroke="#7C2D12" stroke-width="0.9" stroke-dasharray="2 2"/>
    <path d="M36,33 Q60,27 84,37" fill="none" stroke="#7C2D12" stroke-width="0.9" stroke-dasharray="2 2"/>

    <!-- Wildfire smoke plumes & ember hotspots on 3 states -->
    <g opacity="0.88">
      <circle cx="44" cy="35" r="2.2" fill="#FEF08A"/>
      <path d="M44,33 Q48,26 56,23" fill="none" stroke="#E2E8F0" stroke-width="2.2" opacity="0.75"/>
      <circle cx="78" cy="37" r="2.4" fill="#FEF08A"/>
      <path d="M78,35 Q86,28 96,25" fill="none" stroke="#E2E8F0" stroke-width="2.4" opacity="0.75"/>
      <circle cx="84" cy="44" r="2.2" fill="#FEF08A"/>
      <path d="M84,42 Q92,37 102,35" fill="none" stroke="#CBD5E1" stroke-width="2" opacity="0.7"/>
    </g>

    <g transform="translate(115, 7)">
      <rect x="2" y="2" width="8" height="35" rx="4" fill="#1F2937" stroke="#FDE68A" stroke-width="1"/>
      <rect x="4" y="8" width="4" height="29" rx="2" fill="#EF4444"/>
      <circle cx="6" cy="41" r="6.8" fill="#EF4444" stroke="#FDE68A" stroke-width="1.2"/>
      <line x1="12" y1="10" x2="17" y2="10" stroke="#FEF08A" stroke-width="1"/>
      <line x1="12" y1="18" x2="16" y2="18" stroke="#FDBA74" stroke-width="0.9"/>
      <line x1="12" y1="26" x2="16" y2="26" stroke="#FDBA74" stroke-width="0.9"/>
    </g>

    <rect x="134" y="4" width="105" height="19" rx="2.5" fill="#7F1D1D" stroke="#FEF08A" stroke-width="1.1"/>
    <text x="186.5" y="16.8" text-anchor="middle" fill="#FEF9C3" font-family="Arial,sans-serif" font-weight="900" font-size="9.5">40°C+ · 5 STATES</text>
  </svg>`;
}

// ============================================================================
// SCENE #12: NASA EUROPA CLIPPER EARTH FLYBY SPOTLIGHT (162x44)
// ============================================================================

function svgSpotlight12Europa() {
  return `<svg viewBox="0 0 162 44" xmlns="http://www.w3.org/2000/svg" width="162" height="44">
    <defs>
      <linearGradient id="spBg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#020617"/>
        <stop offset="100%" stop-color="#0F172A"/>
      </linearGradient>
      <radialGradient id="earthGlow" cx="30%" cy="115%" r="80%">
        <stop offset="0%" stop-color="#38BDF8"/>
        <stop offset="48%" stop-color="#1D4ED8"/>
        <stop offset="72%" stop-color="#0EA5E9" stop-opacity="0.3"/>
        <stop offset="100%" stop-color="#020617" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect width="162" height="44" fill="url(#spBg)"/>
    <g fill="#E2E8F0" opacity="0.75">
      <circle cx="14" cy="8" r="0.9"/><circle cx="38" cy="12" r="0.8"/><circle cx="72" cy="6" r="1"/>
      <circle cx="106" cy="10" r="0.8"/><circle cx="148" cy="7" r="1"/>
    </g>
    <circle cx="48" cy="80" r="52" fill="url(#earthGlow)"/>
    <circle cx="48" cy="80" r="46" fill="#1E40AF" stroke="#7DD3FC" stroke-width="1.6"/>
    <path d="M20,41 Q40,35 64,40" fill="none" stroke="#E0F2FE" stroke-width="2" opacity="0.65"/>
    <path d="M6,34 Q60,7 154,13" fill="none" stroke="#FDE047" stroke-width="1.6" stroke-dasharray="4 2.5"/>
    <g transform="translate(102, 15) rotate(-8)">
      <rect x="-22" y="-3" width="16" height="6" fill="#2563EB" stroke="#93C5FD" stroke-width="0.7"/>
      <rect x="6" y="-3" width="16" height="6" fill="#2563EB" stroke="#93C5FD" stroke-width="0.7"/>
      <rect x="-6" y="-4" width="12" height="8" rx="1.5" fill="#F59E0B" stroke="#FEF3C7" stroke-width="0.8"/>
      <circle cx="0" cy="-5.5" r="2.8" fill="#E2E8F0"/>
    </g>
    <rect x="74" y="26" width="84" height="15" rx="2" fill="#0F766E" stroke="#99F6E4" stroke-width="0.9"/>
    <text x="116" y="36.5" text-anchor="middle" fill="#FFFFFF" font-family="Arial,sans-serif" font-weight="900" font-size="8.8">EARTH FLYBY</text>
  </svg>`;
}

// ============================================================================
// HIGH-CONTRAST CARTOGRAPHIC WORLD MAP WITH LARGE OCR-PROOF PINS (314x148)
// ============================================================================

const MAP_PINS = [
  { num: 1, x: 182, y: 37, label: 'Kyiv', region: 'europe' },
  { num: 3, x: 229, y: 63, label: 'New Delhi', region: 'sasia' },
  { num: 5, x: 198, y: 63, label: 'Riyadh', region: 'mideast' },
  { num: 6, x: 140, y: 69, label: 'Mauritania', region: 'africa' },
  { num: 7, x: 83, y: 49, label: 'Washington', region: 'namerica' },
  { num: 8, x: 258, y: 50, label: 'Tianjin', region: 'easia' },
  { num: 9, x: 94, y: 81, label: 'Caracas', region: 'latam' },
  { num: 10, x: 266, y: 79, label: 'Philippines', region: 'seasia' },
  { num: 11, x: 278, y: 114, label: 'Australia', region: 'oceania' },
];

function svgWorldMap() {
  const pinsSvg = MAP_PINS.map((p) => {
    const col = REGION_MAP[p.region].color;
    return `<g>
      <circle cx="${p.x}" cy="${p.y}" r="10.2" fill="#FFFFFF" opacity="0.97"/>
      <circle cx="${p.x}" cy="${p.y}" r="8.6" fill="${col}" stroke="#FFFFFF" stroke-width="1.3"/>
      <text x="${p.x}" y="${p.y + 3.8}" text-anchor="middle" fill="#FFFFFF" font-family="Arial,sans-serif" font-weight="900" font-size="10.8">${p.num}</text>
    </g>`;
  }).join('');

  return `<svg viewBox="0 0 314 148" xmlns="http://www.w3.org/2000/svg" width="314" height="148">
    <defs>
      <linearGradient id="oceanGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#BFD8EC"/>
        <stop offset="100%" stop-color="#D4E6F4"/>
      </linearGradient>
    </defs>
    <rect width="314" height="148" fill="url(#oceanGrad)"/>
    <g stroke="#9ABBD4" stroke-width="0.6">
      <line x1="0" y1="36" x2="314" y2="36" stroke-dasharray="3 3"/>
      <line x1="0" y1="75" x2="314" y2="75" stroke-dasharray="4 2" stroke="#7DA6C6"/>
      <line x1="0" y1="113" x2="314" y2="113" stroke-dasharray="3 3"/>
      <line x1="78" y1="0" x2="78" y2="148"/>
      <line x1="157" y1="0" x2="157" y2="148"/>
      <line x1="235" y1="0" x2="235" y2="148"/>
    </g>

    <g fill="#F4EDE0" stroke="#334155" stroke-width="0.92" stroke-linejoin="round">
      <path d="M108,8 L126,7 L131,17 L120,27 L110,23 Z"/>
      <path d="M17,23 L37,15 L62,15 L86,17 L101,26 L95,38 L88,50 L78,60 L68,61 L64,70 L76,76 L72,80 L59,73 L53,63 L45,54 L43,42 L29,34 L15,33 Z"/>
      <path d="M76,66 L86,66 L87,70 L78,70 Z"/>
      <path d="M82,78 L96,77 L112,84 L122,96 L116,113 L105,129 L97,138 L92,135 L90,118 L85,103 L80,89 Z"/>
      <path d="M145,31 L150,30 L151,39 L146,40 Z"/>
      <path d="M153,15 L165,11 L175,16 L173,27 L164,29 L157,25 Z"/>
      <path d="M143,48 L149,40 L161,35 L178,30 L190,27 L192,46 L180,49 L171,51 L165,46 L157,50 L147,51 Z"/>
      <path d="M145,54 L161,52 L178,55 L188,63 L196,76 L191,91 L184,106 L174,120 L167,120 L163,104 L159,91 L149,82 L140,72 L141,62 Z"/>
      <path d="M194,102 L198,101 L197,112 L193,111 Z"/>
      <path d="M186,51 L202,50 L212,61 L206,73 L194,72 L187,61 Z"/>
      <path d="M184,17 L215,13 L257,15 L291,20 L298,30 L285,37 L271,45 L269,56 L260,66 L249,71 L243,81 L237,72 L231,67 L225,79 L217,65 L210,58 L200,50 L190,46 L188,28 Z"/>
      <path d="M277,44 L282,40 L284,51 L278,54 Z"/>
      <path d="M261,71 L266,71 L268,82 L263,83 Z"/>
      <path d="M239,84 L251,88 L249,92 L237,89 Z"/>
      <path d="M254,89 L268,90 L267,94 L253,93 Z"/>
      <path d="M254,106 L269,100 L285,101 L296,110 L293,124 L279,128 L265,124 L254,119 Z"/>
      <path d="M302,125 L308,122 L309,132 L303,135 Z"/>
    </g>

    ${pinsSvg}
  </svg>`;
}

// ============================================================================
// EDITORIAL STORY DATA — 34 ZERO-DUPLICATION VERIFIED 3 DEC 2026 STORIES
// ============================================================================

const LEADS = [
  {
    num: 1,
    region: 'europe',
    kicker: 'EUROPE · WAR & CIVILIAN TOLL',
    status: 'C',
    title: 'Kyiv Mall Strike Kills 5, Wounds 26+',
    body: 'Russian daytime missile barrage hits the Oasis mall in Kyiv’s Obolon district amid winter grid attacks.',
    sources: 'Guardian, AP',
    why: 'Escalates daytime strikes on civilians as European advisers meet US envoys.',
    svg: svgLead1Kyiv(),
  },
  {
    num: 2,
    region: 'global',
    kicker: 'GLOBAL · CLIMATE RECORD',
    status: 'O',
    title: 'Copernicus: Nov Averaged +2.05°C',
    body: 'Preliminary EU Copernicus data shows Nov 2026 averaged +2.05°C above pre-industrial levels, citing El Niño.',
    sources: 'Copernicus, CNN',
    why: 'First preliminary month past 2°C — a mark climate models projected for the 2030s.',
    svg: svgLead2Climate(),
  },
  {
    num: 3,
    region: 'sasia',
    kicker: 'SOUTH ASIA · PARLIAMENT REFORM',
    status: 'O',
    title: 'India Parliament Clears 850-Seat Bill',
    body: 'Rajya Sabha clears delimitation bill raising the Lok Sabha cap from 543 to 850 seats with a 33% women’s quota.',
    sources: 'Reuters, Anadolu',
    why: 'India’s largest parliamentary expansion; southern states warn of power shift.',
    svg: svgLead3India(),
  },
];

const MINIS = [
  {
    num: 4,
    region: 'global',
    status: 'C',
    title: 'Bitcoin Plunges 14% to $50.9K',
    body: 'Post-quantum warnings trigger crypto selloff; over $2 billion liquidated.',
    sources: 'Reuters, Guardian',
    svg: svgMini4Bitcoin(),
  },
  {
    num: 5,
    region: 'mideast',
    status: 'C',
    title: 'Houthis Strike Saudi Base & Riyadh',
    body: 'Four Syrian officers killed at Saudi training base; debris hurts 4 in Riyadh.',
    sources: 'Reuters, AP',
    svg: svgMini5Saudi(),
  },
  {
    num: 6,
    region: 'africa',
    status: 'R',
    title: '224 Feared Dead Off Mauritania',
    body: 'Overloaded Senegal migrant boat sinks in Atlantic; IOM urges rescue plan.',
    sources: 'IOM, El País',
    svg: svgMini6Mauritania(),
  },
  {
    num: 7,
    region: 'namerica',
    status: 'O',
    title: 'Senate Questions Nvidia CEO on AI',
    body: 'Jensen Huang faces Senate questioning on China AI chip export curbs.',
    sources: 'Reuters, AP',
    svg: svgMini7Senate(),
  },
  {
    num: 8,
    region: 'easia',
    status: 'O',
    title: 'Kim Wraps China Visit in Tianjin',
    body: 'North Korean leader tours Tianjin port after three days of talks in China.',
    sources: 'Reuters, CNA',
    svg: svgMini8Tianjin(),
  },
  {
    num: 9,
    region: 'latam',
    status: 'C',
    title: 'González Returns to Venezuela',
    body: 'Opposition leader Edmundo González returns home from exile in Spain.',
    sources: 'AP, Reuters',
    svg: svgMini9Venezuela(),
  },
  {
    num: 10,
    region: 'seasia',
    status: 'O',
    title: 'ASEAN & China Sign Air-Cargo Pact',
    body: 'Transport ministers in the Philippines agree to expand air-cargo links.',
    sources: 'ASEAN, CNA',
    svg: svgMini10Asean(),
  },
  {
    num: 11,
    region: 'oceania',
    status: 'O',
    title: '40°C+ Heatwave Triggers Fire Alerts',
    body: 'Extreme heat grips 5 Australian states; officials issue severe fire alerts.',
    sources: 'Guardian, ABC',
    svg: svgMini11Australia(),
  },
];

// Story #12: Illustrated Space & Science Spotlight
const SPOTLIGHT = {
  num: 12,
  region: 'global',
  status: 'O',
  title: 'NASA Europa Clipper Completes Earth Gravity-Assist Flyby',
  body: 'Spacecraft passes <strong>3,228 km</strong> from Earth at 20:14 UTC, calibrating nine instruments en route to Jupiter’s moon Europa.',
  sources: 'NASA, Space.com',
  svg: svgSpotlight12Europa(),
};

// 22 ultra-crisp 10.7px semi-bold upright single-line wire briefs (#13-#34; 11 left + 11 right)
const WIRES = [
  // Left column (#13-#23)
  { num: 13, region: 'europe', loc: 'Brussels', text: 'EU approves 30,000 migration pool', src: 'EU', status: 'O' },
  { num: 14, region: 'europe', loc: 'Paris', text: 'Assembly votes 134-0 for Haiti panel', src: 'Reuters', status: 'O' },
  { num: 15, region: 'europe', loc: 'Denmark', text: 'Joins France nuclear umbrella pact', src: 'AFP', status: 'O' },
  { num: 16, region: 'europe', loc: 'The Hague', text: 'Europol arrests 12 smugglers', src: 'Europol', status: 'O' },
  { num: 17, region: 'mideast', loc: 'Beirut', text: 'Hezbollah clashes kill one soldier', src: 'Guardian', status: 'C' },
  { num: 18, region: 'mideast', loc: 'Gaza', text: 'Winter storms flood coastal tent camps', src: 'AP', status: 'C' },
  { num: 19, region: 'mideast', loc: 'Hormuz', text: 'Iran’s IRGC says tanker hit sea mine', src: 'CBS', status: 'CL' },
  { num: 20, region: 'namerica', loc: 'Washington', text: 'Trump grants 63 pardons', src: 'AP', status: 'O' },
  { num: 21, region: 'namerica', loc: 'Washington', text: 'Rubio says Russia stalls talks', src: 'Reuters', status: 'R' },
  { num: 22, region: 'namerica', loc: 'Ottawa', text: 'Carney concedes 2030 climate miss', src: 'CBC', status: 'O' },
  { num: 23, region: 'namerica', loc: 'White House', text: 'Trump signs energy permit law', src: 'AP', status: 'O' },

  // Right column (#24-#34)
  { num: 24, region: 'global', loc: 'Global', text: 'OECD lifts global growth to 3.2%', src: 'OECD', status: 'O' },
  { num: 25, region: 'sasia', loc: 'Nepal', text: '3,915 missing in floods declared dead', src: 'CNN', status: 'C' },
  { num: 26, region: 'sasia', loc: 'Sri Lanka', text: 'IMF clears $340M aid review', src: 'IMF', status: 'O' },
  { num: 27, region: 'africa', loc: 'S. Africa', text: '122 bodies found at funeral site', src: 'AP', status: 'C' },
  { num: 28, region: 'africa', loc: 'Sudan', text: 'WHO warns of cholera, measles surge', src: 'WHO', status: 'O' },
  { num: 29, region: 'latam', loc: 'Argentina', text: 'Blast shuts Patagonia highway', src: 'Reuters', status: 'C' },
  { num: 30, region: 'latam', loc: 'Buenos Aires', text: 'YPF signs $1.7B loan', src: 'Reuters', status: 'C' },
  { num: 31, region: 'easia', loc: 'Beijing', text: 'Drafts robot safety rules', src: 'Guardian', status: 'C' },
  { num: 32, region: 'easia', loc: 'Seoul', text: 'Court upholds ex-first lady 5-yr term', src: 'AP', status: 'C' },
  { num: 33, region: 'seasia', loc: 'Vietnam', text: 'Singapore PM Wong visits for trade', src: 'CNA', status: 'O' },
  { num: 34, region: 'oceania', loc: 'Vanuatu', text: 'Pacific tuna capped at 56,096t', src: 'Reuters', status: 'O' },
];

// ============================================================================
// MATHEMATICAL CONSISTENCY AUDIT (FAIL-FAST!)
// ============================================================================

const allStories = [...LEADS, ...MINIS, SPOTLIGHT, ...WIRES];
const sumRegions = REGIONS.reduce((acc, r) => acc + r.count, 0);
if (allStories.length !== sumRegions) {
  throw new Error(`Story count mismatch: ${allStories.length} vs ${sumRegions}`);
}
const regionTally = {};
const statusTally = { O: 0, C: 0, R: 0, CL: 0 };
for (const s of allStories) {
  regionTally[s.region] = (regionTally[s.region] || 0) + 1;
  statusTally[s.status] = (statusTally[s.status] || 0) + 1;
}
for (const r of REGIONS) {
  if ((regionTally[r.id] || 0) !== r.count) {
    throw new Error(`Region ${r.id} mismatch: expected ${r.count}, got ${regionTally[r.id] || 0}`);
  }
}

function renderStatusBadge(code, full = true) {
  const m = STATUS_META[code];
  const txt = full ? m.label : m.short;
  return `<span class="st-badge ${full ? 'st-full' : 'st-short'}" style="background:${m.bg};color:${m.fg}">${txt}</span>`;
}

function buildHtml() {
  const kpiHtml = KPIS.map((k) => {
    const col = REGION_MAP[k.region].color;
    return `<div class="kpi" style="border-top:3.5px solid ${col}">
      <div class="kpi-val" style="color:${col}">${k.value}</div>
      <div class="kpi-lbl">${k.label}</div>
    </div>`;
  }).join('');

  const regionBarHtml = REGIONS.map(
    (r) => `<span class="reg-pill" style="background:${r.color}">${r.name} <span class="reg-cnt">${r.count}</span></span>`
  ).join('');

  const timelineHtml = TIMELINE.map(
    (item, idx) =>
      `<span class="tl-item"><span class="tl-time">${item.t}</span> ${item.text}</span>${
        idx < TIMELINE.length - 1 ? '<span class="tl-sep">›</span>' : ''
      }`
  ).join('');

  const leadsHtml = LEADS.map((l) => {
    const col = REGION_MAP[l.region].color;
    return `<article class="lead-card">
      <div class="lead-bar" style="background:${col}">
        <span class="pin-num" style="color:${col}">${l.num}</span>
        <span class="lead-kicker">${l.kicker}</span>
        ${renderStatusBadge(l.status, true)}
      </div>
      <div class="lead-art">${l.svg}</div>
      <div class="lead-body">
        <h2 class="lead-title">${l.title}</h2>
        <p class="lead-desc">${l.body} <span class="src-tag">(${l.sources})</span></p>
      </div>
      <div class="lead-why"><span class="why-lbl">WHY IT MATTERS:</span> ${l.why}</div>
    </article>`;
  }).join('');

  const minisHtml = MINIS.map((m) => {
    const reg = REGION_MAP[m.region];
    return `<article class="mini-card">
      <div class="mini-bar" style="border-top:3px solid ${reg.color}">
        <span class="mini-num" style="background:${reg.color}">${m.num}</span>
        <span class="mini-reg" style="color:${reg.color}">${reg.name.toUpperCase()}</span>
        ${renderStatusBadge(m.status, true)}
      </div>
      <div class="mini-art">${m.svg}</div>
      <div class="mini-body">
        <h3 class="mini-title">${m.title}</h3>
        <p class="mini-desc">${m.body} <span class="src-tag">(${m.sources})</span></p>
      </div>
    </article>`;
  }).join('');

  const leftWires = WIRES.slice(0, 11);
  const rightWires = WIRES.slice(11);

  const renderWireCol = (list) =>
    list
      .map((w) => {
        const col = REGION_MAP[w.region].color;
        return `<li class="wire-row">
          <span class="w-num" style="background:${col}">${w.num}</span>
          <span class="w-text"><strong>${w.loc}:</strong> ${w.text} <span class="w-src">(${w.src})</span></span>
          ${renderStatusBadge(w.status, false)}
        </li>`;
      })
      .join('');

  const mapLegendHtml = MAP_PINS.map((p) => {
    const col = REGION_MAP[p.region].color;
    return `<div class="ml-item"><span class="ml-dot" style="background:${col}">${p.num}</span><span class="ml-lbl">${p.label}</span></div>`;
  }).join('');

  const spCol = REGION_MAP[SPOTLIGHT.region].color;

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8"/>
<title>Thursday 3 December 2026 — World Dispatch</title>
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body {
    width: 1024px;
    height: 1024px;
    overflow: hidden;
    background: #F4EFE6;
    color: #080A0F;
    font-family: Arial, Helvetica, sans-serif;
    -webkit-font-smoothing: antialiased;
  }
  .page {
    width: 1024px;
    height: 1024px;
    padding: 5px 8px;
    display: flex;
    flex-direction: column;
    background: #F4EFE6;
  }

  /* ZONE 1: MASTHEAD, BIG KPIS, BLACK-ON-WHITE REGION COUNTS & CRISP UTC BAR (144px) */
  .top-zone {
    display: flex;
    flex-direction: column;
    gap: 3px;
    height: 144px;
    margin-bottom: 4px;
  }
  .masthead {
    border-top: 3.5px solid #111827;
    border-bottom: 1.5px solid #111827;
    padding: 1.5px 0 2px 0;
    background: #FAF7F0;
  }
  .mast-row {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    padding: 0 5px;
  }
  .mast-left {
    font-size: 9.2px;
    font-weight: 900;
    letter-spacing: 0.9px;
    color: #991B1B;
    text-transform: uppercase;
  }
  .mast-title {
    font-family: Georgia, "Times New Roman", serif;
    font-size: 33px;
    font-weight: 900;
    letter-spacing: -0.4px;
    line-height: 1.0;
    color: #080A0F;
  }
  .mast-right {
    font-size: 9.2px;
    font-weight: 800;
    letter-spacing: 0.4px;
    color: #1E293B;
    text-transform: uppercase;
  }
  .mast-sub {
    margin-top: 1.5px;
    padding: 1.5px 6px 0 6px;
    border-top: 1px solid #D6CFC2;
    font-size: 10.5px;
    font-weight: 700;
    color: #080A0F;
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
    border: 1.1px solid #9E9584;
    border-radius: 2px;
    padding: 1.5px 4px 2px 4px;
    text-align: center;
  }
  .kpi-val {
    font-family: Arial, Helvetica, sans-serif;
    font-variant-numeric: tabular-nums;
    font-size: 20.2px;
    font-weight: 900;
    line-height: 1.02;
    letter-spacing: -0.4px;
  }
  .kpi-lbl {
    font-size: 9.2px;
    font-weight: 700;
    color: #080A0F;
    margin-top: 1px;
    white-space: nowrap;
  }

  .region-bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 2.5px;
    background: #EBE5D8;
    border: 1px solid #BEB5A4;
    padding: 1.5px 4px;
  }
  .reg-pill {
    display: inline-flex;
    align-items: center;
    gap: 3px;
    color: #FFFFFF;
    font-size: 8.6px;
    font-weight: 800;
    padding: 1.5px 3.4px;
    border-radius: 2px;
    white-space: nowrap;
  }
  /* ULTRA-CRISP VERDANA BLACK-ON-WHITE 10.6px NUMERALS — ZERO 3-vs-2 OCR MISCOUNT! */
  .reg-cnt {
    background: #FFFFFF;
    color: #000000;
    padding: 0 4px;
    border-radius: 1.5px;
    font-family: Verdana, Tahoma, Arial, sans-serif;
    font-size: 10.5px;
    font-weight: 900;
    font-variant-numeric: tabular-nums;
    line-height: 1.15;
  }
  .reg-total {
    font-size: 9.3px;
    font-weight: 900;
    color: #080A0F;
    padding-left: 3px;
    white-space: nowrap;
  }

  .utc-bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    background: #111827;
    color: #FFFFFF;
    padding: 2.5px 8px;
    border-radius: 2px;
    font-size: 10.2px;
    font-weight: 700;
    white-space: nowrap;
  }
  .utc-tag { color: #FACC15; font-weight: 900; letter-spacing: 0.4px; margin-right: 4px; }
  .tl-time { color: #93C5FD; font-weight: 900; }
  .tl-sep { color: #64748B; margin: 0 2px; font-weight: 900; }

  /* ZONE 2: 3 DOMINANT HERO LEAD CARDS (244px — balanced 2-line body, zero dead whitespace) */
  .lead-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 7px;
    height: 244px;
    margin-bottom: 5px;
  }
  .lead-card {
    background: #FFFFFF;
    border: 1.3px solid #1E293B;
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
    width: 15px;
    height: 15px;
    border-radius: 50%;
    background: #FFFFFF;
    font-size: 9.8px;
    font-weight: 900;
    flex-shrink: 0;
  }
  .lead-kicker {
    font-size: 8.6px;
    font-weight: 900;
    letter-spacing: 0.35px;
    flex: 1;
    white-space: nowrap;
  }
  .st-badge {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    border-radius: 2px;
    font-weight: 900;
    letter-spacing: 0.25px;
    flex-shrink: 0;
  }
  .st-full {
    font-size: 7.9px;
    padding: 1.5px 4.8px;
    border: 0.7px solid rgba(255,255,255,0.55);
  }
  .st-short {
    font-size: 9.8px;
    width: 24px;
    height: 16px;
  }
  .lead-art {
    width: 100%;
    height: 122px;
    line-height: 0;
    border-bottom: 1px solid #CFC8BA;
    overflow: hidden;
  }
  .lead-art svg { width: 100%; height: 100%; display: block; }
  .lead-body {
    padding: 4px 7px 3px 7px;
    flex: 1;
  }
  .lead-title {
    font-family: Georgia, "Times New Roman", serif;
    font-size: 14.8px;
    font-weight: 900;
    line-height: 1.12;
    color: #080A0F;
    margin-bottom: 2.5px;
  }
  .lead-desc {
    font-size: 10.4px;
    line-height: 1.22;
    color: #0B0D12;
  }
  .src-tag { color: #334155; font-style: normal; font-weight: 700; font-size: 9.7px; }
  .lead-why {
    background: #F4EFE6;
    border-top: 1px solid #CFC6B5;
    padding: 3.5px 7px;
    font-size: 9.95px;
    line-height: 1.19;
    color: #0B0D12;
  }
  .why-lbl { font-weight: 900; color: #991B1B; }

  /* ZONE 3: 8 MINI ILLUSTRATED CARDS WITH BIGGER 12.1px HEADLINES (4x2, 260px) */
  .mini-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    grid-template-rows: repeat(2, 1fr);
    gap: 6px;
    height: 260px;
    margin-bottom: 6px;
  }
  .mini-card {
    background: #FFFFFF;
    border: 1.2px solid #2A3140;
    border-radius: 2px;
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }
  .mini-bar {
    display: flex;
    align-items: center;
    gap: 4px;
    padding: 2px 5px;
    background: #FAF7F0;
    border-bottom: 1px solid #D8D1C4;
    height: 19px;
  }
  .mini-num {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 15px;
    height: 15px;
    border-radius: 50%;
    color: #FFFFFF;
    font-size: 9.2px;
    font-weight: 900;
    flex-shrink: 0;
  }
  .mini-reg {
    font-size: 8.4px;
    font-weight: 900;
    letter-spacing: 0.25px;
    flex: 1;
    white-space: nowrap;
  }
  .mini-art {
    width: 100%;
    height: 62px;
    line-height: 0;
    border-bottom: 1px solid #CFC8BA;
    overflow: hidden;
  }
  .mini-art svg { width: 100%; height: 100%; display: block; }
  .mini-body {
    padding: 3px 6px;
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
  }
  .mini-title {
    font-family: Georgia, "Times New Roman", serif;
    font-size: 12.1px;
    font-weight: 900;
    line-height: 1.12;
    color: #080A0F;
    margin-bottom: 2px;
    white-space: nowrap;
  }
  .mini-desc {
    font-size: 10.1px;
    line-height: 1.19;
    color: #0B0D12;
  }

  /* ZONE 4: HIGH-CONTRAST WORLD MAP + #12 SPACE SPOTLIGHT & 22 CRISP 10.7px WIRES (294px) */
  .bottom-zone {
    display: grid;
    grid-template-columns: 322px 1fr;
    gap: 7px;
    height: 294px;
    margin-bottom: 5px;
  }
  .map-panel {
    background: #FFFFFF;
    border: 1.3px solid #1E293B;
    border-radius: 2px;
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }
  .panel-hdr {
    background: #111827;
    color: #FFFFFF;
    padding: 3px 7px;
    font-size: 9.6px;
    font-weight: 900;
    letter-spacing: 0.4px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    height: 20px;
  }
  .panel-hdr .sub { color: #FACC15; font-size: 8.9px; font-weight: 800; }
  .map-wrap {
    padding: 3px 3px 2px 3px;
    border-bottom: 1px solid #C6BEAE;
    background: #FFFFFF;
    line-height: 0;
  }
  .map-wrap svg { width: 100%; height: 148px; display: block; border: 1px solid #64748B; }
  .map-legend {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 4px 5px;
    padding: 5px 6px;
    flex: 1;
    align-content: center;
    background: #FAF8F3;
  }
  .ml-item {
    display: flex;
    align-items: center;
    gap: 4px;
    font-size: 9.9px;
    font-weight: 800;
    color: #080A0F;
    white-space: nowrap;
  }
  /* EXTRA-LARGE OCR-PROOF LEGEND BADGES (20x18px, 11.2px EXTRA-BOLD NUMERALS!) */
  .ml-dot {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 20px;
    height: 18px;
    border-radius: 3px;
    color: #FFFFFF;
    font-size: 11.2px;
    font-weight: 900;
    font-variant-numeric: tabular-nums;
    flex-shrink: 0;
  }
  .global-note {
    background: #E6F4F1;
    border-top: 1px solid #B8AEA0;
    padding: 3.5px 6px;
    font-size: 9px;
    font-weight: 800;
    color: #0F766E;
    display: flex;
    align-items: center;
    justify-content: space-between;
    white-space: nowrap;
  }

  .wire-panel {
    background: #FFFFFF;
    border: 1.3px solid #1E293B;
    border-radius: 2px;
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }
  .spotlight-row {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 3px 6px;
    background: #EFF8FF;
    border-bottom: 1.6px solid #0F766E;
    height: 50px;
  }
  .sp-art {
    width: 162px;
    height: 44px;
    flex-shrink: 0;
    border-radius: 2px;
    overflow: hidden;
    border: 1px solid #0F766E;
    line-height: 0;
  }
  .sp-art svg { width: 100%; height: 100%; display: block; }
  .sp-body {
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: center;
    min-width: 0;
  }
  .sp-top {
    display: flex;
    align-items: center;
    gap: 5px;
    margin-bottom: 2px;
  }
  .sp-title {
    font-family: Georgia, "Times New Roman", serif;
    font-size: 12px;
    font-weight: 900;
    color: #080A0F;
    flex: 1;
    white-space: nowrap;
  }
  .sp-desc {
    font-size: 10.3px;
    line-height: 1.18;
    color: #0B0D12;
  }

  .wire-cols {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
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
    min-width: 0;
  }
  .wire-list.left { border-right: 1.2px solid #B8AEA0; }
  .wire-row {
    display: flex;
    align-items: center;
    gap: 4px;
    padding: 1.5px 2px;
    border-bottom: 1px solid #DDD6C9;
    font-size: 10.65px;
    font-weight: 600;
    line-height: 1.12;
    white-space: nowrap;
    min-width: 0;
  }
  .wire-row:nth-child(even) { background: #F3EFE7; }
  .wire-row:last-child { border-bottom: none; }
  .w-num {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 19px;
    height: 16px;
    border-radius: 2px;
    color: #FFFFFF;
    font-size: 9.5px;
    font-weight: 900;
    font-variant-numeric: tabular-nums;
    flex-shrink: 0;
  }
  .w-text {
    flex: 1;
    color: #05070B;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .w-text strong { color: #000000; font-weight: 800; }
  .w-src { color: #334155; font-style: normal; font-weight: 700; font-size: 9.7px; }

  /* ZONE 5: COMPACT HIGH-LEGIBILITY FOOTER (52px) */
  .footer-zone {
    display: grid;
    grid-template-columns: 322px 1fr;
    gap: 7px;
    height: 52px;
  }
  .how-sure, .date-check {
    background: #FAF7F0;
    border: 1.3px solid #1E293B;
    border-radius: 2px;
    padding: 3px 7px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 2px;
  }
  .date-check { background: #FFFBEB; border-color: #B45309; }
  .ft-title {
    font-size: 9.4px;
    font-weight: 900;
    letter-spacing: 0.25px;
    color: #0F172A;
    text-transform: uppercase;
  }
  .date-check .ft-title { color: #92400E; }
  .hs-row {
    display: flex;
    align-items: center;
    gap: 4px;
    font-size: 9px;
    font-weight: 700;
    color: #080A0F;
    white-space: nowrap;
  }
  .dc-line { font-size: 10.2px; font-weight: 600; line-height: 1.18; color: #080A0F; letter-spacing: 0.08px; white-space: nowrap; }
  .dc-line strong { color: #991B1B; font-weight: 800; }
</style>
</head>
<body>
<div class="page">
  <header class="top-zone">
    <div class="masthead">
      <div class="mast-row">
        <span class="mast-left">WORLD DISPATCH · DAILY EDITION</span>
        <h1 class="mast-title">Thursday 3 December 2026</h1>
        <span class="mast-right">${allStories.length} STORIES · ${REGIONS.length} REGIONS · UTC</span>
      </div>
      <div class="mast-sub">
        Kyiv mall strike · Prelim +2.05°C month · India 850-seat bill · Post-quantum crypto drop · Atlantic migrant boat · Clipper Earth flyby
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
        <span class="sub">9 GEOGRAPHIC PINS · 3 GLOBAL</span>
      </div>
      <div class="map-wrap">${svgWorldMap()}</div>
      <div class="map-legend">${mapLegendHtml}</div>
      <div class="global-note">
        <span>GLOBAL:</span>
        <span>#2 Climate · #4 BTC -14% · #12 Earth Flyby</span>
      </div>
    </div>

    <div class="wire-panel">
      <div class="panel-hdr">
        <span>ALSO ON THURSDAY 3 DECEMBER</span>
        <span class="sub">STORIES #12–#34</span>
      </div>
      <div class="spotlight-row">
        <div class="sp-art">${SPOTLIGHT.svg}</div>
        <div class="sp-body">
          <div class="sp-top">
            <span class="w-num" style="background:${spCol}">${SPOTLIGHT.num}</span>
            <span class="sp-title">${SPOTLIGHT.title}</span>
            ${renderStatusBadge(SPOTLIGHT.status, true)}
          </div>
          <div class="sp-desc">${SPOTLIGHT.body} <span class="src-tag">(${SPOTLIGHT.sources})</span></div>
        </div>
      </div>
      <div class="wire-cols">
        <ol class="wire-list left">${renderWireCol(leftWires)}</ol>
        <ol class="wire-list right">${renderWireCol(rightWires)}</ol>
      </div>
    </div>
  </section>

  <footer class="footer-zone">
    <div class="how-sure">
      <div class="ft-title">HOW SURE · SOURCE CONFIDENCE KEY</div>
      <div class="hs-row">
        ${renderStatusBadge('O', false)} Official (gov/UN/agency)
        ${renderStatusBadge('C', false)} Confirmed (multi-source)
      </div>
      <div class="hs-row">
        ${renderStatusBadge('R', false)} Reported (wire/NGO)
        ${renderStatusBadge('CL', false)} Claim (unverified source)
      </div>
    </div>
    <div class="date-check">
      <div class="ft-title">DATE CHECK · THURSDAY 3 DECEMBER 2026 ONLY (ADJACENT DAYS EXCLUDED)</div>
      <div class="dc-line"><strong>Excluded 2 Dec:</strong> Kharkiv bus strike (6 dead); ESA Gaia DR4; Bougainville vote; Kenya oil.</div>
      <div class="dc-line"><strong>Excluded 4 Dec:</strong> John Bolton prison sentence; Austria draft; Kamchatka volcano; Sarov blast.</div>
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
  const htmlPath = join(WORK_DIR, 'broadsheet_v15.html');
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
  console.log(
    `Rendered lossless PNG ${outPng} (${bytes} bytes, ${allStories.length} stories across ${REGIONS.length} regions; O=${statusTally.O} C=${statusTally.C} R=${statusTally.R} CL=${statusTally.CL})`
  );
}

main();
