const W = 720;
const H = 500;
const svgNS = "http://www.w3.org/2000/svg";

const MAPS = {
  krabi: {
    label: "Krabi Coast",
    waterBg: "#b9ebe8",
    svg: `
      <defs>
        <linearGradient id="andaman-sea" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#87dcdd" />
          <stop offset="100%" stop-color="#c9f1ef" />
        </linearGradient>
      </defs>
      <rect width="720" height="500" fill="url(#andaman-sea)" />
      <!-- Subtle depth contour -->
      <path d="M0 185 C115 215 190 305 225 415 L235 500 H0 Z" fill="#6bc9cc" opacity="0.28" />
      <!-- Mainland Krabi -->
      <path
        fill="#faf0d7"
        stroke="#dfcaa0"
        stroke-width="1.5"
        d="M232 0 H720 V500 H478 C462 456 472 418 446 392 C416 364 410 330 388 312 C360 292 332 292 296 286 C262 280 236 260 226 232 C216 204 202 186 198 154 C194 120 214 68 232 0 Z"
      />
      <!-- Soft inland greenery -->
      <path d="M474 136 L514 88 L554 136 Z" fill="#b4d5a7" opacity="0.65" />
      <ellipse cx="622" cy="372" rx="68" ry="52" fill="#cfe2be" opacity="0.55" />
      <!-- Railay Peninsula -->
      <path
        fill="#faf0d7"
        stroke="#dfcaa0"
        stroke-width="1.5"
        d="M332 322 C372 308 430 320 456 348 C474 368 462 406 434 428 C412 444 396 462 368 460 C340 458 334 432 326 408 C316 382 308 344 332 322 Z"
      />
      <!-- Hong Islands & Pakbia -->
      <path
        fill="#faf0d7"
        stroke="#dfcaa0"
        stroke-width="1.4"
        d="M84 128 C92 104 126 102 140 120 C152 136 140 162 118 164 C94 166 78 148 84 128 Z"
      />
      <circle cx="114" cy="136" r="11" fill="#63d1c2" opacity="0.7" />
      <ellipse cx="196" cy="84" rx="22" ry="12" fill="#faf0d7" stroke="#dfcaa0" stroke-width="1.4" />
    `,
    ghosts: [
      { x: 14, y: 84, text: "Andaman Sea", water: true },
      { x: 54, y: 95, text: "Railay", water: false },
    ],
  },
  bangkok: {
    label: "Bangkok",
    waterBg: "#f9edd7",
    svg: `
      <rect width="720" height="500" fill="#fbf2df" />
      <!-- Lumphini Park -->
      <rect x="408" y="294" width="54" height="36" rx="10" fill="#b8d9b0" opacity="0.8" />
      <!-- Chao Phraya River -->
      <path
        d="M166 0 C160 62 122 118 118 176 C114 228 150 268 168 312 C184 352 170 418 148 500"
        fill="none"
        stroke="#92d1d9"
        stroke-width="32"
        stroke-linecap="round"
      />
      <!-- Suvarnabhumi zone -->
      <rect x="606" y="226" width="76" height="72" rx="16" fill="#f3e2c2" stroke="#e0c89c" stroke-width="1.2" />
    `,
    ghosts: [
      { x: 14, y: 66, text: "Chao Phraya", water: true },
      { x: 89, y: 38, text: "Airport", water: false },
    ],
  },
};

const PLACES = {
  // Krabi — all coastal/inland stops positioned strictly on land
  kbv: { x: 586, y: 210 },
  airbnb: { x: 324, y: 224 },
  ao_thalane: { x: 204, y: 112 },
  klong_muang: { x: 184, y: 158 },
  khaothong_hill: { x: 248, y: 92 },
  aonang_pier: { x: 304, y: 276 },
  phranang: { x: 378, y: 442 },
  railay_walk: { x: 386, y: 386 },
  east_viewpoint: { x: 440, y: 362 },
  railay_west: { x: 336, y: 372 },
  krabi_town: { x: 514, y: 262 },
  massage: { x: 334, y: 266 },
  fire_show: { x: 276, y: 266 },
  landmark: { x: 248, y: 224 },
  hong_lagoon: { x: 114, y: 136 },
  pakbia: { x: 196, y: 84 },
  scooter: { x: 366, y: 246 },
  kodam: { x: 282, y: 260 },
  emerald_pool: { x: 636, y: 354 },
  wareerak: { x: 556, y: 436 },

  // Bangkok — all stops positioned accurately relative to Chao Phraya River
  kbv_origin: { x: 642, y: 428 },
  bkk: { x: 642, y: 262 },
  conrad: { x: 472, y: 246 },
  wat_pho: { x: 164, y: 186 },
  wat_arun: { x: 84, y: 196 },
  yaowarat: { x: 248, y: 294 },
  songwat: { x: 222, y: 344 },
  iconsiam: { x: 104, y: 396 },
  pratunam: { x: 382, y: 112 },
  centralworld: { x: 404, y: 168 },
  siam_center: { x: 326, y: 186 },
  siam_square: { x: 342, y: 236 },
  red_sky: { x: 438, y: 192 },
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
      "Land at Krabi at 12:20, check into the Ao Nang Airbnb after 14:00, pick up water gear, and walk to Ao Nang Landmark Night Market exploring food, clothes, and the beach along the way.",
    map: "krabi",
    color: "#0b8585",
    soft: "rgba(11, 133, 133, 0.11)",
    border: "rgba(11, 133, 133, 0.3)",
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
        brief: "Drop bags after 14:00 and pick up water gear before strolling toward the night market.",
        detail:
          "Grab grippy water sandals, a 10–20L waterproof dry bag, and a waterproof phone pouch ahead of Monday's Hong Islands boat day and Tuesday's Railay longtail, then wander along the beach road exploring food and clothing shops on the way.",
        tags: ["Water sandals", "10–20L dry bag", "Phone pouch"],
        mapQuery: "Ao Nang, Krabi",
        toNext: { mode: "road", label: "Walk & explore" },
        leg: "Walk · explore food, clothes & the beach on the way to Landmark Night Market",
      },
      {
        place: "landmark",
        short: "Night Market",
        anchor: "w",
        time: "Evening",
        name: "Ao Nang Landmark Night Market",
        brief: "Walk in for street food, clothing stalls, and a relaxed first evening by the beach.",
        detail:
          "Easy, low-effort first evening right along the beachfront strip — grab dinner and browse stalls before Saturday's north coast scooter & kayak day.",
        tags: ["Cash", "Street food", "Clothes & beach"],
        mapQuery: "Ao Nang Landmark Night Market",
      },
    ],
  },
  {
    id: "sat19",
    chapter: "krabi",
    date: "Sat 19",
    theme: "North Coast & Kayak",
    kicker: "Saturday · Dec 19 · Krabi North & Town",
    title: "North coast breakfast, beach chill, Ao Thalane kayak, sunset & Walking Street",
    summary:
      "Scooter delivery ~09:00, relaxed north coast drive for breakfast & beach chill at Klong Muang / Tup Kaek, self-guided mangrove & cave kayaking at Ao Thalane (~13:30–15:30 on rising tide), sunset at Khaothong Hill café, and Krabi Town Walking Street.",
    map: "krabi",
    color: "#0e79a3",
    soft: "rgba(14, 121, 163, 0.11)",
    border: "rgba(14, 121, 163, 0.3)",
    tide: "Scooter delivery Sat ~09:00 · Ao Thalane kayaking ~13:30–15:30 (rising tide after ~11:40 low) · Khaothong Hill sunset ~18:14 (arrive ~16:30–17:00) · Walking Street busiest 19:00–21:00.",
    callout:
      "2-day Sat–Sun scooter rental (Krabi Moto Rentals, Yamaha XMAX 300, 1,800 THB total) is not booked yet. Scratch policy unverified — video every panel at pickup.",
    stops: [
      {
        place: "scooter",
        short: "2-Day Scooter",
        anchor: "e",
        time: "Sat ~09:00",
        status: "todo",
        statusLabel: "Not booked · 1,800 THB (2 days)",
        name: "Scooter Delivery — Krabi Moto Rentals (Sat–Sun)",
        brief: "Yamaha XMAX 300 at 900 THB/day, 2-day min = 1,800 THB; 5,000 THB cash deposit, no passport hold.",
        detail:
          "Free Ao Nang delivery/collection 09:00–18:00 (WhatsApp +66 82 427 4094). Delivery Sat ~09:00; return Sun before 18:00. Scratch policy unverified — video every panel at pickup. Not booked yet.",
        tags: ["Yamaha XMAX 300", "900 THB/day (2-day 1,800)", "5,000 THB deposit", "Video every panel"],
        url: "https://www.krabimotorentals.com/",
        urlLabel: "krabimotorentals.com ↗",
        mapQuery: "Krabi Moto Rentals, Ao Nang",
        toNext: { mode: "road", label: "Scooter · north" },
        leg: "Ride ~20–25 min north along the coast to Klong Muang & Tup Kaek",
      },
      {
        place: "klong_muang",
        short: "Breakfast & Beach",
        anchor: "w",
        time: "Morning (~09:30–13:00)",
        name: "North Coast Drive — Breakfast & Tup Kaek / Klong Muang Beach",
        brief: "Scenic ride north for beachfront breakfast at Klong Muang and chill time on Tup Kaek Beach.",
        detail:
          "Cruising up through Klong Muang and Tup Kaek gives you the best actual sandy swimming beaches in north Krabi (Ao Thalane is a mangrove pier, not a sand beach). Grab a leisurely breakfast along Klong Muang, then chill at Tup Kaek Beach before heading 15 min north to Ao Thalane.",
        tags: ["Klong Muang breakfast", "Tup Kaek Beach", "Beach chill"],
        mapQuery: "Tup Kaek Beach, Krabi",
        subs: [
          {
            name: "The Boat Coffee (Klong Muang Beach · 4.6★)",
            note: "Opens 08:30–09:00 · beachfront café & kitchen with shady outdoor seating and ocean views.",
            mapQuery: "The Boat Coffee by The Nine Thipthara Resort, Krabi",
          },
          {
            name: "Balibar On Sunset (Klong Muang Beach · 4.7★)",
            note: "Beachfront cabanas right on the sand with cooked breakfast (full English & Thai dishes).",
            mapQuery: "Balibar On Sunset, Klong Muang, Krabi",
          },
          {
            name: "NooN Coffee (36 Klong Muang Beach Rd · 4.9★)",
            note: "Opens 08:00 · coconut coffee, coconut ice cream coffee & fresh homemade pastries/croissants.",
            mapQuery: "NooN Coffee, Klong Muang, Krabi",
          },
          {
            name: "Thongyib Thongyod Brunch & Cafe (Khlong Haeng · 4.9★)",
            note: "Modern brunch café right on the road out of Ao Nang toward Klong Muang.",
            mapQuery: "Thongyib Thongyod Brunch & Cafe, Krabi",
          },
        ],
        toNext: { mode: "road", label: "Scooter · ~15 min" },
        leg: "Scooter · ~15 min north to Ao Thalane Pier for rising-tide kayaking",
      },
      {
        place: "ao_thalane",
        short: "Ao Thalane Kayak",
        anchor: "w",
        time: "~13:30–15:30 (rising tide)",
        name: "Self-Guided Kayaking — Ao Thalane (Caves & Mangroves)",
        brief: "Self-guided mangrove canyons, limestone cliffs, hidden lagoon & small sea caves — 500–700 THB per 2-person kayak (2–3 hrs).",
        detail:
          "Launch on the rising afternoon tide (low tide is ~11:40) so the mangrove corridors and canyon channels fill cleanly. Take a photo of the channel map before launching, wear water sandals, and bring your dry bag. Optional quick 30-min walk at Tha Pom Khlong Song Nam boardwalk (~15 min north, 50 THB) if you finish early.",
        tags: ["Self-guided", "500–700 THB / double", "Caves & mangroves", "Rising tide"],
        mapQuery: "Kayak Point Ao Thalane, Khao Thong, Krabi",
        subs: [
          {
            name: "Kayak Point Ao Thalane (4.9★ · recommended)",
            note: "33/1 Khao Thong · WhatsApp +66 83 710 9509 (book day before) · open 08:00–18:00 · ~500–700 THB/double kayak incl. water, watermelon, dry bag & route briefing.",
            mapQuery: "Kayak Point Ao Thalane, Khao Thong, Krabi",
          },
          {
            name: "Ao Thalane Kayak Krabi (4.6★ · main pier backup)",
            note: "38/3 Khao Thong · WhatsApp +66 93 728 1495 · 500–700 THB/double kayak (2–3 hrs); showers & washrooms on site.",
            mapQuery: "Ao Thalane Kayak Krabi, Khao Thong",
          },
        ],
        toNext: { mode: "road", label: "Scooter · ~10 min" },
        leg: "Scooter · ~10 min to Khaothong Hill Café (~16:30–17:00 arrival)",
      },
      {
        place: "khaothong_hill",
        short: "Khaothong Hill",
        anchor: "n",
        time: "Arrive ~16:30–17:00 · Sunset ~18:14",
        name: "Khaothong Hill Café (Sunset)",
        brief: "135 Moo 2, Khao Thong — shuttle 60 THB/person (30 THB redeemable); sunset ~18:14; open till 20:00.",
        detail:
          "Arrive ~16:30–17:00 to lock in hillside seats overlooking the Andaman bay. Park the scooter at the base and take the 60 THB/person songthaew shuttle (30 THB redeemable toward food/drinks). If packed, The Dome Café right next door is a quieter backup.",
        tags: ["Sunset ~18:14", "Shuttle 60 THB (30 redeemable)", "Open till 20:00"],
        mapQuery: "Khaothong Hill, 135 Moo 2, Khao Thong, Krabi",
        toNext: { mode: "road", label: "Scooter · ~35 min" },
        leg: "Scooter · head east to Krabi Town Walking Street (~19:30 arrival)",
      },
      {
        place: "krabi_town",
        short: "Walking Street",
        anchor: "e",
        time: "Arrive ~19:30 (17:00–22:00)",
        name: "Krabi Town Walking Street",
        brief: "Fri–Sun 17:00–22:00 at Soi Maharaj 8 (behind Vogue) — busiest 19:00–21:00.",
        detail:
          "Arrive ~19:30 from Khaothong Hill for street food dinner, local crafts, and live music at peak energy (19:00–21:00), then ride ~25 min back to Ao Nang.",
        tags: ["Soi Maharaj 8", "Fri–Sun 17:00–22:00", "Busiest 19:00–21:00"],
        mapQuery: "Krabi Town Walking Street, Soi Maharaj 8, Krabi",
      },
    ],
  },
  {
    id: "sun20",
    chapter: "krabi",
    date: "Sun 20",
    theme: "Emerald & Spa",
    kicker: "Sunday · Dec 20 · Krabi Inland & Ao Nang",
    title: "Emerald Pool, Wareerak Hot Spring & Ao Nang evening",
    summary:
      "Leave ~08:30 for Emerald Pool (~10:00, Blue Pool if open), light hot-spring & massage visit at Wareerak, return the scooter before 18:00, then local Ao Nang sunset drinks and ~19:00 fire show.",
    map: "krabi",
    color: "#e05a36",
    soft: "rgba(224, 90, 54, 0.11)",
    border: "rgba(224, 90, 54, 0.3)",
    tide: "Leave ~08:30 → Emerald Pool ~10:00 · Return scooter before 18:00 (free Ao Nang collection) · Free Ao Nang fire show ~19:00.",
    returns: "airbnb",
    stops: [
      {
        place: "emerald_pool",
        short: "Emerald Pool",
        anchor: "n",
        time: "Leave ~08:30 · Pool ~10:00",
        name: "Emerald Pool (Sa Morakot)",
        brief: "Inland scooter day — leave Ao Nang ~08:30 to reach Emerald Pool ~10:00 (Blue Pool if open).",
        detail:
          "Entry 400 THB/person (open 08:30–17:00). Carry physical driving licence + IDP, swimwear, and towels; walk the forest trail up to Blue Pool if open (viewing only).",
        tags: ["Leave ~08:30", "400 THB/person", "Blue Pool if open"],
        mapQuery: "Emerald Pool, Krabi",
        toNext: { mode: "road", label: "Scooter · ~15 min" },
        leg: "Scooter · ~15 min to Wareerak Hot Spring",
      },
      {
        place: "wareerak",
        short: "Wareerak Spa",
        anchor: "s",
        time: "Afternoon",
        name: "Wareerak Hot Spring (Light Visit)",
        brief: "Hot-pool pass ~500 THB/person + 30-min massage add-on ~450 THB/person (GoWabi pricing).",
        detail:
          "Light afternoon soak in the natural forest hot/cold pools (~500 THB/person) plus a 30-min massage add-on (~450 THB/person — note: GoWabi pricing, not listed on Wareerak's own site).",
        tags: ["~500 THB pass", "~450 THB 30m massage", "GoWabi pricing"],
        url: "https://www.wareerak.co.th/spa-program/hot-spring-pass/",
        urlLabel: "wareerak.co.th ↗",
        mapQuery: "Wareerak Hot Spring & Wellness, Krabi",
        toNext: { mode: "road", label: "Scooter · ~1 hr" },
        leg: "Scooter · ~1 hour back to Ao Nang to return the bike before 18:00",
      },
      {
        place: "scooter",
        short: "Return Scooter",
        anchor: "e",
        time: "Before 18:00",
        name: "Return Scooter — Krabi Moto Rentals",
        brief: "Free Ao Nang collection before 18:00 and instant 5,000 THB cash deposit refund.",
        detail:
          "Wrap up the 2-day Sat–Sun rental before Krabi Moto Rentals' 18:00 closing window so the rest of the evening stays local and walkable.",
        tags: ["Before 18:00", "Free Ao Nang collection", "5,000 THB deposit back"],
        mapQuery: "Krabi Moto Rentals, Ao Nang",
        toNext: { mode: "road" },
        leg: "Freshen up · local Ao Nang evening on foot",
      },
      {
        place: "fire_show",
        short: "Sunset & Fire Show",
        anchor: "s",
        time: "Evening · Fire show ~19:00",
        name: "Local Ao Nang Evening: Sunset Drinks & Fire Show",
        brief: "Beachfront sunset drinks and the free ~19:00 fire show on Ao Nang Beach.",
        detail:
          "Unwind back in Ao Nang with beachfront sunset drinks (Strawberry Moons / Luna) and the free nightly fire show on Ao Nang Beach around 19:00.",
        tags: ["Sunset drinks", "Free fire show ~19:00"],
        mapQuery: "Ao Nang Beach, Krabi",
      },
    ],
  },
  {
    id: "mon21",
    chapter: "krabi",
    date: "Mon 21",
    theme: "Hong Islands",
    kicker: "Monday · Dec 21 · Krabi",
    title: "Hong Islands, KoDam Oceanview & Ao Nang bars",
    summary:
      "Booked Krabi VIP Tour small-group Hong Islands boat trip (07:30 pickup from Ao Nang Easy Stay, 08:00–15:00), dinner at KoDam Kitchen Oceanview, and evening Ao Nang bars.",
    map: "krabi",
    color: "#0f8b6d",
    soft: "rgba(15, 139, 109, 0.11)",
    border: "rgba(15, 139, 109, 0.3)",
    tide: "Tide order: Hong Lagoon first (~09:30–11:00) → Pakbia sandbar near the ~14:00 low tide.",
    stops: [
      {
        place: "hong_lagoon",
        short: "Hong Islands",
        anchor: "s",
        time: "07:30 pickup · 08:00–15:00",
        status: "booked",
        statusLabel: "Booked · KRA-111269337",
        name: "Hong Islands Small-Group Tour (Krabi VIP Tour)",
        brief: "Booked — 07:30 pickup from Ao Nang Easy Stay (08:00–15:00). 5,225 THB paid for two incl. tax.",
        detail:
          "Confirmation KRA-111269337 · Ticket KRA-T156610815 · 5,225 THB paid for two (incl. tax & 300 THB park fee). Pickup 07:30 from Ao Nang Easy Stay. The boat crew sequences stops around the tides; bring dry bag, water sandals, and phone pouch.",
        tags: ["Booked", "Conf. KRA-111269337", "5,225 THB paid", "07:30 pickup"],
        url: "https://krabiviptour.com",
        urlLabel: "krabiviptour.com ↗",
        mapQuery: "Hong Island, Krabi",
        subs: [
          {
            name: "Islands & stops (operator sets order)",
            note: "Hong Lagoon (emerald cliff-ringed lagoon, best ~09:30–11:00), Koh Hong beach & snorkeling, and Pakbia Island sandbar (best near the ~14:00 low tide).",
            mapQuery: "Hong Lagoon, Krabi",
          },
          {
            name: "Booking Reference · Krabi VIP Tour",
            note: "Conf. KRA-111269337 · Ticket KRA-T156610815 · 5,225 THB paid for two (incl. tax) · 07:30 pickup from Ao Nang Easy Stay.",
          },
        ],
        toNext: { mode: "sea", label: "Return ~15:00" },
        leg: "Boat + hotel drop-off ~15:00 · shower & freshen up before dinner",
      },
      {
        place: "kodam",
        short: "KoDam Oceanview",
        anchor: "w",
        time: "Dinner",
        name: "KoDam Kitchen Oceanview",
        brief: "Sour yellow curry, sizzling seafood, crispy pork belly — skip the crab morning glory.",
        detail:
          "Refuel after the Hong Islands boat day with KoDam Kitchen Oceanview's sour yellow curry, sizzling seafood, and crispy pork belly (skip the crab morning glory — no crab). Ao Nang shuttle available.",
        tags: ["Dinner", "No crab", "Ao Nang shuttle"],
        mapQuery: "KoDam Kitchen Oceanview Ao Nam Mao",
        toNext: { mode: "road" },
        leg: "Back to Ao Nang · 15–20 min walk from Airbnb to Ao Nang bars",
      },
      {
        place: "fire_show",
        short: "Ao Nang Bars",
        anchor: "e",
        time: "Evening after dinner",
        name: "Ao Nang Bars",
        brief: "Casual evening drinks within a 15–20 min walk of the Airbnb (no minimum-spend venues).",
        detail:
          "Easy, unhurried drinks along Ao Nang after dinner — stick to laid-back bars with no minimum spend.",
        tags: ["15–20 min walk", "No minimum spend"],
        mapQuery: "Ao Nang Beach Bars, Krabi",
      },
    ],
  },
  {
    id: "tue22",
    chapter: "krabi",
    date: "Tue 22",
    theme: "Railay Day",
    kicker: "Tuesday · Dec 22 · Railay Peninsula",
    title: "Railay Peninsula, Phra Nang & early pack",
    summary:
      "Shared longtail from Ao Nang Beach south end (100 THB/person), viewpoint & caves in the morning, widest beach + Tonsai walk around ~15:00 low tide, boat back ~16:00–17:00, then pack and early night.",
    map: "krabi",
    color: "#d67e16",
    soft: "rgba(214, 126, 22, 0.12)",
    border: "rgba(214, 126, 22, 0.32)",
    tide: "Low tide ~15:00 (flipped vs Sat's 11:40 low) — viewpoint/caves in the morning, beach widest + Tonsai walk ~14:00–16:00, boat back ~16:00–17:00.",
    returns: "airbnb",
    callout:
      "East Railay Viewpoint is planned (dry weather only); Princess Lagoon is the tide/dry-weather branch, not decided yet. Pack tonight for Wednesday's 06:45–07:00 airport departure.",
    stops: [
      {
        place: "aonang_pier",
        short: "Ao Nang Pier",
        anchor: "w",
        time: "Morning",
        name: "Ao Nang Beach (South End Longtail)",
        brief: "Shared longtail boat to Railay, 100 THB/person one-way.",
        detail:
          "Buy tickets at the south-end boat booth and wear water sandals for boarding (pack grippy sneakers in your dry bag for the viewpoint scramble).",
        tags: ["100 THB/person", "Cash"],
        mapQuery: "Ao Nang Longtail Boat Service Club",
        toNext: { mode: "sea", label: "Longtail · 15 min" },
        leg: "Shared longtail · ~15 min · 100 THB/person one-way",
      },
      {
        place: "east_viewpoint",
        short: "Viewpoint & Caves",
        anchor: "e",
        time: "Morning",
        status: "warn",
        statusLabel: "Dry weather only",
        name: "East Railay Viewpoint & Caves",
        brief: "Morning scramble before peak heat & afternoon low tide; Princess Lagoon undecided.",
        detail:
          "East Railay Viewpoint is planned for dry weather only — red clay gets slick fast, so wear grippy sneakers. Princess Lagoon is the tide/dry-weather branch (not decided yet). Optional Diamond Cave (200 THB/person) sits nearby on Railay East.",
        tags: ["Dry weather only", "Grippy sneakers", "Princess Lagoon TBD"],
        mapQuery: "Railay Viewpoint, Krabi",
        subs: [
          {
            name: "East Railay Viewpoint (Planned · dry only)",
            note: "Steep red-clay rope scramble — grippy sneakers required.",
            mapQuery: "Railay Viewpoint, Krabi",
          },
          {
            name: "Princess Lagoon (Tide / dry-weather branch · TBD)",
            note: "Optional drop-in branch off the viewpoint trail depending on tide and dry conditions.",
            mapQuery: "Princess Lagoon, Railay",
          },
          {
            name: "Diamond Cave (Optional · 200 THB)",
            note: "Short boardwalk cave on Railay East. 200 THB/person for tourists.",
            mapQuery: "Diamond Cave, Railay",
          },
        ],
        toNext: { mode: "road" },
        leg: "Walk · ~10 min to Railay Walking Street for lunch",
      },
      {
        place: "railay_walk",
        short: "Walking St",
        anchor: "n",
        time: "Lunch",
        name: "Railay Walking Street",
        brief: "Casual lunch at the walking-street stalls.",
        detail:
          "Refuel and grab cold drinks ahead of the afternoon low-tide beach window.",
        tags: ["Lunch stalls", "Cash"],
        mapQuery: "Railay Walking Street, Krabi",
        toNext: { mode: "road" },
        leg: "Walk · ~10 min along the cliff path to Phra Nang & Railay West",
      },
      {
        place: "phranang",
        short: "Beach & Tonsai",
        anchor: "s",
        time: "Afternoon (~14:00–16:00)",
        name: "Phra Nang Beach, Railay West & Tonsai Low-Tide Walk",
        brief: "Low tide ~15:00 — widest beach and Tonsai walk window (~14:00–16:00).",
        detail:
          "Tide is flipped vs Saturday (~15:00 low), so afternoon is prime time for wide sand at Phra Nang / Railay West and the low-tide walk over to Tonsai (~14:00–16:00). Visit Princess Cave shrine respectfully.",
        tags: ["Low tide ~15:00", "Tonsai walk ~14:00–16:00", "Respect shrine"],
        mapQuery: "Phra Nang Cave Beach, Railay",
        subs: [
          {
            name: "Phra Nang Beach & Princess Cave",
            note: "Swim/snorkel near the limestone ends; respectful viewing only at Princess Cave shrine.",
            mapQuery: "Phra Nang Cave Beach, Railay",
          },
          {
            name: "Tonsai Low-Tide Walk (~14:00–16:00)",
            note: "Best walked around the ~15:00 low tide from the north end of Railay West.",
            mapQuery: "Tonsai Beach, Krabi",
          },
        ],
        toNext: { mode: "road" },
        leg: "Walk · back to Railay West beach for the return longtail",
      },
      {
        place: "railay_west",
        short: "Return & Pack",
        anchor: "w",
        time: "Boat ~16:00–17:00 · Pack evening",
        name: "Return Boat to Ao Nang, Optional Massage & Pack",
        brief: "Catch the shared longtail back ~16:00–17:00 (100 THB/person), optional quick massage in Ao Nang, then pack and turn in early.",
        detail:
          "Head back well before dusk, grab an optional quick massage in Ao Nang after the Railay climb/beach day, then pack bags and get an early night for Wednesday's 06:45–07:00 departure to Krabi Airport (TG242).",
        tags: ["Boat ~16:00–17:00", "Optional quick massage", "Pack & early night"],
        mapQuery: "Railay West Beach, Krabi",
        leg: "Longtail ~15 min back to Ao Nang · optional quick massage, pack & early night",
      },
    ],
  },
  {
    id: "wed23",
    chapter: "bangkok",
    date: "Wed 23",
    theme: "→ Bangkok",
    kicker: "Wednesday · Dec 23 · Krabi → Bangkok",
    title: "Fly to Bangkok, river sunset, Wat Pho & Yaowarat crawl",
    summary:
      "Land in Bangkok 11:00, Conrad check-in ~13:00 to relax, river sunset ~17:15–18:00 with Wat Arun from the outside, Wat Pho 18:15–19:15, then Yaowarat food crawl from ~19:30 and Chinatown bars.",
    map: "bangkok",
    color: "#2b4570",
    soft: "rgba(43, 69, 112, 0.1)",
    border: "rgba(43, 69, 112, 0.28)",
    tide: "River sunset ~17:15–18:00 (sunset 17:56, Wat Arun outside only) · Wat Pho 18:15–19:15 (closes 19:30) · Yaowarat crawl from ~19:30.",
    callout:
      "Opium Bar is closed Wednesdays — stick to Tax Bar and Teens of Thailand. Yaowarat stalls are cash only (~50–250 THB/dish); Nai Mong skipped (grab fried oysters from another stall) and skip crab dishes.",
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
          "Check out of the Ao Nang Airbnb (scooter already returned Sunday) and allow ~45 min to reach Krabi Airport with comfortable buffer before the 09:35 departure.",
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
        time: "Check-in ~13:00",
        status: "booked",
        statusLabel: "Booked · Early check-in",
        name: "Conrad Bangkok — Relax",
        brief: "Check in ~13:00 (early check-in applies) and relax at the hotel all afternoon.",
        detail:
          "Located in All Seasons Place on Wireless Road — settle in, refresh after the morning flight, and unwind at the hotel before heading to the river for sunset.",
        tags: ["Wireless Rd", "Check-in ~13:00", "Relax"],
        mapQuery: "Conrad Bangkok, Wireless Road",
        toNext: { mode: "road" },
        leg: "Grab / MRT to Sanam Chai · ~25–30 min west to the Tha Tien riverfront",
      },
      {
        place: "wat_arun",
        short: "River Sunset",
        anchor: "w",
        time: "~17:15–18:00 (sunset 17:56)",
        name: "Sunset at the River (Wat Arun Outside Only)",
        brief: "Watch the 17:56 sunset over the Chao Phraya with Wat Arun from the outside only.",
        detail:
          "Enjoy golden hour from the Tha Tien east bank looking directly across at Wat Arun's prang (sunset 17:56; temple floodlights turn on ~18:00) — no need to cross over or enter Wat Arun.",
        tags: ["Sunset 17:56", "Wat Arun outside only", "Tha Tien riverfront"],
        mapQuery: "Tha Tien Pier, Bangkok",
        toNext: { mode: "road" },
        leg: "Walk · ~3 min right next door to Wat Pho",
      },
      {
        place: "wat_pho",
        short: "Wat Pho",
        anchor: "e",
        time: "18:15–19:15 (closes 19:30)",
        name: "Wat Pho (Reclining Buddha)",
        brief: "Entry 300 THB/person; uncrowded evening visit before 19:30 close.",
        detail:
          "Head straight in after sunset for a quieter, beautifully lit hour at the Reclining Buddha and temple courtyards (300 THB/person; open until 19:30).",
        tags: ["300 THB/person", "18:15–19:15", "Open till 19:30"],
        mapQuery: "Wat Pho, Bangkok",
        toNext: { mode: "road" },
        leg: "MRT Sanam Chai → Wat Mangkon (2 stops / 4 min) or Grab · ~10 min to Yaowarat",
      },
      {
        place: "yaowarat",
        short: "Yaowarat & Bars",
        anchor: "e",
        time: "From ~19:30",
        name: "Yaowarat Food Crawl & Chinatown Bars",
        brief: "Yaowarat crawl from ~19:30 (Nai Mong skipped; fried oysters from another stall), then Tax Bar / Teens of Thailand.",
        detail:
          "Cash only (~50–250 THB/dish); skip the crab dishes. Nai Mong is skipped since it closes at 19:00 — grab fried oysters from another Yaowarat stall instead, then finish with cocktails on Soi Nana (Opium is closed Wednesdays).",
        tags: ["Cash only", "Nai Mong skipped", "Skip crab", "Opium closed Wed"],
        mapQuery: "Yaowarat Road, Bangkok",
        subs: [
          {
            name: "Fried Oysters (alternate Yaowarat stall)",
            note: "Nai Mong skipped — pick up crispy fried oysters from another stall along Yaowarat.",
            mapQuery: "Yaowarat Road, Bangkok",
          },
          {
            name: "Lim Lao Ngow",
            note: "Bouncy fishball noodles (Bib Gourmand).",
            mapQuery: "Lim Lao Ngow Yaowarat, Bangkok",
          },
          {
            name: "Nai Ek Roll Noodle",
            note: "Crispy pork and rolled-noodle soup (Bib Gourmand).",
            mapQuery: "Nai Ek Roll Noodle, Bangkok",
          },
          {
            name: "Guay Jub Ouan Pochana",
            note: "Peppery rolled-noodle soup in front of Chinatown Rama cinema (Bib Gourmand).",
            mapQuery: "Guay Jub Ouan Pochana, Bangkok",
          },
          {
            name: "Jek Pui",
            note: "Classic street-stool Thai curry rice (Bib Gourmand).",
            mapQuery: "Jek Pui Curry, Bangkok",
          },
          {
            name: "Pa Tong Go Savoey",
            note: "Crispy dough sticks with pandan custard to finish (Bib Gourmand).",
            mapQuery: "Pa Tong Go Savoey Yaowarat, Bangkok",
          },
          {
            name: "Chinatown Bars: Tax Bar & Teens of Thailand",
            note: "Post-crawl cocktails in Chinatown. Note: Opium is closed Wednesdays.",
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
    title: "Bangkok shopping, Songwat, ICONSIAM & Liu dinner",
    summary:
      "Platinum, CentralWorld, Siam Square & Siam Center (all walkable), Songwat Road creative boutiques, ICONSIAM riverfront & 19:00 fountain show, optional Red Sky drinks, and Liu dinner at Conrad on the $100 THC credit.",
    map: "bangkok",
    color: "#9a6412",
    soft: "rgba(154, 100, 18, 0.11)",
    border: "rgba(154, 100, 18, 0.3)",
    tide: "CentralWorld, Siam Square & Siam Center are all walkable · ICONSIAM fountain show at 19:00 (20:00, 21:00).",
    callout:
      "CentralWorld, Siam Square, and Siam Center are all walkable from each other. ICONSIAM shuttle boat is no longer free (fare applies from Si Phraya/Sathorn piers) — direct Grab is simpler from Songwat.",
    stops: [
      {
        place: "pratunam",
        short: "Platinum",
        anchor: "n",
        time: "Morning",
        name: "Platinum Fashion Mall",
        brief: "Quick wholesale stop — women's clothes, co-ord sets, bags, shoes & accessories (3+ pieces for wholesale price).",
        detail:
          "No specific stores — browse women's clothes, co-ord sets, bags, shoes, and accessories. Check quality carefully; wholesale pricing usually starts at 3 pieces from the same shop. Cash and small notes are useful.",
        tags: ["Wholesale (3+ pcs)", "Check quality", "Cash / small notes"],
        mapQuery: "The Platinum Fashion Mall, Bangkok",
        toNext: { mode: "road" },
        leg: "Walk · ~8 min south via R-Walk skywalk to CentralWorld",
      },
      {
        place: "centralworld",
        short: "CentralWorld",
        anchor: "e",
        time: "Targeted stop · 2F",
        name: "CentralWorld",
        brief: "Targeted stop, mainly 2nd floor — Slip to Sleep, Gentlewoman, Comma And, Quinn, Lyn Around / Jaspal (+ Kloset). Do not browse the whole mall.",
        detail:
          "Established Thai fashion brands plus air-conditioning. Focus on the 2nd floor rather than trying to cover the whole mall. Walkable to Siam Square and Siam Center.",
        tags: ["Slip to Sleep", "Gentlewoman", "Comma And", "Quinn · Lyn Around · Jaspal"],
        mapQuery: "CentralWorld, Bangkok",
        subs: [
          {
            name: "Priority stores (ranked)",
            note: "1. Slip to Sleep · 2. Gentlewoman · 3. Comma And · 4. Quinn · 5. Lyn Around / Jaspal (tied). Also Kloset on 2F.",
            mapQuery: "CentralWorld, Bangkok",
          },
        ],
        toNext: { mode: "road" },
        leg: "Walk · ~7 min west along the skywalk to Siam Square",
      },
      {
        place: "siam_square",
        short: "Siam Square",
        anchor: "s",
        time: "Local fashion · walkable",
        name: "Siam Square",
        brief: "Open-air lanes, local boutiques & beauty — TRES, Loft Eyes, SOS, Mitr, Matchbox (+ Fabrique, EVEANDBOY).",
        detail:
          "Main local-fashion stop, but hotter and more scattered than the malls. Walkable from CentralWorld and Siam Center.",
        tags: ["TRES", "Loft Eyes", "SOS · Mitr", "Matchbox"],
        mapQuery: "Siam Square Soi 5, Bangkok",
        subs: [
          {
            name: "Priority stores (ranked)",
            note: "1. TRES (23 Siam Square Soi 5, 3 floors, 100+ Thai brands, Thu 12:00–21:00) · 2. Loft Eyes · 3. SOS · 4. Mitr · 5. Matchbox. Also Fabrique and EVEANDBOY.",
            mapQuery: "Siam Square Soi 5, Bangkok",
          },
        ],
        toNext: { mode: "road" },
        leg: "Walk · right across Rama I Rd to Siam Center",
      },
      {
        place: "siam_center",
        short: "Siam Center",
        anchor: "w",
        time: "Quick 1F check",
        name: "Siam Center",
        brief: "Enclosed mall across from Siam Square — quick 1st-floor check: Absolute Siam Store & FABLAB.",
        detail:
          "Quick 1st-floor check if time allows (Absolute Siam Store and FABLAB). Note: Love Bug custom shoes was inside Absolute Siam Store — check whether it is still there.",
        tags: ["1st floor", "Absolute Siam Store", "FABLAB", "Check Love Bug"],
        mapQuery: "Siam Center, Bangkok",
        toNext: { mode: "road" },
        leg: "Grab / MRT · ~15–20 min southwest to Songwat Road",
      },
      {
        place: "songwat",
        short: "Songwat Rd",
        anchor: "e",
        time: "Afternoon",
        name: "Songwat Road",
        brief: "Creative street with Thai fashion, fragrance, vintage, pottery & home stores — not a mall.",
        detail:
          "Historic riverside shophouse strip packed with independent Thai designers, niche fragrance houses, ceramics studios, and vintage/record shops (FRANK. at 1462 Song Wat Rd is open Thu 10:00–19:00).",
        tags: ["Creative street", "Thai fashion & fragrance", "Pottery & vintage"],
        mapQuery: "Song Wat Road, Bangkok",
        subs: [
          {
            name: "Fashion / Edgy",
            note: "FRANK., Journal x Bloc B, Garçon Dept., FRAYN, NWL Studio, Kodang (Thai streetwear label at NWL Studio), Chawan, PINK PVSSY VINTAGE, Songwat Thrift Store, Double Goose, Adidas Originals Song Wat x % Arabica.",
            mapQuery: "1462 Song Wat Road, Bangkok",
          },
          {
            name: "Fragrance",
            note: "Copenn, antidotes, SOMUTI, Onest, AMOLN.",
            mapQuery: "Copenn Song Wat, Bangkok",
          },
          {
            name: "Pottery / Home / Vintage / Objects",
            note: "Clay Circle / Clay Songwat (ceramics studio & shop — handmade mugs, plates & matcha bowls), House of Vintage, Oyster & Things, Road of Cinnamon, Khong Suay, Get Back & Jude Records, Tudi Eyewear, Songgood The Craft Journey.",
            mapQuery: "Song Wat Road, Bangkok",
          },
        ],
        toNext: { mode: "road", label: "Direct Grab" },
        leg: "Direct Grab to ICONSIAM (simpler than shuttle boat — boat is no longer free from Si Phraya/Sathorn)",
      },
      {
        place: "iconsiam",
        short: "ICONSIAM",
        anchor: "w",
        time: "Late afternoon → 19:00 show",
        name: "ICONSIAM",
        brief: "SOOKSIAM, Alangkarn Waterfall, Napalai Terrace (7F river views) & 19:00 River Park fountain show.",
        detail:
          "Note: ICONSIAM's shuttle boat is not free anymore (fare applies from Si Phraya/Sathorn piers) — taking a direct Grab from Songwat is simpler.",
        tags: ["SOOKSIAM", "Napalai Terrace 7F", "19:00 fountain show", "Direct Grab"],
        mapQuery: "ICONSIAM, Bangkok",
        subs: [
          {
            name: "SOOKSIAM (Ground Floor)",
            note: "Indoor themed Thai market with regional food and products from Thailand's 77 provinces (not a real floating market).",
          },
          {
            name: "Alangkarn Waterfall",
            note: "15-metre indoor waterfall inside the dining area.",
          },
          {
            name: "Napalai Terrace (7th Floor)",
            note: "Free public open-air terrace with Chao Phraya River and skyline views. Good for sunset, though only 7th floor (not a skyscraper rooftop).",
          },
          {
            name: "River Park Fountain Show (Aim for 19:00)",
            note: "Free outdoor fountain show by the river — daily at 19:00, 20:00, and 21:00, weather permitting.",
          },
        ],
        toNext: { mode: "road" },
        leg: "Grab / BTS · back to CentralWorld (optional Red Sky) or straight to Conrad Bangkok",
      },
      {
        place: "red_sky",
        short: "Red Sky (opt.)",
        anchor: "e",
        kind: "optional",
        time: "Optional · opens 16:00",
        status: "optional",
        statusLabel: "Optional",
        name: "Red Sky Bar (56F, Centara Grand at CentralWorld)",
        brief: "Optional rooftop drinks — free entry, no minimum spend, cocktails from 460 THB.",
        detail:
          "Open from 16:00. Head to the 56th floor for Red Sky Bar (the 55th floor is the separate Red Sky Restaurant).",
        tags: ["Optional", "56th floor bar", "Free entry", "Cocktails 460+ THB"],
        mapQuery: "Red Sky Bar, Centara Grand at CentralWorld, Bangkok",
        toNext: { mode: "road" },
        leg: "Walk / Grab · ~10 min back to Conrad Bangkok on Wireless Rd",
      },
      {
        place: "conrad",
        short: "Liu @ Conrad",
        anchor: "e",
        kind: "home",
        time: "Evening (18:00–22:00)",
        status: "booked",
        statusLabel: "$100 THC credit",
        name: "Liu at Conrad Bangkok — Drinks & Dinner",
        brief: "Cantonese à la carte dinner (and drinks at Diplomat Bar) on the $100 THC credit.",
        detail:
          "Drop shopping bags, unwind back at the hotel on Christmas Eve, and spend the $100 The Hotel Collection credit on Cantonese à la carte dinner at Liu (Level 3, 18:00–22:00, last order 21:30 — reserve a 2-top at Wednesday check-in) plus drinks at Diplomat Bar.",
        tags: ["Liu Cantonese", "$100 THC credit", "Reserve at check-in"],
        mapQuery: "Liu, Conrad Bangkok, Wireless Road",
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

  const key = "thailand-2026-checklist-v2";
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
    input.checked = id in saved ? Boolean(saved[id]) : li.dataset.defaultChecked === "true";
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

      if (stop.url || stop.mapUrl || stop.mapQuery) {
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
        if (stop.mapUrl || stop.mapQuery) {
          const link = document.createElement("a");
          link.className = "map-link";
          link.href = stop.mapUrl || gmapsHref(stop.mapQuery);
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
