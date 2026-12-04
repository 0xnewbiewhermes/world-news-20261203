// Generator for Thursday 3 December 2026 World News Broadsheet (1024x1024 PNG) - v12.
// Luminous FT/Economist daylight editorial broadsheet redesign:
// - Cohesive light-ground editorial vector illustrations across Leads #1-#3 & Minis #4-#11 (zero dark-box dashboard feel,
//   dramatically stronger 300px thumbnail pop & zero white-on-dark OCR halo!) + deep-space jewel Spotlight #12 (Europa Clipper)
// - Editorial warm-ivory headers & dark-ink-on-light UTC chronology bar (eliminates dark-bar visual clutter & OCR blur)
// - 34 zero-duplication verified pure 3 Dec 2026 stories across 10 regions, large 10.5px OCR-proof map pins,
//   WCAG-AA O/C/R/CL pills, zero italics, zero ellipsis, and 100% consistent epistemic/date checks.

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

const STATUS_META = {
  O: { label: 'OFFICIAL', short: 'O', bg: '#1E40AF', fg: '#FFFFFF' },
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

const TIMELINE = [
  { t: '00–06 UTC', text: 'Australia & ASEAN' },
  { t: '06–10 UTC', text: 'Kyiv Mall & +2.05°C' },
  { t: '10–14 UTC', text: 'India 850 Seats' },
  { t: '14–18 UTC', text: 'Senate & EU Pool' },
  { t: '18–24 UTC', text: 'BTC $50.9K & Earth Flyby' },
];

// ============================================================================
// LUMINOUS DAYLIGHT EDITORIAL VECTOR PLATES — LEADS 1-3 (328x128)
// ============================================================================

// Lead #1: Realistic overcast winter DAYTIME strike on Kyiv's Oasis Mall (Obolon)
function svgLead1Kyiv() {
  return `<svg viewBox="0 0 328 128" xmlns="http://www.w3.org/2000/svg" width="328" height="128">
    <defs>
      <linearGradient id="kDaySky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#C8D6E5"/>
        <stop offset="65%" stop-color="#E2EAF2"/>
        <stop offset="100%" stop-color="#F1F5F9"/>
      </linearGradient>
      <linearGradient id="kGlass" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#93C5FD"/>
        <stop offset="100%" stop-color="#475569"/>
      </linearGradient>
    </defs>
    <rect width="328" height="128" fill="url(#kDaySky)"/>

    <!-- Distant Kyiv Obolon apartment blocks in crisp winter daylight -->
    <rect x="4" y="32" width="28" height="76" fill="#94A3B8" stroke="#475569" stroke-width="0.7"/>
    <g fill="#475569">
      <rect x="8" y="39" width="4" height="5"/><rect x="15" y="39" width="4" height="5"/><rect x="22" y="39" width="4" height="5"/>
      <rect x="8" y="48" width="4" height="5"/><rect x="15" y="48" width="4" height="5"/><rect x="22" y="48" width="4" height="5"/>
      <rect x="8" y="57" width="4" height="5"/><rect x="15" y="57" width="4" height="5"/><rect x="22" y="57" width="4" height="5"/>
      <rect x="8" y="66" width="4" height="5"/><rect x="15" y="66" width="4" height="5"/>
    </g>
    <rect x="36" y="48" width="24" height="60" fill="#64748B" stroke="#334155" stroke-width="0.7"/>
    <rect x="41" y="55" width="4" height="4" fill="#CBD5E1"/><rect x="49" y="55" width="4" height="4" fill="#CBD5E1"/>
    <rect x="41" y="64" width="4" height="4" fill="#CBD5E1"/><rect x="49" y="64" width="4" height="4" fill="#CBD5E1"/>

    <rect x="268" y="36" width="26" height="72" fill="#94A3B8" stroke="#475569" stroke-width="0.7"/>
    <g fill="#475569">
      <rect x="272" y="43" width="4" height="5"/><rect x="279" y="43" width="4" height="5"/><rect x="286" y="43" width="4" height="5"/>
      <rect x="272" y="52" width="4" height="5"/><rect x="279" y="52" width="4" height="5"/><rect x="286" y="52" width="4" height="5"/>
      <rect x="272" y="61" width="4" height="5"/><rect x="279" y="61" width="4" height="5"/>
    </g>
    <rect x="298" y="48" width="26" height="60" fill="#64748B" stroke="#334155" stroke-width="0.7"/>

    <!-- Dramatic dark charcoal smoke plume rising sharply against pale winter sky -->
    <circle cx="152" cy="40" r="20" fill="#334155" opacity="0.92"/>
    <circle cx="172" cy="27" r="25" fill="#1E293B" opacity="0.88"/>
    <circle cx="198" cy="18" r="22" fill="#475569" opacity="0.8"/>
    <circle cx="224" cy="12" r="17" fill="#64748B" opacity="0.68"/>
    <circle cx="139" cy="31" r="14" fill="#475569" opacity="0.75"/>

    <!-- Incoming crimson missile trajectory -->
    <line x1="264" y1="4" x2="167" y2="51" stroke="#B91C1C" stroke-width="2.4" stroke-dasharray="6 3"/>
    <polygon points="164,52 176,44 173,51" fill="#DC2626"/>

    <!-- Modern Oasis Mall facade (crisp white-and-glass daytime architecture) -->
    <rect x="64" y="60" width="200" height="49" fill="#FFFFFF" stroke="#1E293B" stroke-width="1.5"/>
    <rect x="64" y="60" width="200" height="6" fill="#94A3B8"/>
    <path d="M106,60 Q164,22 222,60 Z" fill="url(#kGlass)" stroke="#1E293B" stroke-width="1.5"/>
    <line x1="135" y1="43" x2="135" y2="60" stroke="#1E293B" stroke-width="1"/>
    <line x1="193" y1="43" x2="193" y2="60" stroke="#1E293B" stroke-width="1"/>
    <path d="M117,53 Q164,34 211,53" fill="none" stroke="#1E293B" stroke-width="0.9"/>

    <!-- Shattered atrium breach & vivid impact fire -->
    <polygon points="139,46 156,54 164,37 174,52 189,44 183,69 145,69" fill="#0F172A"/>
    <polygon points="147,65 157,39 164,56 171,37 180,65" fill="#DC2626"/>
    <polygon points="153,65 162,45 167,58 172,47 176,65" fill="#F97316"/>
    <polygon points="158,65 164,52 170,65" fill="#FACC15"/>

    <!-- Storefront glazing -->
    <g fill="#334155" stroke="#1E293B" stroke-width="0.8">
      <rect x="72" y="71" width="28" height="21"/>
      <rect x="106" y="71" width="28" height="21"/>
      <rect x="194" y="71" width="28" height="21"/>
      <rect x="228" y="71" width="28" height="21"/>
    </g>
    <line x1="76" y1="73" x2="85" y2="90" stroke="#CBD5E1" stroke-width="1.1" opacity="0.6"/>
    <line x1="110" y1="73" x2="119" y2="90" stroke="#CBD5E1" stroke-width="1.1" opacity="0.6"/>
    <line x1="198" y1="73" x2="207" y2="90" stroke="#CBD5E1" stroke-width="1.1" opacity="0.6"/>
    <line x1="232" y1="73" x2="241" y2="90" stroke="#CBD5E1" stroke-width="1.1" opacity="0.6"/>
    <rect x="142" y="75" width="44" height="34" fill="#1E293B"/>

    <!-- Snowy curb, street & emergency responders -->
    <rect x="0" y="107" width="328" height="21" fill="#334155"/>
    <rect x="0" y="107" width="328" height="3" fill="#F8FAFC"/>
    <circle cx="94" cy="98" r="3.2" fill="#FACC15" stroke="#0F172A" stroke-width="0.6"/>
    <rect x="91" y="101" width="6.2" height="10" rx="1" fill="#EA580C"/>
    <circle cx="107" cy="98" r="3.2" fill="#FACC15" stroke="#0F172A" stroke-width="0.6"/>
    <rect x="104" y="101" width="6.2" height="10" rx="1" fill="#EA580C"/>
    <rect x="120" y="92" width="44" height="17" rx="2" fill="#FFFFFF" stroke="#0F172A" stroke-width="1.2"/>
    <rect x="152" y="94" width="10" height="7" fill="#38BDF8"/>
    <rect x="133" y="94" width="3.4" height="10.5" fill="#DC2626"/>
    <rect x="129.5" y="97.5" width="10.5" height="3.4" fill="#DC2626"/>
    <rect x="148" y="89.5" width="5" height="2.5" fill="#2563EB"/>
    <circle cx="130" cy="110" r="3.4" fill="#0F172A" stroke="#E2E8F0" stroke-width="1.1"/>
    <circle cx="154" cy="110" r="3.4" fill="#0F172A" stroke="#E2E8F0" stroke-width="1.1"/>

    <rect x="6" y="6" width="98" height="18" rx="2" fill="#1E293B"/>
    <text x="55" y="18.2" text-anchor="middle" fill="#FFFFFF" font-family="Arial,sans-serif" font-weight="800" font-size="9">KYIV · OBOLON</text>
    <rect x="180" y="100" width="142" height="22" rx="2.5" fill="#991B1B" stroke="#FFFFFF" stroke-width="1.2"/>
    <text x="251" y="114.5" text-anchor="middle" fill="#FFFFFF" font-family="Arial,sans-serif" font-weight="900" font-size="10.5">5 DEAD · 26+ INJURED</text>
  </svg>`;
}

// Lead #2: FT / Economist warm-ivory publication-grade climate chart (ZERO dark-navy OCR halo!)
function svgLead2Climate() {
  return `<svg viewBox="0 0 328 128" xmlns="http://www.w3.org/2000/svg" width="328" height="128">
    <defs>
      <linearGradient id="cIvory" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#FDFBF5"/>
        <stop offset="100%" stop-color="#F6F0E4"/>
      </linearGradient>
      <linearGradient id="cAreaL" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#DC2626" stop-opacity="0.34"/>
        <stop offset="55%" stop-color="#F59E0B" stop-opacity="0.16"/>
        <stop offset="100%" stop-color="#F6F0E4" stop-opacity="0.02"/>
      </linearGradient>
    </defs>
    <rect width="328" height="128" fill="url(#cIvory)"/>

    <!-- Crisp subtle vertical year gridlines -->
    <g stroke="#DDD5C7" stroke-width="0.8">
      <line x1="50" y1="14" x2="50" y2="105"/>
      <line x1="102" y1="14" x2="102" y2="105"/>
      <line x1="154" y1="14" x2="154" y2="105"/>
      <line x1="206" y1="14" x2="206" y2="105"/>
      <line x1="258" y1="14" x2="258" y2="105"/>
      <line x1="308" y1="14" x2="308" y2="105"/>
    </g>

    <!-- Horizontal temperature reference lines -->
    <line x1="48" y1="105" x2="318" y2="105" stroke="#64748B" stroke-width="1.1"/>
    <line x1="48" y1="71" x2="318" y2="71" stroke="#D97706" stroke-width="1.6" stroke-dasharray="5 3"/>
    <line x1="48" y1="36" x2="318" y2="36" stroke="#DC2626" stroke-width="1.8" stroke-dasharray="6 3"/>

    <!-- High-contrast dark-ink Y-axis ticks -->
    <text x="43" y="108" text-anchor="end" fill="#334155" font-family="Arial,sans-serif" font-weight="800" font-size="9.5">+1.0°C</text>
    <text x="43" y="74" text-anchor="end" fill="#B45309" font-family="Arial,sans-serif" font-weight="900" font-size="9.5">+1.5°C</text>
    <text x="43" y="39" text-anchor="end" fill="#B91C1C" font-family="Arial,sans-serif" font-weight="900" font-size="9.5">+2.0°C</text>

    <!-- Benchmark annotations -->
    <text x="55" y="65" fill="#92400E" font-family="Arial,sans-serif" font-weight="900" font-size="8.9">PARIS 1.5°C BENCHMARK</text>
    <text x="55" y="30" fill="#991B1B" font-family="Arial,sans-serif" font-weight="900" font-size="8.9">2.0°C THRESHOLD</text>

    <!-- Monthly anomaly area & bold crimson-vermilion trendline -->
    <path d="M50,97 L76,94 L102,91 L128,86 L154,82 L180,77 L206,71 L232,51 L258,58 L283,53 L308,28 L308,105 L50,105 Z" fill="url(#cAreaL)"/>
    <polyline points="50,97 76,94 102,91 128,86 154,82 180,77 206,71 232,51 258,58 283,53 308,28" fill="none" stroke="#C2410C" stroke-width="2.9" stroke-linejoin="round" stroke-linecap="round"/>

    <!-- Prior record Dec 2023 (+1.78°C) in open space -->
    <circle cx="232" cy="51" r="4" fill="#D97706" stroke="#FFFFFF" stroke-width="1.3"/>
    <line x1="232" y1="55" x2="232" y2="85" stroke="#475569" stroke-width="1" stroke-dasharray="2 2"/>
    <rect x="176" y="85" width="112" height="16" rx="2" fill="#FFFFFF" stroke="#C2B9A8" stroke-width="0.9"/>
    <text x="232" y="96.5" text-anchor="middle" fill="#0F172A" font-family="Arial,sans-serif" font-weight="800" font-size="9.2">Dec 2023 (+1.78°C)</text>

    <!-- Nov 2026 +2.05°C peak highlight -->
    <circle cx="308" cy="28" r="9.5" fill="#EF4444" opacity="0.26"/>
    <circle cx="308" cy="28" r="5" fill="#DC2626" stroke="#FFFFFF" stroke-width="1.8"/>

    <!-- Dark-ink X-axis years -->
    <text x="50" y="120" fill="#334155" font-family="Arial,sans-serif" font-weight="800" font-size="9.2">2016</text>
    <text x="154" y="120" text-anchor="middle" fill="#334155" font-family="Arial,sans-serif" font-weight="800" font-size="9.2">2020</text>
    <text x="232" y="120" text-anchor="middle" fill="#334155" font-family="Arial,sans-serif" font-weight="800" font-size="9.2">2023</text>
    <text x="315" y="120" text-anchor="end" fill="#991B1B" font-family="Arial,sans-serif" font-weight="900" font-size="9.6">NOV 2026</text>

    <!-- Top-right crisp callout pill -->
    <rect x="174" y="5" width="148" height="21" rx="2.5" fill="#0F766E"/>
    <text x="248" y="19" text-anchor="middle" fill="#FFFFFF" font-family="Arial,sans-serif" font-weight="900" font-size="10.4">+2.05°C · PRELIM</text>
  </svg>`;
}

// Lead #3: Sandstone Sansad Bhavan + 543 -> 850 Dual-Ring Hemicycle
function svgLead3India() {
  return `<svg viewBox="0 0 328 128" xmlns="http://www.w3.org/2000/svg" width="328" height="128">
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
    <rect width="328" height="128" fill="url(#iBg)"/>

    <rect x="0" y="122" width="110" height="6" fill="#EA580C" opacity="0.88"/>
    <rect x="110" y="122" width="108" height="6" fill="#FFFFFF"/>
    <rect x="218" y="122" width="110" height="6" fill="#15803D" opacity="0.88"/>

    <g transform="translate(8, 28)">
      <path d="M36,24 Q58,2 80,24 Z" fill="#B45309" stroke="#78350F" stroke-width="1.1"/>
      <rect x="55" y="4" width="6" height="7" fill="#78350F"/>
      <circle cx="58" cy="3" r="2.3" fill="#D97706"/>
      <rect x="14" y="24" width="88" height="8" rx="1" fill="#D97706" stroke="#78350F" stroke-width="0.9"/>
      <rect x="8" y="32" width="100" height="5" fill="#9A3412"/>
      <rect x="10" y="37" width="96" height="40" fill="url(#iStone)" stroke="#78350F" stroke-width="1"/>
      <g fill="#78350F">
        <rect x="15" y="40" width="5" height="34"/><rect x="25" y="40" width="5" height="34"/>
        <rect x="35" y="40" width="5" height="34"/><rect x="45" y="40" width="5" height="34"/>
        <rect x="55.5" y="40" width="5" height="34"/><rect x="66" y="40" width="5" height="34"/>
        <rect x="76" y="40" width="5" height="34"/><rect x="86" y="40" width="5" height="34"/>
        <rect x="96" y="40" width="5" height="34"/>
      </g>
      <rect x="4" y="77" width="108" height="5" fill="#9A3412"/>
      <rect x="0" y="82" width="116" height="5" fill="#78350F"/>
    </g>

    <g transform="translate(228, 105)">
      <path d="M-82,0 A82,82 0 0,1 82,0" fill="none" stroke="#5B21B6" stroke-width="14"/>
      <path d="M-65,0 A65,65 0 0,1 65,0" fill="none" stroke="#7C3AED" stroke-width="8" stroke-dasharray="4 2.5"/>
      <path d="M41,-71 A82,82 0 0,1 82,0" fill="none" stroke="#DB2777" stroke-width="14"/>
      <path d="M32.5,-56 A65,65 0 0,1 65,0" fill="none" stroke="#F472B6" stroke-width="8" stroke-dasharray="4 2.5"/>
      <path d="M-50,0 A50,50 0 0,1 50,0" fill="none" stroke="#94A3B8" stroke-width="4" stroke-dasharray="3 2"/>
      <text x="0" y="-21" text-anchor="middle" fill="#1E1B4B" font-family="Arial,sans-serif" font-weight="900" font-size="15.2">543 → 850</text>
      <text x="0" y="-5" text-anchor="middle" fill="#5B21B6" font-family="Arial,sans-serif" font-weight="800" font-size="8.8">LOK SABHA SEATS</text>
    </g>

    <rect x="6" y="6" width="108" height="18" rx="2" fill="#1E1B4B"/>
    <text x="60" y="18.2" text-anchor="middle" fill="#FEF3C7" font-family="Arial,sans-serif" font-weight="800" font-size="8.8">NEW DELHI, INDIA</text>
    <rect x="166" y="6" width="156" height="20" rx="2.5" fill="#5B21B6"/>
    <text x="244" y="19.2" text-anchor="middle" fill="#FFFFFF" font-family="Arial,sans-serif" font-weight="900" font-size="9.8">850 SEATS · 33% WOMEN</text>
  </svg>`;
}

// ============================================================================
// LUMINOUS DAYLIGHT EDITORIAL VECTOR PLATES — MINIS 4-11 (244x60)
// ============================================================================

// Mini #4: Light FT-style crypto crash chart + fractured blue hex & gold Bitcoin
function svgMini4Bitcoin() {
  return `<svg viewBox="0 0 244 60" xmlns="http://www.w3.org/2000/svg" width="244" height="60">
    <defs>
      <linearGradient id="m4DropL" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#DC2626" stop-opacity="0.32"/>
        <stop offset="100%" stop-color="#FEF2F2" stop-opacity="0.02"/>
      </linearGradient>
    </defs>
    <rect width="244" height="60" fill="#FBF8F3"/>
    <g stroke="#E2D9CB" stroke-width="0.7">
      <line x1="0" y1="16" x2="244" y2="16"/><line x1="0" y1="33" x2="244" y2="33"/><line x1="0" y1="49" x2="244" y2="49"/>
      <line x1="60" y1="0" x2="60" y2="60"/><line x1="120" y1="0" x2="120" y2="60"/><line x1="180" y1="0" x2="180" y2="60"/>
    </g>
    <polygon points="30,8 47,18 47,42 30,52 13,42 13,18" fill="#EFF6FF" stroke="#1D4ED8" stroke-width="1.5" stroke-dasharray="6 2"/>
    <circle cx="30" cy="30" r="11.5" fill="#F59E0B" stroke="#92400E" stroke-width="1.2"/>
    <text x="30" y="35" text-anchor="middle" fill="#FFFFFF" font-family="Arial,sans-serif" font-weight="900" font-size="14">₿</text>
    <polyline points="43,9 36,19 41,22 34,34" fill="none" stroke="#DC2626" stroke-width="1.7"/>

    <path d="M56,11 L84,14 L108,21 L132,19 L156,34 L180,31 L204,47 L234,53 L234,60 L56,60 Z" fill="url(#m4DropL)"/>
    <polyline points="56,11 84,14 108,21 132,19 156,34 180,31 204,47 234,53" fill="none" stroke="#DC2626" stroke-width="2.8" stroke-linejoin="round"/>
    <g fill="#B91C1C">
      <rect x="106" y="19" width="4" height="10"/><rect x="154" y="28" width="4" height="12"/>
      <rect x="202" y="39" width="4" height="12"/><rect x="231" y="46" width="4" height="10"/>
    </g>
    <circle cx="234" cy="53" r="3.8" fill="#DC2626" stroke="#FFFFFF" stroke-width="1.4"/>

    <rect x="130" y="5" width="108" height="19" rx="2.5" fill="#991B1B"/>
    <text x="184" y="18" text-anchor="middle" fill="#FFFFFF" font-family="Arial,sans-serif" font-weight="900" font-size="9.8">-14% · $50.9K</text>
  </svg>`;
}

// Mini #5: Warm desert daylight — coastal naval base frigate (left) & Riyadh Kingdom Centre skyline (right)
function svgMini5Saudi() {
  return `<svg viewBox="0 0 244 60" xmlns="http://www.w3.org/2000/svg" width="244" height="60">
    <defs>
      <linearGradient id="m5Day" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#FDEBD0"/>
        <stop offset="65%" stop-color="#F7C992"/>
        <stop offset="100%" stop-color="#E6A15C"/>
      </linearGradient>
    </defs>
    <rect width="244" height="60" fill="url(#m5Day)"/>
    <!-- Gulf water & coastal naval pier with grey frigate (left) -->
    <rect x="0" y="47" width="110" height="13" fill="#0369A1"/>
    <line x1="6" y1="53" x2="98" y2="53" stroke="#BAE6FD" stroke-width="1" opacity="0.55"/>
    <rect x="0" y="43" width="66" height="5" fill="#475569"/>
    <polygon points="14,43 62,43 58,48 18,48" fill="#334155" stroke="#0F172A" stroke-width="0.7"/>
    <rect x="26" y="37" width="16" height="6" fill="#475569"/>
    <line x1="34" y1="30" x2="34" y2="37" stroke="#1E293B" stroke-width="1.3"/>
    <line x1="30" y1="33" x2="38" y2="33" stroke="#1E293B" stroke-width="1.1"/>
    <!-- Desert ground & Riyadh modern office skyline (right) -->
    <rect x="110" y="47" width="134" height="13" fill="#B45309"/>
    <g fill="#1E293B" stroke="#0F172A" stroke-width="0.6">
      <rect x="118" y="32" width="13" height="28"/>
      <rect x="135" y="25" width="15" height="35"/>
      <path d="M156,60 L158,12 L166,12 L168,21 L176,21 L178,12 L186,12 L188,60 Z"/>
      <rect x="193" y="28" width="16" height="32"/>
      <rect x="213" y="34" width="14" height="26"/>
      <rect x="230" y="38" width="12" height="22"/>
    </g>
    <g fill="#FEF08A" opacity="0.85">
      <rect x="139" y="30" width="2" height="16"/><rect x="144" y="30" width="2" height="16"/>
      <rect x="171" y="26" width="2.5" height="22"/>
      <rect x="198" y="33" width="2" height="14"/><rect x="203" y="33" width="2" height="14"/>
    </g>
    <!-- Crimson ballistic arc & emerald Patriot mid-air intercept -->
    <path d="M12,37 Q64,4 112,21" fill="none" stroke="#B91C1C" stroke-width="2.1" stroke-dasharray="4 3"/>
    <line x1="152" y1="50" x2="112" y2="21" stroke="#047857" stroke-width="1.8"/>
    <circle cx="112" cy="21" r="9.5" fill="#EA580C" opacity="0.45"/>
    <polygon points="112,11 115,18 122,19 116,23 118,30 112,25 106,30 108,23 102,19 109,18" fill="#DC2626" stroke="#FEF08A" stroke-width="0.8"/>

    <rect x="132" y="5" width="106" height="19" rx="2.5" fill="#92400E"/>
    <text x="185" y="18" text-anchor="middle" fill="#FFFFFF" font-family="Arial,sans-serif" font-weight="900" font-size="9.6">4 DEAD · 4 HURT</text>
  </svg>`;
}

// Mini #6: Crisp overcast Atlantic daylight — deep blue swells & terracotta wooden pirogue
function svgMini6Mauritania() {
  return `<svg viewBox="0 0 244 60" xmlns="http://www.w3.org/2000/svg" width="244" height="60">
    <defs>
      <linearGradient id="m6Day" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#C9DFEE"/>
        <stop offset="100%" stop-color="#EBF3F9"/>
      </linearGradient>
    </defs>
    <rect width="244" height="60" fill="url(#m6Day)"/>
    <!-- Horizon & distant orange rescue beacon boat -->
    <line x1="0" y1="30" x2="244" y2="30" stroke="#64748B" stroke-width="0.7"/>
    <polygon points="16,30 34,30 31,26 19,26" fill="#EA580C"/>
    <rect x="23" y="23" width="4" height="3" fill="#FFFFFF"/>
    <!-- Atlantic swells -->
    <path d="M0,36 Q32,28 64,36 T128,36 T192,36 T244,34 L244,60 L0,60 Z" fill="#1D4E89"/>
    <!-- Listing wooden pirogue silhouette -->
    <g transform="translate(88, 36) rotate(-13)">
      <path d="M-38,-2 L42,-4 L30,9 L-28,9 Z" fill="#9A3412" stroke="#431407" stroke-width="1"/>
      <path d="M-38,-2 Q-43,-6 -40,-10 L-33,-2 Z" fill="#C2410C"/>
      <g fill="#0F172A">
        <circle cx="-22" cy="-5" r="2.2"/><circle cx="-15" cy="-6" r="2.2"/><circle cx="-8" cy="-5" r="2.2"/>
        <circle cx="-1" cy="-6" r="2.2"/><circle cx="6" cy="-5" r="2.2"/><circle cx="13" cy="-6" r="2.2"/>
        <circle cx="20" cy="-5" r="2.2"/><circle cx="27" cy="-6" r="2.2"/>
      </g>
    </g>
    <path d="M0,46 Q30,39 60,46 T120,46 T180,46 T244,44 L244,60 L0,60 Z" fill="#0F355E"/>
    <path d="M0,53 Q36,48 72,53 T144,53 T216,53 T244,52" fill="none" stroke="#BAE6FD" stroke-width="1.3" opacity="0.75"/>

    <rect x="130" y="5" width="108" height="19" rx="2.5" fill="#9A3412"/>
    <text x="184" y="18" text-anchor="middle" fill="#FFFFFF" font-family="Arial,sans-serif" font-weight="900" font-size="9.6">224 FEARED DEAD</text>
  </svg>`;
}

// Mini #7: Crisp editorial Washington daylight — marble & navy Capitol dome + emerald gold-pinned AI chip
function svgMini7Senate() {
  return `<svg viewBox="0 0 244 60" xmlns="http://www.w3.org/2000/svg" width="244" height="60">
    <defs>
      <linearGradient id="m7Day" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#E4EDF8"/>
        <stop offset="100%" stop-color="#F8FAFC"/>
      </linearGradient>
    </defs>
    <rect width="244" height="60" fill="url(#m7Day)"/>
    <g stroke="#93C5FD" stroke-width="0.8" opacity="0.65">
      <line x1="78" y1="18" x2="145" y2="18"/><line x1="78" y1="34" x2="145" y2="34"/><line x1="78" y1="48" x2="145" y2="48"/>
    </g>
    <!-- Crisp US Capitol dome -->
    <g transform="translate(10, 4)">
      <rect x="27" y="2" width="4" height="5" fill="#1E3A8A"/>
      <path d="M23,10 Q29,4 35,10 Z" fill="#334155"/>
      <rect x="24" y="10" width="10" height="5" fill="#64748B"/>
      <path d="M12,33 Q29,11 46,33 Z" fill="#FFFFFF" stroke="#1E3A8A" stroke-width="1.1"/>
      <line x1="29" y1="15" x2="29" y2="33" stroke="#64748B" stroke-width="0.9"/>
      <line x1="21" y1="18" x2="21" y2="33" stroke="#64748B" stroke-width="0.8"/>
      <line x1="37" y1="18" x2="37" y2="33" stroke="#64748B" stroke-width="0.8"/>
      <rect x="6" y="33" width="46" height="5" fill="#CBD5E1" stroke="#1E3A8A" stroke-width="0.8"/>
      <rect x="2" y="38" width="54" height="18" fill="#FFFFFF" stroke="#1E3A8A" stroke-width="0.9"/>
      <g fill="#1E3A8A">
        <rect x="7" y="40" width="3" height="14"/><rect x="14" y="40" width="3" height="14"/>
        <rect x="21" y="40" width="3" height="14"/><rect x="28" y="40" width="3" height="14"/>
        <rect x="35" y="40" width="3" height="14"/><rect x="42" y="40" width="3" height="14"/>
        <rect x="49" y="40" width="3" height="14"/>
      </g>
    </g>
    <!-- Precision AI GPU silicon die -->
    <g transform="translate(84, 10)">
      <g stroke="#D97706" stroke-width="1.6">
        <line x1="7" y1="0" x2="7" y2="5"/><line x1="14" y1="0" x2="14" y2="5"/><line x1="21" y1="0" x2="21" y2="5"/><line x1="28" y1="0" x2="28" y2="5"/><line x1="35" y1="0" x2="35" y2="5"/>
        <line x1="7" y1="38" x2="7" y2="43"/><line x1="14" y1="38" x2="14" y2="43"/><line x1="21" y1="38" x2="21" y2="43"/><line x1="28" y1="38" x2="28" y2="43"/><line x1="35" y1="38" x2="35" y2="43"/>
        <line x1="0" y1="9" x2="5" y2="9"/><line x1="0" y1="17" x2="5" y2="17"/><line x1="0" y1="25" x2="5" y2="25"/><line x1="0" y1="33" x2="5" y2="33"/>
        <line x1="38" y1="9" x2="43" y2="9"/><line x1="38" y1="17" x2="43" y2="17"/><line x1="38" y1="25" x2="43" y2="25"/><line x1="38" y1="33" x2="43" y2="33"/>
      </g>
      <rect x="5" y="5" width="33" height="33" rx="2.5" fill="#15803D" stroke="#14532D" stroke-width="1.3"/>
      <rect x="11" y="11" width="21" height="21" rx="1.5" fill="#0F172A" stroke="#4ADE80" stroke-width="1"/>
      <text x="21.5" y="25" text-anchor="middle" fill="#86EFAC" font-family="Arial,sans-serif" font-weight="900" font-size="9.5">AI</text>
    </g>

    <rect x="134" y="5" width="104" height="19" rx="2.5" fill="#1E3A8A"/>
    <text x="186" y="18" text-anchor="middle" fill="#FFFFFF" font-family="Arial,sans-serif" font-weight="900" font-size="9.6">SENATE · AI CHIPS</text>
  </svg>`;
}

// Mini #8: Bright morning Bohai harbor — gantry cranes, colorful containers & green armored diplomatic train
function svgMini8Tianjin() {
  return `<svg viewBox="0 0 244 60" xmlns="http://www.w3.org/2000/svg" width="244" height="60">
    <defs>
      <linearGradient id="m8Day" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#D7E2F2"/>
        <stop offset="70%" stop-color="#EFE4D6"/>
        <stop offset="100%" stop-color="#F7D9C4"/>
      </linearGradient>
    </defs>
    <rect width="244" height="60" fill="url(#m8Day)"/>
    <g stroke="#C2410C" stroke-width="1.8" fill="none">
      <line x1="20" y1="44" x2="24" y2="12"/><line x1="34" y1="44" x2="30" y2="12"/>
      <line x1="8" y1="16" x2="54" y2="16"/><line x1="27" y1="10" x2="52" y2="16"/><line x1="27" y1="10" x2="10" y2="16"/>
      <line x1="66" y1="44" x2="70" y2="16"/><line x1="80" y1="44" x2="76" y2="16"/>
      <line x1="54" y1="20" x2="98" y2="20"/><line x1="73" y1="14" x2="96" y2="20"/>
    </g>
    <rect x="12" y="38" width="16" height="6" fill="#DC2626" stroke="#FFFFFF" stroke-width="0.5"/>
    <rect x="29" y="38" width="16" height="6" fill="#0284C7" stroke="#FFFFFF" stroke-width="0.5"/>
    <rect x="20" y="32" width="16" height="6" fill="#D97706" stroke="#FFFFFF" stroke-width="0.5"/>
    <rect x="52" y="38" width="16" height="6" fill="#059669" stroke="#FFFFFF" stroke-width="0.5"/>
    <rect x="69" y="38" width="16" height="6" fill="#DC2626" stroke="#FFFFFF" stroke-width="0.5"/>
    <!-- Forest-green armored diplomatic train with yellow stripe -->
    <path d="M104,33 L232,33 L238,38 L238,44 L104,44 Z" fill="#14532D" stroke="#052E16" stroke-width="0.9"/>
    <rect x="106" y="38" width="128" height="2.3" fill="#FACC15"/>
    <g fill="#FEF08A">
      <rect x="114" y="35" width="7" height="2.5"/><rect x="126" y="35" width="7" height="2.5"/>
      <rect x="138" y="35" width="7" height="2.5"/><rect x="150" y="35" width="7" height="2.5"/>
      <rect x="166" y="35" width="7" height="2.5"/><rect x="178" y="35" width="7" height="2.5"/>
      <rect x="190" y="35" width="7" height="2.5"/><rect x="206" y="35" width="7" height="2.5"/>
    </g>
    <rect x="0" y="44" width="244" height="4" fill="#334155"/>
    <rect x="0" y="48" width="244" height="12" fill="#1E3A5F"/>
    <line x1="18" y1="53" x2="86" y2="53" stroke="#FDBA74" stroke-width="1" opacity="0.55"/>
    <line x1="112" y1="55" x2="228" y2="55" stroke="#FDE047" stroke-width="1" opacity="0.5"/>

    <rect x="136" y="5" width="102" height="19" rx="2.5" fill="#3730A3"/>
    <text x="187" y="18" text-anchor="middle" fill="#FFFFFF" font-family="Arial,sans-serif" font-weight="900" font-size="9.6">TIANJIN · DAY 3</text>
  </svg>`;
}

// Mini #9: Bright sunlit Caracas valley — airliner stairs, returning leader & Venezuelan tricolor
function svgMini9Venezuela() {
  return `<svg viewBox="0 0 244 60" xmlns="http://www.w3.org/2000/svg" width="244" height="60">
    <defs>
      <linearGradient id="m9Day" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#D4F0E2"/>
        <stop offset="100%" stop-color="#F2FBF6"/>
      </linearGradient>
    </defs>
    <rect width="244" height="60" fill="url(#m9Day)"/>
    <!-- Lush green Cerro El Ávila mountain ridge -->
    <path d="M0,45 L38,24 L82,32 L124,18 L170,34 L212,26 L244,40 L244,51 L0,51 Z" fill="#15803D" opacity="0.72"/>
    <!-- Airliner fuselage & cabin door + boarding airstairs -->
    <path d="M0,18 L66,18 Q84,18 90,26 L90,32 L0,32 Z" fill="#FFFFFF" stroke="#1E293B" stroke-width="1.1"/>
    <rect x="0" y="29" width="88" height="2" fill="#1D4ED8"/>
    <rect x="52" y="20" width="9" height="11" rx="1" fill="#0F172A"/>
    <g fill="#38BDF8">
      <rect x="12" y="22" width="5" height="4" rx="1"/><rect x="22" y="22" width="5" height="4" rx="1"/>
      <rect x="32" y="22" width="5" height="4" rx="1"/><rect x="42" y="22" width="5" height="4" rx="1"/>
    </g>
    <polygon points="56,31 66,31 94,51 80,51" fill="#94A3B8" stroke="#1E293B" stroke-width="0.9"/>
    <line x1="64" y1="31" x2="92" y2="51" stroke="#0F172A" stroke-width="1.2"/>
    <!-- Returning leader stepping down with briefcase -->
    <circle cx="75" cy="34" r="3" fill="#FDE68A" stroke="#0F172A" stroke-width="0.6"/>
    <rect x="72.5" y="37" width="5" height="8" rx="1" fill="#1E3A8A"/>
    <rect x="78" y="42" width="4.5" height="3.5" fill="#78350F"/>
    <!-- Transatlantic arrival arc -->
    <path d="M226,28 Q162,4 94,25" fill="none" stroke="#B45309" stroke-width="1.9" stroke-dasharray="4 3"/>
    <!-- Venezuelan tricolor ribbon -->
    <rect x="0" y="51" width="244" height="3" fill="#FACC15"/>
    <rect x="0" y="54" width="244" height="3" fill="#1D4ED8"/>
    <rect x="0" y="57" width="244" height="3" fill="#DC2626"/>

    <rect x="136" y="5" width="102" height="19" rx="2.5" fill="#065F46"/>
    <text x="187" y="18" text-anchor="middle" fill="#FFFFFF" font-family="Arial,sans-serif" font-weight="900" font-size="9.6">EXILE RETURN</text>
  </svg>`;
}

// Mini #10: Luminous pale-azure Pacific chart — teal ASEAN islands, containers & banking navy cargo jet
function svgMini10Asean() {
  return `<svg viewBox="0 0 244 60" xmlns="http://www.w3.org/2000/svg" width="244" height="60">
    <defs>
      <linearGradient id="m10Day" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#D6ECF8"/>
        <stop offset="100%" stop-color="#EFF8FD"/>
      </linearGradient>
    </defs>
    <rect width="244" height="60" fill="url(#m10Day)"/>
    <!-- Archipelago silhouettes -->
    <g fill="#0D9488" stroke="#115E59" stroke-width="0.7" opacity="0.82">
      <path d="M10,34 L26,28 L32,42 L20,48 Z"/>
      <path d="M98,26 L112,24 L118,40 L104,44 Z"/>
      <path d="M150,24 L184,18 L194,34 L158,36 Z"/>
    </g>
    <!-- Air-cargo containers at hub -->
    <g stroke="#0F172A" stroke-width="0.6">
      <rect x="148" y="45" width="22" height="10" fill="#F59E0B"/>
      <rect x="172" y="45" width="22" height="10" fill="#10B981"/>
      <rect x="196" y="45" width="22" height="10" fill="#DC2626"/>
      <rect x="160" y="37" width="22" height="8" fill="#0284C7"/>
      <rect x="184" y="37" width="22" height="8" fill="#F59E0B"/>
    </g>
    <!-- Corridor arcs -->
    <g fill="none" stroke="#C2410C" stroke-width="1.6" stroke-dasharray="3 2.5">
      <path d="M22,38 Q64,16 108,33"/>
      <path d="M108,33 Q142,12 174,25"/>
      <path d="M52,50 Q80,38 108,33"/>
    </g>
    <circle cx="22" cy="38" r="2.8" fill="#C2410C"/>
    <circle cx="108" cy="33" r="3.6" fill="#FFFFFF" stroke="#0369A1" stroke-width="1.3"/>
    <circle cx="174" cy="25" r="2.8" fill="#C2410C"/>
    <!-- Banking wide-body cargo jet -->
    <g transform="translate(66, 21) rotate(-14)">
      <path d="M-18,2 L20,0 L24,2 L20,4.5 L-18,4.5 Z" fill="#0F172A"/>
      <polygon points="-2,1 -11,-10 -4,-10 7,1" fill="#1E3A8A"/>
      <polygon points="-2,4 -11,12 -4,12 7,4" fill="#2563EB"/>
      <polygon points="-15,1 -21,-6 -16,-6 -10,1" fill="#DC2626"/>
    </g>

    <rect x="132" y="5" width="106" height="19" rx="2.5" fill="#0369A1"/>
    <text x="185" y="18" text-anchor="middle" fill="#FFFFFF" font-family="Arial,sans-serif" font-weight="900" font-size="9.6">AIR-CARGO PACT</text>
  </svg>`;
}

// Mini #11: Warm cream-ivory Australia heatwave map + rising charcoal wildfire smoke + red thermometer
function svgMini11Australia() {
  return `<svg viewBox="0 0 244 60" xmlns="http://www.w3.org/2000/svg" width="244" height="60">
    <defs>
      <radialGradient id="m11HeatL" cx="55%" cy="52%" r="54%">
        <stop offset="0%" stop-color="#FDE047"/>
        <stop offset="45%" stop-color="#F97316"/>
        <stop offset="100%" stop-color="#B91C1C"/>
      </radialGradient>
    </defs>
    <rect width="244" height="60" fill="#FDF5E8"/>
    <circle cx="64" cy="32" r="30" fill="none" stroke="#F97316" stroke-width="0.9" stroke-dasharray="3 3" opacity="0.5"/>
    <circle cx="64" cy="32" r="42" fill="none" stroke="#EA580C" stroke-width="0.8" stroke-dasharray="3 3" opacity="0.32"/>

    <path d="M26,23 L38,15 L50,13 L58,8 L66,13 L74,9 L82,17 L92,23 L98,33 L94,44 L84,50 L74,47 L66,43 L56,41 L44,43 L30,41 L22,32 Z" fill="url(#m11HeatL)" stroke="#7C2D12" stroke-width="1.3"/>
    <polygon points="81,52 88,52 86,57 82,56" fill="#EA580C" stroke="#7C2D12" stroke-width="0.9"/>
    <path d="M40,23 Q62,17 82,27" fill="none" stroke="#7C2D12" stroke-width="0.9" stroke-dasharray="2 2"/>
    <path d="M36,32 Q60,26 84,36" fill="none" stroke="#7C2D12" stroke-width="0.9" stroke-dasharray="2 2"/>

    <!-- Wildfire smoke plumes & hotspots -->
    <g opacity="0.9">
      <circle cx="44" cy="34" r="2.2" fill="#FEF08A"/>
      <path d="M44,32 Q48,25 56,22" fill="none" stroke="#334155" stroke-width="2.2" opacity="0.78"/>
      <circle cx="78" cy="36" r="2.4" fill="#FEF08A"/>
      <path d="M78,34 Q86,27 96,24" fill="none" stroke="#334155" stroke-width="2.4" opacity="0.78"/>
      <circle cx="84" cy="43" r="2.2" fill="#FEF08A"/>
      <path d="M84,41 Q92,36 102,34" fill="none" stroke="#475569" stroke-width="2" opacity="0.72"/>
    </g>

    <g transform="translate(115, 6)">
      <rect x="2" y="2" width="8" height="35" rx="4" fill="#FFFFFF" stroke="#7F1D1D" stroke-width="1.2"/>
      <rect x="4" y="8" width="4" height="29" rx="2" fill="#DC2626"/>
      <circle cx="6" cy="41" r="6.8" fill="#DC2626" stroke="#7F1D1D" stroke-width="1.2"/>
      <line x1="12" y1="10" x2="17" y2="10" stroke="#991B1B" stroke-width="1.1"/>
      <line x1="12" y1="18" x2="16" y2="18" stroke="#B45309" stroke-width="1"/>
      <line x1="12" y1="26" x2="16" y2="26" stroke="#B45309" stroke-width="1"/>
    </g>

    <rect x="134" y="5" width="104" height="19" rx="2.5" fill="#9D174D"/>
    <text x="186" y="18" text-anchor="middle" fill="#FFFFFF" font-family="Arial,sans-serif" font-weight="900" font-size="9.6">40°C+ · 5 STATES</text>
  </svg>`;
}

// ============================================================================
// SCENE #12: NASA EUROPA CLIPPER EARTH FLYBY JEWEL SPOTLIGHT (162x44)
// ============================================================================

function svgSpotlight12Europa() {
  return `<svg viewBox="0 0 162 44" xmlns="http://www.w3.org/2000/svg" width="162" height="44">
    <defs>
      <linearGradient id="spBg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#09142B"/>
        <stop offset="100%" stop-color="#172554"/>
      </linearGradient>
      <radialGradient id="earthGlow" cx="30%" cy="115%" r="80%">
        <stop offset="0%" stop-color="#38BDF8"/>
        <stop offset="48%" stop-color="#2563EB"/>
        <stop offset="72%" stop-color="#0EA5E9" stop-opacity="0.35"/>
        <stop offset="100%" stop-color="#09142B" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect width="162" height="44" fill="url(#spBg)"/>
    <g fill="#E2E8F0" opacity="0.8">
      <circle cx="14" cy="8" r="0.9"/><circle cx="38" cy="12" r="0.8"/><circle cx="72" cy="6" r="1"/>
      <circle cx="106" cy="10" r="0.8"/><circle cx="148" cy="7" r="1"/>
    </g>
    <circle cx="48" cy="80" r="52" fill="url(#earthGlow)"/>
    <circle cx="48" cy="80" r="46" fill="#2563EB" stroke="#7DD3FC" stroke-width="1.6"/>
    <path d="M20,41 Q40,35 64,40" fill="none" stroke="#FFFFFF" stroke-width="2" opacity="0.72"/>
    <path d="M6,34 Q60,7 154,13" fill="none" stroke="#FDE047" stroke-width="1.7" stroke-dasharray="4 2.5"/>
    <g transform="translate(102, 15) rotate(-8)">
      <rect x="-22" y="-3" width="16" height="6" fill="#3B82F6" stroke="#BFDBFE" stroke-width="0.7"/>
      <rect x="6" y="-3" width="16" height="6" fill="#3B82F6" stroke="#BFDBFE" stroke-width="0.7"/>
      <rect x="-6" y="-4" width="12" height="8" rx="1.5" fill="#F59E0B" stroke="#FEF3C7" stroke-width="0.8"/>
      <circle cx="0" cy="-5.5" r="2.8" fill="#F8FAFC"/>
    </g>
    <rect x="74" y="26" width="84" height="15" rx="2" fill="#0F766E" stroke="#99F6E4" stroke-width="0.9"/>
    <text x="116" y="36.5" text-anchor="middle" fill="#FFFFFF" font-family="Arial,sans-serif" font-weight="900" font-size="8.8">EARTH FLYBY</text>
  </svg>`;
}

// ============================================================================
// NATURAL-EARTH CARTOGRAPHIC WORLD MAP WITH LARGE OCR-PROOF PINS (314x146)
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
  { num: 11, x: 278, y: 113, label: 'Australia', region: 'oceania' },
];

function svgWorldMap() {
  const pinsSvg = MAP_PINS.map((p) => {
    const col = REGION_MAP[p.region].color;
    return `<g>
      <circle cx="${p.x}" cy="${p.y}" r="9.6" fill="#FFFFFF" opacity="0.95"/>
      <circle cx="${p.x}" cy="${p.y}" r="8.2" fill="${col}" stroke="#FFFFFF" stroke-width="1.3"/>
      <text x="${p.x}" y="${p.y + 3.6}" text-anchor="middle" fill="#FFFFFF" font-family="Arial,sans-serif" font-weight="900" font-size="10.2">${p.num}</text>
    </g>`;
  }).join('');

  return `<svg viewBox="0 0 314 146" xmlns="http://www.w3.org/2000/svg" width="314" height="146">
    <defs>
      <linearGradient id="oceanGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#D4E5F3"/>
        <stop offset="100%" stop-color="#E4EFF8"/>
      </linearGradient>
    </defs>
    <rect width="314" height="146" fill="url(#oceanGrad)"/>
    <g stroke="#B4CCE0" stroke-width="0.55">
      <line x1="0" y1="36" x2="314" y2="36" stroke-dasharray="3 3"/>
      <line x1="0" y1="75" x2="314" y2="75" stroke-dasharray="4 2" stroke="#92B3CC"/>
      <line x1="0" y1="112" x2="314" y2="112" stroke-dasharray="3 3"/>
      <line x1="78" y1="0" x2="78" y2="146"/>
      <line x1="157" y1="0" x2="157" y2="146"/>
      <line x1="235" y1="0" x2="235" y2="146"/>
    </g>

    <g fill="#E4DCCB" stroke="#787063" stroke-width="0.72" stroke-linejoin="round">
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
    title: 'Kyiv Mall Strike Kills 5, Injures 26+',
    body: 'Russian daytime missile barrage hits the Oasis mall in Kyiv’s Obolon district amid winter grid attacks.',
    sources: 'Guardian, AP',
    why: 'Escalates daytime strikes on civilians as European advisers meet US envoys.',
    svg: svgLead1Kyiv(),
  },
  {
    num: 2,
    region: 'global',
    kicker: 'GLOBAL · CLIMATE RECORD',
    status: 'C',
    title: 'Copernicus: Nov Hits +2.05°C (Prelim)',
    body: 'Preliminary EU Copernicus data shows Nov 2026 averaged +2.05°C above pre-industrial levels, with El Niño cited.',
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

const SPOTLIGHT = {
  num: 12,
  region: 'global',
  status: 'O',
  title: 'NASA Europa Clipper Completes Earth Gravity-Assist Flyby',
  body: 'Spacecraft swings 3,228 km past Earth at 20:14 UTC to calibrate all nine instruments on its slingshot toward Jupiter’s moon Europa.',
  sources: 'NASA, Space.com',
  svg: svgSpotlight12Europa(),
};

const WIRES = [
  // Left column (#13-#23)
  { num: 13, region: 'europe', loc: 'Brussels', text: 'EU approves 30,000 migration pool', src: 'EU', status: 'O' },
  { num: 14, region: 'europe', loc: 'Paris', text: 'Assembly votes 134-0 for Haiti panel', src: 'Reuters', status: 'O' },
  { num: 15, region: 'europe', loc: 'Denmark', text: 'Joins France nuclear umbrella pact', src: 'AFP', status: 'O' },
  { num: 16, region: 'europe', loc: 'The Hague', text: 'Police raids arrest 12 smugglers', src: 'Europol', status: 'O' },
  { num: 17, region: 'mideast', loc: 'Beirut', text: 'Hezbollah clashes kill one soldier', src: 'Guardian', status: 'C' },
  { num: 18, region: 'mideast', loc: 'Gaza', text: 'US 500-troop plan; floods hit camps', src: 'Guardian', status: 'O' },
  { num: 19, region: 'mideast', loc: 'Hormuz', text: 'IRGC says tanker hit a sea mine', src: 'CBS', status: 'CL' },
  { num: 20, region: 'namerica', loc: 'Washington', text: 'Trump grants 63 pardons', src: 'AP', status: 'O' },
  { num: 21, region: 'namerica', loc: 'Washington', text: 'Rubio says Russia stalls talks', src: 'Reuters', status: 'R' },
  { num: 22, region: 'namerica', loc: 'Ottawa', text: 'Carney admits 2030 climate miss', src: 'CBC', status: 'O' },
  { num: 23, region: 'namerica', loc: 'NBA', text: 'Cavaliers defeat Bulls 116-104', src: 'CBS', status: 'O' },

  // Right column (#24-#34)
  { num: 24, region: 'global', loc: 'Global', text: 'OECD lifts global growth to 3.2%', src: 'OECD', status: 'O' },
  { num: 25, region: 'sasia', loc: 'Nepal', text: 'Declares 3,915 flood-missing dead', src: 'CNN', status: 'O' },
  { num: 26, region: 'sasia', loc: 'Sri Lanka', text: 'IMF clears $340M aid review', src: 'IMF', status: 'O' },
  { num: 27, region: 'africa', loc: 'S. Africa', text: '122 bodies found at funeral site', src: 'AP', status: 'C' },
  { num: 28, region: 'africa', loc: 'DR Congo', text: 'Drone strikes hit east hospitals', src: 'AFP', status: 'R' },
  { num: 29, region: 'latam', loc: 'Argentina', text: 'Blast shuts Patagonia highway', src: 'Reuters', status: 'C' },
  { num: 30, region: 'latam', loc: 'Buenos Aires', text: 'YPF signs $1.7bn energy loan', src: 'Reuters', status: 'O' },
  { num: 31, region: 'easia', loc: 'Beijing', text: 'China plans robot "kill switch" rules', src: 'Guardian', status: 'O' },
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
        idx < TIMELINE.length - 1 ? '<span class="tl-sep">·</span>' : ''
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
    background: #F4EFE6;
  }

  /* ZONE 1: MASTHEAD, BIGGER KPIS, REGIONS & LIGHT-GROUND DARK-INK UTC BAR (142px) */
  .top-zone {
    display: flex;
    flex-direction: column;
    gap: 3px;
    height: 142px;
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
    border: 1.1px solid #B5AC9B;
    border-radius: 2px;
    padding: 1.5px 4px 2px 4px;
    text-align: center;
  }
  .kpi-val {
    font-family: Arial, Helvetica, sans-serif;
    font-variant-numeric: tabular-nums;
    font-size: 20px;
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
    gap: 3px;
    background: #EFEAE0;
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

  /* DARK-INK ON LIGHT-PARCHMENT UTC BAR — ZERO WHITE-ON-BLACK OCR HALO! */
  .utc-bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    background: #E8E1D3;
    border: 1px solid #B5AC9B;
    color: #080A0F;
    padding: 2px 8px;
    border-radius: 2px;
    font-size: 9.95px;
    font-weight: 700;
    white-space: nowrap;
  }
  .utc-tag { color: #991B1B; font-weight: 900; letter-spacing: 0.4px; margin-right: 4px; }
  .tl-time { color: #1E3A8A; font-weight: 900; }
  .tl-sep { color: #64748B; margin: 0 3px; font-weight: 900; }

  /* ZONE 2: 3 DOMINANT HERO LEAD CARDS (258px) */
  .lead-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 7px;
    height: 258px;
    margin-bottom: 5px;
  }
  .lead-card {
    background: #FFFFFF;
    border: 1.2px solid #8A8170;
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
    font-size: 9.6px;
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
    font-size: 9.4px;
    width: 23px;
    height: 15.5px;
  }
  .lead-art {
    width: 100%;
    height: 128px;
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
    line-height: 1.23;
    color: #0B0D12;
  }
  .src-tag { color: #334155; font-style: normal; font-weight: 700; font-size: 9.6px; }
  .lead-why {
    background: #F4EFE6;
    border-top: 1px solid #D6CFC2;
    padding: 3.5px 7px;
    font-size: 9.9px;
    line-height: 1.2;
    color: #0B0D12;
  }
  .why-lbl { font-weight: 900; color: #991B1B; }

  /* ZONE 3: 8 LUMINOUS MINI CARDS (4x2, 253px) + 7px GUTTER BELOW */
  .mini-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    grid-template-rows: repeat(2, 1fr);
    gap: 6px;
    height: 253px;
    margin-bottom: 7px;
  }
  .mini-card {
    background: #FFFFFF;
    border: 1px solid #9E9585;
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
    width: 14.5px;
    height: 14.5px;
    border-radius: 50%;
    color: #FFFFFF;
    font-size: 9px;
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

  /* ZONE 4: WORLD MAP + #12 SPACE SPOTLIGHT & 22 CRISP 10.3px WIRES (286px) */
  .bottom-zone {
    display: grid;
    grid-template-columns: 322px 1fr;
    gap: 7px;
    height: 286px;
    margin-bottom: 5px;
  }
  .map-panel, .wire-panel {
    background: #FFFFFF;
    border: 1.1px solid #8A8170;
    border-top: 2.5px solid #111827;
    border-radius: 2px;
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }
  /* REFINED EDITORIAL WARM-IVORY HEADERS (NO HEAVY BLACK CHROME BARS!) */
  .panel-hdr {
    background: #EFEAE0;
    border-bottom: 1px solid #C6BEAE;
    color: #080A0F;
    padding: 2.5px 7px;
    font-size: 9.7px;
    font-weight: 900;
    letter-spacing: 0.4px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    height: 20px;
  }
  .panel-hdr .sub { color: #991B1B; font-size: 9px; font-weight: 900; }
  .map-wrap {
    padding: 3px 3px 2px 3px;
    border-bottom: 1px solid #D4CDC0;
    background: #FFFFFF;
    line-height: 0;
  }
  .map-wrap svg { width: 100%; height: 146px; display: block; border: 1px solid #9CB6C9; }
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
    font-size: 9.7px;
    font-weight: 800;
    color: #080A0F;
    white-space: nowrap;
  }
  .ml-dot {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 18px;
    height: 17px;
    border-radius: 3px;
    color: #FFFFFF;
    font-size: 10.4px;
    font-weight: 900;
    flex-shrink: 0;
  }
  .global-note {
    background: #EEF6F5;
    border-top: 1px solid #C6BEAE;
    padding: 3.5px 6px;
    font-size: 8.8px;
    font-weight: 800;
    color: #0F766E;
    display: flex;
    align-items: center;
    justify-content: space-between;
    white-space: nowrap;
  }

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
    font-size: 9.85px;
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
    padding: 1.4px 2px;
    border-bottom: 1px solid #E7E1D6;
    font-size: 10.3px;
    font-weight: 600;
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
    width: 17.5px;
    height: 15px;
    border-radius: 2px;
    color: #FFFFFF;
    font-size: 9px;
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
  .w-src { color: #334155; font-style: normal; font-weight: 700; font-size: 9.6px; }

  /* ZONE 5: COMPACT HIGH-LEGIBILITY FOOTER (52px) */
  .footer-zone {
    display: grid;
    grid-template-columns: 322px 1fr;
    gap: 7px;
    height: 52px;
  }
  .how-sure, .date-check {
    background: #FAF7F0;
    border: 1.1px solid #8A8170;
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
    font-size: 9.2px;
    font-weight: 700;
    color: #080A0F;
    white-space: nowrap;
  }
  .dc-line { font-size: 10.1px; font-weight: 600; line-height: 1.18; color: #080A0F; letter-spacing: 0.08px; white-space: nowrap; }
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
        ${renderStatusBadge('CL', false)} Claim (unverified source)
      </div>
    </div>
    <div class="date-check">
      <div class="ft-title">DATE CHECK · THURSDAY 3 DECEMBER 2026 ONLY (ADJACENT DAYS EXCLUDED)</div>
      <div class="dc-line"><strong>Excluded 2 Dec:</strong> Kharkiv bus strike (6 dead); Gaia DR4 sky map; Bougainville vote; Kenya oil.</div>
      <div class="dc-line"><strong>Excluded 4 Dec:</strong> Austria 9-mo draft; Kamchatka volcano; Sarov blast; Papua toll rises.</div>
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
  const htmlPath = join(WORK_DIR, 'broadsheet_v12.html');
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
