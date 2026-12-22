export const KILN_CYCLE = {
  cycleNumber: '048',
  season: 'Winter Firing · December 2026',
  method: 'Anagama Wood Reduction',
  peakTemp: '1,280°C',
  durationHours: 72,
  woodSource: 'Split Akamatsu Red Pine',
  location: 'Higashiyama, Kyoto',
};

export const CRAFT_PILLARS = [
  {
    id: 'clay',
    number: '01',
    title: 'Raw Shigaraki Clay',
    subtitle: 'Unrefined feldspar & iron-bearing mountain earth',
    description:
      'Every vessel begins as wild coarse clay dug from ancient lakebeds outside Shigaraki. We wedge by hand without mechanical pugmills, preserving tiny feldspar grains that bloom like pale frost through the vessel wall during high-fire reduction.',
    metrics: [
      { label: 'Origin', value: 'Shigaraki Valley, Shiga' },
      { label: 'Mineral Content', value: '3.4% Iron · Quartz Feldspar' },
      { label: 'Aging Period', value: '18 Months Cellar Rest' },
    ],
  },
  {
    id: 'glaze',
    number: '02',
    title: 'Living Ash Glazes',
    subtitle: 'Washed pine ash, rice hull silica & crushed river stone',
    description:
      'Rather than synthetic pigments, our surfaces emerge from swept hearth ash, burnt rice straw, and ground basalt. As flames draft through the climbing chamber, airborne embers settle naturally onto raw shoulders to melt into unpredictable moss and bronze veils.',
    metrics: [
      { label: 'Primary Flux', value: 'Sieved Red Pine Ash' },
      { label: 'Maturation', value: 'Cone 10 – 11 Reduction' },
      { label: 'Finish', value: 'Satin Matte · Natural Shizen-yu' },
    ],
  },
  {
    id: 'fire',
    number: '03',
    title: '72-Hour Wood Firing',
    subtitle: 'Continuous stoking watched in four-hour studio shifts',
    description:
      'Four times a year we brick shut the tunnel kiln and stoke split pine day and night for three full days. When the pyrometer reaches 1,280°C, the kiln cools untouched for nine days—allowing crystals to settle slowly inside the stoneware body.',
    metrics: [
      { label: 'Peak Atmosphere', value: '1,280°C Heavy Reduction' },
      { label: 'Cooling Cycle', value: '216 Hours Sealed' },
      { label: 'Firing Yield', value: '64 Numbered Pieces' },
    ],
  },
];

export const GLAZE_FAMILIES = [
  { id: 'all', label: 'All Glazes', swatch: null },
  { id: 'kuro-ash', label: 'Kuro Iron-Ash', swatch: '#2D2A27' },
  { id: 'celadon', label: 'Shiro Celadon', swatch: '#AEB5A6' },
  { id: 'anagama', label: 'Natural Pine Ash', swatch: '#B9A489' },
  { id: 'basalt', label: 'Smoked Basalt', swatch: '#1F1E1E' },
  { id: 'terracotta', label: 'Kiln Terracotta', swatch: '#B35B3D' },
  { id: 'nuka', label: 'Satin Nuka Sand', swatch: '#E2D8C8' },
];

export const CATEGORIES = [
  { id: 'all', label: 'All Objects' },
  { id: 'tea', label: 'Tea Vessels' },
  { id: 'architectural', label: 'Architectural' },
  { id: 'tableware', label: 'Tableware' },
  { id: 'ritual', label: 'Ritual & Pour' },
];

export const VESSELS = [
  {
    id: 'kuro-chawan-01',
    code: 'KB-048-01',
    name: 'Kuro-Ash Chawan',
    japaneseName: '黒灰茶碗',
    category: 'tea',
    categoryLabel: 'Tea Vessels',
    glazeId: 'kuro-ash',
    glazeName: 'Kuro Iron-Ash',
    glazeSwatch: '#2D2A27',
    price: 240,
    editionTotal: 12,
    editionRemaining: 3,
    featured: true,
    image: '/images/vessel-chawan.jpg',
    alt: 'Hand-thrown Kuro-Ash stoneware chawan tea bowl with matte charcoal glaze and terracotta kiln blush resting on travertine stone',
    clayBody: 'Iron-rich Shigaraki coarse stoneware',
    firingTemp: '1,280°C · 72h Wood Reduction',
    dimensions: 'Ø 12.4 cm × H 8.2 cm',
    volume: '340 ml',
    weight: '310 g',
    summary:
      'Deep winter tea bowl shaped with subtle finger ribs and a carved bamboo-node foot ring that warms comfortably in both palms.',
    craftNotes:
      'Placed on the front shelf near the firebox, this bowl caught direct flame kiss along its rim, turning the brushed iron slip into toasted copper-terracotta freckles.',
    care: 'Rinse with warm water immediately after whisking matcha. Air dry inverted on raw linen; avoid harsh detergents.',
  },
  {
    id: 'shiro-kyusu-02',
    code: 'KB-048-04',
    name: 'Shiro-Celadon Kyusu Set',
    japaneseName: '白青磁急須揃',
    category: 'tea',
    categoryLabel: 'Tea Vessels',
    glazeId: 'celadon',
    glazeName: 'Shiro Celadon',
    glazeSwatch: '#AEB5A6',
    price: 360,
    editionTotal: 8,
    editionRemaining: 2,
    featured: true,
    image: '/images/vessel-kyusu.jpg',
    alt: 'Side-handle celadon-ash stoneware kyusu teapot paired with a matching yunomi cup on pale oak',
    clayBody: 'Fine porcelain-blended Mino clay',
    firingTemp: '1,265°C · Neutral-to-Reduction',
    dimensions: 'W 15.8 cm × H 8.6 cm (Teapot)',
    volume: '260 ml + 110 ml Cup',
    weight: '420 g (Set)',
    summary:
      'Balanced side-handle teapot with hand-pierced clay mesh strainer and companion yunomi cup glazed in quiet pale celadon.',
    craftNotes:
      'Each strainer is punched individually with a 1.2 mm reed needle before leather-hard trimming, ensuring a laminar, drip-free pour ideal for first-flush sencha and gyokuro.',
    care: 'Season with green tea prior to first use. Fine hairline crackle (kannyu) will softly deepen over years of steeping.',
  },
  {
    id: 'anagama-amphora-03',
    code: 'KB-048-07',
    name: 'Anagama Shoulder Amphora',
    japaneseName: '穴窯肩灰花入',
    category: 'architectural',
    categoryLabel: 'Architectural',
    glazeId: 'anagama',
    glazeName: 'Natural Pine Ash',
    glazeSwatch: '#B9A489',
    price: 490,
    editionTotal: 6,
    editionRemaining: 1,
    featured: true,
    image: '/images/vessel-vase.jpg',
    alt: 'Tall architectural unglazed stoneware amphora vase with natural wood-ash kiln drip glaze across its shoulder',
    clayBody: 'Wild unwashed Shigaraki mountain clay',
    firingTemp: '1,290°C · Direct Flame Path',
    dimensions: 'Ø 15.5 cm × H 32.0 cm',
    volume: '1,850 ml',
    weight: '1,480 g',
    summary:
      'Monolithic architectural vessel thrown in two joined coils, completely unglazed save for natural molten pine ash fused across the upper shoulder.',
    craftNotes:
      'Designed to hold a single sculptural branch—quince, magnolia, or winter pine—while standing as a quiet study in geological mass when left empty.',
    care: 'Interior is sealed with thin clear mineral slip to hold water cleanly. Wipe exterior gently with a dry soft cloth.',
  },
  {
    id: 'basalt-koro-04',
    code: 'KB-048-11',
    name: 'Smoked Basalt Incense Chamber',
    japaneseName: '燻玄武岩香炉',
    category: 'ritual',
    categoryLabel: 'Ritual & Pour',
    glazeId: 'basalt',
    glazeName: 'Smoked Basalt',
    glazeSwatch: '#1F1E1E',
    price: 165,
    editionTotal: 16,
    editionRemaining: 6,
    featured: false,
    image: '/images/vessel-incense.jpg',
    alt: 'Sculptural matte smoked basalt-black stoneware incense burner with brass pin and curling incense wisp',
    clayBody: 'Carbon-trapped black stoneware',
    firingTemp: '1,240°C · Post-Reduction Smoke',
    dimensions: 'Ø 10.6 cm × H 4.8 cm',
    volume: 'Includes Solid Brass Pin',
    weight: '295 g',
    summary:
      'Low architectural incense dish finished in velvety carbon-infused basalt stoneware with a removable lathe-turned brass stick pin.',
    craftNotes:
      'Wide bevelled basin catches falling ash effortlessly while framing the vertical smoke ribbon against timber or plaster walls.',
    care: 'Tap out ash after cooling; brush interior with a dry horsehair brush. Brass develops a warm bronze patina naturally.',
  },
  {
    id: 'ochre-carafe-05',
    code: 'KB-048-14',
    name: 'Tōge Pour-Over Carafe Set',
    japaneseName: '峠珈琲濾過器',
    category: 'ritual',
    categoryLabel: 'Ritual & Pour',
    glazeId: 'terracotta',
    glazeName: 'Kiln Terracotta',
    glazeSwatch: '#B35B3D',
    price: 285,
    editionTotal: 10,
    editionRemaining: 4,
    featured: false,
    image: '/images/vessel-carafe.jpg',
    alt: 'Handcrafted speckled oatmeal stoneware pour-over coffee carafe and fluted dripper with terracotta glaze accents',
    clayBody: 'Oatmeal-speckled Mashiko stoneware',
    firingTemp: '1,255°C · Gas-Assisted Wood Reduction',
    dimensions: 'Ø 11.2 cm × H 21.5 cm (Stacked)',
    volume: '520 ml Server · V60-02 Cone',
    weight: '690 g',
    summary:
      'Two-piece hand-fluted ceramic dripper and thermal stoneware server finished in warm speckled oatmeal and iron-terracotta band.',
    craftNotes:
      'Spiral interior ribs hold paper filters slightly off the wall for steady drawdown while dense clay retains brewing temperature better than thin glass.',
    care: 'Dishwasher-safe on gentle cycle, though warm hand-washing preserves the raw toasted clay collar longest.',
  },
  {
    id: 'nuka-wagashi-06',
    code: 'KB-048-18',
    name: 'Nuka Wagashi & Tea Ensemble',
    japaneseName: '糠釉菓子皿茶具揃',
    category: 'tableware',
    categoryLabel: 'Tableware',
    glazeId: 'nuka',
    glazeName: 'Satin Nuka Sand',
    glazeSwatch: '#E2D8C8',
    price: 275,
    editionTotal: 14,
    editionRemaining: 5,
    featured: false,
    image: '/images/tea-ritual.jpg',
    alt: 'Handcrafted satin nuka stoneware wagashi plate paired with an iron-ash tea bowl and hand-carved bamboo whisk on pale oak',
    clayBody: 'Toasted red-iron Shigaraki stoneware',
    firingTemp: '1,270°C · Reduction Firing',
    dimensions: 'Ø 14.5 cm Plate · Ø 12.2 cm Bowl',
    volume: 'Plate, Bowl & Takayama Bamboo Whisk',
    weight: '560 g (Ensemble)',
    summary:
      'Complete afternoon service pairing a hand-pressed satin nuka wagashi plate with a companion winter chawan and Takayama bamboo chasen.',
    craftNotes:
      'The gentle pinched lift along the wagashi plate rim breaks warm iron-toasted clay through luminous rice-hull nuka glaze, framing seasonal confections effortlessly.',
    care: 'Rinse bowl and whisk in warm water without soap; allow bamboo tines to air-dry upright away from direct heat.',
  },
];

export const STUDIO_FAQS = [
  {
    id: 'variation',
    question: 'Why do no two pieces share identical glaze markings?',
    answer:
      'Every vessel in a KŌBŌ firing sits at a different position inside our wood-fired kiln. Natural pine ash drifts along the draft path, creating subtle shifts between warm ochre, iron charcoal, and pale celadon. Each object is individually photographed and numbered from its firing cycle.',
  },
  {
    id: 'shipping',
    question: 'How are vessels packed for international studio delivery?',
    answer:
      'All orders leave our Kyoto studio wrapped in unbleached mulberry paper, seated inside bespoke Paulownia wood boxes (kiribako) for numbered editions, and double-crated with biodegradable wood wool. Worldwide insured air courier arrives in 4–6 business days.',
  },
  {
    id: 'commissions',
    question: 'Do you accept hospitality or architectural commissions?',
    answer:
      'We reserve one kiln cycle per year for restaurants, tea rooms, and residential architects. Commissions typically require a 14-week lead time covering clay sampling, test-tile firing, and full production. Reach out via our Pavilion inquiry desk to schedule a material review.',
  },
];

export const TASTING_MENUS = [
  {
    id: 'morning',
    label: 'Morning Pour',
    hours: '09:30 – 12:00',
    pricePerGuest: 48,
    duration: '60 Minutes · Max 6 Guests',
    tagline: 'Single-origin Uji sencha & hand-poured light-roast filter service',
    description:
      'Begin the morning in quiet eastern light at our travertine counter. Our host brews two seasonal harvests side-by-side so you can feel how clay porosity shapes aroma and body.',
    courses: [
      {
        step: 'Course I',
        title: 'First-Flush Uji Sencha (Samidori)',
        vessel: 'Served in Shiro-Celadon Kyusu & Yunomi',
        note: 'Sweet steamed meadow aroma, crisp umami finish steeped at 68°C.',
      },
      {
        step: 'Course II',
        title: 'Washed Ethiopian Heirloom Pour-Over',
        vessel: 'Brewed in Tōge Ceramic Dripper',
        note: 'Bergamot, white peach, and jasmine clarity extracted through warm stoneware.',
      },
      {
        step: 'Course III',
        title: 'Warm Yuzu & Roasted Buckwheat Financier',
        vessel: 'Plated on Satin Nuka Wagashi Dish',
        note: 'Baked daily at dawn with Kyoto white miso butter.',
      },
    ],
  },
  {
    id: 'afternoon',
    label: 'Afternoon Matcha',
    hours: '13:00 – 17:00',
    pricePerGuest: 64,
    duration: '75 Minutes · Max 6 Guests',
    tagline: 'Stone-milled Uji tencha whisked to order alongside seasonal wagashi',
    description:
      'Our signature pavilion ritual overlooking the moss courtyard. Choose your own wood-fired chawan from the current firing archive before we whisk hand-milled ceremonial matcha.',
    courses: [
      {
        step: 'Course I',
        title: 'Cold-Brewed Kabusecha Welcome',
        vessel: 'Chilled in Unglazed Shigaraki Cup',
        note: 'Twelve-hour ice extraction releasing velvet sweetness and clean mineral lift.',
      },
      {
        step: 'Course II',
        title: 'Hand-Whisked Koicha & Usucha Tasting',
        vessel: 'Guest Selection from Firing #048 Chawan',
        note: 'Single-cultivar Gokou matcha stone-ground weekly in Wazuka.',
      },
      {
        step: 'Course III',
        title: 'Winter Persimmon & Black Sesame Nerikiri',
        vessel: 'Presented on Charred Cedar & Nuka Stoneware',
        note: 'Hand-sculpted botanical confection crafted by our neighborhood confectionery.',
      },
    ],
  },
  {
    id: 'evening',
    label: 'Evening Sake',
    hours: '18:00 – 21:00',
    pricePerGuest: 82,
    duration: '90 Minutes · Max 4 Guests',
    tagline: 'Small-batch Fushimi junmai & roasted hojicha by candlelight',
    description:
      'As dusk settles over Higashiyama, the pavilion shifts to warm beeswax candlelight. Taste unpasteurized winter sake served at three temperatures across contrasting clay bodies.',
    courses: [
      {
        step: 'Course I',
        title: 'Charcoal-Roasted Stem Hojicha',
        vessel: 'Poured from Smoked Basalt Pitchers',
        note: 'Warm toasted cedar and cocoa nib aromatics to ground the palate.',
      },
      {
        step: 'Course II',
        title: 'Three-Vessel Fushimi Kimoto Flight',
        vessel: 'Anagama Guinomi · Porcelain · Iron-Ash Cup',
        note: 'Experience how rim thickness and raw clay texture transform acidity and finish.',
      },
      {
        step: 'Course III',
        title: 'Smoked Duck, Chestnut & Fermented Daikon',
        vessel: 'Shared Nuka Rim Plate Trio',
        note: 'Quiet savory accompaniments celebrating late-autumn mountain harvests.',
      },
    ],
  },
];

export const PAVILION_LOCATIONS = [
  {
    city: 'Kyoto',
    role: 'Main Kiln & Tea Pavilion',
    address: '418 Shimokawara-chō, Higashiyama-ku, Kyoto 605-0825',
    hours: 'Wed – Sun · 09:30 – 21:00 (Mon–Tue Kiln Days)',
    coordinates: '35.0014° N, 135.7805° E',
    phone: '+81 75-541-0848',
  },
  {
    city: 'Copenhagen',
    role: 'Nordic Viewing Room & Archive',
    address: 'Værnedamsvej 42, Baghuset, 1619 København V',
    hours: 'Thu – Sat · 11:00 – 18:00 · By Appointment',
    coordinates: '55.6739° N, 12.5488° E',
    phone: '+45 31 48 02 19',
  },
];

export const FIRING_EVENTS = [
  {
    date: 'Jan 17, 2027',
    title: 'Kiln Unloading #049 — Open Courtyard',
    location: 'Kyoto Higashiyama',
    status: '8 Spots Open',
  },
  {
    date: 'Feb 06, 2027',
    title: 'Clay & Tea: Tactile Vessel Workshop',
    location: 'Kyoto Pavilion',
    status: 'Waitlist Only',
  },
  {
    date: 'Mar 14, 2027',
    title: 'Spring Stoneware Exhibition',
    location: 'Copenhagen Annex',
    status: 'RSVP Open',
  },
];
