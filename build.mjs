// Generator for Thursday 3 December 2026 World News Broadsheet (1024x1024 PNG) - v10.
// Built from full GLM 5.3 Flash X-ray audit:
// - 34 zero-duplication verified pure 3 Dec 2026 stories across 10 regions (12 illustrated scenes + 22 crisp upright wires)
// - Bigger Hero Leads (268px, 136px art, 15px headlines) & Minis (260px, 64px art) for dominant 300px thumbnail punch
// - New #12 NASA Europa Clipper 3,228 km Earth Flyby illustrated spotlight breaking up the bottom half
// - ZERO italics anywhere (upright crisp sources), vivid high-contrast O/C/R/CL badges, honest 6-window UTC bar,
//   clean non-colliding Climate chart with Prelim hedge, India Parliament headline alignment, and 100% factual accuracy.

import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, statSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const REPO_DIR = import.meta.dirname;
const WORK_DIR = resolve(REPO_DIR, '..', 'work');
mkdirSync(WORK_DIR, { recursive: true });

const REGIONS = [
  { id: 'europe', name: 'Europe', color: '#991B1B', count: 5 },
  { id: 'namerica', name: 'North America', color: '#1E40AF', count: 5 },
  { id: 'mideast', name: 'Middle East', color: '#B45309', count: 4 },
  { id: 'global', name: 'Global', color: '#0F766E', count: 4 },
  { id: 'sasia', name: 'South Asia', color: '#5B21B6', count: 3 },
  { id: 'africa', name: 'Africa', color: '#854D0E', count: 3 },
  { id: 'latam', name: 'Latin America', color: '#065F46', count: 3 },
  { id: 'easia', name: 'East Asia', color: '#3730A3', count: 3 },
  { id: 'seasia', name: 'Southeast Asia', color: '#0369A1', count: 2 },
  { id: 'oceania', name: 'Oceania', color: '#9D174D', count: 2 },
];

const REGION_MAP = Object.fromEntries(REGIONS.map((r) => [r.id, r]));

// Distinct, vivid high-contrast epistemic status colors so O / C / R / CL never blur together
const STATUS_META = {
  O: { label: 'OFFICIAL', short: 'O', bg: '#1D4ED8', fg: '#FFFFFF' },
  C: { label: 'CONFIRMED', short: 'C', bg: '#15803D', fg: '#FFFFFF' },
  R: { label: 'REPORTED', short: 'R', bg: '#D97706', fg: '#FFFFFF' },
  CL: { label: 'CLAIM', short: 'CL', bg: '#DC2626', fg: '#FFFFFF' },
};

const KPIS = [
  { value: '5 DEAD', label: 'Kyiv Oasis Mall Strike', region: 'europe' },
  { value: '+2.05°C', label: 'Nov Prelim Record', region: 'global' },
  { value: '850 SEATS', label: 'India Parliament Bill', region: 'sasia' },
  { value: '-14% BTC', label: 'Post-Quantum Crypto Drop', region: 'global' },
  { value: '224 FEARED', label: 'Boat Off Mauritania', region: 'africa' },
  { value: '4 KILLED', label: 'Saudi Base · Riyadh Hit', region: 'mideast' },
];

// Honest 6-window UTC progression (consistent 4-hour/6-hour windows)
const TIMELINE = [
  { t: '00–06 UTC', text: 'Australia & ASEAN' },
  { t: '06–10 UTC', text: 'Nov +2.05°C & Kyiv' },
  { t: '10–14 UTC', text: 'India 850-Seat Bill' },
  { t: '14–18 UTC', text: 'Senate & EU Pool' },
  { t: '18–20 UTC', text: 'BTC Drops to $50.9K' },
  { t: '20–24 UTC', text: 'Clipper Earth Flyby' },
];

// ============================================================================
// LAYERED EDITORIAL VECTOR ART — LEADS 1-3 (328x136)
// ============================================================================

function svgLead1Kyiv() {
  return `<svg viewBox="0 0 328 136" xmlns="http://www.w3.org/2000/svg" width="328" height="136">
    <defs>
      <linearGradient id="kSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#0B1221"/>
        <stop offset="55%" stop-color="#1E293B"/>
        <stop offset="100%" stop-color="#475569"/>
      </linearGradient>
      <radialGradient id="kGlow" cx="50%" cy="50%" r="38%">
        <stop offset="0%" stop-color="#F97316" stop-opacity="0.78"/>
        <stop offset="55%" stop-color="#EA580C" stop-opacity="0.24"/>
        <stop offset="100%" stop-color="#0B1221" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="kGlass" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#CBD5E1"/>
        <stop offset="100%" stop-color="#64748B"/>
      </linearGradient>
    </defs>
    <rect width="328" height="136" fill="url(#kSky)"/>
    <rect width="328" height="136" fill="url(#kGlow)"/>

    <!-- Distant Kyiv Obolon apartment blocks -->
    <rect x="4" y="34" width="28" height="84" fill="#1E293B" stroke="#334155" stroke-width="0.6"/>
    <g fill="#475569">
      <rect x="8" y="42" width="4" height="5"/><rect x="15" y="42" width="4" height="5"/><rect x="22" y="42" width="4" height="5"/>
      <rect x="8" y="52" width="4" height="5"/><rect x="15" y="52" width="4" height="5"/><rect x="22" y="52" width="4" height="5"/>
      <rect x="8" y="62" width="4" height="5"/><rect x="22" y="62" width="4" height="5"/>
      <rect x="8" y="72" width="4" height="5"/><rect x="15" y="72" width="4" height="5"/>
    </g>
    <rect x="15" y="62" width="4" height="5" fill="#FDE68A" opacity="0.72"/>
    <rect x="36" y="52" width="24" height="66" fill="#0F172A" stroke="#334155" stroke-width="0.6"/>
    <rect x="41" y="59" width="4" height="4" fill="#475569"/><rect x="49" y="59" width="4" height="4" fill="#FDE68A" opacity="0.55"/>
    <rect x="41" y="68" width="4" height="4" fill="#475569"/><rect x="49" y="68" width="4" height="4" fill="#475569"/>

    <rect x="268" y="38" width="26" height="80" fill="#1E293B" stroke="#334155" stroke-width="0.6"/>
    <g fill="#475569">
      <rect x="272" y="46" width="4" height="5"/><rect x="279" y="46" width="4" height="5"/><rect x="286" y="46" width="4" height="5"/>
      <rect x="272" y="56" width="4" height="5"/><rect x="286" y="56" width="4" height="5"/>
      <rect x="272" y="66" width="4" height="5"/><rect x="279" y="66" width="4" height="5"/>
    </g>
    <rect x="279" y="56" width="4" height="5" fill="#FDE68A" opacity="0.62"/>
    <rect x="298" y="50" width="26" height="68" fill="#0F172A" stroke="#334155" stroke-width="0.6"/>

    <!-- Layered billowing smoke plume -->
    <circle cx="152" cy="44" r="20" fill="#475569" opacity="0.9"/>
    <circle cx="170" cy="30" r="26" fill="#334155" opacity="0.88"/>
    <circle cx="196" cy="21" r="24" fill="#475569" opacity="0.78"/>
    <circle cx="222" cy="14" r="19" fill="#334155" opacity="0.68"/>
    <circle cx="140" cy="34" r="15" fill="#64748B" opacity="0.65"/>

    <!-- Incoming missile trajectory -->
    <line x1="262" y1="4" x2="167" y2="56" stroke="#FCA5A5" stroke-width="2.4" stroke-dasharray="6 3"/>
    <polygon points="164,57 176,49 173,56" fill="#FEF08A"/>

    <!-- Modern Oasis Mall facade -->
    <rect x="64" y="64" width="200" height="52" fill="#E2E8F0" stroke="#0F172A" stroke-width="1.5"/>
    <rect x="64" y="64" width="200" height="7" fill="#94A3B8"/>
    <!-- Glass atrium roof -->
    <path d="M106,64 Q164,24 222,64 Z" fill="url(#kGlass)" stroke="#0F172A" stroke-width="1.5"/>
    <line x1="135" y1="46" x2="135" y2="64" stroke="#334155" stroke-width="1.1"/>
    <line x1="193" y1="46" x2="193" y2="64" stroke="#334155" stroke-width="1.1"/>
    <path d="M117,57 Q164,37 211,57" fill="none" stroke="#334155" stroke-width="1"/>

    <!-- Shattered atrium breach & fire -->
    <polygon points="139,49 156,57 164,40 174,55 189,47 183,73 145,73" fill="#0F172A"/>
    <polygon points="147,69 157,42 164,60 171,40 180,69" fill="#EA580C"/>
    <polygon points="153,69 162,48 167,62 172,50 176,69" fill="#FACC15"/>
    <polygon points="159,69 164,57 169,69" fill="#FEF9C3"/>

    <!-- Storefront glazing -->
    <g fill="#1E293B" stroke="#475569" stroke-width="0.7">
      <rect x="72" y="76" width="28" height="22"/>
      <rect x="106" y="76" width="28" height="22"/>
      <rect x="194" y="76" width="28" height="22"/>
      <rect x="228" y="76" width="28" height="22"/>
    </g>
    <line x1="76" y1="78" x2="85" y2="96" stroke="#94A3B8" stroke-width="1.1" opacity="0.45"/>
    <line x1="110" y1="78" x2="119" y2="96" stroke="#94A3B8" stroke-width="1.1" opacity="0.45"/>
    <line x1="198" y1="78" x2="207" y2="96" stroke="#94A3B8" stroke-width="1.1" opacity="0.45"/>
    <line x1="232" y1="78" x2="241" y2="96" stroke="#94A3B8" stroke-width="1.1" opacity="0.45"/>
    <rect x="142" y="80" width="44" height="36" fill="#0F172A"/>

    <!-- Street & emergency responders -->
    <rect x="0" y="114" width="328" height="22" fill="#0F172A"/>
    <rect x="0" y="114" width="328" height="2.5" fill="#CBD5E1" opacity="0.65"/>
    <circle cx="94" cy="105" r="3.2" fill="#FACC15"/>
    <rect x="91" y="108" width="6.2" height="10" rx="1" fill="#F97316"/>
    <circle cx="107" cy="105" r="3.2" fill="#FACC15"/>
    <rect x="104" y="108" width="6.2" height="10" rx="1" fill="#F97316"/>
    <!-- Ambulance -->
    <rect x="120" y="99" width="44" height="17" rx="2" fill="#F8FAFC" stroke="#0F172A" stroke-width="1.2"/>
    <rect x="152" y="101" width="10" height="7" fill="#38BDF8"/>
    <rect x="133" y="101" width="3.4" height="10.5" fill="#DC2626"/>
    <rect x="129.5" y="104.5" width="10.5" height="3.4" fill="#DC2626"/>
    <rect x="148" y="96.5" width="5" height="2.5" fill="#3B82F6"/>
    <circle cx="150.5" cy="98" r="5.5" fill="#3B82F6" opacity="0.38"/>
    <circle cx="130" cy="117" r="3.4" fill="#1E293B" stroke="#E2E8F0" stroke-width="1.1"/>
    <circle cx="154" cy="117" r="3.4" fill="#1E293B" stroke="#E2E8F0" stroke-width="1.1"/>

    <!-- Corner badges -->
    <rect x="6" y="6" width="100" height="18" rx="2" fill="#0F172A" opacity="0.92"/>
    <text x="56" y="18.2" text-anchor="middle" fill="#F8FAFC" font-family="Arial,sans-serif" font-weight="800" font-size="9">KYIV · OBOLON</text>
    <rect x="180" y="107" width="142" height="23" rx="2.5" fill="#991B1B" stroke="#FEF9C3" stroke-width="1.2"/>
    <text x="251" y="122" text-anchor="middle" fill="#FEF9C3" font-family="Arial,sans-serif" font-weight="900" font-size="10.6">5 DEAD · 26+ INJURED</text>
  </svg>`;
}

function svgLead2Climate() {
  return `<svg viewBox="0 0 328 136" xmlns="http://www.w3.org/2000/svg" width="328" height="136">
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
    <rect width="328" height="136" fill="url(#cBg)"/>

    <!-- Vertical gridlines -->
    <g stroke="#24344D" stroke-width="0.8">
      <line x1="50" y1="16" x2="50" y2="112"/>
      <line x1="102" y1="16" x2="102" y2="112"/>
      <line x1="154" y1="16" x2="154" y2="112"/>
      <line x1="206" y1="16" x2="206" y2="112"/>
      <line x1="258" y1="16" x2="258" y2="112"/>
      <line x1="308" y1="16" x2="308" y2="112"/>
    </g>

    <!-- Horizontal temperature reference lines -->
    <line x1="48" y1="112" x2="318" y2="112" stroke="#475569" stroke-width="1"/>
    <line x1="48" y1="75" x2="318" y2="75" stroke="#FBBF24" stroke-width="1.5" stroke-dasharray="5 3"/>
    <line x1="48" y1="38" x2="318" y2="38" stroke="#F87171" stroke-width="1.7" stroke-dasharray="6 3"/>

    <!-- Y-axis labels -->
    <text x="43" y="115" text-anchor="end" fill="#CBD5E1" font-family="Arial,sans-serif" font-weight="800" font-size="9.4">+1.0°C</text>
    <text x="43" y="78" text-anchor="end" fill="#FDE68A" font-family="Arial,sans-serif" font-weight="900" font-size="9.4">+1.5°C</text>
    <text x="43" y="41" text-anchor="end" fill="#FCA5A5" font-family="Arial,sans-serif" font-weight="900" font-size="9.4">+2.0°C</text>

    <!-- Benchmark annotations (well clear of trendline) -->
    <text x="55" y="69" fill="#FDE68A" font-family="Arial,sans-serif" font-weight="800" font-size="8.8">PARIS 1.5°C BENCHMARK</text>
    <text x="55" y="32" fill="#FCA5A5" font-family="Arial,sans-serif" font-weight="800" font-size="8.8">2.0°C THRESHOLD</text>

    <!-- Monthly anomaly area & trendline -->
    <path d="M50,104 L76,100 L102,97 L128,92 L154,88 L180,82 L206,75 L232,54 L258,61 L283,56 L308,30 L308,112 L50,112 Z" fill="url(#cArea)"/>
    <polyline points="50,104 76,100 102,97 128,92 154,88 180,82 206,75 232,54 258,61 283,56 308,30" fill="none" stroke="#FB923C" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round"/>

    <!-- Prior record Dec 2023 (+1.78°C) — positioned cleanly in open space well below line! -->
    <circle cx="232" cy="54" r="3.8" fill="#FBBF24" stroke="#0B1324" stroke-width="1.2"/>
    <line x1="232" y1="58" x2="232" y2="91" stroke="#CBD5E1" stroke-width="1" stroke-dasharray="2 2"/>
    <rect x="180" y="92" width="104" height="15" rx="2" fill="#0B1324" opacity="0.88"/>
    <text x="232" y="102.8" text-anchor="middle" fill="#FDE68A" font-family="Arial,sans-serif" font-weight="800" font-size="8.8">Dec 2023 (+1.78°C)</text>

    <!-- Nov 2026 +2.05°C peak -->
    <circle cx="308" cy="30" r="13" fill="url(#cPeak)"/>
    <circle cx="308" cy="30" r="4.8" fill="#EF4444" stroke="#FEF9C3" stroke-width="1.8"/>

    <!-- X-axis years -->
    <text x="50" y="127" fill="#CBD5E1" font-family="Arial,sans-serif" font-weight="800" font-size="8.8">2016</text>
    <text x="154" y="127" text-anchor="middle" fill="#CBD5E1" font-family="Arial,sans-serif" font-weight="800" font-size="8.8">2020</text>
    <text x="232" y="127" text-anchor="middle" fill="#CBD5E1" font-family="Arial,sans-serif" font-weight="800" font-size="8.8">2023</text>
    <text x="312" y="127" text-anchor="end" fill="#FEF08A" font-family="Arial,sans-serif" font-weight="900" font-size="9.2">NOV 2026</text>

    <!-- Top-right crisp callout pill -->
    <rect x="174" y="5" width="148" height="21" rx="2.5" fill="#0F766E" stroke="#99F6E4" stroke-width="1.2"/>
    <text x="248" y="19" text-anchor="middle" fill="#FFFFFF" font-family="Arial,sans-serif" font-weight="900" font-size="10.4">+2.05°C · PRELIM</text>
  </svg>`;
}

function svgLead3India() {
  return `<svg viewBox="0 0 328 136" xmlns="http://www.w3.org/2000/svg" width="328" height="136">
    <defs>
      <linearGradient id="iBg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#FDF8EE"/>
        <stop offset="100%" stop-color="#F2E6CE"/>
      </linearGradient>
      <linearGradient id="iStone" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#E7C288"/>
        <stop offset="100%" stop-color="#C88D4B"/>
      </linearGradient>
    </defs>
    <rect width="328" height="136" fill="url(#iBg)"/>

    <!-- Indian tricolor accent ribbon -->
    <rect x="0" y="130" width="110" height="6" fill="#EA580C" opacity="0.88"/>
    <rect x="110" y="130" width="108" height="6" fill="#FFFFFF"/>
    <rect x="218" y="130" width="110" height="6" fill="#15803D" opacity="0.88"/>

    <!-- Detailed Sansad Bhavan architectural elevation (left) -->
    <g transform="translate(8, 30)">
      <path d="M36,26 Q58,2 80,26 Z" fill="#B45309" stroke="#78350F" stroke-width="1.1"/>
      <rect x="55" y="4" width="6" height="8" fill="#78350F"/>
      <circle cx="58" cy="3" r="2.4" fill="#D97706"/>
      <rect x="14" y="26" width="88" height="9" rx="1" fill="#D97706" stroke="#78350F" stroke-width="0.9"/>
      <rect x="8" y="35" width="100" height="5" fill="#9A3412"/>
      <rect x="10" y="40" width="96" height="42" fill="url(#iStone)" stroke="#78350F" stroke-width="1"/>
      <g fill="#78350F">
        <rect x="15" y="44" width="5" height="35"/><rect x="25" y="44" width="5" height="35"/>
        <rect x="35" y="44" width="5" height="35"/><rect x="45" y="44" width="5" height="35"/>
        <rect x="55.5" y="44" width="5" height="35"/><rect x="66" y="44" width="5" height="35"/>
        <rect x="76" y="44" width="5" height="35"/><rect x="86" y="44" width="5" height="35"/>
        <rect x="96" y="44" width="5" height="35"/>
      </g>
      <rect x="4" y="82" width="108" height="5" fill="#9A3412"/>
      <rect x="0" y="87" width="116" height="5" fill="#78350F"/>
    </g>

    <!-- Precision Dual-Ring Parliamentary Hemicycle (right) -->
    <g transform="translate(228, 112)">
      <path d="M-84,0 A84,84 0 0,1 84,0" fill="none" stroke="#5B21B6" stroke-width="14.5"/>
      <path d="M-67,0 A67,67 0 0,1 67,0" fill="none" stroke="#7C3AED" stroke-width="8.5" stroke-dasharray="4 2.5"/>
      <path d="M42,-72.7 A84,84 0 0,1 84,0" fill="none" stroke="#DB2777" stroke-width="14.5"/>
      <path d="M33.5,-58 A67,67 0 0,1 67,0" fill="none" stroke="#F472B6" stroke-width="8.5" stroke-dasharray="4 2.5"/>
      <path d="M-51,0 A51,51 0 0,1 51,0" fill="none" stroke="#94A3B8" stroke-width="4.2" stroke-dasharray="3 2"/>
      <text x="0" y="-22" text-anchor="middle" fill="#1E1B4B" font-family="Arial,sans-serif" font-weight="900" font-size="15.5">543 → 850</text>
      <text x="0" y="-6" text-anchor="middle" fill="#5B21B6" font-family="Arial,sans-serif" font-weight="800" font-size="8.8">LOK SABHA SEATS</text>
    </g>

    <rect x="6" y="6" width="108" height="18" rx="2" fill="#1E1B4B"/>
    <text x="60" y="18.2" text-anchor="middle" fill="#FEF3C7" font-family="Arial,sans-serif" font-weight="800" font-size="8.8">NEW DELHI, INDIA</text>
    <rect x="166" y="6" width="156" height="20" rx="2.5" fill="#5B21B6" stroke="#FBCFE8" stroke-width="1.1"/>
    <text x="244" y="19.2" text-anchor="middle" fill="#FFFFFF" font-family="Arial,sans-serif" font-weight="900" font-size="9.8">850 SEATS · 33% WOMEN</text>
  </svg>`;
}

// ============================================================================
// LAYERED EDITORIAL VECTOR ART — MINIS 4-11 (244x64)
// ============================================================================

function svgMini4Bitcoin() {
  return `<svg viewBox="0 0 244 64" xmlns="http://www.w3.org/2000/svg" width="244" height="64">
    <defs>
      <linearGradient id="m4Bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#0B1220"/>
        <stop offset="100%" stop-color="#1E1B2E"/>
      </linearGradient>
      <linearGradient id="m4Drop" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#EF4444" stop-opacity="0.54"/>
        <stop offset="100%" stop-color="#EF4444" stop-opacity="0.02"/>
      </linearGradient>
    </defs>
    <rect width="244" height="64" fill="url(#m4Bg)"/>
    <g stroke="#1E293B" stroke-width="0.7">
      <line x1="0" y1="16" x2="244" y2="16"/><line x1="0" y1="34" x2="244" y2="34"/><line x1="0" y1="52" x2="244" y2="52"/>
      <line x1="60" y1="0" x2="60" y2="64"/><line x1="120" y1="0" x2="120" y2="64"/><line x1="180" y1="0" x2="180" y2="64"/>
    </g>
    <polygon points="30,10 47,20 47,44 30,54 13,44 13,20" fill="#172554" stroke="#38BDF8" stroke-width="1.3" stroke-dasharray="6 2"/>
    <circle cx="30" cy="32" r="11.5" fill="#F59E0B" stroke="#FEF3C7" stroke-width="1.2"/>
    <text x="30" y="37" text-anchor="middle" fill="#0F172A" font-family="Arial,sans-serif" font-weight="900" font-size="14.5">₿</text>
    <polyline points="42,10 36,21 41,24 34,36" fill="none" stroke="#F87171" stroke-width="1.6"/>

    <path d="M56,13 L84,16 L108,23 L132,21 L156,36 L180,33 L204,49 L234,56 L234,64 L56,64 Z" fill="url(#m4Drop)"/>
    <polyline points="56,13 84,16 108,23 132,21 156,36 180,33 204,49 234,56" fill="none" stroke="#EF4444" stroke-width="2.8" stroke-linejoin="round"/>
    <g fill="#F87171">
      <rect x="106" y="21" width="4" height="11"/><rect x="154" y="30" width="4" height="13"/>
      <rect x="202" y="42" width="4" height="13"/><rect x="231" y="49" width="4" height="10"/>
    </g>
    <circle cx="234" cy="56" r="3.6" fill="#FEF08A" stroke="#DC2626" stroke-width="1.5"/>

    <rect x="130" y="5" width="108" height="19" rx="2.5" fill="#991B1B" stroke="#FECACA" stroke-width="1.1"/>
    <text x="184" y="18" text-anchor="middle" fill="#FFFFFF" font-family="Arial,sans-serif" font-weight="900" font-size="9.8">-14% · $50.9K</text>
  </svg>`;
}

function svgMini5Saudi() {
  return `<svg viewBox="0 0 244 64" xmlns="http://www.w3.org/2000/svg" width="244" height="64">
    <defs>
      <linearGradient id="m5Sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#27120A"/>
        <stop offset="60%" stop-color="#6B2B14"/>
        <stop offset="100%" stop-color="#B45309"/>
      </linearGradient>
    </defs>
    <rect width="244" height="64" fill="url(#m5Sky)"/>
    <path d="M0,53 Q45,45 95,53 L95,64 L0,64 Z" fill="#1C100B"/>
    <rect x="12" y="45" width="32" height="11" fill="#291710"/>
    <rect x="22" y="39" width="5" height="6" fill="#451A03"/>
    <g fill="#18121E">
      <rect x="130" y="37" width="12" height="27"/>
      <rect x="145" y="28" width="14" height="36"/>
      <path d="M164,64 L166,14 L173,14 L175,24 L181,24 L183,14 L190,14 L192,64 Z"/>
      <rect x="197" y="33" width="14" height="31"/>
      <polygon points="216,64 222,22 228,64"/>
      <rect x="230" y="41" width="12" height="23"/>
    </g>
    <g fill="#FDE68A" opacity="0.65">
      <rect x="149" y="34" width="2" height="16"/><rect x="177" y="30" width="2" height="23"/>
      <rect x="202" y="39" width="2" height="14"/>
    </g>
    <path d="M14,51 Q64,6 116,22" fill="none" stroke="#FCA5A5" stroke-width="2.1" stroke-dasharray="4 3"/>
    <line x1="158" y1="55" x2="116" y2="22" stroke="#6EE7B7" stroke-width="1.7"/>
    <circle cx="116" cy="22" r="10" fill="#F97316" opacity="0.48"/>
    <polygon points="116,12 119,19 126,20 120,24 122,31 116,26 110,31 112,24 106,20 113,19" fill="#FEF08A"/>

    <rect x="132" y="5" width="106" height="19" rx="2.5" fill="#1C100B" stroke="#FDE68A" stroke-width="1.1"/>
    <text x="185" y="18" text-anchor="middle" fill="#FEF9C3" font-family="Arial,sans-serif" font-weight="900" font-size="9.6">4 DEAD · 4 HURT</text>
  </svg>`;
}

function svgMini6Mauritania() {
  return `<svg viewBox="0 0 244 64" xmlns="http://www.w3.org/2000/svg" width="244" height="64">
    <defs>
      <linearGradient id="m6Sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#07192E"/>
        <stop offset="100%" stop-color="#143D66"/>
      </linearGradient>
      <linearGradient id="m6Beam" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#FEF08A" stop-opacity="0.52"/>
        <stop offset="100%" stop-color="#FEF08A" stop-opacity="0"/>
      </linearGradient>
    </defs>
    <rect width="244" height="64" fill="url(#m6Sky)"/>
    <polygon points="18,15 142,46 88,61" fill="url(#m6Beam)"/>
    <circle cx="18" cy="15" r="3" fill="#FEF9C3"/>
    <line x1="0" y1="32" x2="244" y2="32" stroke="#38BDF8" stroke-width="0.6" opacity="0.45"/>
    <path d="M0,40 Q32,31 64,40 T128,40 T192,40 T244,38 L244,64 L0,64 Z" fill="#0F3457"/>
    <g transform="translate(88, 40) rotate(-13)">
      <path d="M-38,-2 L42,-4 L30,9 L-28,9 Z" fill="#7C2D12" stroke="#FDBA74" stroke-width="1"/>
      <path d="M-38,-2 Q-43,-6 -40,-10 L-33,-2 Z" fill="#9A3412"/>
      <g fill="#0F172A">
        <circle cx="-22" cy="-5" r="2.2"/><circle cx="-15" cy="-6" r="2.2"/><circle cx="-8" cy="-5" r="2.2"/>
        <circle cx="-1" cy="-6" r="2.2"/><circle cx="6" cy="-5" r="2.2"/><circle cx="13" cy="-6" r="2.2"/>
        <circle cx="20" cy="-5" r="2.2"/><circle cx="27" cy="-6" r="2.2"/>
      </g>
    </g>
    <path d="M0,49 Q30,42 60,49 T120,49 T180,49 T244,47 L244,64 L0,64 Z" fill="#082440"/>
    <path d="M0,57 Q36,51 72,57 T144,57 T216,57 T244,56" fill="none" stroke="#7DD3FC" stroke-width="1.3" opacity="0.65"/>

    <rect x="130" y="5" width="108" height="19" rx="2.5" fill="#7C2D12" stroke="#FED7AA" stroke-width="1.1"/>
    <text x="184" y="18" text-anchor="middle" fill="#FFFFFF" font-family="Arial,sans-serif" font-weight="900" font-size="9.6">224 FEARED DEAD</text>
  </svg>`;
}

function svgMini7Senate() {
  return `<svg viewBox="0 0 244 64" xmlns="http://www.w3.org/2000/svg" width="244" height="64">
    <defs>
      <linearGradient id="m7Bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#0B1933"/>
        <stop offset="100%" stop-color="#1D3A6D"/>
      </linearGradient>
    </defs>
    <rect width="244" height="64" fill="url(#m7Bg)"/>
    <g stroke="#3B82F6" stroke-width="0.7" opacity="0.28">
      <line x1="90" y1="20" x2="145" y2="20"/><line x1="90" y1="36" x2="145" y2="36"/><line x1="90" y1="52" x2="145" y2="52"/>
    </g>
    <g transform="translate(10, 5)">
      <rect x="27" y="2" width="4" height="6" fill="#E2E8F0"/>
      <path d="M23,11 Q29,5 35,11 Z" fill="#F8FAFC"/>
      <rect x="24" y="11" width="10" height="5" fill="#CBD5E1"/>
      <path d="M12,35 Q29,12 46,35 Z" fill="#F1F5F9" stroke="#94A3B8" stroke-width="0.8"/>
      <line x1="29" y1="16" x2="29" y2="35" stroke="#94A3B8" stroke-width="0.8"/>
      <line x1="21" y1="19" x2="21" y2="35" stroke="#94A3B8" stroke-width="0.7"/>
      <line x1="37" y1="19" x2="37" y2="35" stroke="#94A3B8" stroke-width="0.7"/>
      <rect x="6" y="35" width="46" height="5" fill="#CBD5E1"/>
      <rect x="2" y="40" width="54" height="19" fill="#E2E8F0"/>
      <g fill="#475569">
        <rect x="7" y="42" width="3" height="15"/><rect x="14" y="42" width="3" height="15"/>
        <rect x="21" y="42" width="3" height="15"/><rect x="28" y="42" width="3" height="15"/>
        <rect x="35" y="42" width="3" height="15"/><rect x="42" y="42" width="3" height="15"/>
        <rect x="49" y="42" width="3" height="15"/>
      </g>
    </g>
    <g transform="translate(84, 12)">
      <g stroke="#FBBF24" stroke-width="1.4">
        <line x1="7" y1="0" x2="7" y2="5"/><line x1="14" y1="0" x2="14" y2="5"/><line x1="21" y1="0" x2="21" y2="5"/><line x1="28" y1="0" x2="28" y2="5"/><line x1="35" y1="0" x2="35" y2="5"/>
        <line x1="7" y1="39" x2="7" y2="44"/><line x1="14" y1="39" x2="14" y2="44"/><line x1="21" y1="39" x2="21" y2="44"/><line x1="28" y1="39" x2="28" y2="44"/><line x1="35" y1="39" x2="35" y2="44"/>
        <line x1="0" y1="10" x2="5" y2="10"/><line x1="0" y1="18" x2="5" y2="18"/><line x1="0" y1="26" x2="5" y2="26"/><line x1="0" y1="34" x2="5" y2="34"/>
        <line x1="39" y1="10" x2="44" y2="10"/><line x1="39" y1="18" x2="44" y2="18"/><line x1="39" y1="26" x2="44" y2="26"/><line x1="39" y1="34" x2="44" y2="34"/>
      </g>
      <rect x="5" y="5" width="34" height="34" rx="2.5" fill="#15803D" stroke="#86EFAC" stroke-width="1.3"/>
      <rect x="11" y="11" width="22" height="22" rx="1.5" fill="#0F172A" stroke="#4ADE80" stroke-width="1"/>
      <text x="22" y="25.5" text-anchor="middle" fill="#86EFAC" font-family="Arial,sans-serif" font-weight="900" font-size="9.5">AI</text>
    </g>

    <rect x="134" y="5" width="104" height="19" rx="2.5" fill="#1E3A8A" stroke="#BFDBFE" stroke-width="1.1"/>
    <text x="186" y="18" text-anchor="middle" fill="#FFFFFF" font-family="Arial,sans-serif" font-weight="900" font-size="9.6">SENATE · AI CHIPS</text>
  </svg>`;
}

function svgMini8Tianjin() {
  return `<svg viewBox="0 0 244 64" xmlns="http://www.w3.org/2000/svg" width="244" height="64">
    <defs>
      <linearGradient id="m8Sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#1E1B4B"/>
        <stop offset="65%" stop-color="#4C1D95"/>
        <stop offset="100%" stop-color="#BE185D"/>
      </linearGradient>
    </defs>
    <rect width="244" height="64" fill="url(#m8Sky)"/>
    <g stroke="#F59E0B" stroke-width="1.7" fill="none">
      <line x1="22" y1="46" x2="26" y2="13"/><line x1="36" y1="46" x2="32" y2="13"/>
      <line x1="10" y1="17" x2="56" y2="17"/><line x1="29" y1="11" x2="54" y2="17"/><line x1="29" y1="11" x2="12" y2="17"/>
      <line x1="70" y1="46" x2="74" y2="17"/><line x1="84" y1="46" x2="80" y2="17"/>
      <line x1="58" y1="21" x2="104" y2="21"/><line x1="77" y1="15" x2="102" y2="21"/>
    </g>
    <rect x="14" y="40" width="16" height="6" fill="#DC2626" stroke="#1E1B4B" stroke-width="0.6"/>
    <rect x="31" y="40" width="16" height="6" fill="#0284C7" stroke="#1E1B4B" stroke-width="0.6"/>
    <rect x="22" y="34" width="16" height="6" fill="#F59E0B" stroke="#1E1B4B" stroke-width="0.6"/>
    <rect x="54" y="40" width="16" height="6" fill="#059669" stroke="#1E1B4B" stroke-width="0.6"/>
    <rect x="71" y="40" width="16" height="6" fill="#DC2626" stroke="#1E1B4B" stroke-width="0.6"/>
    <rect x="62" y="34" width="16" height="6" fill="#0284C7" stroke="#1E1B4B" stroke-width="0.6"/>
    <rect x="112" y="38" width="122" height="9" rx="2" fill="#14532D" stroke="#FDE68A" stroke-width="0.8"/>
    <rect x="118" y="40.5" width="108" height="2" fill="#FACC15" opacity="0.85"/>
    <rect x="0" y="46" width="244" height="4" fill="#0F172A"/>
    <rect x="0" y="50" width="244" height="14" fill="#0F172A" opacity="0.85"/>
    <line x1="18" y1="54" x2="86" y2="54" stroke="#F59E0B" stroke-width="1" opacity="0.45"/>
    <line x1="120" y1="58" x2="220" y2="58" stroke="#F472B6" stroke-width="1" opacity="0.4"/>

    <rect x="136" y="5" width="102" height="19" rx="2.5" fill="#1E1B4B" stroke="#C7D2FE" stroke-width="1.1"/>
    <text x="187" y="18" text-anchor="middle" fill="#FFFFFF" font-family="Arial,sans-serif" font-weight="900" font-size="9.6">TIANJIN · DAY 3</text>
  </svg>`;
}

function svgMini9Venezuela() {
  return `<svg viewBox="0 0 244 64" xmlns="http://www.w3.org/2000/svg" width="244" height="64">
    <defs>
      <linearGradient id="m9Sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#052E24"/>
        <stop offset="100%" stop-color="#0F5132"/>
      </linearGradient>
    </defs>
    <rect width="244" height="64" fill="url(#m9Sky)"/>
    <path d="M0,50 L34,26 L72,35 L112,18 L156,35 L198,25 L244,45 L244,64 L0,64 Z" fill="#064E3B"/>
    <path d="M0,55 L46,38 L94,45 L138,32 L188,46 L244,52 L244,64 L0,64 Z" fill="#022C22"/>
    <g fill="#10B981" opacity="0.58">
      <rect x="28" y="46" width="8" height="18"/><rect x="39" y="42" width="9" height="22"/>
      <rect x="52" y="47" width="7" height="17"/><rect x="63" y="44" width="10" height="20"/>
      <rect x="78" y="49" width="8" height="15"/>
    </g>
    <path d="M224,29 Q144,-2 58,43" fill="none" stroke="#FDE047" stroke-width="2.1" stroke-dasharray="4 3"/>
    <circle cx="58" cy="43" r="4.2" fill="#FDE047" stroke="#052E24" stroke-width="1.2"/>
    <polygon points="104,19 116,16 111,22 114,25 107,23" fill="#FFFFFF"/>

    <rect x="136" y="5" width="102" height="19" rx="2.5" fill="#064E3B" stroke="#A7F3D0" stroke-width="1.1"/>
    <text x="187" y="18" text-anchor="middle" fill="#FFFFFF" font-family="Arial,sans-serif" font-weight="900" font-size="9.6">EXILE RETURN</text>
  </svg>`;
}

function svgMini10Asean() {
  return `<svg viewBox="0 0 244 64" xmlns="http://www.w3.org/2000/svg" width="244" height="64">
    <defs>
      <linearGradient id="m10Sky" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#082F49"/>
        <stop offset="100%" stop-color="#0369A1"/>
      </linearGradient>
    </defs>
    <rect width="244" height="64" fill="url(#m10Sky)"/>
    <g fill="#0E7490" stroke="#67E8F9" stroke-width="0.7" opacity="0.85">
      <path d="M12,35 L28,29 L34,44 L22,50 Z"/>
      <path d="M44,45 L66,43 L74,54 L50,57 Z"/>
      <path d="M98,27 L112,25 L118,42 L104,46 Z"/>
      <path d="M108,48 L124,47 L128,57 L112,59 Z"/>
      <path d="M150,25 L182,18 L192,35 L158,38 Z"/>
    </g>
    <g fill="none" stroke="#FDE047" stroke-width="1.5" stroke-dasharray="3 2.5">
      <path d="M24,40 Q66,18 108,35"/>
      <path d="M58,50 Q84,40 108,35"/>
      <path d="M108,35 Q142,14 174,27"/>
    </g>
    <circle cx="24" cy="40" r="2.8" fill="#FDE047"/>
    <circle cx="58" cy="50" r="2.8" fill="#FDE047"/>
    <circle cx="108" cy="35" r="3.6" fill="#FFFFFF" stroke="#082F49" stroke-width="1"/>
    <circle cx="174" cy="27" r="2.8" fill="#FDE047"/>
    <g transform="translate(68, 22) rotate(-14)">
      <path d="M-16,2 L18,0 L22,2 L18,4 L-16,4 Z" fill="#FFFFFF"/>
      <polygon points="-2,1 -10,-9 -4,-9 6,1" fill="#E0F2FE"/>
      <polygon points="-2,3 -10,11 -4,11 6,3" fill="#BAE6FD"/>
      <polygon points="-14,1 -19,-5 -15,-5 -10,1" fill="#38BDF8"/>
    </g>

    <rect x="132" y="5" width="106" height="19" rx="2.5" fill="#082F49" stroke="#BAE6FD" stroke-width="1.1"/>
    <text x="185" y="18" text-anchor="middle" fill="#FFFFFF" font-family="Arial,sans-serif" font-weight="900" font-size="9.6">AIR-CARGO PACT</text>
  </svg>`;
}

function svgMini11Australia() {
  return `<svg viewBox="0 0 244 64" xmlns="http://www.w3.org/2000/svg" width="244" height="64">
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
    <rect width="244" height="64" fill="url(#m11Bg)"/>
    <circle cx="64" cy="34" r="32" fill="none" stroke="#FDBA74" stroke-width="0.8" stroke-dasharray="3 3" opacity="0.45"/>
    <circle cx="64" cy="34" r="45" fill="none" stroke="#FB923C" stroke-width="0.7" stroke-dasharray="3 3" opacity="0.3"/>

    <path d="M26,24 L38,16 L50,14 L58,9 L66,14 L74,10 L82,18 L92,24 L98,35 L94,46 L84,53 L74,50 L66,46 L56,43 L44,46 L30,43 L22,34 Z" fill="url(#m11Heat)" stroke="#FEF9C3" stroke-width="1.3"/>
    <polygon points="81,55 88,55 86,61 82,60" fill="#F97316" stroke="#FEF9C3" stroke-width="0.9"/>
    <path d="M40,24 Q62,18 82,28" fill="none" stroke="#7C2D12" stroke-width="0.9" stroke-dasharray="2 2"/>
    <path d="M36,34 Q60,28 84,38" fill="none" stroke="#7C2D12" stroke-width="0.9" stroke-dasharray="2 2"/>

    <g transform="translate(115, 7)">
      <rect x="2" y="2" width="8" height="38" rx="4" fill="#1F2937" stroke="#FDE68A" stroke-width="1"/>
      <rect x="4" y="8" width="4" height="32" rx="2" fill="#EF4444"/>
      <circle cx="6" cy="44" r="7.2" fill="#EF4444" stroke="#FDE68A" stroke-width="1.2"/>
      <line x1="12" y1="10" x2="17" y2="10" stroke="#FEF08A" stroke-width="1"/>
      <line x1="12" y1="19" x2="16" y2="19" stroke="#FDBA74" stroke-width="0.9"/>
      <line x1="12" y1="28" x2="16" y2="28" stroke="#FDBA74" stroke-width="0.9"/>
    </g>

    <rect x="134" y="5" width="104" height="19" rx="2.5" fill="#7F1D1D" stroke="#FEF08A" stroke-width="1.1"/>
    <text x="186" y="18" text-anchor="middle" fill="#FEF9C3" font-family="Arial,sans-serif" font-weight="900" font-size="9.6">40°C+ · 5 STATES</text>
  </svg>`;
}

// ============================================================================
// SCENE #12: NASA EUROPA CLIPPER EARTH FLYBY SPOTLIGHT (168x48)
// ============================================================================

function svgSpotlight12Europa() {
  return `<svg viewBox="0 0 168 48" xmlns="http://www.w3.org/2000/svg" width="168" height="48">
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
    <rect width="168" height="48" fill="url(#spBg)"/>
    <!-- Stars -->
    <g fill="#E2E8F0" opacity="0.75">
      <circle cx="14" cy="9" r="0.9"/><circle cx="38" cy="14" r="0.8"/><circle cx="72" cy="7" r="1"/>
      <circle cx="106" cy="11" r="0.8"/><circle cx="148" cy="8" r="1"/><circle cx="156" cy="34" r="0.8"/>
    </g>
    <!-- Earth glowing blue curved horizon -->
    <circle cx="52" cy="86" r="56" fill="url(#earthGlow)"/>
    <circle cx="52" cy="86" r="50" fill="#1E40AF" stroke="#7DD3FC" stroke-width="1.6"/>
    <!-- Subtle Earth clouds -->
    <path d="M22,45 Q42,38 66,43" fill="none" stroke="#E0F2FE" stroke-width="2" opacity="0.65"/>
    <!-- Gravity-assist slingshot trajectory -->
    <path d="M6,38 Q62,8 158,15" fill="none" stroke="#FDE047" stroke-width="1.6" stroke-dasharray="4 2.5"/>
    <!-- NASA Europa Clipper with huge solar arrays -->
    <g transform="translate(106, 17) rotate(-8)">
      <rect x="-24" y="-3" width="18" height="6" fill="#2563EB" stroke="#93C5FD" stroke-width="0.7"/>
      <rect x="6" y="-3" width="18" height="6" fill="#2563EB" stroke="#93C5FD" stroke-width="0.7"/>
      <rect x="-6" y="-4.5" width="12" height="9" rx="1.5" fill="#F59E0B" stroke="#FEF3C7" stroke-width="0.8"/>
      <circle cx="0" cy="-6" r="3" fill="#E2E8F0"/>
    </g>
    <rect x="76" y="29" width="88" height="15" rx="2" fill="#0F766E" stroke="#99F6E4" stroke-width="0.9"/>
    <text x="120" y="39.5" text-anchor="middle" fill="#FFFFFF" font-family="Arial,sans-serif" font-weight="900" font-size="8.6">EARTH FLYBY</text>
  </svg>`;
}

// ============================================================================
// NATURAL-EARTH CARTOGRAPHIC WORLD MAP WITH 9 GEOGRAPHIC PINS (314x144)
// ============================================================================

const MAP_PINS = [
  { num: 1, x: 182, y: 37, label: 'Kyiv', region: 'europe' },
  { num: 3, x: 226, y: 63, label: 'New Delhi', region: 'sasia' },
  { num: 5, x: 198, y: 63, label: 'Riyadh', region: 'mideast' },
  { num: 6, x: 140, y: 69, label: 'Off Mauritania', region: 'africa' },
  { num: 7, x: 83, y: 49, label: 'Washington', region: 'namerica' },
  { num: 8, x: 258, y: 51, label: 'Tianjin', region: 'easia' },
  { num: 9, x: 94, y: 81, label: 'Caracas', region: 'latam' },
  { num: 10, x: 265, y: 78, label: 'Philippines', region: 'seasia' },
  { num: 11, x: 277, y: 112, label: 'Australia', region: 'oceania' },
];

function svgWorldMap() {
  const pinsSvg = MAP_PINS.map((p) => {
    const col = REGION_MAP[p.region].color;
    return `<g>
      <circle cx="${p.x}" cy="${p.y}" r="8.4" fill="#FFFFFF" opacity="0.92"/>
      <circle cx="${p.x}" cy="${p.y}" r="7" fill="${col}" stroke="#FFFFFF" stroke-width="1.2"/>
      <text x="${p.x}" y="${p.y + 3.1}" text-anchor="middle" fill="#FFFFFF" font-family="Arial,sans-serif" font-weight="900" font-size="8.4">${p.num}</text>
    </g>`;
  }).join('');

  return `<svg viewBox="0 0 314 144" xmlns="http://www.w3.org/2000/svg" width="314" height="144">
    <defs>
      <linearGradient id="oceanGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#D4E5F3"/>
        <stop offset="100%" stop-color="#E4EFF8"/>
      </linearGradient>
    </defs>
    <rect width="314" height="144" fill="url(#oceanGrad)"/>
    <g stroke="#B4CCE0" stroke-width="0.55">
      <line x1="0" y1="36" x2="314" y2="36" stroke-dasharray="3 3"/>
      <line x1="0" y1="74" x2="314" y2="74" stroke-dasharray="4 2" stroke="#92B3CC"/>
      <line x1="0" y1="110" x2="314" y2="110" stroke-dasharray="3 3"/>
      <line x1="78" y1="0" x2="78" y2="144"/>
      <line x1="157" y1="0" x2="157" y2="144"/>
      <line x1="235" y1="0" x2="235" y2="144"/>
    </g>

    <g fill="#E4DCCB" stroke="#787063" stroke-width="0.72" stroke-linejoin="round">
      <path d="M108,8 L126,7 L131,17 L120,27 L110,23 Z"/>
      <path d="M17,23 L37,15 L62,15 L86,17 L101,26 L95,38 L88,50 L78,60 L68,61 L64,70 L76,76 L72,80 L59,73 L53,63 L45,54 L43,42 L29,34 L15,33 Z"/>
      <path d="M76,66 L86,66 L87,70 L78,70 Z"/>
      <path d="M82,78 L96,77 L112,84 L122,96 L116,113 L105,129 L97,136 L92,133 L90,116 L85,101 L80,89 Z"/>
      <path d="M145,31 L150,30 L151,39 L146,40 Z"/>
      <path d="M153,15 L165,11 L175,16 L173,27 L164,29 L157,25 Z"/>
      <path d="M143,48 L149,40 L161,35 L178,30 L190,27 L192,46 L180,49 L171,51 L165,46 L157,50 L147,51 Z"/>
      <path d="M145,54 L161,52 L178,55 L188,63 L196,76 L191,91 L184,106 L174,118 L167,118 L163,102 L159,89 L149,82 L140,72 L141,62 Z"/>
      <path d="M194,100 L198,99 L197,110 L193,109 Z"/>
      <path d="M186,51 L202,50 L212,61 L206,73 L194,72 L187,61 Z"/>
      <path d="M184,17 L215,13 L257,15 L291,20 L298,30 L285,37 L271,45 L269,56 L260,66 L249,71 L243,81 L237,72 L231,67 L225,79 L217,65 L210,58 L200,50 L190,46 L188,28 Z"/>
      <path d="M277,44 L282,40 L284,51 L278,54 Z"/>
      <path d="M261,71 L266,71 L268,82 L263,83 Z"/>
      <path d="M239,84 L251,88 L249,92 L237,89 Z"/>
      <path d="M254,89 L268,90 L267,94 L253,93 Z"/>
      <path d="M254,104 L269,98 L285,99 L296,108 L293,122 L279,126 L265,122 L254,117 Z"/>
      <path d="M302,123 L308,120 L309,130 L303,133 Z"/>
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
    title: 'Kyiv Oasis Mall Strike Kills 5, Hurts 26+',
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
    title: 'Copernicus: Nov Hits +2.05°C (Prelim)',
    body: 'Preliminary EU Copernicus data shows Nov 2026 averaged +2.05°C above pre-industrial levels amid El Niño.',
    sources: 'Copernicus, CNN',
    why: 'First preliminary month above 2°C — a threshold models placed in the 2030s.',
    svg: svgLead2Climate(),
  },
  {
    num: 3,
    region: 'sasia',
    kicker: 'SOUTH ASIA · PARLIAMENT REFORM',
    status: 'O',
    title: 'India Parliament Clears 850-Seat Bill',
    body: 'Rajya Sabha passes delimitation legislation raising the Lok Sabha cap from 543 to 850 seats with a 33% women’s quota.',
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
    body: 'NSA & tech giants urge post-quantum encryption shift; over $2bn liquidated.',
    sources: 'Reuters, Guardian',
    svg: svgMini4Bitcoin(),
  },
  {
    num: 5,
    region: 'mideast',
    status: 'O',
    title: 'Houthi Strikes Hit Saudi Base & Riyadh',
    body: 'Four Syrian officers killed at Saudi coastal base; debris hurts 4 in Riyadh.',
    sources: 'Reuters, AP',
    svg: svgMini5Saudi(),
  },
  {
    num: 6,
    region: 'africa',
    status: 'R',
    title: '224 Feared Dead Off Mauritania Coast',
    body: 'Overloaded Senegal migrant boat sinks in Atlantic; IOM urges rescue pact.',
    sources: 'IOM, El País',
    svg: svgMini6Mauritania(),
  },
  {
    num: 7,
    region: 'namerica',
    status: 'O',
    title: 'US Senate Grills Nvidia CEO on AI Chips',
    body: 'Jensen Huang faces sharp Senate questioning on China chip export controls.',
    sources: 'AP, Reuters',
    svg: svgMini7Senate(),
  },
  {
    num: 8,
    region: 'easia',
    status: 'O',
    title: 'Kim Wraps China Visit in Tianjin',
    body: 'North Korean leader tours Tianjin port before departing after Beijing talks.',
    sources: 'Reuters, CNA',
    svg: svgMini8Tianjin(),
  },
  {
    num: 9,
    region: 'latam',
    status: 'C',
    title: 'González Returns to Venezuela',
    body: 'Opposition leader Edmundo González returns home from exile in Spain.',
    sources: 'Al Jazeera, AP',
    svg: svgMini9Venezuela(),
  },
  {
    num: 10,
    region: 'seasia',
    status: 'O',
    title: 'ASEAN & China Seal Air-Cargo Pact',
    body: 'Transport ministers in the Philippines agree to expand regional air-cargo links.',
    sources: 'ASEAN, CNA',
    svg: svgMini10Asean(),
  },
  {
    num: 11,
    region: 'oceania',
    status: 'O',
    title: '40°C+ Heatwave Triggers Fire Alerts',
    body: 'Extreme heat grips five Australian states; officials issue severe fire alerts.',
    sources: 'Guardian, BoM',
    svg: svgMini11Australia(),
  },
];

// Story #12: Illustrated Space & Science Spotlight
const SPOTLIGHT = {
  num: 12,
  region: 'global',
  status: 'O',
  title: 'NASA Europa Clipper Completes Earth Gravity-Assist Flyby',
  body: 'Spacecraft swings 3,228 km past Earth at 20:14 UTC to calibrate all nine instruments on its slingshot toward Jupiter’s moon Europa.',
  sources: 'NASA, Space.com',
  svg: svgSpotlight12Europa(),
};

// 22 ultra-crisp, zero-italic, zero-truncation single-line wire briefs (#13-#34; 11 left + 11 right)
const WIRES = [
  // Left column (#13-#23)
  { num: 13, region: 'europe', loc: 'Brussels', text: 'EU approves 30,000 migration pool', src: 'EU', status: 'O' },
  { num: 14, region: 'europe', loc: 'Paris', text: 'Assembly votes 134-0 for Haiti panel', src: 'Reuters', status: 'O' },
  { num: 15, region: 'europe', loc: 'Denmark', text: 'Joins France nuclear umbrella pact', src: 'AFP', status: 'O' },
  { num: 16, region: 'europe', loc: 'The Hague', text: 'Europol raids arrest 12 smugglers', src: 'Europol', status: 'O' },
  { num: 17, region: 'mideast', loc: 'Beirut', text: 'Hezbollah clashes kill one soldier', src: 'Guardian', status: 'C' },
  { num: 18, region: 'mideast', loc: 'Gaza', text: 'US 500-troop plan; storms flood camps', src: 'Guardian', status: 'O' },
  { num: 19, region: 'mideast', loc: 'Hormuz', text: 'IRGC claims tanker hit naval mine', src: 'CBS', status: 'CL' },
  { num: 20, region: 'namerica', loc: 'Washington', text: 'Trump grants 63 pardons', src: 'AP', status: 'O' },
  { num: 21, region: 'namerica', loc: 'Washington', text: 'E3 talks; Rubio says Russia stalls', src: 'Reuters', status: 'R' },
  { num: 22, region: 'namerica', loc: 'Ottawa', text: 'Carney admits 2030 climate miss', src: 'CBC', status: 'O' },
  { num: 23, region: 'namerica', loc: 'NBA', text: 'Cavaliers defeat Bulls 116-104', src: 'CBS', status: 'O' },

  // Right column (#24-#34)
  { num: 24, region: 'global', loc: 'Global', text: 'OECD lifts global growth to 3.2%', src: 'OECD', status: 'O' },
  { num: 25, region: 'sasia', loc: 'Nepal', text: '3,915 flood missing declared dead', src: 'CNN', status: 'O' },
  { num: 26, region: 'sasia', loc: 'Sri Lanka', text: 'IMF clears $340M aid review', src: 'IMF', status: 'O' },
  { num: 27, region: 'africa', loc: 'S. Africa', text: 'Funeral probe finds 122 bodies', src: 'AP', status: 'C' },
  { num: 28, region: 'africa', loc: 'DR Congo', text: 'Drone strikes hit east hospitals', src: 'AFP', status: 'R' },
  { num: 29, region: 'latam', loc: 'Argentina', text: 'Plant blast shuts Patagonia highway', src: 'Reuters', status: 'C' },
  { num: 30, region: 'latam', loc: 'Buenos Aires', text: 'YPF signs $1.7B energy loan', src: 'Reuters', status: 'O' },
  { num: 31, region: 'easia', loc: 'Beijing', text: 'Drafts robot "emotions kill switch"', src: 'Guardian', status: 'O' },
  { num: 32, region: 'easia', loc: 'Seoul', text: 'Court upholds ex-first lady 5-yr term', src: 'AP', status: 'O' },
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
    return `<div class="kpi" style="border-top:3px solid ${col}">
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
    padding: 6px 8px;
    display: flex;
    flex-direction: column;
    gap: 5px;
    background: #F4EFE6;
  }

  /* ZONE 1: MASTHEAD, KPIS, REGIONS & 6-WINDOW UTC BAR (140px) */
  .top-zone {
    display: flex;
    flex-direction: column;
    gap: 3px;
    height: 140px;
  }
  .masthead {
    border-top: 3.5px solid #111827;
    border-bottom: 1.5px solid #111827;
    padding: 1.5px 0 2.5px 0;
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
    border: 1px solid #C2B9A8;
    border-radius: 2px;
    padding: 1.5px 4px 2px 4px;
    text-align: center;
  }
  .kpi-val {
    font-family: Arial, Helvetica, sans-serif;
    font-variant-numeric: tabular-nums;
    font-size: 18px;
    font-weight: 900;
    line-height: 1.04;
    letter-spacing: -0.3px;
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
    gap: 3px;
    background: #EBE5D8;
    border: 1px solid #C6BEAE;
    padding: 1.5px 4px;
  }
  .reg-pill {
    display: inline-flex;
    align-items: center;
    gap: 3px;
    color: #FFFFFF;
    font-size: 8.8px;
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
    font-size: 9px;
    font-weight: 900;
    color: #0F172A;
    padding-left: 3px;
    white-space: nowrap;
  }

  .utc-bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    background: #141A24;
    color: #F8FAFC;
    padding: 2.5px 7px;
    border-radius: 2px;
    font-size: 9.2px;
    font-weight: 700;
    white-space: nowrap;
  }
  .utc-tag { color: #FACC15; font-weight: 900; letter-spacing: 0.4px; margin-right: 4px; }
  .tl-time { color: #93C5FD; font-weight: 800; }
  .tl-sep { color: #64748B; margin: 0 2px; font-weight: 900; }

  /* ZONE 2: 3 DOMINANT HERO LEAD CARDS (260px) */
  .lead-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 7px;
    height: 260px;
  }
  .lead-card {
    background: #FFFFFF;
    border: 1.3px solid #2A3140;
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
    font-size: 9.2px;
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
    font-size: 7.8px;
    padding: 1.5px 4.5px;
    border: 0.7px solid rgba(255,255,255,0.45);
  }
  .st-short {
    font-size: 9px;
    width: 22px;
    height: 15px;
  }
  .lead-art {
    width: 100%;
    height: 130px;
    line-height: 0;
    border-bottom: 1px solid #CFC8BA;
    overflow: hidden;
  }
  .lead-art svg { width: 100%; height: 100%; display: block; }
  .lead-body {
    padding: 4.5px 7px 3px 7px;
    flex: 1;
  }
  .lead-title {
    font-family: Georgia, "Times New Roman", serif;
    font-size: 14.8px;
    font-weight: 900;
    line-height: 1.12;
    color: #080A0F;
    margin-bottom: 3px;
  }
  .lead-desc {
    font-size: 10.4px;
    line-height: 1.24;
    color: #0B0D12;
  }
  /* UPRIGHT CRISP SOURCES — ZERO ITALICS TO PREVENT OCR GARBLES */
  .src-tag { color: #334155; font-style: normal; font-weight: 700; font-size: 9.6px; }
  .lead-why {
    background: #F4EFE6;
    border-top: 1px solid #D6CFC2;
    padding: 3.5px 7px;
    font-size: 9.9px;
    line-height: 1.22;
    color: #0B0D12;
  }
  .why-lbl { font-weight: 900; color: #991B1B; }

  /* ZONE 3: 8 MINI ILLUSTRATED CARDS (4x2, 254px) */
  .mini-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    grid-template-rows: repeat(2, 1fr);
    gap: 6px;
    height: 254px;
  }
  .mini-card {
    background: #FFFFFF;
    border: 1.1px solid #3B4252;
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
    width: 14px;
    height: 14px;
    border-radius: 50%;
    color: #FFFFFF;
    font-size: 8.6px;
    font-weight: 900;
    flex-shrink: 0;
  }
  .mini-reg {
    font-size: 8.3px;
    font-weight: 900;
    letter-spacing: 0.25px;
    flex: 1;
    white-space: nowrap;
  }
  .mini-art {
    width: 100%;
    height: 60px;
    line-height: 0;
    border-bottom: 1px solid #D8D1C4;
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
    font-size: 11.2px;
    font-weight: 900;
    line-height: 1.13;
    color: #080A0F;
    margin-bottom: 1.5px;
    white-space: nowrap;
  }
  .mini-desc {
    font-size: 9.95px;
    line-height: 1.2;
    color: #0B0D12;
  }

  /* ZONE 4: WORLD MAP + #12 SPACE SPOTLIGHT & 22 CRISP UPRIGHT WIRES (286px) */
  .bottom-zone {
    display: grid;
    grid-template-columns: 322px 1fr;
    gap: 7px;
    height: 286px;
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
    background: #141A24;
    color: #FFFFFF;
    padding: 3px 7px;
    font-size: 9.4px;
    font-weight: 900;
    letter-spacing: 0.4px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    height: 20px;
  }
  .panel-hdr .sub { color: #FACC15; font-size: 8.5px; font-weight: 800; }
  .map-wrap {
    padding: 3px 3px 2px 3px;
    border-bottom: 1px solid #D4CDC0;
    background: #FFFFFF;
    line-height: 0;
  }
  .map-wrap svg { width: 100%; height: 150px; display: block; border: 1px solid #9CB6C9; }
  .map-legend {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 3px 5px;
    padding: 5px 6px;
    flex: 1;
    align-content: center;
    background: #FAF8F3;
  }
  .ml-item {
    display: flex;
    align-items: center;
    gap: 3.5px;
    font-size: 9.3px;
    font-weight: 800;
    color: #080A0F;
    white-space: nowrap;
  }
  .ml-dot {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 14.5px;
    height: 14.5px;
    border-radius: 50%;
    color: #FFFFFF;
    font-size: 8.4px;
    font-weight: 900;
    flex-shrink: 0;
  }
  .global-note {
    background: #EEF6F5;
    border-top: 1px solid #C6BEAE;
    padding: 3.5px 6px;
    font-size: 8.6px;
    font-weight: 800;
    color: #0F766E;
    display: flex;
    align-items: center;
    justify-content: space-between;
    white-space: nowrap;
  }

  .wire-panel {
    background: #FFFFFF;
    border: 1.2px solid #2A3140;
    border-radius: 2px;
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }
  /* Inline #12 Space Spotlight */
  .spotlight-row {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 3px 6px;
    background: #F0F9FF;
    border-bottom: 1.5px solid #0F766E;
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
    font-size: 11.8px;
    font-weight: 900;
    color: #080A0F;
    flex: 1;
    white-space: nowrap;
  }
  .sp-desc {
    font-size: 9.8px;
    line-height: 1.2;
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
  .wire-list.left { border-right: 1px solid #C2B9A8; }
  .wire-row {
    display: flex;
    align-items: center;
    gap: 4px;
    padding: 1.3px 2px;
    border-bottom: 1px solid #E7E1D6;
    font-size: 10.15px;
    font-weight: 500;
    line-height: 1.12;
    white-space: nowrap;
    min-width: 0;
  }
  .wire-row:nth-child(even) { background: #FAF8F4; }
  .wire-row:last-child { border-bottom: none; }
  .w-num {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 17px;
    height: 14.5px;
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
  .w-text strong { color: #000000; font-weight: 800; }
  /* UPRIGHT CRISP WIRE SOURCES */
  .w-src { color: #334155; font-style: normal; font-weight: 700; font-size: 9.4px; }

  /* ZONE 5: COMPACT FOOTER (52px) */
  .footer-zone {
    display: grid;
    grid-template-columns: 322px 1fr;
    gap: 7px;
    height: 52px;
  }
  .how-sure, .date-check {
    background: #FAF7F0;
    border: 1.2px solid #2A3140;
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
    gap: 5px;
    font-size: 9.1px;
    font-weight: 700;
    color: #080A0F;
    white-space: nowrap;
  }
  .dc-line { font-size: 9.75px; font-weight: 500; line-height: 1.18; color: #080A0F; white-space: nowrap; }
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
        ${renderStatusBadge('O', false)} Official (gov/UN/court)
        ${renderStatusBadge('C', false)} Confirmed (multi-source)
      </div>
      <div class="hs-row">
        ${renderStatusBadge('R', false)} Reported (wire/NGO)
        ${renderStatusBadge('CL', false)} Claim (unverified side)
      </div>
    </div>
    <div class="date-check">
      <div class="ft-title">DATE CHECK · THURSDAY 3 DECEMBER 2026 ONLY (ADJACENT DAYS EXCLUDED)</div>
      <div class="dc-line"><strong>Excluded 2 Dec:</strong> Kharkiv bus strike (6 dead); ESA Gaia DR4; Papua clashes start; Bougainville vote; Kenya oil.</div>
      <div class="dc-line"><strong>Excluded 4 Dec:</strong> Austria 9-mo draft; Kamchatka volcano; Sarov facility blast; Havana leaflets; Papua toll 62.</div>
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
  const htmlPath = join(WORK_DIR, 'broadsheet_v10c.html');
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
