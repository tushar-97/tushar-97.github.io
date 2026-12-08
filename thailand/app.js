const W = 720;
const H = 500;
const svgNS = "http://www.w3.org/2000/svg";

const MAPS = {
  krabi: {
    label: "Krabi · Andaman Coast",
    waterBg: "#8fe0df",
    svg: `
      <defs>
        <linearGradient id="andaman-sea" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#5ecfd1" />
          <stop offset="48%" stop-color="#8ae2e1" />
          <stop offset="100%" stop-color="#c3f1ee" />
        </linearGradient>
        <linearGradient id="krabi-land" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fff4d6" />
          <stop offset="100%" stop-color="#f3dfae" />
        </linearGradient>
      </defs>
      <rect width="720" height="500" fill="url(#andaman-sea)" />
      <!-- Tropical Andaman depth rings -->
      <path d="M0 120 C128 158 212 268 252 385 C272 442 264 478 252 500 H0 Z" fill="#3ebbc1" opacity="0.34" />
      <path d="M0 235 C95 266 158 338 180 434 L188 500 H0 Z" fill="#1fa1ab" opacity="0.28" />
      <!-- Surf ripples & wave shimmer -->
      <path d="M24 392 Q52 384 80 392 T136 392" fill="none" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" opacity="0.65" />
      <path d="M56 434 Q84 426 112 434 T168 434" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" opacity="0.52" />
      <path d="M180 308 Q206 300 232 308 T284 308" fill="none" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round" opacity="0.55" />
      <!-- Coastal turquoise shallows halo -->
      <path
        fill="none"
        stroke="#ffffff"
        stroke-width="10"
        opacity="0.45"
        d="M238 0 C218 68 190 120 196 154 C202 186 224 198 236 226 C246 250 266 272 300 284 C332 296 360 288 388 312 C410 330 416 364 446 392 C472 418 462 456 478 500"
      />
      <!-- Mainland Krabi -->
      <path
        fill="url(#krabi-land)"
        stroke="#d6b97d"
        stroke-width="1.8"
        d="M238 0 H720 V500 H478 C462 456 472 418 446 392 C416 364 410 330 388 312 C360 288 332 296 300 284 C266 272 246 250 236 226 C224 198 202 186 196 154 C190 120 218 68 238 0 Z"
      />
      <!-- Golden Ao Nang & Nopparat beach strip -->
      <path d="M210 182 C226 218 250 258 302 280 C328 290 356 286 382 306" fill="none" stroke="#ffcf6b" stroke-width="7" stroke-linecap="round" opacity="0.85" />
      <!-- Lush tropical inland karst hills & jungle -->
      <path d="M468 136 L514 80 L558 136 Z" fill="#8bc57d" />
      <path d="M498 136 L532 94 L568 136 Z" fill="#6fb064" />
      <ellipse cx="624" cy="368" rx="72" ry="56" fill="#b4da9f" opacity="0.78" />
      <circle cx="634" cy="350" r="19" fill="#2cc7a8" opacity="0.5" />
      <!-- Railay Limestone Peninsula + white surf halo -->
      <path
        fill="none"
        stroke="#ffffff"
        stroke-width="9"
        opacity="0.48"
        d="M342 316 C374 304 424 316 446 344 C462 364 450 398 424 418 C406 432 394 454 370 452 C346 450 342 426 334 404 C324 378 316 340 342 316 Z"
      />
      <path
        fill="#fff1cc"
        stroke="#d4b578"
        stroke-width="1.8"
        d="M342 316 C374 304 424 316 446 344 C462 364 450 398 424 418 C406 432 394 454 370 452 C346 450 342 426 334 404 C324 378 316 340 342 316 Z"
      />
      <!-- Phra Nang & Railay West golden beaches -->
      <path d="M332 346 C326 368 330 388 336 404" fill="none" stroke="#ffca5c" stroke-width="6" stroke-linecap="round" />
      <path d="M352 444 C368 454 388 452 400 440" fill="none" stroke="#ffca5c" stroke-width="6" stroke-linecap="round" />
      <!-- Railay karst cliffs -->
      <path d="M366 364 L386 330 L406 364 Z" fill="#82be77" opacity="0.85" />
      <path d="M388 366 L414 328 L436 366 Z" fill="#67a85d" opacity="0.8" />
      <!-- Decorative tiny palm silhouettes -->
      <g transform="translate(264 218)" fill="#2d7a4f" opacity="0.65">
        <path d="M0 12 Q2 4 1 -2" stroke="#6b4c2a" stroke-width="1.8" fill="none" />
        <path d="M1 -2 C-5 -6 -10 -4 -12 0 C-7 -1 -3 -1 1 -2 Z" />
        <path d="M1 -2 C6 -7 12 -5 14 -1 C9 -2 5 -1 1 -2 Z" />
        <path d="M1 -2 C-2 -9 4 -12 9 -10 C5 -7 3 -5 1 -2 Z" />
      </g>
      <!-- Tiny longtail boat in Andaman bay -->
      <g transform="translate(248 358)" opacity="0.72">
        <path d="M0 6 L18 6 C23 6 26 2 29 -2 L27 -3 C24 1 21 3 17 3 L2 3 Z" fill="#0d4a52" />
        <path d="M27 -2 C30 0 30 3 28 5" fill="none" stroke="#ff6b4a" stroke-width="1.6" stroke-linecap="round" />
      </g>
      <!-- Hong Islands & glowing emerald lagoon + Pakbia sandbar -->
      <circle cx="114" cy="136" r="46" fill="#32c9bd" opacity="0.3" />
      <path
        fill="#fff1cc"
        stroke="#d2b478"
        stroke-width="1.6"
        d="M84 128 C92 104 126 102 140 120 C152 136 140 162 118 164 C94 166 78 148 84 128 Z"
      />
      <circle cx="114" cy="136" r="13" fill="#20c9a8" opacity="0.88" />
      <ellipse cx="196" cy="84" rx="25" ry="14" fill="#fff1cc" stroke="#d2b478" stroke-width="1.6" />
      <path d="M179 86 Q196 90 213 84" fill="none" stroke="#ffca5c" stroke-width="4" stroke-linecap="round" />
      <ellipse cx="164" cy="172" rx="10" ry="7" fill="#fff1cc" stroke="#d2b478" stroke-width="1.3" />
      <!-- Krabi River -->
      <path
        d="M492 246 C504 282 496 318 476 356"
        fill="none"
        stroke="#63ced0"
        stroke-width="12"
        stroke-linecap="round"
      />
      <!-- Major inland road hint -->
      <path
        d="M310 238 C382 232 442 238 504 248 C538 254 558 232 566 212"
        fill="none"
        stroke="#d9be89"
        stroke-width="2"
        stroke-dasharray="4 4"
      />
    `,
    ghosts: [
      { x: 11, y: 74, text: "Andaman Sea", thai: "ทะเลอันดามัน", water: true },
      { x: 16, y: 38, text: "Hong Islands", thai: "หมู่เกาะห้อง", water: false },
      { x: 43, y: 26, text: "Ao Nang", thai: "อ่าวนาง", water: false },
      { x: 54, y: 94, text: "Railay Peninsula", thai: "ไร่เลย์", water: false },
      { x: 75, y: 12, text: "Tiger Cave", thai: "วัดถ้ำเสือ", water: false },
      { x: 87, y: 63, text: "Khlong Thom", thai: "คลองท่อม", water: false },
    ],
  },
  bangkok: {
    label: "Bangkok · Chao Phraya",
    waterBg: "#fcecd0",
    svg: `
      <defs>
        <linearGradient id="bkk-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fff4db" />
          <stop offset="55%" stop-color="#fae6c0" />
          <stop offset="100%" stop-color="#f6d8a8" />
        </linearGradient>
        <linearGradient id="chao-phraya" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#3eb5c4" />
          <stop offset="50%" stop-color="#64cad4" />
          <stop offset="100%" stop-color="#2fa2b5" />
        </linearGradient>
      </defs>
      <rect width="720" height="500" fill="url(#bkk-bg)" />
      <!-- Warm golden-hour district blocks -->
      <ellipse cx="222" cy="232" rx="92" ry="106" fill="#f3d8a7" opacity="0.72" />
      <ellipse cx="368" cy="214" rx="98" ry="90" fill="#f6dfba" opacity="0.78" />
      <ellipse cx="436" cy="368" rx="98" ry="76" fill="#f2d6a6" opacity="0.72" />
      <!-- Lush Lumphini Park -->
      <rect x="406" y="294" width="58" height="38" rx="12" fill="#82c97e" stroke="#5da85a" stroke-width="1.5" />
      <circle cx="424" cy="312" r="6" fill="#5da85a" opacity="0.55" />
      <circle cx="446" cy="314" r="7" fill="#5da85a" opacity="0.45" />
      <!-- Chao Phraya River -->
      <path
        d="M174 0 C168 62 128 118 124 176 C120 228 158 268 176 312 C192 352 178 418 156 500"
        fill="none"
        stroke="url(#chao-phraya)"
        stroke-width="38"
        stroke-linecap="round"
      />
      <path
        d="M174 0 C168 62 128 118 124 176 C120 228 158 268 176 312 C192 352 178 418 156 500"
        fill="none"
        stroke="#ffffff"
        stroke-width="2.2"
        stroke-dasharray="10 14"
        opacity="0.5"
      />
      <!-- BTS / Expressway east corridor -->
      <path
        d="M242 292 L352 238 L454 246 L640 262"
        fill="none"
        stroke="#d6b479"
        stroke-width="2"
        stroke-dasharray="4 4"
      />
      <!-- Suvarnabhumi zone -->
      <rect x="606" y="226" width="76" height="72" rx="16" fill="#f2d6a5" stroke="#d4ad6d" stroke-width="1.4" />
    `,
    ghosts: [
      { x: 14, y: 48, text: "Chao Phraya", thai: "แม่น้ำเจ้าพระยา", water: true },
      { x: 30, y: 22, text: "Old City", thai: "รัตนโกสินทร์", water: false },
      { x: 33, y: 70, text: "Chinatown", thai: "เยาวราช", water: false },
      { x: 53, y: 18, text: "Pratunam · Siam", thai: "สยาม", water: false },
      { x: 60, y: 63, text: "Lumphini", thai: "สวนลุมพินี", water: false },
      { x: 58, y: 88, text: "Silom · Sathorn", thai: "สาทร", water: false },
      { x: 89, y: 40, text: "Suvarnabhumi", thai: "สุวรรณภูมิ", water: false },
    ],
  },
};

const PLACES = {
  // Krabi
  kbv: { x: 566, y: 210 },
  airbnb: { x: 310, y: 238 },
  nopparat: { x: 238, y: 196 },
  aonang_pier: { x: 290, y: 282 },
  phranang: { x: 374, y: 444 },
  railay_walk: { x: 416, y: 396 },
  east_viewpoint: { x: 472, y: 342 },
  railay_west: { x: 326, y: 368 },
  krabi_town: { x: 518, y: 264 },
  cooking: { x: 388, y: 184 },
  massage: { x: 312, y: 286 },
  fire_show: { x: 268, y: 336 },
  landmark: { x: 198, y: 256 },
  hong_lagoon: { x: 114, y: 136 },
  pakbia: { x: 196, y: 84 },
  scooter: { x: 366, y: 268 },
  catalunya: { x: 348, y: 274 },
  kodam: { x: 258, y: 294 },
  khaothong_hill: { x: 248, y: 112 },
  tiger_cave: { x: 514, y: 120 },
  emerald_pool: { x: 634, y: 350 },
  hot_springs: { x: 564, y: 432 },

  // Bangkok
  kbv_origin: { x: 640, y: 426 },
  bkk: { x: 640, y: 262 },
  conrad: { x: 454, y: 246 },
  golden_mount: { x: 206, y: 168 },
  yaowarat: { x: 242, y: 294 },
  pratunam: { x: 374, y: 138 },
  siam_corridor: { x: 346, y: 218 },
  skywalk: { x: 298, y: 286 },
  moon_bar: { x: 368, y: 398 },
  fridge_bar: { x: 486, y: 368 },
};

const DAYS = [
  {
    id: "fri18",
    chapter: "krabi",
    date: "Fri 18",
    theme: "Arrive Ao Nang",
    kicker: "Friday · Dec 18 · Krabi",
    title: "Arrive Ao Nang & Landmark Night Market",
    summary:
      "Land at Krabi at 12:20, check into the Ao Nang Airbnb after 14:00, pick up water gear, catch sunset at Nopparat Thara, and browse Ao Nang Landmark Night Market.",
    map: "krabi",
    color: "#0b8585",
    soft: "rgba(11, 133, 133, 0.11)",
    border: "rgba(11, 133, 133, 0.3)",
    callout:
      "Pai Plong Beach is walk/view only right now — not a swim stop due to construction at the old Centara site.",
    stops: [
      {
        place: "kbv",
        short: "Krabi Airport",
        anchor: "n",
        time: "Land 12:20",
        status: "booked",
        statusLabel: "Booked · 6E1069",
        name: "Krabi International Airport (KBV)",
        brief: "IndiGo 6E1069 from Delhi (06:30–12:20). Taxi straight to Ao Nang.",
        detail:
          "Clear immigration, pick up bags, and grab an airport taxi or Grab to Ao Nang (~40–45 min depending on traffic).",
        tags: ["IndiGo 6E1069", "Taxi to Ao Nang"],
        mapQuery: "Krabi International Airport",
        toNext: { mode: "air", label: "Taxi · ~45 min" },
        leg: "Taxi / Grab · ~40–45 min from Krabi Airport to Ao Nang",
      },
      {
        place: "airbnb",
        short: "Ao Nang Airbnb",
        anchor: "n",
        kind: "home",
        time: "Check-in 14:00+",
        status: "booked",
        statusLabel: "Booked · Dec 18–23",
        name: "Ao Nang Airbnb & Essentials Run",
        brief: "Drop bags after 14:00 and pick up water gear along Ao Nang.",
        detail:
          "Grab everything needed before Saturday's Railay longtail and Monday's Hong Islands boat day.",
        tags: ["Water sandals", "10–20L dry bag", "Phone pouch"],
        mapQuery: "Ao Nang, Krabi",
        subs: [
          {
            name: "Water gear checklist",
            note: "Grippy water sandals, 10–20L waterproof dry bag, and waterproof phone pouch.",
          },
          {
            name: "Pai Plong Beach note",
            note: "Walk and viewpoints only, not a swim stop — construction at the old Centara site.",
            mapQuery: "Pai Plong Beach, Ao Nang",
          },
        ],
        toNext: { mode: "road" },
        leg: "Short walk or tuk-tuk · ~5–10 min to Nopparat Thara / Hilltop",
      },
      {
        place: "nopparat",
        short: "Sunset / Hilltop",
        anchor: "n",
        time: "Sunset",
        name: "Nopparat Thara Beach or The Hilltop",
        brief: "Easy first-evening sunset on the sand, or elevated drinks/dinner over the bay.",
        detail:
          "Pick whichever fits post-flight energy: stroll Nopparat Thara Beach for sunset, or head up to The Hilltop Ao Nang for panoramic bay views. (Khaothong Hill is moved to Tuesday sunset.)",
        tags: ["Sunset"],
        mapQuery: "Nopparat Thara Beach, Krabi",
        subs: [
          {
            name: "Nopparat Thara Beach",
            note: "Wide, quieter stretch west of Ao Nang Beach for an easy first sunset.",
            mapQuery: "Nopparat Thara Beach, Krabi",
          },
          {
            name: "The Hilltop Ao Nang",
            note: "Hillside dinner option overlooking Ao Nang and the islands.",
            mapQuery: "The Hilltop Ao Nang, Krabi",
          },
        ],
        toNext: { mode: "road" },
        leg: "Short walk / tuk-tuk · ~5–10 min to Ao Nang Landmark Night Market",
      },
      {
        place: "landmark",
        short: "Night Market",
        anchor: "w",
        time: "Evening",
        name: "Ao Nang Landmark Night Market",
        brief: "First-night street food, snacks, and beachfront market browse.",
        detail:
          "Moved here from Monday — easy, low-effort first evening right near Nopparat Thara before Saturday's early Railay longtail.",
        tags: ["Cash", "Street food"],
        mapQuery: "Ao Nang Landmark Night Market",
      },
    ],
  },
  {
    id: "sat19",
    chapter: "krabi",
    date: "Sat 19",
    theme: "Railay Day",
    kicker: "Saturday · Dec 19 · Krabi",
    title: "Railay Peninsula & Phra Nang",
    summary:
      "Early 08:00 longtail to beat tour boats at Phra Nang, walking-street lunch, East Railay Viewpoint scramble, Railay West until ~18:00, and Catalunya Walking Street.",
    map: "krabi",
    color: "#0e79a3",
    soft: "rgba(14, 121, 163, 0.11)",
    border: "rgba(14, 121, 163, 0.3)",
    tide: "Low tide ~11:40 — best window for optional Tonsai / Bat Cave low-tide walk. Last longtail back ~18:00.",
    stops: [
      {
        place: "aonang_pier",
        short: "Ao Nang Pier",
        anchor: "w",
        time: "~08:00",
        name: "Ao Nang Beach (South End Longtail)",
        brief: "Shared longtail boat to Railay, 100 THB/person one-way.",
        detail:
          "Buy tickets at the south-end boat booth. Leaving around 08:00 gets you onto Phra Nang before the midday island-hopping crowd.",
        tags: ["100 THB/person", "Cash"],
        mapQuery: "Ao Nang Longtail Boat Service Club",
        toNext: { mode: "sea", label: "Longtail · 15 min" },
        leg: "Shared longtail · ~15 min · 100 THB/person one-way",
      },
      {
        place: "phranang",
        short: "Phra Nang",
        anchor: "s",
        time: "Morning",
        name: "Phra Nang Beach & Princess Cave",
        brief: "Hit the beach first before tour boats arrive; snorkel the rocky ends.",
        detail:
          "Visit Princess Cave shrine respectfully — do not touch or sit on offerings. Snorkel near the rocky limestone ends of the bay.",
        tags: ["Snorkel", "Respect shrine"],
        mapQuery: "Phra Nang Cave Beach, Railay",
        toNext: { mode: "road" },
        leg: "Walk · ~10 min along the cliff path to Railay Walking Street",
      },
      {
        place: "railay_walk",
        short: "Walking St",
        anchor: "e",
        time: "Lunch",
        name: "Railay Walking Street",
        brief: "Casual lunch at the walking-street stalls.",
        detail:
          "Refuel and grab water before tackling the viewpoint scramble or optional cave/kayak stops.",
        tags: ["Lunch stalls", "Cash"],
        mapQuery: "Railay Walking Street, Krabi",
        toNext: { mode: "road" },
        leg: "Walk · ~10 min toward Railay East trailhead",
      },
      {
        place: "east_viewpoint",
        short: "Viewpoint",
        anchor: "e",
        time: "Afternoon",
        status: "warn",
        statusLabel: "Dry weather only",
        name: "East Railay Viewpoint & Optional Add-ons",
        brief: "Steep rope scramble with grippy sneakers; optional cave, kayak, or Tonsai walk.",
        detail:
          "East Railay Viewpoint is planned for dry weather only — red clay gets slick fast. Wear grippy sneakers, not flip-flops.",
        tags: ["Steep rope scramble", "Grippy sneakers"],
        mapQuery: "Railay Viewpoint, Krabi",
        subs: [
          {
            name: "Diamond Cave (Optional · 200 THB)",
            note: "Short boardwalk cave on Railay East. 200 THB/person for tourists.",
            mapQuery: "Diamond Cave, Railay",
          },
          {
            name: "1-hour kayak off Railay West (Optional)",
            note: "Paddle beneath the limestone headlands at your own pace.",
            mapQuery: "Railay West Beach, Krabi",
          },
          {
            name: "Bat Cave or Tonsai low-tide walk (Optional)",
            note: "Time for late morning around the ~11:40 low tide.",
            mapQuery: "Tonsai Beach, Krabi",
          },
        ],
        toNext: { mode: "road" },
        leg: "Walk · ~10–15 min back across to Railay West",
      },
      {
        place: "railay_west",
        short: "Railay West",
        anchor: "w",
        time: "Late afternoon",
        name: "Railay West Chill & Return Boat",
        brief: "Relax on Railay West and catch the longtail back before ~18:00.",
        detail:
          "Don't cut it too close — shared boats wrap up around 18:00 and prices jump after dusk.",
        tags: ["Last return ~18:00", "100 THB/person"],
        mapQuery: "Railay West Beach, Krabi",
        toNext: { mode: "sea", label: "Return ~18:00" },
        leg: "Longtail to Ao Nang, then walk to Catalunya Walking Street",
      },
      {
        place: "catalunya",
        short: "Catalunya St",
        anchor: "e",
        time: "Evening",
        name: "Catalunya Walking Street",
        brief: "Post-Railay evening browse in Ao Nang — beachwear, batik, and shell handicrafts.",
        detail:
          "Easy walk after getting off the Railay return boat — great for browsing beachwear, local batik, and shell handicrafts without needing a long transfer.",
        tags: ["Beachwear", "Batik", "Shell handicrafts"],
        mapQuery: "Catalunya Walking Street Ao Nang",
      },
    ],
  },
  {
    id: "sun20",
    chapter: "krabi",
    date: "Sun 20",
    theme: "Cooking & Sunset",
    kicker: "Sunday · Dec 20 · Krabi",
    title: "Cooking class, sandbar & fire show",
    summary:
      "10:00 Thai cooking class, low-tide walk on Nopparat Thara sandbar, beachfront massage on Soi 17, sunset drinks, and the free 19:00 fire show.",
    map: "krabi",
    color: "#e05a36",
    soft: "rgba(224, 90, 54, 0.11)",
    border: "rgba(224, 90, 54, 0.3)",
    tide: "Low tide 12:52 — time the Nopparat Thara sandbar walk right after cooking class.",
    stops: [
      {
        place: "cooking",
        short: "Cooking Class",
        anchor: "n",
        time: "10:00 slot",
        status: "todo",
        statusLabel: "To book · 900 THB/person",
        name: "Morning Thai Cooking Class",
        brief: "Authentic Thai Cooking School 3-dish (Pad Thai + soup + salad) — 900 THB/person.",
        detail:
          "Primary pick is Authentic Thai Cooking School (900 THB/person, 1,800 THB for two) for the 10:00 3-dish slot. Confirm seats in advance; Smart Cook 5-dish is the fallback.",
        tags: ["900 THB/person", "Pad Thai + soup + salad", "Fallback: Smart Cook"],
        url: "https://authenticthaikrabi.com/",
        urlLabel: "authenticthaikrabi.com ↗",
        mapQuery: "Authentic Thai Cooking School Ao Nang",
        subs: [
          {
            name: "Primary: Authentic Thai Cooking School",
            note: "3-dish morning session (10:00 slot): Pad Thai main + soup + salad · 900 THB/person.",
            url: "https://authenticthaikrabi.com/",
            urlLabel: "Website ↗",
            mapQuery: "Authentic Thai Cooking School Ao Nang",
          },
          {
            name: "Fallback: Smart Cook Thai Cookery School",
            note: "5-dish option if the 3-dish slot isn't available.",
            mapQuery: "Smart Cook Thai Cookery School Ao Nang",
          },
        ],
        toNext: { mode: "road" },
        leg: "Transfer / walk · head to Nopparat Thara for 12:52 low tide",
      },
      {
        place: "nopparat",
        short: "Sandbar",
        anchor: "n",
        time: "~12:52 low tide",
        name: "Nopparat Thara Sandbar",
        brief: "Walk out along the exposed sandbar around the 12:52 low tide.",
        detail:
          "Low water exposes the long sandbar toward the small offshore islets — bring water sandals and sun protection.",
        tags: ["Low tide 12:52"],
        mapQuery: "Nopparat Thara Beach Sandbar, Krabi",
        toNext: { mode: "road" },
        leg: "Walk / tuk-tuk · ~10 min back toward Ao Nang Beach",
      },
      {
        place: "massage",
        short: "Soi 17 Massage",
        anchor: "e",
        time: "Late afternoon",
        name: "Beach-Facing Massage (Soi Ao Nang 17)",
        brief: "Open-air stalls along Soi Ao Nang 17 / past Last Fisherman (~300 THB/hr).",
        detail:
          "Unwind after Saturday's Railay scramble before sunset drinks.",
        tags: ["~300 THB/hour", "Cash"],
        mapQuery: "Last Fisherman Bar Ao Nang",
        toNext: { mode: "road" },
        leg: "Walk · ~5 min along the beach to sunset drinks",
      },
      {
        place: "fire_show",
        short: "Sunset & Fire",
        anchor: "s",
        time: "Sunset → ~19:00",
        name: "Sunset Drinks & Free Fire Show",
        brief: "Drinks at Strawberry Moons or Luna, then free fire show on Ao Nang Beach ~19:00.",
        detail:
          "Grab beachfront seats before sunset and stay along the sand for the evening fire performance.",
        tags: ["Strawberry Moons / Luna", "Free fire show ~19:00"],
        mapQuery: "Ao Nang Beach, Krabi",
        subs: [
          {
            name: "Strawberry Moons / Luna",
            note: "Sunset drink spots right along the Ao Nang beachfront.",
            mapQuery: "Luna Beach Bar Ao Nang",
          },
          {
            name: "Ao Nang Beach Fire Show",
            note: "Free nightly fire show on the sand around 19:00.",
            mapQuery: "Ao Nang Beach, Krabi",
          },
        ],
        toNext: { mode: "road" },
        leg: "Optional · ~10 min to Ao Nang Landmark if fight card verifies",
      },
      {
        place: "landmark",
        short: "Muay Thai?",
        anchor: "w",
        kind: "optional",
        time: "Evening (if on)",
        status: "todo",
        statusLabel: "Unverified · Doubtful",
        name: "Ao Nang Landmark Muay Thai",
        brief: "Only if a Dec 20 Landmark fight card verifies — currently leans doubtful.",
        detail:
          "Check locally in Ao Nang on Friday or Saturday before planning Sunday night around it.",
        tags: ["Unverified"],
        mapQuery: "Ao Nang Landmark Night Market",
      },
    ],
  },
  {
    id: "mon21",
    chapter: "krabi",
    date: "Mon 21",
    theme: "Hong Islands",
    kicker: "Monday · Dec 21 · Krabi",
    title: "Hong Islands, KoDam dinner & Krabi Town riverside",
    summary:
      "Full-day Hong Islands boat trip timed to the tides (lagoon first, Pakbia near 14:00 low), scooter pickup, dinner at KoDam Kitchen Oceanview, and an evening scooter ride to Krabi Town riverside.",
    map: "krabi",
    color: "#0f8b6d",
    soft: "rgba(15, 139, 109, 0.11)",
    border: "rgba(15, 139, 109, 0.3)",
    tide: "Tide order: Hong Lagoon first (~09:30–11:00) → Pakbia sandbar near the ~14:00 low tide.",
    callout:
      "Krabi Town Walking Street market is closed on Mondays — stick to the riverside promenade, then wrap up early enough for Tuesday's pre-dawn Tiger Cave climb.",
    stops: [
      {
        place: "airbnb",
        short: "Tour Pickup",
        anchor: "n",
        kind: "home",
        time: "~07:30 pickup",
        status: "todo",
        statusLabel: "To book · 2,500 THB/person",
        name: "Hong Islands Shared Tour (8 hours)",
        brief: "Preferred: Krabi VIP Tour (max 12) — 2,500 THB/person all-in including the 300 THB park fee (5,000 THB for two).",
        detail:
          "Krabi VIP Tour is the preferred operator (max 12 guests) at 2,500 THB/person all-in — the 300 THB national park fee is included under TOUR INCLUDES (5,000 THB total for two). Bring dry bag, water sandals, and phone pouch.",
        tags: ["Krabi VIP Tour", "2,500 THB/person all-in", "5,000 THB total"],
        mapQuery: "Ao Nang, Krabi",
        subs: [
          {
            name: "Preferred: Krabi VIP Tour (max 12)",
            note: "2,500 THB/person all-in including the 300 THB park fee (5,000 THB total for two).",
          },
          {
            name: "Mid-tier: Viator premium (max 20)",
            note: "~$72/person + national park fee.",
          },
          {
            name: "Budget: Standard local join",
            note: "~1,100 THB/person + national park fee.",
          },
        ],
        toNext: { mode: "sea", label: "Boat · Lagoon first" },
        leg: "Boat · head straight to Hong Lagoon while water is high",
      },
      {
        place: "hong_lagoon",
        short: "Hong Lagoon",
        anchor: "s",
        time: "~09:30–11:00",
        name: "Hong Lagoon & Koh Hong",
        brief: "Enter the emerald lagoon first before the tide drops.",
        detail:
          "Timing the lagoon in the 09:30–11:00 window avoids low-water clearance issues and gives the cleanest light inside the limestone walls.",
        tags: ["Tide priority", "Dry bag"],
        mapQuery: "Hong Lagoon, Krabi",
        toNext: { mode: "sea", label: "Boat · ~20 min" },
        leg: "Boat · continue north-east to Pakbia Island",
      },
      {
        place: "pakbia",
        short: "Pakbia Sandbar",
        anchor: "n",
        time: "~14:00 low tide",
        name: "Pakbia Island Sandbar",
        brief: "Sandbar connects the islets best near the ~14:00 low tide.",
        detail:
          "Swim, snorkel, and walk the sandbar before cruising back to Ao Nang in the late afternoon.",
        tags: ["Low tide ~14:00"],
        mapQuery: "Koh Pak Bia, Krabi",
        toNext: { mode: "sea", label: "Return to Ao Nang" },
        leg: "Boat + hotel drop-off · return to Ao Nang late afternoon",
      },
      {
        place: "scooter",
        short: "Scooter Pickup",
        anchor: "e",
        time: "Evening",
        status: "todo",
        statusLabel: "To book · 450 THB/day",
        name: "Scooter Pickup — Krabi Moto Rentals",
        brief: "450 THB/day from krabimotorentals.com; PCX 160 or NMAX 155 preferred for two-up.",
        detail:
          "Confirm cash deposit (no passport hold) and pickup/delivery timing. Do a slow walk-around video of existing scratches and tires at pickup, and check helmets for Tuesday's pre-dawn start.",
        tags: ["450 THB/day", "PCX 160 / NMAX 155", "No passport hold", "Video condition"],
        url: "https://www.krabimotorentals.com/",
        urlLabel: "krabimotorentals.com ↗",
        mapQuery: "Krabi Moto Rentals Ao Nang",
        toNext: { mode: "road" },
        leg: "Short ride · head to KoDam Kitchen Oceanview for dinner",
      },
      {
        place: "kodam",
        short: "KoDam Kitchen",
        anchor: "s",
        time: "Dinner",
        name: "KoDam Kitchen Oceanview",
        brief: "Thai seafood and coastal classics with ocean views.",
        detail:
          "Refuel after the full day on the water before taking the scooter out for a relaxed evening cruise to Krabi Town.",
        tags: ["Dinner", "Oceanview"],
        mapQuery: "KoDam Kitchen Oceanview Ao Nang",
        toNext: { mode: "road", label: "Scooter · ~25 min" },
        leg: "Scooter · ~25 min east to Krabi Town riverside",
      },
      {
        place: "krabi_town",
        short: "Krabi Riverside",
        anchor: "e",
        time: "Evening",
        name: "Krabi Town by Scooter (Riverside Only)",
        brief: "Evening scooter cruise along the Krabi Town riverfront — Walking Street is closed Mondays.",
        detail:
          "Great test ride on the scooter before Tuesday's pre-dawn departure. Note that Krabi Town Walking Street night market is closed Mondays, so keep it to the riverside promenade and head back early to pack.",
        tags: ["Riverside only", "Walking St closed Mon"],
        mapQuery: "Krabi Town Riverside, Krabi",
      },
    ],
  },
  {
    id: "tue22",
    chapter: "krabi",
    date: "Tue 22",
    theme: "Tiger Cave Loop",
    kicker: "Tuesday · Dec 22 · Krabi Inland",
    title: "Tiger Cave sunrise, Emerald Pool & Khaothong sunset",
    summary:
      "Pre-dawn scooter ride to climb 1,237 steps for sunrise at Tiger Cave Temple, swim at Emerald Pool, optional Hot Springs & Krabi Town on the way back, then Khaothong Hill at sunset.",
    map: "krabi",
    color: "#d67e16",
    soft: "rgba(214, 126, 22, 0.12)",
    border: "rgba(214, 126, 22, 0.32)",
    tide: "Khaothong Hill sunset — leave Ao Nang ~16:30 (shuttle 60 THB/person, 30 THB redeemable; open till 20:00).",
    returns: "airbnb",
    callout:
      "Inland loop is ~142–145 km plus the sunset run to Khaothong Hill. Carry your physical driving licence + IDP, and pack tonight for Wednesday's 06:45–07:00 airport departure.",
    stops: [
      {
        place: "airbnb",
        short: "Pre-dawn Start",
        anchor: "w",
        kind: "home",
        time: "Before dawn",
        name: "Depart Ao Nang by Scooter",
        brief: "Pack temple & swim gear; carry driving licence + IDP.",
        detail:
          "Checklist before rolling out: sneakers, light jacket for the dark ride/summit, phone light or headlamp, zipped bags (monkeys), and knee/shoulder cover.",
        tags: ["Licence + IDP", "Headlamp", "Zipped bags"],
        mapQuery: "Ao Nang, Krabi",
        toNext: { mode: "road", label: "Scooter · ~30 min" },
        leg: "Scooter · ~30 min east to Tiger Cave Temple",
      },
      {
        place: "tiger_cave",
        short: "Tiger Cave",
        anchor: "n",
        time: "Sunrise",
        name: "Tiger Cave Temple (Wat Tham Suea)",
        brief: "Climb all 1,237 steep steps for sunrise above Krabi's karst valley.",
        detail:
          "Keep bags zipped and food hidden from macaques on the lower stairs. Knee and shoulder cover required on temple grounds; light jacket helps in the pre-dawn breeze.",
        tags: ["1,237 steps", "Sneakers", "Knee/shoulder cover"],
        mapQuery: "Tiger Cave Temple, Krabi",
        toNext: { mode: "road", label: "Scooter · ~1 hr" },
        leg: "Scooter · ~1 hour south-east to Emerald Pool",
      },
      {
        place: "emerald_pool",
        short: "Emerald Pool",
        anchor: "n",
        time: "Late morning",
        name: "Emerald Pool (Sa Morakot)",
        brief: "Cool off with a swim in the mineral pool; Blue Pool add-on if open.",
        detail:
          "Entry is 400 THB/person. Walk the forest trail up to the Blue Pool if it's open on the day.",
        tags: ["400 THB/person", "Blue Pool if open"],
        mapQuery: "Emerald Pool, Krabi",
        toNext: { mode: "road", label: "15–20 min (opt.)" },
        leg: "Scooter · ~15–20 min to Khlong Thom Hot Springs (if time allows)",
      },
      {
        place: "hot_springs",
        short: "Hot Springs",
        anchor: "s",
        kind: "optional",
        time: "Optional afternoon",
        status: "optional",
        statusLabel: "If time allows",
        name: "Khlong Thom Hot Spring Waterfall",
        brief: "Natural thermal cascades, ~15–20 min from Emerald Pool (200 THB/person).",
        detail:
          "Only add if you're ahead of schedule so you're back in Ao Nang with time to freshen up before the ~16:30 departure for Khaothong Hill.",
        tags: ["200 THB/person", "Optional"],
        mapQuery: "Khlong Thom Hot Spring Waterfall, Krabi",
        toNext: { mode: "road" },
        leg: "Scooter · optional stop in Krabi Town on the way back to Ao Nang",
      },
      {
        place: "krabi_town",
        short: "Krabi Town",
        anchor: "e",
        kind: "optional",
        time: "Optional on way back",
        status: "optional",
        statusLabel: "Optional",
        name: "Krabi Town (Optional Stop)",
        brief: "Quick coffee or food break on the scooter return toward Ao Nang.",
        detail:
          "Skip if running close to 16:30 so you don't miss golden hour at Khaothong Hill.",
        tags: ["Optional break"],
        mapQuery: "Krabi Town, Krabi",
        toNext: { mode: "road", label: "Leave Ao Nang ~16:30" },
        leg: "Return to Ao Nang, then leave ~16:30 · ~25 min north-west to Khaothong Hill",
      },
      {
        place: "khaothong_hill",
        short: "Khaothong Hill",
        anchor: "e",
        time: "Sunset (till 20:00)",
        name: "Khaothong Hill at Sunset",
        brief: "Panoramic Andaman bay sunset viewpoint; leave Ao Nang ~16:30 (open till 20:00).",
        detail:
          "Park at the base and take the hillside songthaew shuttle — 60 THB/person, with 30 THB redeemable toward drinks or food at the café. Open until 20:00, then ride back to Ao Nang and pack for Wednesday's flight.",
        tags: ["Leave ~16:30", "Shuttle 60 THB (30 redeemable)", "Open till 20:00"],
        mapQuery: "Khaothong Hill, Krabi",
        leg: "Scooter · ~25 min back to Ao Nang · pack & early night",
      },
    ],
  },
  {
    id: "wed23",
    chapter: "bangkok",
    date: "Wed 23",
    theme: "→ Bangkok",
    kicker: "Wednesday · Dec 23 · Krabi → Bangkok",
    title: "Fly to Bangkok & Chinatown night",
    summary:
      "Morning flight TG242 from Krabi to Bangkok, Conrad check-in at 15:00, optional Golden Mount, then Yaowarat street food and Chinatown bars.",
    map: "bangkok",
    color: "#2b4570",
    soft: "rgba(43, 69, 112, 0.1)",
    border: "rgba(43, 69, 112, 0.28)",
    callout:
      "Wednesday closure reminder: Opium Bar is closed on Wednesdays — stick to Tax Bar and Teens of Thailand.",
    stops: [
      {
        place: "kbv_origin",
        short: "Krabi Airport",
        anchor: "w",
        time: "06:45–09:35",
        status: "booked",
        statusLabel: "Booked · TG242",
        name: "Leave Ao Nang → Krabi Airport (KBV)",
        brief: "Leave Ao Nang ~06:45–07:00 for Thai Airways TG242 (09:35–11:00).",
        detail:
          "Return scooter / check out of the Ao Nang Airbnb and allow ~45 min to reach Krabi Airport with comfortable buffer before the 09:35 departure.",
        tags: ["Thai TG242", "09:35–11:00"],
        mapQuery: "Krabi International Airport",
        toNext: { mode: "air", label: "TG242 · 1h 25m" },
        leg: "Flight TG242 · 09:35 Krabi → 11:00 Bangkok",
      },
      {
        place: "bkk",
        short: "Suvarnabhumi",
        anchor: "n",
        time: "Land 11:00",
        status: "booked",
        statusLabel: "Booked",
        name: "Suvarnabhumi Airport (BKK)",
        brief: "Land 11:00 and transfer into Wireless Road / Ploenchit.",
        detail:
          "Taxi, Grab, or Airport Rail Link + BTS depending on luggage and midday traffic.",
        tags: ["Transfer to Ploenchit"],
        mapQuery: "Suvarnabhumi Airport, Bangkok",
        toNext: { mode: "air", label: "Taxi · ~45 min" },
        leg: "Taxi / Grab · ~40–55 min to Conrad Bangkok",
      },
      {
        place: "conrad",
        short: "Conrad",
        anchor: "n",
        kind: "home",
        time: "Check-in 15:00",
        status: "booked",
        statusLabel: "Booked · Dec 23–25",
        name: "Conrad Bangkok",
        brief: "Bangkok base for Dec 23–25. Standard check-in 15:00 (drop bags if early).",
        detail:
          "Located in All Seasons Place on Wireless Road, with easy access to Ploenchit BTS and Silom/Siam.",
        tags: ["Wireless Rd", "Check-in 15:00"],
        mapQuery: "Conrad Bangkok, Wireless Road",
        toNext: { mode: "road" },
        leg: "Grab / taxi · ~20–25 min west to Old City (optional)",
      },
      {
        place: "golden_mount",
        short: "Golden Mount",
        anchor: "n",
        kind: "optional",
        time: "Optional afternoon",
        status: "optional",
        statusLabel: "If energy allows",
        name: "Golden Mount & Loha Prasat",
        brief: "Hilltop chedi and metal-spire monastery before Yaowarat if energy allows.",
        detail:
          "Both sit just a few minutes apart on the edge of the Old City — great late-afternoon warm-up before heading down into Chinatown.",
        tags: ["Wat Saket", "Wat Ratchanatdaram"],
        mapQuery: "Wat Saket Golden Mount, Bangkok",
        subs: [
          {
            name: "Golden Mount (Wat Saket)",
            note: "360° views over Old Bangkok after an easy spiral climb.",
            mapQuery: "Wat Saket Golden Mount, Bangkok",
          },
          {
            name: "Loha Prasat (Wat Ratchanatdaram)",
            note: "Multi-tiered metal castle right across Ratchadamnoen Klang.",
            mapQuery: "Loha Prasat, Bangkok",
          },
        ],
        toNext: { mode: "road" },
        leg: "Grab / tuk-tuk · ~10–15 min south to Yaowarat",
      },
      {
        place: "yaowarat",
        short: "Yaowarat & Bars",
        anchor: "s",
        time: "Evening",
        name: "Yaowarat Street Food & Chinatown Bars",
        brief: "Cash street food along Yaowarat Road, then Tax Bar / Teens of Thailand.",
        detail:
          "Bring small THB bills for street stalls. After eating, walk over to Soi Nana in Chinatown for cocktails — note Opium is closed Wednesdays.",
        tags: ["Cash for stalls", "Opium closed Wed"],
        mapQuery: "Yaowarat Road, Bangkok",
        subs: [
          {
            name: "Yaowarat Road Street Food",
            note: "Neon-lit food strip — seafood, peppery kuay jab, toasted buns, mango sticky rice. Cash.",
            mapQuery: "Yaowarat Road, Bangkok",
          },
          {
            name: "Tax Bar",
            note: "Vinegar-forward craft cocktails on Maitri Chit Rd.",
            mapQuery: "Tax Bar Bangkok",
          },
          {
            name: "Teens of Thailand",
            note: "Tiny gin-focused pioneer on Soi Nana, Chinatown.",
            mapQuery: "Teens of Thailand Bangkok",
          },
        ],
      },
    ],
  },
  {
    id: "thu24",
    chapter: "bangkok",
    date: "Thu 24",
    theme: "Bangkok Shopping",
    kicker: "Thursday · Dec 24 · Bangkok",
    title: "Shopping corridor, sunset rooftop & speakeasy",
    summary:
      "Morning Platinum/Pratunam → CentralWorld → Siam → MBK with a BACC aircon break, OneSiam Skywalk at dusk, Moon Bar by 17:00, and Don't Open the Fridge late.",
    map: "bangkok",
    color: "#9a6412",
    soft: "rgba(154, 100, 18, 0.11)",
    border: "rgba(154, 100, 18, 0.3)",
    tide: "Sunset at 17:56 — arrive at Moon Bar (Banyan Tree) by 17:00 to lock in a good spot.",
    stops: [
      {
        place: "conrad",
        short: "Conrad",
        anchor: "e",
        kind: "home",
        time: "Morning",
        name: "Start from Conrad Bangkok",
        brief: "Head north-west to Pratunam to kick off the shopping circuit.",
        detail:
          "Starting at Platinum in the morning beats the heaviest afternoon crowds and heat.",
        tags: ["BTS / Grab"],
        mapQuery: "Conrad Bangkok, Wireless Road",
        toNext: { mode: "road" },
        leg: "Grab / BTS to Chit Lom + walk · ~15 min to Platinum",
      },
      {
        place: "pratunam",
        short: "Platinum",
        anchor: "n",
        time: "Morning",
        name: "Platinum Fashion Mall & Pratunam",
        brief: "Wholesale-style fashion mall and surrounding Pratunam lanes.",
        detail:
          "Best tackled early with cash handy for multi-piece stall discounts.",
        tags: ["Morning start", "Cash helps"],
        mapQuery: "The Platinum Fashion Mall, Bangkok",
        toNext: { mode: "road" },
        leg: "Skywalk · ~8 min south to CentralWorld & Siam",
      },
      {
        place: "siam_corridor",
        short: "Siam · MBK · BACC",
        anchor: "w",
        time: "Midday–Afternoon",
        name: "CentralWorld → Siam → MBK (+ BACC)",
        brief: "Linked mega-malls along Rama I; duck into BACC for an aircon art break.",
        detail:
          "Everything connects via elevated walkways so you stay out of traffic and sun.",
        tags: ["Aircon loop", "BACC break"],
        mapQuery: "CentralWorld, Bangkok",
        subs: [
          {
            name: "CentralWorld",
            note: "Flagship mall between Pratunam and Siam — good lunch & coffee options.",
            mapQuery: "CentralWorld, Bangkok",
          },
          {
            name: "Siam Paragon / Siam Center / MBK",
            note: "From luxury & Thai designers to MBK's multi-floor bazaar.",
            mapQuery: "MBK Center, Bangkok",
          },
          {
            name: "BACC (Bangkok Art & Culture Centre)",
            note: "Spiral gallery across from MBK — free, quiet aircon break.",
            mapQuery: "Bangkok Art and Culture Centre",
          },
        ],
        toNext: { mode: "road" },
        leg: "Walk · right outside Siam / MBK junction",
      },
      {
        place: "skywalk",
        short: "OneSiam Skywalk",
        anchor: "w",
        time: "Late afternoon / Dusk",
        name: "OneSiam Skywalk",
        brief: "Elevated city views over the Siam intersection before heading to Sathorn.",
        detail:
          "Leave enough buffer to reach Banyan Tree on South Sathorn Rd before 17:00.",
        tags: ["City views"],
        mapQuery: "OneSiam Skywalk, Bangkok",
        toNext: { mode: "road", label: "BTS / Grab · ~20 min" },
        leg: "BTS / Grab · ~20–25 min south to Banyan Tree Sathorn",
      },
      {
        place: "moon_bar",
        short: "Moon Bar",
        anchor: "s",
        time: "By 17:00 (17:56 sunset)",
        name: "Moon Bar (Banyan Tree)",
        brief: "Open-air 61st-floor rooftop bar — arrive by 17:00 for the 17:56 sunset.",
        detail:
          "Smart-casual dress code applies (no flip-flops or sleeveless tanks). Worth getting up early for unobstructed skyline views.",
        tags: ["Arrive 17:00", "Sunset 17:56", "Smart casual"],
        mapQuery: "Vertigo and Moon Bar, Banyan Tree Bangkok",
        toNext: { mode: "road" },
        leg: "Grab / taxi · ~10–15 min to Don't Open the Fridge",
      },
      {
        place: "fridge_bar",
        short: "Speakeasy",
        anchor: "e",
        time: "Late evening",
        name: "Don't Open the Fridge",
        brief: "Late-night speakeasy; cocktails around 200–400 THB.",
        detail:
          "Fun, unpretentious cap to the last night in Bangkok before Christmas Day flights home.",
        tags: ["200–400 THB cocktails", "Speakeasy"],
        mapQuery: "Don't Open the Fridge Bangkok",
      },
    ],
  },
  {
    id: "fri25",
    chapter: "bangkok",
    date: "Fri 25",
    theme: "Fly Home",
    kicker: "Friday · Dec 25 · Bangkok → Taipei → Seattle",
    title: "Departure day via Taipei",
    summary:
      "Leave Conrad Bangkok between 10:15 and 11:00 for Starlux JX742 to Taipei, connecting airside onto JX32 to land in Seattle at 15:05 PST.",
    map: "bangkok",
    color: "#6b3859",
    soft: "rgba(107, 56, 89, 0.1)",
    border: "rgba(107, 56, 89, 0.28)",
    callout:
      "Taipei transit is airside (no Taiwan visa needed). Make sure your H1B stamp is valid for Dec 25 U.S. reentry.",
    stops: [
      {
        place: "conrad",
        short: "Conrad",
        anchor: "w",
        kind: "home",
        time: "Leave 10:15–11:00",
        status: "booked",
        statusLabel: "Checkout",
        name: "Depart Conrad Bangkok",
        brief: "Check out and head to Suvarnabhumi with comfortable international buffer.",
        detail:
          "Leave 10:15–11:00 for the 13:45 Starlux departure so check-in, VAT refund (if any), and security stay stress-free.",
        tags: ["10:15–11:00 departure"],
        mapQuery: "Conrad Bangkok, Wireless Road",
        toNext: { mode: "air", label: "Taxi · ~45 min" },
        leg: "Taxi / Grab · ~40–55 min to Suvarnabhumi Airport (BKK)",
      },
      {
        place: "bkk",
        short: "Suvarnabhumi",
        anchor: "n",
        time: "Depart 13:45",
        status: "booked",
        statusLabel: "Booked · JX742 + JX32",
        name: "Suvarnabhumi Airport (BKK) → Home",
        brief: "Starlux JX742 (13:45 → 18:25 Taipei), then JX32 (20:30 → 15:05 PST Seattle).",
        detail:
          "2h 05m airside layover in Taipei — no Taiwan visa required. Keep passport and valid H1B visa stamp ready for Seattle reentry.",
        tags: ["Starlux JX742 + JX32", "Airside Taipei", "H1B reentry"],
        mapQuery: "Suvarnabhumi Airport, Bangkok",
        subs: [
          {
            name: "Leg 1 · Starlux JX742",
            note: "Bangkok (BKK) 13:45 → Taipei (TPE) 18:25.",
          },
          {
            name: "Leg 2 · Starlux JX32",
            note: "Taipei (TPE) 20:30 → Seattle (SEA) 15:05 PST (same calendar day).",
          },
        ],
      },
    ],
  },
];

const TAB_ICONS = {
  fri18: '<path d="M2 13h6l2.5-6h2L11 13h7l2-2h1.5L20 13.5l1.5 2.5H20l-2-2h-7l1.5 6h-2L8 14H2v-1Z" fill="currentColor"/>',
  sat19: '<path d="M3 16c2.5-2.5 5.5-2.5 8 0s5.5 2.5 8 0M3 11c2.5-2.5 5.5-2.5 8 0s5.5 2.5 8 0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
  sun20: '<circle cx="12" cy="12" r="4" fill="currentColor"/><path d="M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21M5.6 5.6l1.8 1.8M16.6 16.6l1.8 1.8M18.4 5.6l-1.8 1.8M7.4 16.6l-1.8 1.8" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
  mon21: '<path d="M4 17h16M6 17c1-4 3-7 6-7s5 3 6 7M12 10V5m0 0c-2-1-4 0-5 2m5-2c2-1 4 0 5 2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
  tue22: '<path d="M4 19h16M6 19l6-13 6 13M9.5 14h5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
  wed23: '<path d="M4 19h16M6 19V9l4-3v13M14 19V5l4 3v11" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
  thu24: '<path d="M7 4h10l-3 7v8M9 19h6M8 8h8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
  fri25: '<path d="M2 13h6l2.5-6h2L11 13h7l2-2h1.5L20 13.5l1.5 2.5H20l-2-2h-7l1.5 6h-2L8 14H2v-1Z" fill="currentColor"/>',
};

function makeTabIcon(dayId) {
  const svg = document.createElementNS(svgNS, "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("class", "tab-icon");
  svg.setAttribute("aria-hidden", "true");
  svg.innerHTML = TAB_ICONS[dayId] || TAB_ICONS.sun20;
  return svg;
}

const initialHash = window.location.hash.replace("#", "");
const state = {
  dayId: DAYS.some((d) => d.id === initialHash) ? initialHash : "fri18",
  stopIndex: 0,
  openStops: new Set([0]),
  animateDay: true,
};

let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("is-visible"), 1900);
}

function updateCountdown() {
  const el = document.getElementById("countdown-pill");
  if (!el) return;
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const start = new Date(2026, 11, 18);
  const end = new Date(2026, 11, 25);
  const diff = Math.round((start - today) / 86400000);
  if (diff > 1) el.textContent = `${diff} days to takeoff · Dec 18–25`;
  else if (diff === 1) el.textContent = "Tomorrow · Dec 18–25";
  else if (today <= end) {
    const dayNum = Math.round((today - start) / 86400000) + 1;
    el.textContent = `Day ${dayNum} of 8 in Thailand`;
  } else {
    el.textContent = "Dec 18–25, 2026 · Completed";
  }
}

function initChecklist() {
  const list = document.getElementById("booking-checklist");
  const badge = document.getElementById("checklist-progress");
  if (!list || !badge) return;

  const key = "thailand-2026-checklist-v1";
  let saved = {};
  try {
    saved = JSON.parse(localStorage.getItem(key) || "{}");
  } catch {
    saved = {};
  }

  const items = Array.from(list.querySelectorAll("li[data-check-id]"));
  const syncBadge = () => {
    const done = items.filter((li) => li.querySelector("input").checked).length;
    badge.textContent = `${done} / ${items.length} locked in`;
    badge.className = done === items.length ? "pill pill-booked" : "pill pill-todo";
  };

  items.forEach((li) => {
    const id = li.dataset.checkId;
    const input = li.querySelector("input");
    input.checked = Boolean(saved[id]);
    input.addEventListener("change", () => {
      saved[id] = input.checked;
      try {
        localStorage.setItem(key, JSON.stringify(saved));
      } catch {
        // Ignore storage errors in private browsing
      }
      syncBadge();
      if (input.checked) showToast("Marked locked in");
    });
  });

  syncBadge();
}

function currentDay() {
  return DAYS.find((d) => d.id === state.dayId) || DAYS[0];
}

function gmapsHref(query) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

function chevronSvg() {
  const svg = document.createElementNS(svgNS, "svg");
  svg.setAttribute("viewBox", "0 0 16 16");
  svg.setAttribute("width", "14");
  svg.setAttribute("height", "14");
  svg.setAttribute("aria-hidden", "true");
  svg.innerHTML =
    '<path d="M3.5 6 L8 10.5 L12.5 6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>';
  return svg;
}

function pillClass(status) {
  if (status === "booked") return "pill pill-booked";
  if (status === "todo") return "pill pill-todo";
  if (status === "warn") return "pill pill-warn";
  return "pill pill-optional";
}

function renderTabs() {
  const host = document.getElementById("day-tabs");
  const krabiGroup = document.createElement("div");
  krabiGroup.className = "chapter-group";
  const krabiLabel = document.createElement("span");
  krabiLabel.className = "chapter-label";
  const krabiDot = document.createElement("i");
  krabiDot.className = "chapter-dot krabi";
  krabiLabel.append(krabiDot, "Krabi");
  krabiGroup.append(krabiLabel);

  const bkkGroup = document.createElement("div");
  bkkGroup.className = "chapter-group";
  const bkkLabel = document.createElement("span");
  bkkLabel.className = "chapter-label";
  const bkkDot = document.createElement("i");
  bkkDot.className = "chapter-dot bangkok";
  bkkLabel.append(bkkDot, "Bangkok");
  bkkGroup.append(bkkLabel);

  DAYS.forEach((day) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "day-tab";
    btn.setAttribute("role", "tab");
    btn.dataset.day = day.id;
    btn.setAttribute("aria-selected", day.id === state.dayId ? "true" : "false");

    const top = document.createElement("span");
    top.className = "tab-top";
    const date = document.createElement("span");
    date.className = "tab-date";
    date.textContent = day.date;
    top.append(date, makeTabIcon(day.id));

    const theme = document.createElement("span");
    theme.className = "tab-theme";
    theme.textContent = day.theme;

    btn.append(top, theme);
    if (day.chapter === "krabi") krabiGroup.append(btn);
    else bkkGroup.append(btn);
  });

  const divider = document.createElement("span");
  divider.className = "chapter-divider";
  divider.setAttribute("aria-hidden", "true");

  host.replaceChildren(krabiGroup, divider, bkkGroup);
}

function segmentPath(a, b, bendSign) {
  const mx = (a.x + b.x) / 2;
  const my = (a.y + b.y) / 2;
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len = Math.hypot(dx, dy) || 1;
  const bend = len < 90 ? 0 : Math.min(18, len * 0.08);
  const cpx = mx + (-dy / len) * bend * bendSign;
  const cpy = my + (dx / len) * bend * bendSign;
  return { d: `M ${a.x} ${a.y} Q ${cpx} ${cpy} ${b.x} ${b.y}`, mid: { x: (a.x + 2 * cpx + b.x) / 4, y: (a.y + 2 * cpy + b.y) / 4 } };
}

function renderMap(day) {
  const root = document.documentElement;
  root.style.setProperty("--day", day.color);
  root.style.setProperty("--day-soft", day.soft);
  root.style.setProperty("--day-border", day.border);

  const mapSpec = MAPS[day.map];
  document.getElementById("map-kicker").textContent = day.kicker;
  document.getElementById("map-title").textContent = day.title;
  document.getElementById("map-region").textContent = mapSpec.label;
  document.getElementById("map-count").textContent = `${day.stops.length} ${day.stops.length === 1 ? "stop" : "stops"}`;

  const tideStrip = document.getElementById("tide-strip");
  if (day.tide) {
    tideStrip.hidden = false;
    tideStrip.innerHTML = "";
    const tag = document.createElement("strong");
    tag.textContent = day.map === "krabi" ? "Tide & timing" : "Timing";
    const text = document.createElement("span");
    text.textContent = day.tide;
    tideStrip.append(tag, text);
  } else {
    tideStrip.hidden = true;
    tideStrip.textContent = "";
  }

  document.getElementById("map-viewport").style.background = mapSpec.waterBg;
  document.getElementById("base-layer").innerHTML = mapSpec.svg;

  const ghostLayer = document.getElementById("ghost-layer");
  ghostLayer.replaceChildren(
    ...mapSpec.ghosts.map((g) => {
      const el = document.createElement("span");
      el.className = `ghost-label${g.water ? " water" : ""}`;
      el.style.left = `${g.x}%`;
      el.style.top = `${g.y}%`;
      el.textContent = g.text;
      if (g.thai) {
        const th = document.createElement("small");
        th.textContent = g.thai;
        el.append(th);
      }
      return el;
    })
  );

  const routeLayer = document.getElementById("route-layer");
  routeLayer.replaceChildren();
  const pinNodes = [];

  const points = day.stops.map((stop) => ({
    ...PLACES[stop.place],
    toNext: stop.toNext || null,
  }));
  if (day.returns && PLACES[day.returns]) {
    points.push({ ...PLACES[day.returns], toNext: null, isReturn: true });
  }

  for (let i = 0; i < points.length - 1; i += 1) {
    const a = points[i];
    const b = points[i + 1];
    const link = a.toNext || { mode: b.isReturn ? "road" : "road" };
    const { d, mid } = segmentPath(a, b, i % 2 === 0 ? 1 : -1);

    const casing = document.createElementNS(svgNS, "path");
    casing.setAttribute("d", d);
    casing.setAttribute("fill", "none");
    casing.setAttribute("stroke", "#ffffff");
    casing.setAttribute("stroke-width", "6");
    casing.setAttribute("stroke-linecap", "round");
    casing.setAttribute("opacity", "0.75");
    if (link.mode === "air") casing.setAttribute("stroke-dasharray", "8 7");
    if (link.mode === "sea") casing.setAttribute("stroke-dasharray", "2 7");
    routeLayer.append(casing);

    const path = document.createElementNS(svgNS, "path");
    path.setAttribute("d", d);
    path.setAttribute("fill", "none");
    path.setAttribute("stroke", day.color);
    path.setAttribute("stroke-width", "2.8");
    path.setAttribute("stroke-linecap", "round");
    path.setAttribute("opacity", b.isReturn ? "0.6" : "0.95");
    if (link.mode === "air") path.setAttribute("stroke-dasharray", "8 7");
    else if (link.mode === "sea") path.setAttribute("stroke-dasharray", "2 7");
    routeLayer.append(path);

    if (state.animateDay && link.mode === "road") {
      const length = Math.ceil(path.getTotalLength());
      path.style.setProperty("--len", String(length));
      path.style.animationDelay = `${i * 75}ms`;
      path.classList.add("route-draw");
    }

    if (link.label) {
      const badge = document.createElement("span");
      badge.className = "route-badge";
      badge.style.left = `${(mid.x / W) * 100}%`;
      badge.style.top = `${(mid.y / H) * 100}%`;
      badge.textContent = link.label;
      pinNodes.push(badge);
    }
  }

  day.stops.forEach((stop, index) => {
    const pos = PLACES[stop.place];
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `pin anchor-${stop.anchor || "n"}${stop.kind === "home" ? " is-home" : ""}${stop.kind === "optional" ? " is-optional" : ""}`;
    btn.style.left = `${(pos.x / W) * 100}%`;
    btn.style.top = `${(pos.y / H) * 100}%`;
    btn.dataset.stop = String(index);
    btn.setAttribute("aria-label", `Stop ${index + 1}: ${stop.name}`);
    if (index === state.stopIndex) btn.setAttribute("aria-current", "true");

    const dot = document.createElement("span");
    dot.className = "pin-dot";
    dot.textContent = String(index + 1);

    const tag = document.createElement("span");
    tag.className = "pin-tag";
    tag.textContent = stop.short;

    btn.append(dot, tag);
    pinNodes.push(btn);
  });

  document.getElementById("pin-layer").replaceChildren(...pinNodes);
}

function renderPanel(day) {
  const panel = document.getElementById("itinerary");

  const head = document.createElement("div");
  head.className = "panel-head";
  const headText = document.createElement("div");
  const eyebrow = document.createElement("p");
  eyebrow.className = "eyebrow";
  eyebrow.textContent = day.kicker;
  const heading = document.createElement("h2");
  heading.textContent = "Day plan";
  headText.append(eyebrow, heading);
  head.append(headText);

  const summary = document.createElement("p");
  summary.className = "panel-summary";
  summary.textContent = day.summary;

  const tools = document.createElement("div");
  tools.className = "panel-tools";
  const hint = document.createElement("p");
  hint.className = "panel-hint";
  hint.textContent = "Hover or click any stop to sync with the map.";
  const toggleBtn = document.createElement("button");
  toggleBtn.type = "button";
  toggleBtn.className = "btn-ghost";
  toggleBtn.dataset.expand = "all";
  const allOpen = day.stops.every((_, idx) => state.openStops.has(idx));
  toggleBtn.textContent = allOpen ? "Collapse all" : "Expand all";
  tools.append(hint, toggleBtn);

  const list = document.createElement("ol");
  list.className = `timeline${state.animateDay ? " is-entering" : ""}`;

  day.stops.forEach((stop, index) => {
    const isOpen = state.openStops.has(index);
    const isCurrent = index === state.stopIndex;

    const li = document.createElement("li");
    li.className = `stop-card${isOpen ? " is-open" : ""}${isCurrent ? " is-current" : ""}`;
    li.dataset.hoverStop = String(index);
    if (state.animateDay) li.style.animationDelay = `${index * 45}ms`;

    const trigger = document.createElement("button");
    trigger.type = "button";
    trigger.className = "stop-trigger";
    trigger.dataset.stop = String(index);
    trigger.setAttribute("aria-expanded", isOpen ? "true" : "false");

    const num = document.createElement("span");
    num.className = "stop-index";
    num.textContent = String(index + 1);

    const copy = document.createElement("span");
    const metaRow = document.createElement("span");
    metaRow.className = "stop-meta-row";
    const time = document.createElement("span");
    time.className = "stop-time";
    time.textContent = stop.time;
    metaRow.append(time);

    if (stop.statusLabel) {
      const badge = document.createElement("span");
      badge.className = pillClass(stop.status);
      badge.textContent = stop.statusLabel;
      metaRow.append(badge);
    }

    const title = document.createElement("span");
    title.className = "stop-title";
    title.textContent = stop.name;

    const brief = document.createElement("span");
    brief.className = "stop-brief";
    brief.textContent = stop.brief;

    copy.append(metaRow, title, brief);

    const chev = document.createElement("span");
    chev.className = "stop-chev";
    chev.append(chevronSvg());

    trigger.append(num, copy, chev);
    li.append(trigger);

    if (isOpen) {
      const body = document.createElement("div");
      body.className = "stop-body";

      if (stop.detail) {
        const detail = document.createElement("p");
        detail.className = "stop-detail-copy";
        detail.textContent = stop.detail;
        body.append(detail);
      }

      if (stop.tags && stop.tags.length) {
        const tags = document.createElement("div");
        tags.className = "stop-tags";
        stop.tags.forEach((t) => {
          const span = document.createElement("span");
          span.textContent = t;
          tags.append(span);
        });
        body.append(tags);
      }

      if (stop.subs && stop.subs.length) {
        const subList = document.createElement("ul");
        subList.className = "sub-list";
        stop.subs.forEach((sub) => {
          const subLi = document.createElement("li");
          const sName = document.createElement("strong");
          sName.textContent = sub.name;
          const sNote = document.createElement("p");
          sNote.textContent = sub.note;
          subLi.append(sName, sNote);
          if (sub.url || sub.mapQuery) {
            const subLinks = document.createElement("div");
            subLinks.className = "map-link-row";
            if (sub.url) {
              const siteLink = document.createElement("a");
              siteLink.className = "map-link";
              siteLink.href = sub.url;
              siteLink.target = "_blank";
              siteLink.rel = "noreferrer";
              siteLink.textContent = sub.urlLabel || "Website ↗";
              subLinks.append(siteLink);
            }
            if (sub.mapQuery) {
              const link = document.createElement("a");
              link.className = "map-link";
              link.href = gmapsHref(sub.mapQuery);
              link.target = "_blank";
              link.rel = "noreferrer";
              link.textContent = "Google Maps ↗";
              subLinks.append(link);
            }
            subLi.append(subLinks);
          }
          subList.append(subLi);
        });
        body.append(subList);
      }

      if (stop.url || stop.mapQuery) {
        const linkRow = document.createElement("div");
        linkRow.className = "map-link-row";
        if (stop.url) {
          const siteLink = document.createElement("a");
          siteLink.className = "map-link";
          siteLink.href = stop.url;
          siteLink.target = "_blank";
          siteLink.rel = "noreferrer";
          siteLink.textContent = stop.urlLabel || "Book / Website ↗";
          linkRow.append(siteLink);
        }
        if (stop.mapQuery) {
          const link = document.createElement("a");
          link.className = "map-link";
          link.href = gmapsHref(stop.mapQuery);
          link.target = "_blank";
          link.rel = "noreferrer";
          link.textContent = "Open in Google Maps ↗";
          linkRow.append(link);
        }
        body.append(linkRow);
      }

      li.append(body);
    }

    list.append(li);

    if (stop.leg) {
      const legLi = document.createElement("li");
      legLi.className = "leg-item";
      const arrow = document.createElement("span");
      arrow.className = "leg-line";
      arrow.setAttribute("aria-hidden", "true");
      arrow.textContent = "↓";
      const text = document.createElement("span");
      text.className = "leg-text";
      const sep = stop.leg.indexOf(" · ");
      if (sep > 0) {
        const mode = document.createElement("strong");
        mode.textContent = stop.leg.slice(0, sep);
        text.append(mode, stop.leg.slice(sep));
      } else {
        text.textContent = stop.leg;
      }
      legLi.append(arrow, text);
      list.append(legLi);
    }
  });

  const pieces = [head, summary, tools, list];
  if (day.callout) {
    const note = document.createElement("p");
    note.className = "day-callout";
    note.textContent = day.callout;
    pieces.push(note);
  }

  const dayIdx = DAYS.findIndex((d) => d.id === day.id);
  const stepper = document.createElement("div");
  stepper.className = "day-stepper";
  if (dayIdx > 0) {
    const prev = DAYS[dayIdx - 1];
    const prevBtn = document.createElement("button");
    prevBtn.type = "button";
    prevBtn.className = "step-btn prev";
    prevBtn.dataset.stepDay = prev.id;
    prevBtn.textContent = `← ${prev.date} · ${prev.theme}`;
    stepper.append(prevBtn);
  }
  if (dayIdx < DAYS.length - 1) {
    const next = DAYS[dayIdx + 1];
    const nextBtn = document.createElement("button");
    nextBtn.type = "button";
    nextBtn.className = "step-btn next";
    nextBtn.dataset.stepDay = next.id;
    nextBtn.textContent = `${next.date} · ${next.theme} →`;
    stepper.append(nextBtn);
  }
  pieces.push(stepper);

  panel.replaceChildren(...pieces);
}

function render() {
  const day = currentDay();
  renderTabs();
  renderMap(day);
  renderPanel(day);
  state.animateDay = false;
}

function selectDay(dayId, scrollTop) {
  if (!DAYS.some((d) => d.id === dayId) || dayId === state.dayId) return;
  state.dayId = dayId;
  state.stopIndex = 0;
  state.openStops = new Set([0]);
  state.animateDay = true;
  if (history.replaceState) {
    history.replaceState(null, "", `#${dayId}`);
  }
  render();
  const activeTab = document.querySelector(`.day-tab[data-day="${dayId}"]`);
  if (activeTab) {
    activeTab.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  }
  if (scrollTop) {
    const rail = document.querySelector(".day-rail-wrap");
    if (rail) rail.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function toggleStop(index) {
  const day = currentDay();
  if (index < 0 || index >= day.stops.length) return;
  state.stopIndex = index;
  if (state.openStops.has(index)) state.openStops.delete(index);
  else state.openStops.add(index);
  render();
}

function focusStopFromPin(index) {
  const day = currentDay();
  if (index < 0 || index >= day.stops.length) return;
  state.stopIndex = index;
  state.openStops.add(index);
  render();
  const card = document.querySelector(".stop-card.is-current");
  if (card) {
    const rect = card.getBoundingClientRect();
    if (rect.top < 84 || rect.bottom > window.innerHeight - 16) {
      card.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }
}

function toggleAll() {
  const day = currentDay();
  const allOpen = day.stops.every((_, idx) => state.openStops.has(idx));
  state.openStops = allOpen ? new Set() : new Set(day.stops.map((_, idx) => idx));
  render();
}

function setHoveredPin(stopIndex) {
  document.querySelectorAll("#pin-layer .pin.is-hovered").forEach((el) => {
    el.classList.remove("is-hovered");
  });
  if (stopIndex === null) return;
  const pin = document.querySelector(`#pin-layer .pin[data-stop="${stopIndex}"]`);
  if (pin) pin.classList.add("is-hovered");
}

document.getElementById("day-tabs").addEventListener("click", (event) => {
  const tab = event.target.closest("[data-day]");
  if (tab) selectDay(tab.dataset.day);
});

document.getElementById("day-tabs").addEventListener("keydown", (event) => {
  const ids = DAYS.map((d) => d.id);
  const idx = ids.indexOf(state.dayId);
  if (event.key === "ArrowRight") {
    event.preventDefault();
    selectDay(ids[(idx + 1) % ids.length]);
  }
  if (event.key === "ArrowLeft") {
    event.preventDefault();
    selectDay(ids[(idx - 1 + ids.length) % ids.length]);
  }
});

document.getElementById("pin-layer").addEventListener("click", (event) => {
  const pin = event.target.closest("[data-stop]");
  if (pin) focusStopFromPin(Number(pin.dataset.stop));
});

const itineraryEl = document.getElementById("itinerary");
itineraryEl.addEventListener("click", (event) => {
  if (event.target.closest("a")) return;
  if (event.target.closest("[data-expand]")) {
    toggleAll();
    return;
  }
  const stepBtn = event.target.closest("[data-step-day]");
  if (stepBtn) {
    selectDay(stepBtn.dataset.stepDay, true);
    return;
  }
  const trigger = event.target.closest("[data-stop]");
  if (trigger) toggleStop(Number(trigger.dataset.stop));
});

itineraryEl.addEventListener("mouseover", (event) => {
  const card = event.target.closest("[data-hover-stop]");
  setHoveredPin(card ? card.dataset.hoverStop : null);
});

itineraryEl.addEventListener("mouseleave", () => {
  setHoveredPin(null);
});

document.querySelectorAll("[data-copy]").forEach((btn) => {
  btn.addEventListener("click", async () => {
    const value = btn.dataset.copy;
    try {
      await navigator.clipboard.writeText(value);
      showToast(`Copied ${value}`);
    } catch {
      showToast(value);
    }
  });
});

updateCountdown();
initChecklist();
render();
