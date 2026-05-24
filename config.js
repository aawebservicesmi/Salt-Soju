// ============================================================
// BUSINESS CONFIG — SALT + SOJU
// ============================================================

const CONFIG = {
  // ----------------------------------------------------------
  // THEME
  // ----------------------------------------------------------
  theme: "restaurant",

  // ----------------------------------------------------------
  // BUSINESS BASICS
  // ----------------------------------------------------------
  business: {
    name: "Salt + Soju",
    shortName: "SaltSoju",
    tagline: "Korean Flavors & Spirits",
    description:
      "Salt + Soju is a Korean restaurant and bar in Troy, Michigan, offering authentic Korean cuisine alongside a curated selection of soju and cocktails for a vibrant dining experience.",
    type: "restaurant",
    founded: "",
  },

  // ----------------------------------------------------------
  // COLORS & FONTS
  // ----------------------------------------------------------
  branding: {
    primaryColor: "#8b0000", // deep red
    secondaryColor: "#b22222", // dark red
    accentColor: "#e0a96d", // gold accent
    textDark: "#1f2937",
    textLight: "#f9fafb",
    bgLight: "#f5f5f5",
    fontHeading: "Montserrat",
    fontBody: "Open Sans",
  },

  // ----------------------------------------------------------
  // CONTACT INFO
  // ----------------------------------------------------------
  contact: {
    phone: "",
    phoneRaw: "",
    email: "",
    address: {
      street: "3293 Rochester Rd",
      city: "Troy",
      state: "MI",
      zip: "",
    },
    website: "",
    mapsEmbed: "",
  },

  // ----------------------------------------------------------
  // HOURS
  // ----------------------------------------------------------
  hours: [
    { days: "Monday – Thursday", time: "11:00 AM – 9:00 PM" },
    { days: "Friday – Saturday", time: "11:00 AM – 10:00 PM" },
    { days: "Sunday", time: "Closed" },
  ],

  // ----------------------------------------------------------
  // ASSETS
  // ----------------------------------------------------------
  assets: { heroVideo: "" },

  // ----------------------------------------------------------
  // PRELOADER
  // ----------------------------------------------------------
  preloader: {
    text: "Preparing your Korean dining experience...",
    logoText: "SaltSoju",
  },

  // ----------------------------------------------------------
  // NAVIGATION
  // ----------------------------------------------------------
  navigation: [
    { label: "Home", href: "#home", isAnchor: true },
    { label: "Menu", href: "#services", isAnchor: true },
    { label: "About", href: "#story", isAnchor: true },
    { label: "Contact", href: "#contact", isAnchor: true },
  ],

  // ----------------------------------------------------------
  // HERO SECTION
  // ----------------------------------------------------------
  hero: {
    taglineWords: ["Korean", "Cuisine", "Soju", "Bar"],
    title: "Salt + Soju",
    titleEmoji: "🍶",
    description:
      "Enjoy authentic Korean dishes and a curated selection of soju in a modern, lively setting.",
    stats: [
      { number: 0, label: "Dishes Served" },
      { number: 0, label: "Happy Guests" },
    ],
    primaryBtn: { label: "View Menu", href: "#services" },
    secondaryBtn: { label: "Reserve a Table", href: "#contact" },
    scrollText: "Scroll to explore",
  },

  // ----------------------------------------------------------
  // FEATURED SERVICES
  // ----------------------------------------------------------
  featured: {
    enabled: true,
    subtitle: "Our Specials",
    heading: "Signature Korean Dishes & Soju",
    description:
      "From classic bibimbap to house‑made soju cocktails, discover the flavors that define Salt + Soju.",
    ctaLabel: "Explore Menu →",
    ctaHref: "#services",
    items: [
      {
        name: "Bibimbap",
        description: "Mixed rice bowl with fresh vegetables and beef.",
        badge: "",
      },
      {
        name: "Korean BBQ",
        description: "Grilled marinated meats served tableside.",
        badge: "",
      },
      {
        name: "Soju Cocktails",
        description: "Creative cocktails featuring premium soju.",
        badge: "",
      },
    ],
  },

  // ----------------------------------------------------------
  // EXPERIENCE / PROCESS SECTION
  // ----------------------------------------------------------
  experience: {
    enabled: true,
    subtitle: "Our Approach",
    heading: "Fresh Ingredients, Traditional Techniques",
    badgeNumber: "01",
    badgeText: "Quality",
    imageAlt: "Chef preparing Korean dish",
    features: [
      {
        icon: "🥬",
        title: "Fresh Ingredients",
        description: "Locally sourced produce and meats.",
      },
      {
        icon: "🔥",
        title: "Traditional Cooking",
        description: "Time‑honored Korean cooking methods.",
      },
      {
        icon: "🍶",
        title: "Premium Soju",
        description: "Curated selection of Korean spirits.",
      },
    ],
  },

  // ----------------------------------------------------------
  // STORY / ABOUT SECTION
  // ----------------------------------------------------------
  story: {
    enabled: true,
    subtitle: "Our Story",
    heading: "Modern Korean Dining",
    paragraphs: [
      "Salt + Soju was founded to bring authentic Korean flavors and a vibrant bar experience to Troy, blending traditional recipes with a contemporary atmosphere.",
      "Our commitment to quality ingredients and attentive service creates a memorable dining experience for every guest.",
    ],
    quote: "'Great food, great drinks, great vibes.'",
    quoteTranslation: "We deliver authentic Korean hospitality.",
    pullQuote: "Taste the tradition, sip the spirit.",
    pullQuoteAuthor: "Salt + Soju",
    ctaLabel: "Contact Us",
    ctaHref: "#contact",
  },

  // ----------------------------------------------------------
  // OFFERINGS / CTA CARDS
  // ----------------------------------------------------------
  offerings: {
    enabled: true,
    subtitle: "What We Offer",
    heading: "Menu Highlights",
    cards: [
      {
        emoji: "🥢",
        title: "Bibimbap",
        body: "Mixed rice bowl with fresh veggies and beef.",
        ctaLabel: "Order Now →",
        ctaHref: "#contact",
      },
      {
        emoji: "🍖",
        title: "Korean BBQ",
        body: "Table‑side grilled meats with signature sauces.",
        ctaLabel: "Reserve Table →",
        ctaHref: "#contact",
      },
      {
        emoji: "🍹",
        title: "Soju Cocktails",
        body: "Creative drinks featuring premium soju.",
        ctaLabel: "Explore Drinks →",
        ctaHref: "#contact",
      },
    ],
  },

  // ----------------------------------------------------------
  // PRESS QUOTE
  // ----------------------------------------------------------
  pressQuote: {
    enabled: true,
    quote:
      "'Salt + Soju offers an authentic Korean experience with a modern twist.'",
    author: "Local Food Reviewer",
    source: "",
  },

  // ----------------------------------------------------------
  // SPECIALS
  // ----------------------------------------------------------
  specials: {
    enabled: false,
    items: [],
  },

  // ----------------------------------------------------------
  // FOOTER
  // ----------------------------------------------------------
  footer: {
    enabled: true,
    copyright: "© 2024 Salt + Soju",
    links: [
      { label: "Privacy Policy", href: "#" },
      { label: "Terms of Service", href: "#" },
    ],
  },
};
