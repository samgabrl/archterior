'use client';

import Image from 'next/image';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import type { PageId } from '@/components/Header';

interface AboutUsPageProps {
  onNavigate: (page: PageId) => void;
}

const ABOUT_IMAGES = {
  heroLeftTop: '/images/designers/revano-1.jpg',
  heroLeftMid: '/assets/services/service_3d_visualization_1795238359909.jpg',
  heroLeftBottom: '/images/designers/eko-2.jpg',
  heroRightTop: '/images/designers/shirley-3.jpg',
  heroRightMid: '/images/designers/shirley-1.jpg',
  heroRightBottom: '/images/designers/vivian-2.webp',
  backgroundPrimary: '/assets/about/about_philosophy_studio_1795234646166.jpg',
  backgroundSecondary: '/images/designers/vivian-1.webp',
  curationMaterial: '/assets/services/service_material_curation_1795238362184.jpg',
  closingBanner: '/assets/services/service_journey_corridor_1795238360323.jpg',
} as const;

const CURATION_HIGHLIGHTS = [
  {
    metric: '100%',
    label: 'Lebih Terarah',
    description:
      'Rekomendasi desainer disesuaikan dengan gaya desain dan anggaran proyek Anda.',
  },
  {
    metric: '0%',
    label: 'Biaya untuk Klien',
    description:
      'Layanan pencarian dan konsultasi awal melalui Archterior gratis untuk klien.',
  },
] as const;

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

function DesignerDraftingIllustration() {
  return (
    <svg
      viewBox="0 0 320 210"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-full w-full"
    >
      {/* Desk surface & background perspective lines */}
      <line
        x1="28"
        y1="112"
        x2="112"
        y2="112"
        stroke="#1A1816"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <line
        x1="208"
        y1="112"
        x2="292"
        y2="112"
        stroke="#1A1816"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <line
        x1="14"
        y1="176"
        x2="306"
        y2="176"
        stroke="#1A1816"
        strokeWidth="1.1"
        strokeOpacity="0.22"
        strokeLinecap="round"
      />

      {/* Character: Interior Designer focused on drafting */}
      {/* Hair */}
      <path
        d="M144 38C144 26 153 19 164 21C172 22 178 28 176 38C173 33 166 31 159 32C153 33 148 36 144 38Z"
        fill="#1A1816"
        stroke="#1A1816"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <path
        d="M150 25C156 22 165 22 170 26"
        stroke="#FDFBF7"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      {/* Head & Ears */}
      <path
        d="M145 37C145 47 151 58 160 58C169 58 175 47 175 37C171 32 150 32 145 37Z"
        fill="#FDFBF7"
        stroke="#1A1816"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M145 40C142 40 142 46 145 46"
        fill="#FDFBF7"
        stroke="#1A1816"
        strokeWidth="1.3"
      />
      <path
        d="M175 40C178 40 178 46 175 46"
        fill="#FDFBF7"
        stroke="#1A1816"
        strokeWidth="1.3"
      />
      {/* Facial details */}
      <path
        d="M152 39.5L157 40.5M163 40.5L168 39.5"
        stroke="#1A1816"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      <circle cx="154.5" cy="43" r="1.1" fill="#1A1816" />
      <circle cx="165.5" cy="43" r="1.1" fill="#1A1816" />
      <path
        d="M160 43V47L158.5 48"
        stroke="#1A1816"
        strokeWidth="1.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M157 51C159 52.5 161.5 52.5 163 51"
        stroke="#1A1816"
        strokeWidth="1.1"
        strokeLinecap="round"
      />

      {/* Neck & Solid Black Sweater Torso + Arms */}
      <path
        d="M155 57V63H165V57"
        fill="#FDFBF7"
        stroke="#1A1816"
        strokeWidth="1.3"
      />
      <path
        d="M126 70C132 63 145 61 160 61C175 61 188 63 194 70L208 112L188 122L181 102V124H139V102L132 122L112 112L126 70Z"
        fill="#1A1816"
        stroke="#1A1816"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      {/* White sweater highlight lines */}
      <path
        d="M151 64C155 68 165 68 169 64"
        stroke="#FDFBF7"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      <path
        d="M136 88L139 102M184 88L181 102"
        stroke="#FDFBF7"
        strokeWidth="1.1"
        strokeLinecap="round"
      />

      {/* Left Desk Props: Pencil Cup */}
      <path
        d="M84 95H100L98 115H86L84 95Z"
        fill="#FDFBF7"
        stroke="#1A1816"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <path
        d="M88 95L85 80M92 95L93 77M96 95L100 82"
        stroke="#1A1816"
        strokeWidth="1.3"
        strokeLinecap="round"
      />

      {/* Left Desk Props: Thick Portfolio Book */}
      <path
        d="M36 142L70 120L96 135L62 162L36 142Z"
        fill="#1A1816"
        stroke="#1A1816"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <path
        d="M36 142V150L62 170L96 143V135"
        fill="#FDFBF7"
        stroke="#1A1816"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <path
        d="M62 162V170"
        stroke="#1A1816"
        strokeWidth="1.3"
      />
      <path
        d="M50 139L69 127L83 135L64 149L50 139Z"
        fill="#FDFBF7"
        stroke="#FDFBF7"
        strokeWidth="0.8"
      />
      <path
        d="M55 139L68 131M59 142L73 134M63 145L77 137"
        stroke="#1A1816"
        strokeWidth="1"
        strokeLinecap="round"
      />

      {/* Main Unrolled Blueprint / Floorplan Sheet */}
      <path
        d="M106 116L216 116L232 164L90 164L106 116Z"
        fill="#FDFBF7"
        stroke="#1A1816"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      {/* Curled blueprint edges */}
      <path
        d="M106 116C100 116 97 120 99 125L103 125"
        fill="#FDFBF7"
        stroke="#1A1816"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M216 116C222 116 225 120 223 125L219 125"
        fill="#FDFBF7"
        stroke="#1A1816"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      {/* Floorplan Lines inside Blueprint */}
      <path
        d="M112 124H208L218 156H102L112 124Z"
        stroke="#1A1816"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
      <path
        d="M146 124V156M176 124V142H213"
        stroke="#1A1816"
        strokeWidth="1"
      />
      <path
        d="M146 142C153 142 158 147 158 156"
        stroke="#1A1816"
        strokeWidth="0.9"
        strokeDasharray="2 2"
      />
      <rect
        x="116"
        y="132"
        width="18"
        height="12"
        stroke="#1A1816"
        strokeWidth="1"
      />
      <rect
        x="184"
        y="146"
        width="18"
        height="6"
        stroke="#1A1816"
        strokeWidth="1"
      />

      {/* Hands & Drafting Pen over Blueprint */}
      <path
        d="M126 118C130 118 135 122 136 127C133 130 126 129 123 124L126 118Z"
        fill="#FDFBF7"
        stroke="#1A1816"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <path
        d="M192 118C187 120 183 125 184 129C188 131 194 129 196 124L192 118Z"
        fill="#FDFBF7"
        stroke="#1A1816"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <path
        d="M186 126L173 141"
        stroke="#1A1816"
        strokeWidth="1.8"
        strokeLinecap="round"
      />

      {/* Architectural Triangular Set-Square Ruler */}
      <path
        d="M84 176L116 142L134 176H84Z"
        fill="#FDFBF7"
        stroke="#1A1816"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <path
        d="M99 169L115 153L123 169H99Z"
        fill="#FDFBF7"
        stroke="#1A1816"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />

      {/* Loose Drafting Pencil at Bottom Center */}
      <path
        d="M148 175L182 170L184 174L150 179L144 178L148 175Z"
        fill="#FDFBF7"
        stroke="#1A1816"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />

      {/* Right Desk Props: Architectural Sketch Sheet + Ruler */}
      <path
        d="M214 164L258 148L278 168L234 185L214 164Z"
        fill="#FDFBF7"
        stroke="#1A1816"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
      <path
        d="M226 165L254 155M233 172L261 162"
        stroke="#1A1816"
        strokeWidth="0.95"
        strokeLinecap="round"
      />

      {/* Right Desk Props: Isometric Sofa Sketch */}
      <g>
        <path
          d="M236 122L262 112L276 121L250 131L236 122Z"
          fill="#FDFBF7"
          stroke="#1A1816"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <path
          d="M236 122V135L250 144L276 134V121"
          fill="#FDFBF7"
          stroke="#1A1816"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <path
          d="M242 120L262 112L266 122L246 130L242 120Z"
          fill="#FDFBF7"
          stroke="#1A1816"
          strokeWidth="1.1"
          strokeLinejoin="round"
        />
        <path
          d="M250 131V144"
          stroke="#1A1816"
          strokeWidth="1.1"
        />
      </g>

      {/* Right Desk Props: Minimalist Chair Sketch */}
      <g>
        <path
          d="M274 146L290 140L298 145L282 151L274 146Z"
          fill="#FDFBF7"
          stroke="#1A1816"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <path
          d="M288 140L291 128L299 132L298 145"
          fill="#FDFBF7"
          stroke="#1A1816"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <path
          d="M276 147V160M282 151V163M296 146V158"
          stroke="#1A1816"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}

function StyleBudgetMatchIllustration() {
  return (
    <svg
      viewBox="0 0 320 210"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-full w-full"
    >
      {/* Consultation Table Edge */}
      <line
        x1="22"
        y1="126"
        x2="298"
        y2="126"
        stroke="#1A1816"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <line
        x1="26"
        y1="178"
        x2="294"
        y2="178"
        stroke="#1A1816"
        strokeWidth="1.05"
        strokeOpacity="0.2"
        strokeLinecap="round"
      />

      {/* Upright Furniture Sketch Reference Cards on Easel/Display */}
      <g>
        <rect
          x="130"
          y="58"
          width="36"
          height="46"
          rx="2"
          fill="#FDFBF7"
          stroke="#1A1816"
          strokeWidth="1.3"
        />
        {/* Mid-century chair sketch 1 */}
        <path
          d="M140 76C140 71 143 68 148 68C153 68 156 71 156 76L158 88H138L140 76Z"
          stroke="#1A1816"
          strokeWidth="1.15"
          strokeLinejoin="round"
        />
        <path
          d="M141 88L139 97M155 88L157 97M141 93H155"
          stroke="#1A1816"
          strokeWidth="1.1"
          strokeLinecap="round"
        />
      </g>
      <g>
        <rect
          x="170"
          y="54"
          width="38"
          height="48"
          rx="2"
          fill="#FDFBF7"
          stroke="#1A1816"
          strokeWidth="1.3"
        />
        {/* Wooden armchair sketch 2 */}
        <path
          d="M179 66H199V80H179V66Z"
          stroke="#1A1816"
          strokeWidth="1.15"
          strokeLinejoin="round"
        />
        <path
          d="M183 66V80M187 66V80M191 66V80M195 66V80"
          stroke="#1A1816"
          strokeWidth="0.9"
        />
        <path
          d="M176 80H202L198 87H180L176 80Z"
          fill="#FDFBF7"
          stroke="#1A1816"
          strokeWidth="1.15"
        />
        <path
          d="M180 87L178 96M198 87L200 96"
          stroke="#1A1816"
          strokeWidth="1.15"
          strokeLinecap="round"
        />
      </g>

      {/* Left Person: Designer leaning forward */}
      {/* Hair */}
      <path
        d="M68 41C68 30 77 24 87 26C95 27 100 32 98 40C93 37 86 36 80 38C76 39 72 41 68 41Z"
        fill="#1A1816"
        stroke="#1A1816"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <path
        d="M75 30C81 27 89 27 94 31"
        stroke="#FDFBF7"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      {/* Head */}
      <path
        d="M72 40C72 51 78 60 88 60C95 60 100 53 101 44C101 41 99 38 95 37C87 36 77 37 72 40Z"
        fill="#FDFBF7"
        stroke="#1A1816"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <circle cx="91" cy="44" r="1.1" fill="#1A1816" />
      <path
        d="M98 44L102 47L98 49"
        stroke="#1A1816"
        strokeWidth="1.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M91 53C94 54 96.5 53 98 51.5"
        stroke="#1A1816"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      {/* Solid Black Blazer / Sweater */}
      <path
        d="M58 76C63 66 74 62 86 64C95 66 101 73 104 83L118 112L108 118L92 98V126H46L58 76Z"
        fill="#1A1816"
        stroke="#1A1816"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M75 64L85 84L91 66"
        stroke="#FDFBF7"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M66 95L82 108L108 114"
        stroke="#FDFBF7"
        strokeWidth="1.15"
        strokeLinecap="round"
      />
      {/* Designer Hand pointing with pen */}
      <path
        d="M113 111L124 114L121 120L110 116L113 111Z"
        fill="#FDFBF7"
        stroke="#1A1816"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
      <path
        d="M121 117L131 122"
        stroke="#1A1816"
        strokeWidth="1.6"
        strokeLinecap="round"
      />

      {/* Right Person: Client listening thoughtfully */}
      {/* Bun & Hair */}
      <circle
        cx="256"
        cy="34"
        r="7.5"
        fill="#1A1816"
        stroke="#1A1816"
        strokeWidth="1.3"
      />
      <path
        d="M226 41C227 31 236 26 246 28C254 30 258 38 256 48C252 44 246 40 238 40C233 40 229 41 226 41Z"
        fill="#1A1816"
        stroke="#1A1816"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      {/* Head + Glasses */}
      <path
        d="M224 41C222 50 226 59 235 60C244 61 251 53 251 44C246 39 232 38 224 41Z"
        fill="#FDFBF7"
        stroke="#1A1816"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <circle
        cx="230"
        cy="45"
        r="4"
        stroke="#1A1816"
        strokeWidth="1.15"
      />
      <path
        d="M234 45H245"
        stroke="#1A1816"
        strokeWidth="1.1"
      />
      <circle cx="230" cy="45" r="1" fill="#1A1816" />
      <path
        d="M224 46L220 49L224 51"
        stroke="#1A1816"
        strokeWidth="1.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M225 54C227 55 230 54.5 232 53"
        stroke="#1A1816"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      {/* Solid Black Top & Thoughtful Arm */}
      <path
        d="M224 64C234 62 248 65 256 75L268 126H216L224 64Z"
        fill="#1A1816"
        stroke="#1A1816"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      {/* Arm resting on table with hand near chin */}
      <path
        d="M230 82L214 106L220 112L235 90"
        fill="#1A1816"
        stroke="#FDFBF7"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
      <path
        d="M224 60L217 78L222 81L229 63"
        fill="#FDFBF7"
        stroke="#1A1816"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />

      {/* Foreground Tabletop Items */}
      {/* Coffee Cup on Saucer (Left) */}
      <ellipse
        cx="60"
        cy="152"
        rx="14"
        ry="4.5"
        fill="#FDFBF7"
        stroke="#1A1816"
        strokeWidth="1.2"
      />
      <path
        d="M51 141H69C69 148 65 152 60 152C55 152 51 148 51 141Z"
        fill="#FDFBF7"
        stroke="#1A1816"
        strokeWidth="1.25"
      />
      <path
        d="M69 143C72 143 72 148 68 148"
        stroke="#1A1816"
        strokeWidth="1.1"
      />
      <path
        d="M57 136C56 133 58 131 57 129M63 136C62 133 64 131 63 129"
        stroke="#1A1816"
        strokeWidth="1"
        strokeLinecap="round"
      />

      {/* Sketch Paper with Floorplan (Center-Left) */}
      <path
        d="M98 130L142 126L154 148L110 154L98 130Z"
        fill="#FDFBF7"
        stroke="#1A1816"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
      <path
        d="M108 135L135 132L141 144L114 148L108 135Z"
        stroke="#1A1816"
        strokeWidth="0.95"
      />
      <path
        d="M124 133V146"
        stroke="#1A1816"
        strokeWidth="0.9"
      />

      {/* Grid Sketch Sheet (Bottom-Left) */}
      <path
        d="M84 162L116 154L138 168L106 178L84 162Z"
        fill="#FDFBF7"
        stroke="#1A1816"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M94 163L118 157M102 169L126 163M100 159L118 172"
        stroke="#1A1816"
        strokeWidth="0.9"
      />

      {/* BUDGET Document with Bar Chart (Center) */}
      <g>
        <path
          d="M146 138L184 134L190 172L152 176L146 138Z"
          fill="#FDFBF7"
          stroke="#1A1816"
          strokeWidth="1.3"
          strokeLinejoin="round"
        />
        <text
          x="151"
          y="148"
          transform="rotate(-5 151 148)"
          fill="#1A1816"
          fontSize="7"
          fontWeight="700"
          fontFamily="sans-serif"
          letterSpacing="0.04em"
        >
          BUDGET
        </text>
        {/* Tiny bar chart */}
        <rect
          x="155"
          y="158"
          width="4"
          height="10"
          fill="#1A1816"
        />
        <rect
          x="162"
          y="153"
          width="4"
          height="15"
          fill="#1A1816"
        />
        <rect
          x="169"
          y="156"
          width="4"
          height="12"
          fill="#1A1816"
        />
        <rect
          x="176"
          y="150"
          width="4"
          height="18"
          fill="#1A1816"
        />
        <line
          x1="153"
          y1="168"
          x2="183"
          y2="168"
          stroke="#1A1816"
          strokeWidth="1"
        />
      </g>

      {/* Brief Document & Pen (Center-Right) */}
      <g>
        <path
          d="M198 140L246 138L248 172L200 174L198 140Z"
          fill="#FDFBF7"
          stroke="#1A1816"
          strokeWidth="1.25"
          strokeLinejoin="round"
        />
        <line
          x1="205"
          y1="148"
          x2="239"
          y2="147"
          stroke="#1A1816"
          strokeWidth="1"
        />
        <line
          x1="205"
          y1="154"
          x2="226"
          y2="153"
          stroke="#1A1816"
          strokeWidth="1"
        />
        <circle
          cx="235"
          cy="160"
          r="5.5"
          stroke="#1A1816"
          strokeWidth="1.05"
        />
        <path
          d="M235 160L235 154.5M235 160L240 162"
          stroke="#1A1816"
          strokeWidth="1"
        />
        {/* Pen */}
        <path
          d="M255 144L261 168"
          stroke="#1A1816"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}

function TransparentPricingIllustration() {
  return (
    <svg
      viewBox="0 0 320 210"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-full w-full"
    >
      {/* Consultation Desk Lines */}
      <line
        x1="22"
        y1="138"
        x2="298"
        y2="138"
        stroke="#1A1816"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <line
        x1="28"
        y1="184"
        x2="292"
        y2="184"
        stroke="#1A1816"
        strokeWidth="1.05"
        strokeOpacity="0.2"
        strokeLinecap="round"
      />

      {/* Left Person: Studio Representative in Blazer */}
      {/* Hair */}
      <path
        d="M72 36C72 25 81 20 91 22C98 23 102 28 100 35C95 32 88 31 82 33C78 34 75 36 72 36Z"
        fill="#1A1816"
        stroke="#1A1816"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      {/* Head & Glasses */}
      <path
        d="M74 35C73 46 79 56 89 56C97 56 102 48 102 39C102 36 99 33 94 32C86 31 78 33 74 35Z"
        fill="#FDFBF7"
        stroke="#1A1816"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <circle cx="88" cy="41" r="3.8" stroke="#1A1816" strokeWidth="1.15" />
      <circle cx="98" cy="41" r="3.5" stroke="#1A1816" strokeWidth="1.15" />
      <line x1="92" y1="41" x2="94.5" y2="41" stroke="#1A1816" strokeWidth="1.1" />
      <circle cx="88" cy="41" r="1" fill="#1A1816" />
      <circle cx="98" cy="41" r="1" fill="#1A1816" />
      <path
        d="M94 42L96 45.5L93.5 47"
        stroke="#1A1816"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      <path
        d="M87 49.5C89.5 51.5 93 51 95 49"
        stroke="#1A1816"
        strokeWidth="1.15"
        strokeLinecap="round"
      />

      {/* Neck & Collar */}
      <path
        d="M83 56V62H93V56"
        fill="#FDFBF7"
        stroke="#1A1816"
        strokeWidth="1.3"
      />
      {/* Solid Black Blazer */}
      <path
        d="M58 68C64 62 74 60 88 60C102 60 112 64 116 74L126 98L142 92L146 101L121 114L112 98V138H52L58 68Z"
        fill="#1A1816"
        stroke="#1A1816"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      {/* Crisp White Shirt V-Neck & Tie */}
      <path
        d="M78 60L89 88L99 61L78 60Z"
        fill="#FDFBF7"
        stroke="#1A1816"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M88 66L86 80L89 85L91 80L88 66Z"
        fill="#1A1816"
      />
      {/* Left Sleeve Accent */}
      <path
        d="M66 90L72 118L94 128"
        stroke="#FDFBF7"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Left Hand near Calculator */}
      <path
        d="M94 126C99 125 104 128 104 132C101 135 95 135 91 131L94 126Z"
        fill="#FDFBF7"
        stroke="#1A1816"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />

      {/* Right Person: Smiling Client in Light Sweater */}
      {/* Wavy Dark Hair */}
      <path
        d="M214 36C215 24 225 18 236 21C245 23 250 32 249 44C249 52 252 57 254 62C247 64 241 61 239 56C240 48 238 39 230 37C223 36 218 39 214 36Z"
        fill="#1A1816"
        stroke="#1A1816"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      {/* Head */}
      <path
        d="M214 37C213 47 218 56 227 56C236 56 240 48 240 39C236 35 221 34 214 37Z"
        fill="#FDFBF7"
        stroke="#1A1816"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <circle cx="220" cy="41.5" r="1.1" fill="#1A1816" />
      <circle cx="230" cy="41.5" r="1.1" fill="#1A1816" />
      <path
        d="M223 42L221 46L223.5 47"
        stroke="#1A1816"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      <path
        d="M221 49.5C223 51.5 227 51.5 229 49.5"
        stroke="#1A1816"
        strokeWidth="1.15"
        strokeLinecap="round"
      />
      {/* Light Outlined Sweater & Arms */}
      <path
        d="M215 62C225 60 241 64 247 75L255 138H202L204 102L184 96L187 86L208 90L215 62Z"
        fill="#FDFBF7"
        stroke="#1A1816"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M242 96L230 124L214 134"
        stroke="#1A1816"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Center: Transparent Cost Clipboard with '$' */}
      <g>
        <path
          d="M148 54L188 48L196 102L156 108L148 54Z"
          fill="#FDFBF7"
          stroke="#1A1816"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        {/* Clipboard Metal Clip */}
        <path
          d="M161 48L175 46L177 54L163 56L161 48Z"
          fill="#1A1816"
          stroke="#1A1816"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <circle cx="168" cy="48" r="2" fill="#FDFBF7" />
        {/* Bold '$' Sign */}
        <text
          x="156"
          y="74"
          transform="rotate(-8 156 74)"
          fill="#1A1816"
          fontSize="16"
          fontWeight="700"
          fontFamily="serif"
        >
          $
        </text>
        {/* Fee breakdown lines & checkboxes */}
        <line
          x1="170"
          y1="64"
          x2="185"
          y2="62"
          stroke="#1A1816"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
        <line
          x1="171"
          y1="71"
          x2="186"
          y2="69"
          stroke="#1A1816"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
        <line
          x1="160"
          y1="82"
          x2="188"
          y2="78"
          stroke="#1A1816"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <line
          x1="161"
          y1="89"
          x2="189"
          y2="85"
          stroke="#1A1816"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <line
          x1="162"
          y1="96"
          x2="182"
          y2="93"
          stroke="#1A1816"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </g>

      {/* Hands holding the Clipboard */}
      <path
        d="M143 92C147 90 152 92 153 96C150 99 145 99 142 96L143 92Z"
        fill="#FDFBF7"
        stroke="#1A1816"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
      <path
        d="M189 87C185 86 181 89 181 93C184 96 189 95 191 91L189 87Z"
        fill="#FDFBF7"
        stroke="#1A1816"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />

      {/* Left Foreground: Calculator */}
      <g>
        <path
          d="M90 144L126 138L140 162L104 170L90 144Z"
          fill="#FDFBF7"
          stroke="#1A1816"
          strokeWidth="1.3"
          strokeLinejoin="round"
        />
        <path
          d="M90 144V149L104 175L140 167V162"
          fill="#FDFBF7"
          stroke="#1A1816"
          strokeWidth="1.3"
          strokeLinejoin="round"
        />
        {/* Calculator Screen */}
        <path
          d="M98 147L122 143L126 149L102 153L98 147Z"
          fill="#1A1816"
        />
        {/* Calculator Button Dots */}
        <circle cx="105" cy="158" r="1.5" fill="#1A1816" />
        <circle cx="113" cy="156.5" r="1.5" fill="#1A1816" />
        <circle cx="121" cy="155" r="1.5" fill="#1A1816" />
        <circle cx="129" cy="153.5" r="1.5" fill="#1A1816" />
        <circle cx="109" cy="164" r="1.5" fill="#1A1816" />
        <circle cx="117" cy="162.5" r="1.5" fill="#1A1816" />
        <circle cx="125" cy="161" r="1.5" fill="#1A1816" />
        <circle cx="133" cy="159.5" r="1.5" fill="#1A1816" />
      </g>

      {/* Center-Right Foreground: Open Service Catalog Book */}
      <g>
        <path
          d="M150 156C163 150 176 151 186 158C196 151 209 150 222 156L212 174C200 169 190 170 182 175C174 170 164 169 152 174L150 156Z"
          fill="#FDFBF7"
          stroke="#1A1816"
          strokeWidth="1.3"
          strokeLinejoin="round"
        />
        <path
          d="M186 158L182 175"
          stroke="#1A1816"
          strokeWidth="1.2"
        />
        <path
          d="M158 159C166 156 173 157 179 161M157 165C165 162 172 163 178 167M192 161C198 157 205 156 213 159M191 167C197 163 204 162 212 165"
          stroke="#1A1816"
          strokeWidth="0.95"
          strokeLinecap="round"
        />
      </g>

      {/* Far Right Foreground: Catalog Spec Sheets */}
      <g>
        <path
          d="M234 148L268 144L276 170L242 175L234 148Z"
          fill="#FDFBF7"
          stroke="#1A1816"
          strokeWidth="1.25"
          strokeLinejoin="round"
        />
        <line
          x1="242"
          y1="154"
          x2="264"
          y2="152"
          stroke="#1A1816"
          strokeWidth="1"
        />
        <line
          x1="244"
          y1="160"
          x2="266"
          y2="158"
          stroke="#1A1816"
          strokeWidth="1"
        />
        <line
          x1="246"
          y1="166"
          x2="262"
          y2="164"
          stroke="#1A1816"
          strokeWidth="1"
        />
      </g>
    </svg>
  );
}

export default function AboutUsPage({ onNavigate }: AboutUsPageProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
      className="w-full overflow-x-clip bg-[#FAF8F5] text-[#1A1816]"
    >
      {/* ====================================================================
          SECTION 1: BAGIAN PEMBUKA (Wide Centered Hero + 6 Sharp Square Photos)
      ==================================================================== */}
      <section className="w-full overflow-x-clip bg-[#FAF8F5] py-24 sm:py-28 md:py-36">
        <div className="mx-auto max-w-[1440px] px-4 pt-6 sm:px-8 sm:pt-4 lg:px-12 lg:pt-0">
          {/* Mobile & Tablet (< 1024px): Baris Atas 2 Foto Kotak (Kiri Atas blur & Kanan Atas tajam) */}
          <div className="mb-10 flex items-start justify-between gap-4 sm:mb-12 lg:hidden">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
              className="relative ml-[6%] aspect-square h-14 w-14 shrink-0 overflow-hidden rounded-none bg-[#F2EFEA] sm:h-24 sm:w-24 md:h-28 md:w-28"
            >
              <Image
                src={ABOUT_IMAGES.heroLeftTop}
                alt="Interior ruang bernuansa kayu hangat dan pencahayaan lembut"
                fill
                priority
                sizes="(max-width: 640px) 56px, (max-width: 768px) 96px, 112px"
                referrerPolicy="no-referrer"
                className="scale-[1.06] object-cover object-center blur-[1px]"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.52, delay: 0.05, ease: EASE_OUT_EXPO }}
              className="relative mr-[3%] mt-4 aspect-square h-14 w-14 shrink-0 overflow-hidden rounded-none bg-[#F2EFEA] sm:h-24 sm:w-24 md:h-28 md:w-28"
            >
              <Image
                src={ABOUT_IMAGES.heroRightTop}
                alt="Sudut ruang klasik modern dengan dinding panel hangat dan karya seni"
                fill
                sizes="(max-width: 640px) 56px, (max-width: 768px) 96px, 112px"
                referrerPolicy="no-referrer"
                className="object-cover object-center"
              />
            </motion.div>
          </div>

          {/* Stage Utama Desktop (>= 1024px) & Area Teks Tengah */}
          <div className="relative flex flex-col items-center justify-center lg:min-h-[600px] lg:py-24 xl:min-h-[640px] xl:py-28">
            {/* ===== SISI KIRI: 3 FOTO KOTAK (DESKTOP >= 1024px) ===== */}
            {/* Foto 1 (Kiri Atas — soft blur) */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.52, delay: 0.04, ease: EASE_OUT_EXPO }}
              className="pointer-events-none absolute left-[10%] top-2 hidden aspect-square h-24 w-24 overflow-hidden rounded-none bg-[#F2EFEA] lg:block xl:left-[12%] xl:top-3 xl:h-28 xl:w-28"
            >
              <Image
                src={ABOUT_IMAGES.heroLeftTop}
                alt="Interior ruang bernuansa kayu hangat dan pencahayaan lembut"
                fill
                sizes="112px"
                referrerPolicy="no-referrer"
                className="scale-[1.06] object-cover object-center blur-[1px]"
              />
            </motion.div>

            {/* Foto 2 (Kiri Tengah-Bawah — tajam) */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.56, delay: 0.08, ease: EASE_OUT_EXPO }}
              className="pointer-events-none absolute left-[1%] top-[41%] hidden aspect-square h-28 w-28 overflow-hidden rounded-none bg-[#F2EFEA] lg:block xl:left-[3%] xl:top-[40%] xl:h-36 xl:w-36"
            >
              <Image
                src={ABOUT_IMAGES.heroLeftMid}
                alt="Ruang keluarga dan ruang makan interior modern terang dengan bukaan kaca luas"
                fill
                priority
                sizes="(max-width: 1280px) 112px, 144px"
                referrerPolicy="no-referrer"
                className="object-cover object-center"
              />
            </motion.div>

            {/* Foto 3 (Kiri Bawah — tajam, jauh terpisah dari Foto 2) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.58, delay: 0.12, ease: EASE_OUT_EXPO }}
              className="pointer-events-none absolute bottom-2 left-[14%] hidden aspect-square h-24 w-24 overflow-hidden rounded-none bg-[#F2EFEA] lg:block xl:bottom-3 xl:left-[16%] xl:h-28 xl:w-28"
            >
              <Image
                src={ABOUT_IMAGES.heroLeftBottom}
                alt="Ruang duduk kontemporer dengan panel kayu vertikal dan rak buku terintegrasi"
                fill
                sizes="112px"
                referrerPolicy="no-referrer"
                className="object-cover object-center"
              />
            </motion.div>

            {/* ===== SISI KANAN: 3 FOTO KOTAK (DESKTOP >= 1024px, ANTI-TUMPUK) ===== */}
            {/* Foto 4 (Kanan Atas — tajam) */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.52, delay: 0.06, ease: EASE_OUT_EXPO }}
              className="pointer-events-none absolute right-[5%] top-3 hidden aspect-square h-24 w-24 overflow-hidden rounded-none bg-[#F2EFEA] lg:block xl:right-[7%] xl:top-4 xl:h-28 xl:w-28"
            >
              <Image
                src={ABOUT_IMAGES.heroRightTop}
                alt="Sudut ruang klasik modern dengan dinding panel hangat dan karya seni"
                fill
                sizes="112px"
                referrerPolicy="no-referrer"
                className="object-cover object-center"
              />
            </motion.div>

            {/* Foto 5 (Kanan Tengah — soft blur, terpisah jelas dari Foto 4 & Foto 6) */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.56, delay: 0.1, ease: EASE_OUT_EXPO }}
              className="pointer-events-none absolute right-[2%] top-[37%] hidden aspect-square h-28 w-28 overflow-hidden rounded-none bg-[#F2EFEA] lg:block xl:right-[9%] xl:top-[37%] xl:h-32 xl:w-32"
            >
              <Image
                src={ABOUT_IMAGES.heroRightMid}
                alt="Sudut foyer elegan dengan cermin besar dan pencahayaan hangat"
                fill
                sizes="(max-width: 1280px) 112px, 128px"
                referrerPolicy="no-referrer"
                className="scale-[1.06] object-cover object-center blur-[1px]"
              />
            </motion.div>

            {/* Foto 6 (Kanan Bawah — tajam, terpisah vertikal jauh dari Foto 5) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.14, ease: EASE_OUT_EXPO }}
              className="pointer-events-none absolute bottom-2 right-[3%] hidden aspect-square h-28 w-28 overflow-hidden rounded-none bg-[#F2EFEA] lg:block xl:bottom-2 xl:right-[4%] xl:h-36 xl:w-36"
            >
              <Image
                src={ABOUT_IMAGES.heroRightBottom}
                alt="Ruang makan residensial mewah dengan panel kayu dan pencahayaan hangat"
                fill
                sizes="(max-width: 1280px) 112px, 144px"
                referrerPolicy="no-referrer"
                className="object-cover object-center"
              />
            </motion.div>

            {/* ===== AREA TEKS UTAMA RATA TENGAH (LEBAR MAKSIMAL & PROPORSIONAL) ===== */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
              className="relative z-20 mx-auto w-[90%] text-center sm:w-[88%] lg:w-full lg:max-w-[660px] xl:max-w-3xl"
            >
              <p className="font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-[#85807A]">
                &bull; ABOUT US
              </p>

              <h1 className="mx-auto mt-4 font-serif text-2xl leading-tight tracking-[-0.02em] text-[#1A1816] text-balance sm:text-4xl md:text-5xl">
                Temukan Desainer Interior yang Tepat untuk Ruang Impian Anda
              </h1>

              <p className="mx-auto mt-6 max-w-xl font-sans text-[15px] leading-[1.8] text-[#635F5A] text-pretty sm:text-[15.5px]">
                Archterior membantu Anda menemukan desainer interior yang sesuai
                dengan selera, kebutuhan, dan anggaran proyek Anda. Kami ingin
                membuat proses mencari desainer interior menjadi lebih mudah,
                praktis, dan terarah, sehingga Anda bisa lebih fokus mewujudkan
                ruang yang diinginkan.
              </p>
            </motion.div>
          </div>

          {/* Mobile & Tablet (< 1024px): 4 Foto Kotak Bawah Asimetris & Anti-Tumpuk */}
          <div className="mt-10 space-y-6 sm:mt-12 sm:space-y-8 lg:hidden">
            {/* Baris Tengah-Bawah: Foto 2 (Kiri tajam) & Foto 5 (Kanan soft blur) */}
            <div className="flex items-start justify-between gap-4">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.54,
                  delay: 0.08,
                  ease: EASE_OUT_EXPO,
                }}
                className="relative ml-[2%] aspect-square h-16 w-16 shrink-0 overflow-hidden rounded-none bg-[#F2EFEA] sm:h-28 sm:w-28 md:h-36 md:w-36"
              >
                <Image
                  src={ABOUT_IMAGES.heroLeftMid}
                  alt="Ruang keluarga dan ruang makan interior modern terang dengan bukaan kaca luas"
                  fill
                  sizes="(max-width: 640px) 64px, (max-width: 768px) 112px, 144px"
                  referrerPolicy="no-referrer"
                  className="object-cover object-center"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.56,
                  delay: 0.1,
                  ease: EASE_OUT_EXPO,
                }}
                className="relative mr-[10%] mt-3 aspect-square h-16 w-16 shrink-0 overflow-hidden rounded-none bg-[#F2EFEA] sm:mr-[14%] sm:h-28 sm:w-28 md:h-32 md:w-32"
              >
                <Image
                  src={ABOUT_IMAGES.heroRightMid}
                  alt="Sudut foyer elegan dengan cermin besar dan pencahayaan hangat"
                  fill
                  sizes="(max-width: 640px) 64px, (max-width: 768px) 112px, 128px"
                  referrerPolicy="no-referrer"
                  className="scale-[1.06] object-cover object-center blur-[1px]"
                />
              </motion.div>
            </div>

            {/* Baris Paling Bawah: Foto 3 (Kiri Bawah tajam) & Foto 6 (Kanan Bawah tajam) */}
            <div className="flex items-start justify-between gap-4">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.56,
                  delay: 0.12,
                  ease: EASE_OUT_EXPO,
                }}
                className="relative ml-[14%] aspect-square h-14 w-14 shrink-0 overflow-hidden rounded-none bg-[#F2EFEA] sm:ml-[18%] sm:h-24 sm:w-24 md:h-28 md:w-28"
              >
                <Image
                  src={ABOUT_IMAGES.heroLeftBottom}
                  alt="Ruang duduk kontemporer dengan panel kayu vertikal dan rak buku terintegrasi"
                  fill
                  sizes="(max-width: 640px) 56px, (max-width: 768px) 96px, 112px"
                  referrerPolicy="no-referrer"
                  className="object-cover object-center"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.58,
                  delay: 0.14,
                  ease: EASE_OUT_EXPO,
                }}
                className="relative mr-[2%] mt-2 aspect-square h-16 w-16 shrink-0 overflow-hidden rounded-none bg-[#F2EFEA] sm:h-28 sm:w-28 md:h-36 md:w-36"
              >
                <Image
                  src={ABOUT_IMAGES.heroRightBottom}
                  alt="Ruang makan residensial mewah dengan panel kayu dan pencahayaan hangat"
                  fill
                  sizes="(max-width: 640px) 64px, (max-width: 768px) 112px, 144px"
                  referrerPolicy="no-referrer"
                  className="object-cover object-center"
                />
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION 2: LATAR BELAKANG (Dual-Photo Editorial Split)
      ==================================================================== */}
      <section className="w-full border-t border-[#E5E1DA] bg-[#F2EFEA] py-20 sm:py-24 lg:py-32">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Kolom Kiri: Narasi */}
            <div className="lg:col-span-5">
              <p className="font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-[#85807A]">
                &bull; LATAR BELAKANG
              </p>
              <h2 className="mt-4 font-serif text-[32px] leading-[1.12] tracking-[-0.02em] text-[#1A1816] text-balance sm:text-[40px] lg:text-[46px]">
                Mencari Desainer Interior Kini Lebih Mudah
              </h2>

              <div className="mt-7 space-y-5 font-sans text-[15px] leading-[1.78] text-[#635F5A] text-pretty sm:text-[15.5px]">
                <p>
                  Menemukan desainer interior yang tepat bukanlah hal yang
                  mudah. Anda harus mencari berbagai studio, melihat banyak
                  portofolio, membandingkan gaya desain, hingga memastikan biaya
                  jasanya sesuai dengan anggaran.
                </p>
                <p>
                  Karena itulah Archterior hadir untuk membantu Anda. Kami
                  mengumpulkan dan memilih desainer interior dari berbagai
                  studio, kemudian membantu mencocokkannya dengan kebutuhan,
                  selera desain, dan anggaran Anda. Dengan begitu, Anda tidak
                  perlu menghabiskan banyak waktu untuk mencari sendiri.
                </p>
              </div>
            </div>

            {/* Kolom Kanan: Komposisi 2 Foto Asimetris Sejajar Grid */}
            <div className="lg:col-span-7">
              <div className="grid grid-cols-1 items-end gap-5 sm:grid-cols-12 lg:gap-6">
                {/* Foto Kecil Sejajar Bawah-Kiri (Desktop & Tablet) */}
                <div className="hidden sm:col-span-5 sm:block">
                  <div className="group relative aspect-[4/4.4] w-full overflow-hidden rounded-2xl bg-[#E5E1DA]">
                    <Image
                      src={ABOUT_IMAGES.backgroundSecondary}
                      alt="Sudut ruang duduk kontemporer bernuansa batu alam dan kayu hangat"
                      fill
                      sizes="(max-width: 1024px) 40vw, 24vw"
                      referrerPolicy="no-referrer"
                      className="object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]"
                    />
                  </div>
                </div>

                {/* Foto Utama Vertikal Tinggi di Sisi Kanan */}
                <div className="sm:col-span-7">
                  <div className="group relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-[#E5E1DA] lg:aspect-[3/4]">
                    <Image
                      src={ABOUT_IMAGES.backgroundPrimary}
                      alt="Lorong hunian modern dengan pintu kayu beralur, dinding plaster hangat, dan lantai travertine"
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 58vw, 35vw"
                      referrerPolicy="no-referrer"
                      className="object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION 3: TIGA HAL YANG MENJADI FOKUS KAMI (Uniform Editorial Cards + Custom SVG)
      ==================================================================== */}
      <section className="w-full border-t border-[#E5E1DA] bg-[#FAF8F5] py-20 sm:py-24 lg:py-32">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          {/* Header Section (Tanpa Eyebrow) */}
          <div className="max-w-2xl">
            <h2 className="font-serif text-[32px] leading-[1.12] tracking-[-0.02em] text-[#1A1816] text-balance sm:text-[40px] lg:text-[46px]">
              Tiga Hal yang Menjadi Fokus Kami
            </h2>
          </div>

          {/* Grid 3 Kartu Seragam Equal Height */}
          <div className="mt-12 grid grid-cols-1 items-stretch gap-6 lg:mt-14 lg:grid-cols-3 lg:gap-7">
            {/* Kartu 1 */}
            <article className="flex flex-col rounded-2xl border border-[#1A1816]/10 bg-[#FDFBF7] p-8 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 md:p-10">
              <div
                aria-hidden="true"
                className="mx-auto mb-6 flex h-44 w-full max-w-[260px] items-center justify-center md:h-48"
              >
                <DesignerDraftingIllustration />
              </div>

              <div className="mt-auto">
                <h3 className="font-serif text-[25px] leading-[1.2] tracking-[-0.015em] text-[#1A1816] sm:text-[27px]">
                  Desainer Pilihan Berkualitas
                </h3>
                <p className="mt-3 font-sans text-[14.5px] leading-[1.7] text-[#635F5A]">
                  Setiap desainer dipilih berdasarkan kualitas portofolio,
                  pengalaman proyek, karakter desain, dan profesionalisme agar
                  Anda mendapatkan desainer yang terpercaya.
                </p>
              </div>
            </article>

            {/* Kartu 2 */}
            <article className="flex flex-col rounded-2xl border border-[#1A1816]/10 bg-[#FDFBF7] p-8 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 md:p-10">
              <div
                aria-hidden="true"
                className="mx-auto mb-6 flex h-44 w-full max-w-[260px] items-center justify-center md:h-48"
              >
                <StyleBudgetMatchIllustration />
              </div>

              <div className="mt-auto">
                <h3 className="font-serif text-[25px] leading-[1.2] tracking-[-0.015em] text-[#1A1816] sm:text-[27px]">
                  Sesuai Gaya dan Anggaran
                </h3>
                <p className="mt-3 font-sans text-[14.5px] leading-[1.7] text-[#635F5A]">
                  Kami membantu menemukan desainer yang sesuai dengan gaya
                  interior dan anggaran Anda, mulai dari Neo-Classic, Tropical
                  Minimalist, hingga Mid-Century dan Contemporary.
                </p>
              </div>
            </article>

            {/* Kartu 3 */}
            <article className="flex flex-col rounded-2xl border border-[#1A1816]/10 bg-[#FDFBF7] p-8 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 md:p-10">
              <div
                aria-hidden="true"
                className="mx-auto mb-6 flex h-44 w-full max-w-[260px] items-center justify-center md:h-48"
              >
                <TransparentPricingIllustration />
              </div>

              <div className="mt-auto">
                <h3 className="font-serif text-[25px] leading-[1.2] tracking-[-0.015em] text-[#1A1816] sm:text-[27px]">
                  Informasi Biaya yang Transparan
                </h3>
                <p className="mt-3 font-sans text-[14.5px] leading-[1.7] text-[#635F5A]">
                  Kami menyediakan informasi kisaran biaya dan layanan setiap
                  studio sejak awal, sehingga Anda dapat membandingkan pilihan
                  dengan mudah tanpa khawatir biaya tersembunyi dari Archterior.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION 4: STANDAR KURASI (Hairline-Divided Highlights)
      ==================================================================== */}
      <section className="w-full border-t border-[#E5E1DA] bg-[#F2EFEA] py-20 sm:py-24 lg:py-32">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          {/* Baris Atas: Split Header */}
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <h2 className="font-serif text-[32px] leading-[1.12] tracking-[-0.02em] text-[#1A1816] text-balance sm:text-[40px] lg:text-[46px]">
                Pilihan Desainer untuk Berbagai Kebutuhan Ruang
              </h2>
            </div>

            <div className="lg:col-span-6 lg:pt-2">
              <p className="max-w-[58ch] font-sans text-[15px] leading-[1.78] text-[#635F5A] text-pretty sm:text-[15.5px]">
                Archterior bekerja sama dengan berbagai desainer interior dan
                studio pilihan di Indonesia. Setiap desainer memiliki gaya,
                keahlian, dan pengalaman proyek yang berbeda. Mulai dari desain
                rumah, apartemen, hingga ruang komersial, kami membantu Anda
                menemukan desainer yang paling sesuai dengan kebutuhan proyek.
              </p>
            </div>
          </div>

          {/* Baris Bawah: Asimetris 12 Kolom (4 Kolom Foto Material + 8 Kolom Daftar Hairline) */}
          <div className="mt-14 grid grid-cols-1 items-start gap-10 lg:mt-20 lg:grid-cols-12 lg:gap-14">
            {/* Kiri (4 kolom): Foto Detail Material & Sketsa Interior */}
            <div className="lg:col-span-4">
              <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#E5E1DA] lg:aspect-[4/3.6]">
                <Image
                  src={ABOUT_IMAGES.curationMaterial}
                  alt="Komposisi sampel material batu travertine, kayu beralur, kain linen, dan sketsa desain interior"
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  referrerPolicy="no-referrer"
                  className="object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]"
                />
              </div>
            </div>

            {/* Kanan (8 kolom): Daftar Keunggulan Berbatas Garis Tipis */}
            <div className="border-t border-[#E5E1DA] lg:col-span-8">
              {CURATION_HIGHLIGHTS.map((item) => (
                <div
                  key={item.label}
                  className="grid grid-cols-1 items-baseline gap-4 border-b border-[#E5E1DA] py-8 sm:grid-cols-12 sm:gap-8 sm:py-10"
                >
                  <div className="sm:col-span-5">
                    <p className="font-serif text-[44px] leading-none tracking-[-0.03em] text-[#1A1816] tabular-nums sm:text-[52px] lg:text-[56px]">
                      {item.metric}
                    </p>
                    <p className="mt-2.5 font-sans text-[14px] font-semibold tracking-[0.01em] text-[#1A1816] sm:text-[15px]">
                      {item.label}
                    </p>
                  </div>

                  <div className="sm:col-span-7">
                    <p className="max-w-[46ch] font-sans text-[15px] leading-[1.75] text-[#635F5A] text-pretty sm:text-[15.5px]">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION 5: AJAKAN PENUTUP (Full-Bleed Atmospheric Photo CTA)
      ==================================================================== */}
      <section className="relative w-full overflow-hidden border-b border-white/[0.12] bg-[#1A1816] py-24 sm:py-32 lg:py-40">
        <Image
          src={ABOUT_IMAGES.closingBanner}
          alt="Koridor interior hangat berpanel kayu dan lantai batu alam dengan pencahayaan atmosferik"
          fill
          sizes="100vw"
          referrerPolicy="no-referrer"
          className="object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[#1A1816]/[0.58]"
        />

        <div className="relative z-10 mx-auto max-w-[1440px] px-4 text-center sm:px-8 lg:px-12">
          <p className="font-sans text-[11px] font-medium uppercase tracking-[0.24em] text-[#EAE6DF]">
            &bull; MULAI LANGKAH ANDA
          </p>
          <h2 className="mx-auto mt-4 max-w-3xl font-serif text-[34px] leading-[1.12] tracking-[-0.02em] text-[#FFFFFF] text-balance sm:text-[44px] lg:text-[52px]">
            Wujudkan Ruang Impian Bersama Desainer yang Tepat
          </h2>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('designer')}
              className="group inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2.5 whitespace-nowrap rounded-full bg-[#FFFFFF] px-8 py-3 font-sans text-[14.5px] font-medium text-[#1A1816] transition-all duration-200 hover:bg-[#EAE6DF] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1A1816]"
            >
              <span>Jelajahi Gaya Desain</span>
              <ArrowRight className="h-4 w-4 stroke-[1.75] transition-transform duration-200 group-hover:translate-x-1" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex min-h-[48px] cursor-pointer items-center justify-center whitespace-nowrap rounded-full border border-white/50 bg-transparent px-8 py-3 font-sans text-[14.5px] font-medium text-[#FFFFFF] transition-all duration-200 hover:border-white/80 hover:bg-white/10 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1A1816]"
            >
              Pengaduan &amp; Saran
            </button>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
