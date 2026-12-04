// Generator for Thursday 3 December 2026 World News Broadsheet (1024x1024 PNG) - v9b.
// Museum-grade layered flat-vector editorial illustrations (11 scenes, single clean callout per mini),
// warm archival broadsheet aesthetic, tall Natural-Earth cartographic world map, 35 verified 3 Dec 2026 stories
// across 10 regions (24 spacious single-line 10.45px semi-bold wire briefs), UTC bar, epistemic key & date check.

import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, statSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const REPO_DIR = import.meta.dirname;
const WORK_DIR = resolve(REPO_DIR, '..', 'work');
mkdirSync(WORK_DIR, { recursive: true });

const REGIONS = [
  { id: 'europe', name: 'Europe', color: '#991B1B', count: 6 },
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
  { value: '-14% BTC', label: 'Post-Quantum Crypto Drop', region: 'global' },
  { value: '224 FEARED', label: 'Boat Off Mauritania', region: 'africa' },
  { value: '4 KILLED', label: 'Saudi Base · Riyadh Hit', region: 'mideast' },
];

const TIMELINE = [
  { t: '04:00', text: 'Australia 40°C+' },
  { t: '07:30', text: 'ASEAN Air Pact' },
  { t: '08:00', text: 'Nov +2.05°C' },
  { t: '09:15', text: 'Kyiv Mall Hit' },
  { t: '12:40', text: 'India 850 Bill' },
  { t: '14:30', text: 'Senate Nvidia' },
  { t: '16:30', text: 'EU 30K Pact' },
  { t: '19:00', text: 'BTC $50.9K' },
  { t: '20:14', text: 'Europa Flyby' },
];

// ============================================================================
// LAYERED EDITORIAL VECTOR ART — LEADS 1-3 (328x118)
// ============================================================================

function svgLead1Kyiv() {
  return `<svg viewBox="0 0 328 118" xmlns="http://www.w3.org/2000/svg" width="328" height="118">
    <defs>
      <linearGradient id="kSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#0F172A"/>
        <stop offset="55%" stop-color="#1E293B"/>
        <stop offset="100%" stop-color="#475569"/>
      </linearGradient>
      <radialGradient id="kGlow" cx="50%" cy="48%" r="36%">
        <stop offset="0%" stop-color="#F97316" stop-opacity="0.72"/>
        <stop offset="55%" stop-color="#EA580C" stop-opacity="0.22"/>
        <stop offset="100%" stop-color="#0F172A" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="kGlass" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#CBD5E1"/>
        <stop offset="100%" stop-color="#64748B"/>
      </linearGradient>
    </defs>
    <rect width="328" height="118" fill="url(#kSky)"/>
    <rect width="328" height="118" fill="url(#kGlow)"/>

    <!-- Distant Kyiv Obolon winter horizon & apartment towers -->
    <rect x="4" y="32" width="28" height="70" fill="#1E293B" stroke="#334155" stroke-width="0.6"/>
    <g fill="#475569">
      <rect x="8" y="38" width="4" height="5"/><rect x="15" y="38" width="4" height="5"/><rect x="22" y="38" width="4" height="5"/>
      <rect x="8" y="47" width="4" height="5"/><rect x="15" y="47" width="4" height="5"/><rect x="22" y="47" width="4" height="5"/>
      <rect x="8" y="56" width="4" height="5"/><rect x="22" y="56" width="4" height="5"/>
      <rect x="8" y="65" width="4" height="5"/><rect x="15" y="65" width="4" height="5"/>
    </g>
    <rect x="15" y="56" width="4" height="5" fill="#FDE68A" opacity="0.7"/>
    <rect x="36" y="46" width="24" height="56" fill="#0F172A" stroke="#334155" stroke-width="0.6"/>
    <rect x="41" y="52" width="4" height="4" fill="#475569"/><rect x="49" y="52" width="4" height="4" fill="#FDE68A" opacity="0.5"/>
    <rect x="41" y="60" width="4" height="4" fill="#475569"/><rect x="49" y="60" width="4" height="4" fill="#475569"/>

    <rect x="268" y="34" width="26" height="68" fill="#1E293B" stroke="#334155" stroke-width="0.6"/>
    <g fill="#475569">
      <rect x="272" y="40" width="4" height="5"/><rect x="279" y="40" width="4" height="5"/><rect x="286" y="40" width="4" height="5"/>
      <rect x="272" y="49" width="4" height="5"/><rect x="286" y="49" width="4" height="5"/>
      <rect x="272" y="58" width="4" height="5"/><rect x="279" y="58" width="4" height="5"/>
    </g>
    <rect x="279" y="49" width="4" height="5" fill="#FDE68A" opacity="0.6"/>
    <rect x="298" y="44" width="26" height="58" fill="#0F172A" stroke="#334155" stroke-width="0.6"/>
    <rect x="303" y="50" width="4" height="4" fill="#475569"/><rect x="311" y="50" width="4" height="4" fill="#475569"/>

    <!-- Layered volumetric smoke plume billowing up-right -->
    <circle cx="152" cy="38" r="18" fill="#475569" opacity="0.9"/>
    <circle cx="168" cy="26" r="24" fill="#334155" opacity="0.88"/>
    <circle cx="192" cy="18" r="22" fill="#475569" opacity="0.78"/>
    <circle cx="216" cy="13" r="18" fill="#334155" opacity="0.68"/>
    <circle cx="142" cy="28" r="14" fill="#64748B" opacity="0.65"/>

    <!-- Incoming trajectory streak -->
    <line x1="258" y1="4" x2="167" y2="50" stroke="#FCA5A5" stroke-width="2.2" stroke-dasharray="5 3"/>
    <polygon points="164,51 175,43 172,49" fill="#FEF08A"/>

    <!-- Modern Oasis Mall facade (glass-and-concrete architecture) -->
    <rect x="64" y="56" width="200" height="45" fill="#E2E8F0" stroke="#0F172A" stroke-width="1.4"/>
    <rect x="64" y="56" width="200" height="6" fill="#94A3B8"/>
    <!-- Curved glass atrium roof with steel mullions -->
    <path d="M108,56 Q164,20 220,56 Z" fill="url(#kGlass)" stroke="#0F172A" stroke-width="1.4"/>
    <line x1="136" y1="40" x2="136" y2="56" stroke="#334155" stroke-width="1"/>
    <line x1="192" y1="40" x2="192" y2="56" stroke="#334155" stroke-width="1"/>
    <path d="M118,50 Q164,32 210,50" fill="none" stroke="#334155" stroke-width="0.9"/>

    <!-- Shattered atrium breach & fire core -->
    <polygon points="140,42 156,50 164,34 174,48 188,40 182,64 146,64" fill="#0F172A"/>
    <polygon points="148,60 157,36 164,52 171,34 179,60" fill="#EA580C"/>
    <polygon points="154,60 162,42 167,54 172,44 175,60" fill="#FACC15"/>
    <polygon points="159,60 164,49 169,60" fill="#FEF9C3"/>

    <!-- Storefront glazing -->
    <g fill="#1E293B" stroke="#475569" stroke-width="0.7">
      <rect x="72" y="67" width="28" height="19"/>
      <rect x="106" y="67" width="28" height="19"/>
      <rect x="194" y="67" width="28" height="19"/>
      <rect x="228" y="67" width="28" height="19"/>
    </g>
    <line x1="76" y1="69" x2="84" y2="84" stroke="#94A3B8" stroke-width="1" opacity="0.45"/>
    <line x1="110" y1="69" x2="118" y2="84" stroke="#94A3B8" stroke-width="1" opacity="0.45"/>
    <line x1="198" y1="69" x2="206" y2="84" stroke="#94A3B8" stroke-width="1" opacity="0.45"/>
    <line x1="232" y1="69" x2="240" y2="84" stroke="#94A3B8" stroke-width="1" opacity="0.45"/>
    <rect x="142" y="70" width="44" height="31" fill="#0F172A"/>
    <polygon points="142,70 158,83 142,86" fill="#64748B" opacity="0.6"/>
    <polygon points="186,70 170,82 186,87" fill="#64748B" opacity="0.6"/>

    <!-- Street & emergency responders -->
    <rect x="0" y="99" width="328" height="19" fill="#0F172A"/>
    <rect x="0" y="99" width="328" height="2.5" fill="#CBD5E1" opacity="0.6"/>
    <circle cx="96" cy="91" r="3" fill="#FACC15"/>
    <rect x="93" y="94" width="6" height="9" rx="1" fill="#F97316"/>
    <circle cx="109" cy="91" r="3" fill="#FACC15"/>
    <rect x="106" y="94" width="6" height="9" rx="1" fill="#F97316"/>
    <!-- Ambulance -->
    <rect x="122" y="86" width="42" height="15" rx="2" fill="#F8FAFC" stroke="#0F172A" stroke-width="1.1"/>
    <rect x="152" y="88" width="10" height="6" fill="#38BDF8"/>
    <rect x="134" y="88" width="3.2" height="9.5" fill="#DC2626"/>
    <rect x="130.8" y="91.2" width="9.5" height="3.2" fill="#DC2626"/>
    <rect x="148" y="84" width="5" height="2.5" fill="#3B82F6"/>
    <circle cx="150.5" cy="85" r="5" fill="#3B82F6" opacity="0.35"/>
    <circle cx="132" cy="102" r="3.2" fill="#1E293B" stroke="#E2E8F0" stroke-width="1"/>
    <circle cx="154" cy="102" r="3.2" fill="#1E293B" stroke="#E2E8F0" stroke-width="1"/>

    <!-- Editorial corner badges -->
    <rect x="6" y="6" width="98" height="17" rx="2" fill="#0F172A" opacity="0.92"/>
    <text x="55" y="17.5" text-anchor="middle" fill="#F8FAFC" font-family="Arial,sans-serif" font-weight="800" font-size="8.8">KYIV · OBOLON</text>
    <rect x="184" y="91" width="138" height="21" rx="2.5" fill="#991B1B" stroke="#FEF9C3" stroke-width="1.1"/>
    <text x="253" y="105" text-anchor="middle" fill="#FEF9C3" font-family="Arial,sans-serif" font-weight="900" font-size="10">5 DEAD · 26+ INJURED</text>
  </svg>`;
}

function svgLead2Climate() {
  return `<svg viewBox="0 0 328 118" xmlns="http://www.w3.org/2000/svg" width="328" height="118">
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
    <rect width="328" height="118" fill="url(#cBg)"/>

    <!-- Vertical year gridlines -->
    <g stroke="#24344D" stroke-width="0.8">
      <line x1="48" y1="14" x2="48" y2="96"/>
      <line x1="100" y1="14" x2="100" y2="96"/>
      <line x1="152" y1="14" x2="152" y2="96"/>
      <line x1="204" y1="14" x2="204" y2="96"/>
      <line x1="256" y1="14" x2="256" y2="96"/>
      <line x1="308" y1="14" x2="308" y2="96"/>
    </g>

    <!-- Horizontal temperature reference lines -->
    <line x1="46" y1="96" x2="318" y2="96" stroke="#475569" stroke-width="1"/>
    <line x1="46" y1="65" x2="318" y2="65" stroke="#FBBF24" stroke-width="1.4" stroke-dasharray="5 3"/>
    <line x1="46" y1="34" x2="318" y2="34" stroke="#F87171" stroke-width="1.6" stroke-dasharray="6 3"/>

    <!-- Y-axis ticks -->
    <text x="41" y="99" text-anchor="end" fill="#CBD5E1" font-family="Arial,sans-serif" font-weight="800" font-size="9">+1.0°C</text>
    <text x="41" y="68" text-anchor="end" fill="#FDE68A" font-family="Arial,sans-serif" font-weight="900" font-size="9">+1.5°C</text>
    <text x="41" y="37" text-anchor="end" fill="#FCA5A5" font-family="Arial,sans-serif" font-weight="900" font-size="9">+2.0°C</text>

    <!-- Benchmark annotations -->
    <text x="54" y="59" fill="#FDE68A" font-family="Arial,sans-serif" font-weight="800" font-size="8.4">PARIS 1.5°C BENCHMARK</text>
    <text x="54" y="28" fill="#FCA5A5" font-family="Arial,sans-serif" font-weight="800" font-size="8.4">2.0°C THRESHOLD</text>

    <!-- Monthly anomaly area & trendline -->
    <path d="M48,89 L74,86 L100,83 L126,79 L152,75 L178,70 L204,65 L230,48 L256,54 L282,49 L308,26 L308,96 L48,96 Z" fill="url(#cArea)"/>
    <polyline points="48,89 74,86 100,83 126,79 152,75 178,70 204,65 230,48 256,54 282,49 308,26" fill="none" stroke="#FB923C" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>

    <!-- Prior record Dec 2023 (+1.78°C) -->
    <circle cx="230" cy="48" r="3.6" fill="#FBBF24" stroke="#0B1324" stroke-width="1.2"/>
    <text x="230" y="77" text-anchor="middle" fill="#E2E8F0" font-family="Arial,sans-serif" font-weight="700" font-size="8.3">Dec 2023 (+1.78°C)</text>
    <line x1="230" y1="52" x2="230" y2="68" stroke="#94A3B8" stroke-width="0.9" stroke-dasharray="2 2"/>

    <!-- Nov 2026 +2.05°C peak highlight -->
    <circle cx="308" cy="26" r="12" fill="url(#cPeak)"/>
    <circle cx="308" cy="26" r="4.6" fill="#EF4444" stroke="#FEF9C3" stroke-width="1.8"/>

    <!-- X-axis years -->
    <text x="48" y="110" fill="#94A3B8" font-family="Arial,sans-serif" font-weight="800" font-size="8.5">2016</text>
    <text x="152" y="110" text-anchor="middle" fill="#94A3B8" font-family="Arial,sans-serif" font-weight="800" font-size="8.5">2020</text>
    <text x="230" y="110" text-anchor="middle" fill="#94A3B8" font-family="Arial,sans-serif" font-weight="800" font-size="8.5">2023</text>
    <text x="304" y="110" text-anchor="end" fill="#FEF08A" font-family="Arial,sans-serif" font-weight="900" font-size="8.8">NOV 2026</text>

    <!-- Top-right crisp callout pill -->
    <rect x="172" y="5" width="150" height="20" rx="2.5" fill="#0F766E" stroke="#99F6E4" stroke-width="1.1"/>
    <text x="247" y="18.5" text-anchor="middle" fill="#FFFFFF" font-family="Arial,sans-serif" font-weight="900" font-size="10">+2.05°C · FIRST &gt;2°C</text>
  </svg>`;
}

function svgLead3India() {
  return `<svg viewBox="0 0 328 118" xmlns="http://www.w3.org/2000/svg" width="328" height="118">
    <defs>
      <linearGradient id="iBg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#FDF8EE"/>
        <stop offset="100%" stop-color="#F3E8D2"/>
      </linearGradient>
      <linearGradient id="iStone" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#E7C288"/>
        <stop offset="100%" stop-color="#C88D4B"/>
      </linearGradient>
    </defs>
    <rect width="328" height="118" fill="url(#iBg)"/>

    <!-- Subtle Indian tricolor accent ribbon along bottom edge -->
    <rect x="0" y="113" width="110" height="5" fill="#EA580C" opacity="0.85"/>
    <rect x="110" y="113" width="108" height="5" fill="#FFFFFF"/>
    <rect x="218" y="113" width="110" height="5" fill="#15803D" opacity="0.85"/>

    <!-- Detailed Sansad Bhavan architectural elevation (left) -->
    <g transform="translate(8, 25)">
      <path d="M36,24 Q58,2 80,24 Z" fill="#B45309" stroke="#78350F" stroke-width="1.1"/>
      <rect x="55" y="4" width="6" height="7" fill="#78350F"/>
      <circle cx="58" cy="3" r="2.2" fill="#D97706"/>
      <rect x="14" y="24" width="88" height="8" rx="1" fill="#D97706" stroke="#78350F" stroke-width="0.9"/>
      <rect x="8" y="32" width="100" height="5" fill="#9A3412"/>
      <rect x="10" y="37" width="96" height="35" fill="url(#iStone)" stroke="#78350F" stroke-width="1"/>
      <g fill="#78350F">
        <rect x="15" y="40" width="5" height="29"/><rect x="25" y="40" width="5" height="29"/>
        <rect x="35" y="40" width="5" height="29"/><rect x="45" y="40" width="5" height="29"/>
        <rect x="55.5" y="40" width="5" height="29"/><rect x="66" y="40" width="5" height="29"/>
        <rect x="76" y="40" width="5" height="29"/><rect x="86" y="40" width="5" height="29"/>
        <rect x="96" y="40" width="5" height="29"/>
      </g>
      <rect x="4" y="72" width="108" height="5" fill="#9A3412"/>
      <rect x="0" y="77" width="116" height="5" fill="#78350F"/>
    </g>

    <!-- Precision Dual-Ring Parliamentary Hemicycle (right) -->
    <g transform="translate(228, 94)">
      <path d="M-80,0 A80,80 0 0,1 80,0" fill="none" stroke="#5B21B6" stroke-width="13.5"/>
      <path d="M-64,0 A64,64 0 0,1 64,0" fill="none" stroke="#7C3AED" stroke-width="8" stroke-dasharray="4 2.5"/>
      <path d="M40,-69 A80,80 0 0,1 80,0" fill="none" stroke="#DB2777" stroke-width="13.5"/>
      <path d="M32,-55 A64,64 0 0,1 64,0" fill="none" stroke="#F472B6" stroke-width="8" stroke-dasharray="4 2.5"/>
      <path d="M-49,0 A49,49 0 0,1 49,0" fill="none" stroke="#94A3B8" stroke-width="4" stroke-dasharray="3 2"/>
      <text x="0" y="-19" text-anchor="middle" fill="#1E1B4B" font-family="Arial,sans-serif" font-weight="900" font-size="14.5">543 → 850</text>
      <text x="0" y="-5" text-anchor="middle" fill="#5B21B6" font-family="Arial,sans-serif" font-weight="800" font-size="8.2">LOK SABHA SEATS</text>
    </g>

    <rect x="6" y="6" width="106" height="17" rx="2" fill="#1E1B4B"/>
    <text x="59" y="17.5" text-anchor="middle" fill="#FEF3C7" font-family="Arial,sans-serif" font-weight="800" font-size="8.6">NEW DELHI, INDIA</text>
    <rect x="168" y="6" width="154" height="19" rx="2.5" fill="#5B21B6" stroke="#FBCFE8" stroke-width="1"/>
    <text x="245" y="18.8" text-anchor="middle" fill="#FFFFFF" font-family="Arial,sans-serif" font-weight="900" font-size="9.4">850 SEATS · 33% WOMEN</text>
  </svg>`;
}

// ============================================================================
// LAYERED EDITORIAL VECTOR ART — MINIS 4-11 (244x58)
// SINGLE CLEAN CORNER CALLOUT PILL PER MINI — ZERO TINY SUB-LABELS!
// ============================================================================

function svgMini4Bitcoin() {
  return `<svg viewBox="0 0 244 58" xmlns="http://www.w3.org/2000/svg" width="244" height="58">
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
    <rect width="244" height="58" fill="url(#m4Bg)"/>
    <g stroke="#1E293B" stroke-width="0.7">
      <line x1="0" y1="15" x2="244" y2="15"/><line x1="0" y1="32" x2="244" y2="32"/><line x1="0" y1="48" x2="244" y2="48"/>
      <line x1="60" y1="0" x2="60" y2="58"/><line x1="120" y1="0" x2="120" y2="58"/><line x1="180" y1="0" x2="180" y2="58"/>
    </g>
    <!-- Fractured cryptographic hex & Bitcoin coin on left -->
    <polygon points="30,8 46,18 46,40 30,50 14,40 14,18" fill="#172554" stroke="#38BDF8" stroke-width="1.2" stroke-dasharray="6 2"/>
    <circle cx="30" cy="29" r="10.5" fill="#F59E0B" stroke="#FEF3C7" stroke-width="1.2"/>
    <text x="30" y="34" text-anchor="middle" fill="#0F172A" font-family="Arial,sans-serif" font-weight="900" font-size="13.5">₿</text>
    <polyline points="42,9 36,19 41,22 34,33" fill="none" stroke="#F87171" stroke-width="1.5"/>

    <!-- Plunging price curve (no tiny clashing numbers) -->
    <path d="M56,12 L84,15 L108,21 L132,19 L156,33 L180,30 L204,45 L234,51 L234,58 L56,58 Z" fill="url(#m4Drop)"/>
    <polyline points="56,12 84,15 108,21 132,19 156,33 180,30 204,45 234,51" fill="none" stroke="#EF4444" stroke-width="2.6" stroke-linejoin="round"/>
    <g fill="#F87171">
      <rect x="106" y="19" width="4" height="10"/><rect x="154" y="27" width="4" height="12"/>
      <rect x="202" y="38" width="4" height="12"/><rect x="231" y="45" width="4" height="9"/>
    </g>
    <circle cx="234" cy="51" r="3.5" fill="#FEF08A" stroke="#DC2626" stroke-width="1.5"/>

    <rect x="132" y="5" width="106" height="18" rx="2.5" fill="#991B1B" stroke="#FECACA" stroke-width="1"/>
    <text x="185" y="17.5" text-anchor="middle" fill="#FFFFFF" font-family="Arial,sans-serif" font-weight="900" font-size="9.6">-14% · $50.9K</text>
  </svg>`;
}

function svgMini5Saudi() {
  return `<svg viewBox="0 0 244 58" xmlns="http://www.w3.org/2000/svg" width="244" height="58">
    <defs>
      <linearGradient id="m5Sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#27120A"/>
        <stop offset="60%" stop-color="#6B2B14"/>
        <stop offset="100%" stop-color="#B45309"/>
      </linearGradient>
    </defs>
    <rect width="244" height="58" fill="url(#m5Sky)"/>
    <path d="M0,48 Q45,40 95,48 L95,58 L0,58 Z" fill="#1C100B"/>
    <rect x="12" y="40" width="32" height="10" fill="#291710"/>
    <rect x="22" y="34" width="5" height="6" fill="#451A03"/>
    <!-- Riyadh skyline featuring iconic Kingdom Centre tower -->
    <g fill="#18121E">
      <rect x="130" y="33" width="12" height="25"/>
      <rect x="145" y="25" width="14" height="33"/>
      <path d="M164,58 L166,12 L173,12 L175,22 L181,22 L183,12 L190,12 L192,58 Z"/>
      <rect x="197" y="29" width="14" height="29"/>
      <polygon points="216,58 222,20 228,58"/>
      <rect x="230" y="37" width="12" height="21"/>
    </g>
    <g fill="#FDE68A" opacity="0.65">
      <rect x="149" y="31" width="2" height="15"/><rect x="177" y="27" width="2" height="21"/>
      <rect x="202" y="35" width="2" height="13"/>
    </g>
    <!-- Incoming ballistic arc & glowing Patriot intercept burst -->
    <path d="M14,46 Q64,5 116,20" fill="none" stroke="#FCA5A5" stroke-width="2" stroke-dasharray="4 3"/>
    <line x1="158" y1="50" x2="116" y2="20" stroke="#6EE7B7" stroke-width="1.6"/>
    <circle cx="116" cy="20" r="9.5" fill="#F97316" opacity="0.45"/>
    <polygon points="116,10 119,17 126,18 120,22 122,29 116,24 110,29 112,22 106,18 113,17" fill="#FEF08A"/>

    <rect x="134" y="5" width="104" height="18" rx="2.5" fill="#1C100B" stroke="#FDE68A" stroke-width="1"/>
    <text x="186" y="17.5" text-anchor="middle" fill="#FEF9C3" font-family="Arial,sans-serif" font-weight="900" font-size="9.4">4 DEAD · 4 HURT</text>
  </svg>`;
}

function svgMini6Mauritania() {
  return `<svg viewBox="0 0 244 58" xmlns="http://www.w3.org/2000/svg" width="244" height="58">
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
    <rect width="244" height="58" fill="url(#m6Sky)"/>
    <polygon points="18,14 142,42 88,56" fill="url(#m6Beam)"/>
    <circle cx="18" cy="14" r="2.8" fill="#FEF9C3"/>
    <line x1="0" y1="29" x2="244" y2="29" stroke="#38BDF8" stroke-width="0.6" opacity="0.45"/>
    <path d="M0,36 Q32,28 64,36 T128,36 T192,36 T244,34 L244,58 L0,58 Z" fill="#0F3457"/>
    <g transform="translate(88, 36) rotate(-13)">
      <path d="M-38,-2 L42,-4 L30,9 L-28,9 Z" fill="#7C2D12" stroke="#FDBA74" stroke-width="0.9"/>
      <path d="M-38,-2 Q-43,-6 -40,-10 L-33,-2 Z" fill="#9A3412"/>
      <g fill="#0F172A">
        <circle cx="-22" cy="-5" r="2.2"/><circle cx="-15" cy="-6" r="2.2"/><circle cx="-8" cy="-5" r="2.2"/>
        <circle cx="-1" cy="-6" r="2.2"/><circle cx="6" cy="-5" r="2.2"/><circle cx="13" cy="-6" r="2.2"/>
        <circle cx="20" cy="-5" r="2.2"/><circle cx="27" cy="-6" r="2.2"/>
      </g>
    </g>
    <path d="M0,45 Q30,38 60,45 T120,45 T180,45 T244,43 L244,58 L0,58 Z" fill="#082440"/>
    <path d="M0,52 Q36,46 72,52 T144,52 T216,52 T244,51" fill="none" stroke="#7DD3FC" stroke-width="1.3" opacity="0.6"/>

    <rect x="132" y="5" width="106" height="18" rx="2.5" fill="#7C2D12" stroke="#FED7AA" stroke-width="1"/>
    <text x="185" y="17.5" text-anchor="middle" fill="#FFFFFF" font-family="Arial,sans-serif" font-weight="900" font-size="9.4">224 FEARED DEAD</text>
  </svg>`;
}

function svgMini7Senate() {
  return `<svg viewBox="0 0 244 58" xmlns="http://www.w3.org/2000/svg" width="244" height="58">
    <defs>
      <linearGradient id="m7Bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#0B1933"/>
        <stop offset="100%" stop-color="#1D3A6D"/>
      </linearGradient>
    </defs>
    <rect width="244" height="58" fill="url(#m7Bg)"/>
    <g stroke="#3B82F6" stroke-width="0.7" opacity="0.28">
      <line x1="90" y1="18" x2="145" y2="18"/><line x1="90" y1="33" x2="145" y2="33"/><line x1="90" y1="47" x2="145" y2="47"/>
    </g>
    <g transform="translate(10, 4)">
      <rect x="27" y="2" width="4" height="5" fill="#E2E8F0"/>
      <path d="M23,10 Q29,4 35,10 Z" fill="#F8FAFC"/>
      <rect x="24" y="10" width="10" height="5" fill="#CBD5E1"/>
      <path d="M12,32 Q29,11 46,32 Z" fill="#F1F5F9" stroke="#94A3B8" stroke-width="0.8"/>
      <line x1="29" y1="15" x2="29" y2="32" stroke="#94A3B8" stroke-width="0.8"/>
      <line x1="21" y1="18" x2="21" y2="32" stroke="#94A3B8" stroke-width="0.7"/>
      <line x1="37" y1="18" x2="37" y2="32" stroke="#94A3B8" stroke-width="0.7"/>
      <rect x="6" y="32" width="46" height="5" fill="#CBD5E1"/>
      <rect x="2" y="37" width="54" height="17" fill="#E2E8F0"/>
      <g fill="#475569">
        <rect x="7" y="39" width="3" height="13"/><rect x="14" y="39" width="3" height="13"/>
        <rect x="21" y="39" width="3" height="13"/><rect x="28" y="39" width="3" height="13"/>
        <rect x="35" y="39" width="3" height="13"/><rect x="42" y="39" width="3" height="13"/>
        <rect x="49" y="39" width="3" height="13"/>
      </g>
    </g>
    <g transform="translate(86, 10)">
      <g stroke="#FBBF24" stroke-width="1.4">
        <line x1="7" y1="0" x2="7" y2="5"/><line x1="14" y1="0" x2="14" y2="5"/><line x1="21" y1="0" x2="21" y2="5"/><line x1="28" y1="0" x2="28" y2="5"/><line x1="35" y1="0" x2="35" y2="5"/>
        <line x1="7" y1="37" x2="7" y2="42"/><line x1="14" y1="37" x2="14" y2="42"/><line x1="21" y1="37" x2="21" y2="42"/><line x1="28" y1="37" x2="28" y2="42"/><line x1="35" y1="37" x2="35" y2="42"/>
        <line x1="0" y1="9" x2="5" y2="9"/><line x1="0" y1="17" x2="5" y2="17"/><line x1="0" y1="25" x2="5" y2="25"/><line x1="0" y1="33" x2="5" y2="33"/>
        <line x1="37" y1="9" x2="42" y2="9"/><line x1="37" y1="17" x2="42" y2="17"/><line x1="37" y1="25" x2="42" y2="25"/><line x1="37" y1="33" x2="42" y2="33"/>
      </g>
      <rect x="5" y="5" width="32" height="32" rx="2.5" fill="#15803D" stroke="#86EFAC" stroke-width="1.3"/>
      <rect x="11" y="11" width="20" height="20" rx="1.5" fill="#0F172A" stroke="#4ADE80" stroke-width="1"/>
      <text x="21" y="24.5" text-anchor="middle" fill="#86EFAC" font-family="Arial,sans-serif" font-weight="900" font-size="9">AI</text>
    </g>

    <rect x="136" y="5" width="102" height="18" rx="2.5" fill="#1E3A8A" stroke="#BFDBFE" stroke-width="1"/>
    <text x="187" y="17.5" text-anchor="middle" fill="#FFFFFF" font-family="Arial,sans-serif" font-weight="900" font-size="9.4">SENATE · AI CHIPS</text>
  </svg>`;
}

function svgMini8Tianjin() {
  return `<svg viewBox="0 0 244 58" xmlns="http://www.w3.org/2000/svg" width="244" height="58">
    <defs>
      <linearGradient id="m8Sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#1E1B4B"/>
        <stop offset="65%" stop-color="#4C1D95"/>
        <stop offset="100%" stop-color="#BE185D"/>
      </linearGradient>
    </defs>
    <rect width="244" height="58" fill="url(#m8Sky)"/>
    <g stroke="#F59E0B" stroke-width="1.6" fill="none">
      <line x1="22" y1="42" x2="26" y2="12"/><line x1="36" y1="42" x2="32" y2="12"/>
      <line x1="10" y1="16" x2="56" y2="16"/><line x1="29" y1="10" x2="54" y2="16"/><line x1="29" y1="10" x2="12" y2="16"/>
      <line x1="70" y1="42" x2="74" y2="16"/><line x1="84" y1="42" x2="80" y2="16"/>
      <line x1="58" y1="20" x2="104" y2="20"/><line x1="77" y1="14" x2="102" y2="20"/>
    </g>
    <rect x="14" y="36" width="16" height="6" fill="#DC2626" stroke="#1E1B4B" stroke-width="0.6"/>
    <rect x="31" y="36" width="16" height="6" fill="#0284C7" stroke="#1E1B4B" stroke-width="0.6"/>
    <rect x="22" y="30" width="16" height="6" fill="#F59E0B" stroke="#1E1B4B" stroke-width="0.6"/>
    <rect x="54" y="36" width="16" height="6" fill="#059669" stroke="#1E1B4B" stroke-width="0.6"/>
    <rect x="71" y="36" width="16" height="6" fill="#DC2626" stroke="#1E1B4B" stroke-width="0.6"/>
    <rect x="62" y="30" width="16" height="6" fill="#0284C7" stroke="#1E1B4B" stroke-width="0.6"/>
    <rect x="112" y="34" width="122" height="9" rx="2" fill="#14532D" stroke="#FDE68A" stroke-width="0.8"/>
    <rect x="118" y="36.5" width="108" height="2" fill="#FACC15" opacity="0.8"/>
    <rect x="0" y="42" width="244" height="4" fill="#0F172A"/>
    <rect x="0" y="46" width="244" height="12" fill="#0F172A" opacity="0.85"/>
    <line x1="18" y1="50" x2="86" y2="50" stroke="#F59E0B" stroke-width="1" opacity="0.45"/>
    <line x1="120" y1="53" x2="220" y2="53" stroke="#F472B6" stroke-width="1" opacity="0.4"/>

    <rect x="138" y="5" width="100" height="18" rx="2.5" fill="#1E1B4B" stroke="#C7D2FE" stroke-width="1"/>
    <text x="188" y="17.5" text-anchor="middle" fill="#FFFFFF" font-family="Arial,sans-serif" font-weight="900" font-size="9.4">TIANJIN · DAY 3</text>
  </svg>`;
}

function svgMini9Venezuela() {
  return `<svg viewBox="0 0 244 58" xmlns="http://www.w3.org/2000/svg" width="244" height="58">
    <defs>
      <linearGradient id="m9Sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#052E24"/>
        <stop offset="100%" stop-color="#0F5132"/>
      </linearGradient>
    </defs>
    <rect width="244" height="58" fill="url(#m9Sky)"/>
    <path d="M0,45 L34,24 L72,32 L112,16 L156,32 L198,23 L244,41 L244,58 L0,58 Z" fill="#064E3B"/>
    <path d="M0,50 L46,35 L94,41 L138,29 L188,42 L244,47 L244,58 L0,58 Z" fill="#022C22"/>
    <g fill="#10B981" opacity="0.55">
      <rect x="28" y="42" width="8" height="16"/><rect x="39" y="38" width="9" height="20"/>
      <rect x="52" y="43" width="7" height="15"/><rect x="63" y="40" width="10" height="18"/>
      <rect x="78" y="45" width="8" height="13"/>
    </g>
    <path d="M224,26 Q144,-2 58,39" fill="none" stroke="#FDE047" stroke-width="2" stroke-dasharray="4 3"/>
    <circle cx="58" cy="39" r="4" fill="#FDE047" stroke="#052E24" stroke-width="1.2"/>
    <polygon points="104,17 116,14 111,20 114,23 107,21" fill="#FFFFFF"/>

    <rect x="138" y="5" width="100" height="18" rx="2.5" fill="#064E3B" stroke="#A7F3D0" stroke-width="1"/>
    <text x="188" y="17.5" text-anchor="middle" fill="#FFFFFF" font-family="Arial,sans-serif" font-weight="900" font-size="9.4">EXILE RETURN</text>
  </svg>`;
}

function svgMini10Asean() {
  return `<svg viewBox="0 0 244 58" xmlns="http://www.w3.org/2000/svg" width="244" height="58">
    <defs>
      <linearGradient id="m10Sky" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#082F49"/>
        <stop offset="100%" stop-color="#0369A1"/>
      </linearGradient>
    </defs>
    <rect width="244" height="58" fill="url(#m10Sky)"/>
    <g fill="#0E7490" stroke="#67E8F9" stroke-width="0.7" opacity="0.85">
      <path d="M12,32 L28,26 L34,40 L22,45 Z"/>
      <path d="M44,41 L66,39 L74,49 L50,52 Z"/>
      <path d="M98,24 L112,22 L118,38 L104,41 Z"/>
      <path d="M108,43 L124,42 L128,51 L112,53 Z"/>
      <path d="M150,22 L182,16 L192,32 L158,34 Z"/>
    </g>
    <g fill="none" stroke="#FDE047" stroke-width="1.4" stroke-dasharray="3 2.5">
      <path d="M24,36 Q66,16 108,32"/>
      <path d="M58,45 Q84,36 108,32"/>
      <path d="M108,32 Q142,12 174,24"/>
    </g>
    <circle cx="24" cy="36" r="2.6" fill="#FDE047"/>
    <circle cx="58" cy="45" r="2.6" fill="#FDE047"/>
    <circle cx="108" cy="32" r="3.4" fill="#FFFFFF" stroke="#082F49" stroke-width="1"/>
    <circle cx="174" cy="24" r="2.6" fill="#FDE047"/>
    <g transform="translate(68, 20) rotate(-14)">
      <path d="M-16,2 L18,0 L22,2 L18,4 L-16,4 Z" fill="#FFFFFF"/>
      <polygon points="-2,1 -10,-9 -4,-9 6,1" fill="#E0F2FE"/>
      <polygon points="-2,3 -10,11 -4,11 6,3" fill="#BAE6FD"/>
      <polygon points="-14,1 -19,-5 -15,-5 -10,1" fill="#38BDF8"/>
    </g>

    <rect x="134" y="5" width="104" height="18" rx="2.5" fill="#082F49" stroke="#BAE6FD" stroke-width="1"/>
    <text x="186" y="17.5" text-anchor="middle" fill="#FFFFFF" font-family="Arial,sans-serif" font-weight="900" font-size="9.4">AIR-CARGO PACT</text>
  </svg>`;
}

function svgMini11Australia() {
  return `<svg viewBox="0 0 244 58" xmlns="http://www.w3.org/2000/svg" width="244" height="58">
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
    <rect width="244" height="58" fill="url(#m11Bg)"/>
    <circle cx="64" cy="31" r="30" fill="none" stroke="#FDBA74" stroke-width="0.8" stroke-dasharray="3 3" opacity="0.45"/>
    <circle cx="64" cy="31" r="42" fill="none" stroke="#FB923C" stroke-width="0.7" stroke-dasharray="3 3" opacity="0.3"/>

    <path d="M26,22 L38,14 L50,12 L58,8 L66,12 L74,9 L82,16 L92,22 L98,32 L94,42 L84,48 L74,45 L66,41 L56,39 L44,41 L30,39 L22,31 Z" fill="url(#m11Heat)" stroke="#FEF9C3" stroke-width="1.2"/>
    <polygon points="81,50 88,50 86,55 82,54" fill="#F97316" stroke="#FEF9C3" stroke-width="0.9"/>
    <path d="M40,22 Q62,16 82,26" fill="none" stroke="#7C2D12" stroke-width="0.9" stroke-dasharray="2 2"/>
    <path d="M36,31 Q60,25 84,35" fill="none" stroke="#7C2D12" stroke-width="0.9" stroke-dasharray="2 2"/>

    <g transform="translate(115, 6)">
      <rect x="2" y="2" width="8" height="34" rx="4" fill="#1F2937" stroke="#FDE68A" stroke-width="1"/>
      <rect x="4" y="8" width="4" height="28" rx="2" fill="#EF4444"/>
      <circle cx="6" cy="40" r="6.8" fill="#EF4444" stroke="#FDE68A" stroke-width="1.2"/>
      <line x1="12" y1="10" x2="17" y2="10" stroke="#FEF08A" stroke-width="1"/>
      <line x1="12" y1="18" x2="16" y2="18" stroke="#FDBA74" stroke-width="0.9"/>
      <line x1="12" y1="26" x2="16" y2="26" stroke="#FDBA74" stroke-width="0.9"/>
    </g>

    <rect x="136" y="5" width="102" height="18" rx="2.5" fill="#7F1D1D" stroke="#FEF08A" stroke-width="1"/>
    <text x="187" y="17.5" text-anchor="middle" fill="#FEF9C3" font-family="Arial,sans-serif" font-weight="900" font-size="9.4">40°C+ · 5 STATES</text>
  </svg>`;
}

// ============================================================================
// NATURAL-EARTH CARTOGRAPHIC WORLD MAP WITH 9 GEOGRAPHIC PINS (312x148)
// ============================================================================

const MAP_PINS = [
  { num: 1, x: 181, y: 38, label: 'Kyiv', region: 'europe' },
  { num: 3, x: 225, y: 65, label: 'New Delhi', region: 'sasia' },
  { num: 5, x: 197, y: 65, label: 'Riyadh', region: 'mideast' },
  { num: 6, x: 139, y: 71, label: 'Off Mauritania', region: 'africa' },
  { num: 7, x: 83, y: 50, label: 'Washington', region: 'namerica' },
  { num: 8, x: 256, y: 52, label: 'Tianjin', region: 'easia' },
  { num: 9, x: 94, y: 83, label: 'Caracas', region: 'latam' },
  { num: 10, x: 263, y: 80, label: 'Philippines', region: 'seasia' },
  { num: 11, x: 275, y: 115, label: 'Australia', region: 'oceania' },
];

function svgWorldMap() {
  const pinsSvg = MAP_PINS.map((p) => {
    const col = REGION_MAP[p.region].color;
    return `<g>
      <circle cx="${p.x}" cy="${p.y}" r="8.4" fill="#FFFFFF" opacity="0.9"/>
      <circle cx="${p.x}" cy="${p.y}" r="7" fill="${col}" stroke="#FFFFFF" stroke-width="1.2"/>
      <text x="${p.x}" y="${p.y + 3.1}" text-anchor="middle" fill="#FFFFFF" font-family="Arial,sans-serif" font-weight="900" font-size="8.4">${p.num}</text>
    </g>`;
  }).join('');

  return `<svg viewBox="0 0 312 148" xmlns="http://www.w3.org/2000/svg" width="312" height="148">
    <defs>
      <linearGradient id="oceanGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#D4E5F3"/>
        <stop offset="100%" stop-color="#E4EFF8"/>
      </linearGradient>
    </defs>
    <rect width="312" height="148" fill="url(#oceanGrad)"/>
    <g stroke="#B4CCE0" stroke-width="0.55">
      <line x1="0" y1="37" x2="312" y2="37" stroke-dasharray="3 3"/>
      <line x1="0" y1="76" x2="312" y2="76" stroke-dasharray="4 2" stroke="#92B3CC"/>
      <line x1="0" y1="113" x2="312" y2="113" stroke-dasharray="3 3"/>
      <line x1="78" y1="0" x2="78" y2="148"/>
      <line x1="156" y1="0" x2="156" y2="148"/>
      <line x1="234" y1="0" x2="234" y2="148"/>
    </g>

    <g fill="#E4DCCB" stroke="#787063" stroke-width="0.72" stroke-linejoin="round">
      <!-- Greenland -->
      <path d="M107,8 L125,7 L130,17 L119,28 L109,24 Z"/>
      <!-- North America -->
      <path d="M17,24 L37,16 L62,16 L86,18 L101,27 L95,39 L88,52 L78,62 L68,63 L64,72 L76,78 L72,82 L59,75 L53,65 L45,56 L43,43 L29,35 L15,34 Z"/>
      <!-- Caribbean -->
      <path d="M76,68 L86,68 L87,72 L78,72 Z"/>
      <!-- South America -->
      <path d="M82,80 L96,79 L111,86 L121,99 L115,116 L104,132 L96,140 L91,137 L89,119 L84,104 L80,91 Z"/>
      <!-- UK & Ireland -->
      <path d="M144,32 L149,31 L150,40 L145,41 Z"/>
      <!-- Scandinavia & Continental Europe -->
      <path d="M152,16 L164,11 L174,17 L172,28 L163,30 L156,26 Z"/>
      <path d="M142,49 L148,41 L160,36 L177,31 L189,28 L191,47 L179,50 L170,53 L164,47 L156,52 L146,53 Z"/>
      <!-- Africa & Madagascar -->
      <path d="M144,56 L160,54 L177,57 L187,65 L195,78 L190,94 L183,109 L173,121 L166,121 L162,105 L158,92 L148,84 L139,74 L140,64 Z"/>
      <path d="M193,103 L197,102 L196,113 L192,112 Z"/>
      <!-- Arabian Peninsula -->
      <path d="M185,53 L201,52 L211,63 L205,75 L193,74 L186,63 Z"/>
      <!-- Eurasia, Russia, India, China & SE Asia -->
      <path d="M183,18 L214,13 L255,16 L289,21 L296,31 L283,38 L269,46 L267,58 L258,68 L248,73 L242,83 L236,74 L230,69 L224,81 L216,67 L209,60 L199,52 L189,47 L187,29 Z"/>
      <!-- Japan -->
      <path d="M275,45 L280,41 L282,53 L276,56 Z"/>
      <!-- Philippines -->
      <path d="M259,73 L264,73 L266,84 L261,85 Z"/>
      <!-- Indonesia -->
      <path d="M238,86 L250,90 L248,94 L236,91 Z"/>
      <path d="M253,92 L266,93 L265,97 L252,96 Z"/>
      <!-- Australia & New Zealand -->
      <path d="M253,107 L267,101 L283,102 L294,111 L291,126 L277,130 L263,126 L252,120 Z"/>
      <path d="M300,127 L306,123 L307,133 L301,137 Z"/>
    </g>

    ${pinsSvg}
  </svg>`;
}

// ============================================================================
// EDITORIAL STORY DATA — 35 ALL-STAR VERIFIED 3 DECEMBER 2026 STORIES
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
    title: 'November Hits +2.05°C — First >2°C',
    body: 'Preliminary EU Copernicus ERA5 data shows Nov 2026 averaged +2.05°C above pre-industrial levels amid El Niño.',
    sources: 'Copernicus, CNN',
    why: 'Crosses a monthly threshold models saw in the 2030s, reviving climate talks.',
    svg: svgLead2Climate(),
  },
  {
    num: 3,
    region: 'sasia',
    kicker: 'SOUTH ASIA · PARLIAMENT REFORM',
    status: 'O',
    title: 'India Upper House Clears 850-Seat Bill',
    body: 'Rajya Sabha approves delimitation legislation raising the Lok Sabha ceiling to 850 seats with a 33% women’s quota.',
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
    body: 'NSA & tech giants warn on post-quantum AI risk; $2B+ liquidated.',
    sources: 'Reuters, Guardian',
    svg: svgMini4Bitcoin(),
  },
  {
    num: 5,
    region: 'mideast',
    status: 'O',
    title: 'Houthi Strikes Hit Saudi Base & Riyadh',
    body: '4 Syrian officers killed at Saudi coastal base; debris hurts 4 in Riyadh.',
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
    body: 'Jensen Huang faces sharp Senate questioning on China chip export rules.',
    sources: 'AP, Reuters',
    svg: svgMini7Senate(),
  },
  {
    num: 8,
    region: 'easia',
    status: 'O',
    title: 'Kim Wraps China Visit in Tianjin',
    body: 'North Korean leader tours Tianjin port before departing after Xi talks.',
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
    body: 'At 32nd ASEAN Summit in Philippines, ministers expand air-cargo links.',
    sources: 'ASEAN, CNA',
    svg: svgMini10Asean(),
  },
  {
    num: 11,
    region: 'oceania',
    status: 'O',
    title: '40°C+ Heatwave Triggers Fire Alerts',
    body: 'Extreme heat grips five Australian states; officials issue fire alerts.',
    sources: 'Guardian, BoM',
    svg: svgMini11Australia(),
  },
];

// 24 ultra-legible 10.45px semi-bold single-line wire briefs (#12-#35; 12 left + 12 right)
const WIRES = [
  // Left column (#12-#23)
  { num: 12, region: 'europe', loc: 'Brussels', text: 'EU approves 30,000 migration pool', src: 'EU', status: 'O' },
  { num: 13, region: 'europe', loc: 'Paris', text: 'Assembly votes 134-0 for Haiti panel', src: 'Reuters', status: 'O' },
  { num: 14, region: 'europe', loc: 'Berlin', text: 'Summons Russian envoy on Kyiv blast', src: 'Guardian', status: 'O' },
  { num: 15, region: 'europe', loc: 'Denmark', text: 'Joins France nuclear umbrella pact', src: 'AFP', status: 'O' },
  { num: 16, region: 'europe', loc: 'The Hague', text: 'Europol raids arrest 12 smugglers', src: 'Europol', status: 'O' },
  { num: 17, region: 'mideast', loc: 'Beirut', text: 'Hezbollah clashes kill 1 soldier', src: 'Guardian', status: 'C' },
  { num: 18, region: 'mideast', loc: 'Gaza', text: 'US 500-troop plan; rains flood camps', src: 'Guardian', status: 'O' },
  { num: 19, region: 'mideast', loc: 'Hormuz', text: 'IRGC claims tanker hit naval mine', src: 'CBS', status: 'CL' },
  { num: 20, region: 'namerica', loc: 'Washington', text: 'Trump grants 63 pardons', src: 'AP', status: 'O' },
  { num: 21, region: 'namerica', loc: 'Washington', text: 'E3 talks; Rubio says Russia stalls', src: 'Reuters', status: 'R' },
  { num: 22, region: 'namerica', loc: 'Ottawa', text: 'Carney admits 2030 climate miss', src: 'CBC', status: 'O' },
  { num: 23, region: 'namerica', loc: 'NBA', text: 'Harden hits 9,001 assists in Cavs win', src: 'CBS', status: 'O' },

  // Right column (#24-#35)
  { num: 24, region: 'global', loc: 'Space', text: 'NASA Europa Clipper 3,228 km flyby', src: 'NASA', status: 'O' },
  { num: 25, region: 'global', loc: 'Global', text: 'OECD lifts 2026 growth to 3.2%', src: 'OECD', status: 'O' },
  { num: 26, region: 'sasia', loc: 'Nepal', text: 'Declares 3,915 flood missing dead', src: 'CNN', status: 'O' },
  { num: 27, region: 'sasia', loc: 'Sri Lanka', text: 'IMF clears $340M 7th aid review', src: 'IMF', status: 'O' },
  { num: 28, region: 'africa', loc: 'S. Africa', text: 'Funeral probe finds 122 bodies', src: 'AP', status: 'C' },
  { num: 29, region: 'africa', loc: 'DR Congo', text: 'Drone strikes hit east hospitals', src: 'AFP', status: 'R' },
  { num: 30, region: 'latam', loc: 'Argentina', text: 'Patagonia plant blast shuts Hwy 3', src: 'Reuters', status: 'C' },
  { num: 31, region: 'latam', loc: 'Buenos Aires', text: 'YPF signs $1.7B oil-field loan', src: 'Reuters', status: 'O' },
  { num: 32, region: 'easia', loc: 'Beijing', text: 'Drafts robot "emotions kill switch"', src: 'Guardian', status: 'O' },
  { num: 33, region: 'easia', loc: 'Seoul', text: 'Court upholds ex-first lady 5-yr term', src: 'AP', status: 'O' },
  { num: 34, region: 'seasia', loc: 'Vietnam', text: 'Singapore PM Wong visits for trade', src: 'CNA', status: 'O' },
  { num: 35, region: 'oceania', loc: 'Vanuatu', text: 'Pacific tuna capped at 56,096t', src: 'Reuters', status: 'O' },
];

// ============================================================================
// MATHEMATICAL CONSISTENCY AUDIT (FAIL-FAST!)
// ============================================================================

const allStories = [...LEADS, ...MINIS, ...WIRES];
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
const sumStatus = statusTally.O + statusTally.C + statusTally.R + statusTally.CL;
if (sumStatus !== allStories.length) {
  throw new Error(`Status tally mismatch: ${sumStatus} vs ${allStories.length}`);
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

  const leftWires = WIRES.slice(0, 12);
  const rightWires = WIRES.slice(12);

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
    color: #0B0D12;
    font-family: Arial, Helvetica, sans-serif;
    -webkit-font-smoothing: antialiased;
  }
  .page {
    width: 1024px;
    height: 1024px;
    padding: 6px 8px 6px 8px;
    display: flex;
    flex-direction: column;
    gap: 5px;
    background: #F4EFE6;
  }

  /* ZONE 1: BROADSHEET MASTHEAD, KPIS, REGIONS & UTC BAR */
  .top-zone {
    display: flex;
    flex-direction: column;
    gap: 3.5px;
  }
  .masthead {
    border-top: 3.5px solid #111827;
    border-bottom: 1.5px solid #111827;
    padding: 2px 0 3px 0;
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
    font-size: 32px;
    font-weight: 900;
    letter-spacing: -0.4px;
    line-height: 1.02;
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
    margin-top: 2px;
    padding: 2px 6px 0 6px;
    border-top: 1px solid #D6CFC2;
    font-size: 10.5px;
    font-weight: 700;
    color: #0B0D12;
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
    padding: 2px 4px 2.5px 4px;
    text-align: center;
  }
  .kpi-val {
    font-family: Arial, Helvetica, sans-serif;
    font-variant-numeric: tabular-nums;
    font-size: 17.5px;
    font-weight: 900;
    line-height: 1.05;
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
    background: #EBE5D8;
    border: 1px solid #C6BEAE;
    padding: 2px 4px;
  }
  .reg-pill {
    display: inline-flex;
    align-items: center;
    gap: 3px;
    color: #FFFFFF;
    font-size: 8.7px;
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
    font-size: 8.9px;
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
    padding: 2.5px 6px;
    border-radius: 2px;
    font-size: 9.15px;
    font-weight: 700;
    white-space: nowrap;
  }
  .utc-tag { color: #FACC15; font-weight: 900; letter-spacing: 0.4px; margin-right: 4px; }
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
    font-size: 9.2px;
    font-weight: 900;
    flex-shrink: 0;
  }
  .lead-kicker {
    font-size: 8.5px;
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
    font-size: 7.7px;
    padding: 1.5px 4.5px;
    border: 0.7px solid rgba(255,255,255,0.45);
  }
  .st-short {
    font-size: 8.3px;
    width: 20px;
    height: 14.5px;
  }
  .lead-art {
    width: 100%;
    height: 118px;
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
    font-size: 14px;
    font-weight: 900;
    line-height: 1.12;
    color: #080A0F;
    margin-bottom: 2.5px;
  }
  .lead-desc {
    font-size: 10.3px;
    line-height: 1.24;
    color: #0B0D12;
  }
  .src-tag { color: #374151; font-style: italic; font-weight: 700; font-size: 9.5px; }
  .lead-why {
    background: #F4EFE6;
    border-top: 1px solid #D6CFC2;
    padding: 3.5px 7px;
    font-size: 9.8px;
    line-height: 1.22;
    color: #0B0D12;
  }
  .why-lbl { font-weight: 900; color: #991B1B; }

  /* ZONE 3: 8 MINI ILLUSTRATED CARDS (4x2) */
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
    font-size: 8.2px;
    font-weight: 900;
    letter-spacing: 0.25px;
    flex: 1;
    white-space: nowrap;
  }
  .mini-art {
    width: 100%;
    height: 58px;
    line-height: 0;
    border-bottom: 1px solid #D8D1C4;
    overflow: hidden;
  }
  .mini-art svg { width: 100%; height: 100%; display: block; }
  .mini-body {
    padding: 3px 6px 3px 6px;
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
  }
  .mini-title {
    font-family: Georgia, "Times New Roman", serif;
    font-size: 11.1px;
    font-weight: 900;
    line-height: 1.14;
    color: #080A0F;
    margin-bottom: 1.5px;
    white-space: nowrap;
  }
  .mini-desc {
    font-size: 9.9px;
    line-height: 1.22;
    color: #0B0D12;
  }

  /* ZONE 4: TALL WORLD MAP + 24 ULTRA-LEGIBLE SINGLE-LINE WIRE BRIEFS */
  .bottom-zone {
    display: grid;
    grid-template-columns: 318px 1fr;
    gap: 7px;
    height: 298px;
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
    padding: 3.5px 7px;
    font-size: 9.4px;
    font-weight: 900;
    letter-spacing: 0.4px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    height: 21px;
  }
  .panel-hdr .sub { color: #FACC15; font-size: 8.5px; font-weight: 800; }
  .map-wrap {
    padding: 3px 3px 2px 3px;
    border-bottom: 1px solid #D4CDC0;
    background: #FFFFFF;
    line-height: 0;
  }
  .map-wrap svg { width: 100%; height: 148px; display: block; border: 1px solid #9CB6C9; }
  .map-legend {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 4px 5px;
    padding: 6px 6px 5px 6px;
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
    padding: 4.5px 6px;
    font-size: 8.8px;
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
    padding: 2.2px 2px;
    border-bottom: 1px solid #E7E1D6;
    font-size: 10.15px;
    font-weight: 500;
    line-height: 1.15;
    white-space: nowrap;
    min-width: 0;
  }
  .wire-row:nth-child(even) { background: #FAF8F4; }
  .wire-row:last-child { border-bottom: none; }
  .w-num {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 17.5px;
    height: 15.5px;
    border-radius: 2px;
    color: #FFFFFF;
    font-size: 8.8px;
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
  .w-src { color: #374151; font-style: italic; font-weight: 700; font-size: 9.3px; }

  /* ZONE 5: FOOTER */
  .footer-zone {
    display: grid;
    grid-template-columns: 318px 1fr;
    gap: 7px;
    height: 58px;
  }
  .how-sure, .date-check {
    background: #FAF7F0;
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
    font-size: 8.7px;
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
    font-size: 9px;
    font-weight: 700;
    color: #080A0F;
    white-space: nowrap;
  }
  .dc-line { font-size: 9.7px; font-weight: 500; line-height: 1.2; color: #080A0F; white-space: nowrap; }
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
        Kyiv mall strike · First &gt;2°C month · India 850-seat bill · Post-quantum crypto crash · Atlantic migrant tragedy · Europa Clipper flyby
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
        <span>GLOBAL CARDS:</span>
        <span>#2 Climate +2.05°C · #4 BTC -14%</span>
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
      <div class="dc-line"><strong>Excluded 2 Dec:</strong> Kharkiv bus strike (6 dead); ESA Gaia DR4; Papua clashes start; Bougainville vote; Kenya oil.</div>
      <div class="dc-line"><strong>Excluded 4 Dec:</strong> Austria 9-mo draft; Kamchatka eruption; Sarov facility blast; Havana leaflets; Papua toll 62.</div>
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
  const htmlPath = join(WORK_DIR, 'broadsheet_v9d.html');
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
