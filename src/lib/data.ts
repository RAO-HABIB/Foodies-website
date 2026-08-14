export interface MenuItem {
  id: string;
  name: string;
  category: "starters" | "mains" | "desserts" | "drinks";
  description: string;
  price: string;
  image?: string;
  featured?: boolean;
}

export interface DiningSpace {
  id: string;
  title: string;
  capacity: string;
  tag: string;
  description: string;
  image: string;
  aspectSpan: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: "interior" | "dishes" | "ingredients" | "events";
  image: string;
  alt: string;
  span?: string;
}

export interface PhilosophyItem {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export const SITE_CONFIG = {
  name: "Foodies",
  tagline: "A Michelin-Starred Experience",
  headline: "Culinary Artistry, Redefined.",
  subheadline:
    "An artisanal, Michelin-starred culinary journey rooted in modern European minimalism and seasonal precision.",
  address: "123 Culinary Avenue, 75008 Paris, France",
  phone: "+33 1 23 45 67 89",
  email: "reservations@foodies.com",
  newsletterLink: "#",
  hours: [
    { days: "Tuesday - Thursday", dinner: "6:00 PM - 10:30 PM", lunch: "Closed" },
    { days: "Friday - Saturday", dinner: "5:30 PM - 11:00 PM", lunch: "12:00 PM - 2:00 PM" },
    { days: "Sunday", dinner: "6:00 PM - 10:00 PM", lunch: "12:00 PM - 2:30 PM" },
    { days: "Monday", dinner: "Closed", lunch: "Closed" },
  ],
  navLinks: [
    { label: "Menu", href: "/menu" },
    { label: "About", href: "/about" },
    { label: "Private Dining", href: "/private-dining" },
    { label: "Gallery", href: "/gallery" },
    { label: "Contact", href: "/contact" },
  ],
  footerLinks: [
    { label: "Menu", href: "/menu" },
    { label: "About", href: "/about" },
    { label: "Private Dining", href: "/private-dining" },
    { label: "Gallery", href: "/gallery" },
    { label: "Contact", href: "/contact" },
    { label: "Careers", href: "#" },
    { label: "Privacy Policy", href: "#" },
    { label: "Press Kit", href: "#" },
  ],
};

export const FEATURED_DISHES: MenuItem[] = [
  {
    id: "valrhona-sphere",
    name: "Valrhona Sphere",
    category: "desserts",
    description: "Smoked sea salt, single-origin espresso infusion, gold leaf.",
    price: "$24",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuB1qZoduJzQt7UX3mHz2M9zc8uBOxbH_2J8jZv4Vn02b3fRRjLtkQtcbM-NeFx_FAiC8Y4oBfaGIPao1CSUTN9_pBlFSPhcWQlV-GREeHhkRKeY-maSiS3kW4PsVqnKp5Pzl9qy_7NeVGWT0P7LMelzKiXoRZ8uQTVjXujaR-q3iVokP3-ak26LM_8a2y8lXQ0rtVAXLu-51QOzUK1JLaSkUKm7z5s1u7p8WUx4AVIl6TR84FImXFQo-w",
    featured: true,
  },
  {
    id: "hiramasa-crudo",
    name: "Hiramasa Crudo",
    category: "starters",
    description: "White ponzu, calamansi, fermented green chili, radish.",
    price: "$32",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCIPq2IqZRgKl87Ykn7eLTgDG0i-anfqj88XRrowOQhU6IaqokbX6hdAMbrjzqaH_5g_nWcXeckFZqhbhbyyQqXVbkJk_BnHRMpFQg6buokyGkaPg95IBDPjm8-tOKHl5L6uEDZWQTRYxwEP908wnBi_EIL2c51JMPNl6vXe3YknZDl53Fc-U7GPHEMW32sp2nB7haISWd1bFriY_Lvoo5AuZGItTTo0zkrRIeNG3nLqPBwd4liia8e4g",
    featured: true,
  },
  {
    id: "venison-loin",
    name: "Venison Loin",
    category: "mains",
    description: "Charred leek, blackberry jus, smoked bone marrow.",
    price: "$58",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBhjDAd7nNT9c8IBuzMeLOLLMfbZZIQ4gyDxzChcHmECKq-zQGXPzw7Pz54cMMcn8sNSzokTeJ7Ob46e7Y1frUeg21jqenB4dC61KQKSvxWatEzm7rbWgN2BjNGHX173eUWELBYQpzNQKD22M38mx0YLYtmThxpAM9UrzEqWPUJ4W6M5L4YRKtnsunsuOSYOGYztPjcwZC3T0ZbZ-cLUtNiM0M_30ob_MlXver7VJC9dMy9fyz5qWnBcw",
    featured: true,
  },
];

export const FULL_MENU_ITEMS: MenuItem[] = [
  // Starters
  {
    id: "s1",
    name: "Scallop Crudo",
    category: "starters",
    description: "Finger lime, white soy, jalapeño oil, daikon radish.",
    price: "24",
  },
  {
    id: "s2",
    name: "Wagyu Beef Tartare",
    category: "starters",
    description: "Cured egg yolk, black garlic emulsion, sourdough crisps.",
    price: "28",
  },
  {
    id: "s3",
    name: "Heirloom Tomato Tart",
    category: "starters",
    description: "Whipped ricotta, basil pureé, aged balsamic vinegar.",
    price: "21",
  },
  {
    id: "s4",
    name: "Burrata & Peaches",
    category: "starters",
    description: "Grilled stone fruit, pistachio dukkah, mint, olive oil.",
    price: "22",
  },
  {
    id: "s5",
    name: "Morel Mushroom Velouté",
    category: "starters",
    description: "Truffle foam, roasted hazelnut crunch, wild chervil.",
    price: "26",
  },
  {
    id: "s6",
    name: "Charred Octopus Carpaccio",
    category: "starters",
    description: "Smoked paprika oil, caper berries, preserved Meyer lemon.",
    price: "27",
  },
  // Mains
  {
    id: "m1",
    name: "Glazed Duck Breast",
    category: "mains",
    description: "Lavender honey glaze, parsnip purée, pickled sour cherries.",
    price: "48",
  },
  {
    id: "m2",
    name: "Line-Caught Turbot",
    category: "mains",
    description: "Sea fennel broth, glazed baby leeks, brown butter emulsion.",
    price: "54",
  },
  {
    id: "m3",
    name: "A5 Miyazaki Wagyu",
    category: "mains",
    description: "Charred scallion, fermented black pepper jus, potato mille-feuille.",
    price: "85",
  },
  {
    id: "m4",
    name: "Roasted Celery Root",
    category: "mains",
    description: "Hay-smoked emulsion, fermented mushroom demi-glace, hazelnut.",
    price: "36",
  },
  {
    id: "m5",
    name: "Venison Loin in Juniper Jus",
    category: "mains",
    description: "Braised salsify, blackberry reduction, smoked bone marrow.",
    price: "58",
  },
  // Desserts
  {
    id: "d1",
    name: "Valrhona Dark Sphere",
    category: "desserts",
    description: "Single-origin espresso infusion, gold leaf, smoked fleur de sel.",
    price: "24",
  },
  {
    id: "d2",
    name: "Chamomile & Honey Tart",
    category: "desserts",
    description: "Bee pollen crumble, crisp almond sable, raw milk gelato.",
    price: "20",
  },
  {
    id: "d3",
    name: "Roasted Fig Soufflé",
    category: "desserts",
    description: "Tahitian vanilla bean crème anglaise, cracked black pepper.",
    price: "22",
  },
  {
    id: "d4",
    name: "Bergamot & Olive Oil Cake",
    category: "desserts",
    description: "Yuzu curd, white chocolate velouté, candied lemon thyme.",
    price: "19",
  },
  // Drinks
  {
    id: "dr1",
    name: "Artisanal Champagne Flight",
    category: "drinks",
    description: "Selection of 3 biodynamic grower champagnes (3 x 75ml).",
    price: "65",
  },
  {
    id: "dr2",
    name: "Smoked Rosemary Negroni",
    category: "drinks",
    description: "Botanical gin, artisanal vermouth, charred pine cone bitter.",
    price: "22",
  },
  {
    id: "dr3",
    name: "Sommelier Grand Cru Pairing",
    category: "drinks",
    description: "Seven curated vintage pairings tailored to the tasting menu.",
    price: "115",
  },
  {
    id: "dr4",
    name: "Sparkling Quince Infusion (Non-Alcoholic)",
    category: "drinks",
    description: "Fermented quince, wild juniper, carbonated mountain spring water.",
    price: "16",
  },
];

export const TASTING_MENU = {
  name: "Chef's Tasting Menu",
  price: "145",
  unit: "per person",
  winePairingNote: "Optional wine pairing available upon request ($95 / $145 Grand Cru).",
  description:
    "A seven-course journey through our seasonal offerings, designed to showcase the finest local ingredients and culinary techniques.",
  image:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDEnSLZdI7UZcsk9p0bsNCJntmVZyla815FSWVR0sSWpGdn9hSNIn6EvY-ojMNwc5k-jtx87l5Vc5MWFs_kVSakkPrddmSw7rjJhmJnFUQGy5Fi5rkYnV7PbC7K5pOQNSsCDerMVr7KRQegNdleUhDzAwVq9gIxNp2Npw50BFXwI5G0rft5RlAA4c-wjQQHTw3LLZdRwNd4_kG3j3UZasCE0ank32KBejzD-7d8bQkc_DFNo32JV-BCWw",
};

export const PHILOSOPHY_TENETS: PhilosophyItem[] = [
  {
    id: "seasonal",
    title: "Hyper-Seasonal",
    description: "Our menu dictates itself, shifting weekly based on the absolute peak of the harvest.",
    icon: "eco",
  },
  {
    id: "local",
    title: "Fiercely Local",
    description: "We partner exclusively with artisans within a 50-mile radius, supporting the community.",
    icon: "location_on",
  },
  {
    id: "artisanal",
    title: "Artisanal Craft",
    description: "From our in-house fermentation to hand-thrown ceramics, every detail is considered.",
    icon: "architecture",
  },
];

export const PRIVATE_DINING_SPACES: DiningSpace[] = [
  {
    id: "the-cellar-room",
    title: "The Cellar Room",
    capacity: "Up to 40 Guests",
    tag: "Audio/Visual Equipped",
    description:
      "A spacious private dining area surrounded by floor-to-ceiling glass-enclosed wine racks. A long, elegant oak table commands the center, illuminated by minimalist brass pendant lights.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCFiD1QMxLfteVq0WjXxRWa3Z6rBhsTtx4FsSQXzCznCKHGzIMYT8PMoHBzDcj4eze_aHN981hwpcSlF463aGrq6TZd5qM1K77BnDWucLUWIJM8AedIc0dWcmVjAE1C7uUaVrQdvnFHP6Jn3Np3YWj1NqjOeg3_Eo3AW_6Kyk8SjstD9QyXv0ghHtiDBykL78lWE1GnOYeiUq_9UTWikwNMnAPG9JH_Q1m09Hm0Aems3ceLaraHx_t3lw",
    aspectSpan: "col-span-1 md:col-span-8",
  },
  {
    id: "the-garden-alcove",
    title: "The Garden Alcove",
    capacity: "Up to 12 Guests",
    tag: "Intimate Courtyard View",
    description:
      "An intimate, light-filled private dining space. Tall windows draped in sheer linen look out onto a serene, minimalist courtyard with round table arrangement.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDfN5Bevmf_rxd97495vMXjjGr5TlmewQdhr0cLaiP5OjZntLgSm2U67YuF7Czaaed76_C7pwYWfjkMqkLTB5Ely3eXiX3CRiktM46zLmiW0kmjMycOskx-bLnAavHYzn1BPqoOjHnuTwFLU1i_SFJTN9Vg8zhxmiYClTiGFJZrS30ygCSAcewkOZXsz0G6SjXLqvsFGCrIR3KbyLupOH_TKugy3X-hUIGAj5Nzmzl6anPTi8EgUXUgVA",
    aspectSpan: "col-span-1 md:col-span-4",
  },
  {
    id: "the-library",
    title: "The Library",
    capacity: "Up to 8 Guests",
    tag: "Dark Wood & Privacy",
    description:
      "A moody, intellectual dining sanctum lined with dark wood paneling and curated first-edition culinary volumes. Warm, directional lighting highlights bespoke dinner settings.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDIB0KlfduihSE6inRjW3VwFjp7nOjWR11EzJrKU1rjPl-qF37c0QXDH7A43_2rBQ_UCS_OKb18_e4JF0C-VQsY8VUq3kJ_lQBQ7YdaqmJ93K_BiHO8I7-u89nzeb7DAnZAcWj3aKH0fVX5Mp-eu-q5xLvTgbeWruV-LTbOqtjlUh9zLTK0ScpKJPMWoFmjbdx7NGz9VtFrQS1Ks2rlGXVBrWDl8ePl0StvAnmpWzvOTaoiMOxbc7dPZA",
    aspectSpan: "col-span-1 md:col-span-5",
  },
  {
    id: "the-mezzanine",
    title: "The Mezzanine",
    capacity: "Up to 24 Guests",
    tag: "Panoramic Glass View",
    description:
      "An elevated dining terrace overlooking the main restaurant floor through acoustic soundproof glass. Neutral tones of ivory and taupe with ambient backlighting.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuD8kxVE08PlZigysVhW_DttfYoo7wSdO4f355lGEaxRlLeVFhgoIwivAnNU5nr-umjW-dUB0glQENzmHU2QLMo3FM_d56kFpXSR28T2Ycc1LWT99yqy66su5ourkAI7gMWRuAJzlyVzCHcFAGfoQTlLn81G3P8516Wy4YrlX8Jp1qQXbeb1c32ZdsP3Ha5n4_k4p_pJ_yYJxbPCise0cUSqWDwP9lnX4TAsYNP9jznnjVCXNaaAnncvag",
    aspectSpan: "col-span-1 md:col-span-7",
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "g1",
    title: "Main Dining Room",
    category: "interior",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAMfXhjMVEdJ4aectr0o_etzJ1KAcsJJsLrwp5vlbpuXyBasKmM_urFoLx3GYpD2WAAiCrU9wbabiONzlf0OP3IN63aqHSH4iX41RIhhf9Z6QenTaJBOfQWOCj-WSLj5dYQ5Hv3QhEYPKqTmehImxVYiZnbqk-__HtrczdJY2jwf6Gnk_Z9dZX9bOf16bORTVlPYdWCd8U__3KBBT80OetqhyfOmSpXqoFQRtdib79z3_dpH2AqpMe1Ew",
    alt: "Minimalist European restaurant interior with warm ambient illumination and fine dining tableware.",
  },
  {
    id: "g2",
    title: "Seared Scallop",
    category: "dishes",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuA6LN4aprA-0GVX1RAQGibZ4ULRaWfYj5PIK0XI-PifYHaX-v7RM8npTorbrAqEmLijzr-gv8ug_0FJRbnyedFhGzousjRK58iY67-k3HdDAH9AvlXA217_8jbj70E5W7OmcCVmoExpRDXWdPjxmgcIFP8bWVJl2rPC6xldUqkQhYqK-fI29eplgAthAMvSc-rdBY1toEOScu7gtt0vmv0R62MpXysvQMnMLFDlwCV2NcVDCtxFMyljQA",
    alt: "Delicately plated seared scallop with green pea purée and edible gold leaf.",
  },
  {
    id: "g3",
    title: "Heirloom Harvest",
    category: "ingredients",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuD9NZmLBMgfMA7fhSvA_6wjH1laTbr1xLKBoFDz2ctQZxDZ6TDjlLxW3lJfgdREpp1lgHQ25-Z3dE8WdO7r8ma7FsIlL7lEE6xRh70vDfjhbjJcj5RxkLRjhYJNFGZygLfGlbX0a7oSL8dxxOVaD1AvR0e3MtruouCLf8HaDLT6-OS-TcOh6ZTRTj3VI-nttJEhcjGtaFg6A_UrqlL-OP0B05ILbTjRMHkzbi5kXhjT0j8q0PxXcIC2Rw",
    alt: "Artisanal organic heirloom tomatoes and fragrant fresh basil on rustic slate.",
    span: "md:col-span-2 lg:col-span-2 xl:col-span-2",
  },
  {
    id: "g4",
    title: "Dark Chocolate Sphere",
    category: "dishes",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDSx7nVZltz_sKE9QmHuA95tSD00ezHQ0hKwxnq9u03j2zHdc9e-28616AIC8A1IFX0izhRKfSMJZuIU1FDOCFyp6rMrUM8c3v7kE0DdcuTOqiSTE51Hds-s0oIyaCTDXeuWjLXvjyJwHIsbtW4Nsvyri1DJBhaEyzBIB1Ynm1x5tKoL6Lo7Xi3klvmMTvyomGolGHSedVbCDROKMI7nMdzDJ4WS3NjQswH3L4WCrkeSvM0JJrB8TAqTg",
    alt: "Sculpted dark chocolate sphere with single-origin espresso and caramel drizzle.",
  },
  {
    id: "g5",
    title: "The Cellar Room",
    category: "interior",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuC4rdpT94x1NXWIIB_ZbS4m8i9glhRbHX0FEAs9_G7cD3ZTYhs7k5PqKruIwAH111G-4Sq7ga4T1L88TPOo46qcvlgvwFV2zsrGT3wbglaGutq5UUVtrrUog0khbgH6D3FHEL_g6X-TfKLFFdQXiDo3Fh0XQG2B1wdwYxinSc5SKrKt13_Gp1gnQ_j9f4vKMJJwTiwE4jfBomDvs1CJkoGvTPLE_YhU_JfmFxRTa4CtYea9eS9zg_5G-A",
    alt: "The Cellar Room featuring dark oak table and floor-to-ceiling wine collection.",
  },
  {
    id: "g6",
    title: "Wine Tasting Gala",
    category: "events",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCICKYzyvxtibQtyb6PtfUo9J1dIqm6xvSS8d12DGZ1g2CewRc0BTlXuWTCGGp0_t7-AzGODKTmsF5F7IXYZiitgZwir10eMY-dk78tuz7lLh3vaH0AwmMMGP6hAhYkHu0kJOPeHKPniG1RSGvUdqAW062dMfCLpfK1J7eu3D4Svz3EnCWvUg8fTyFw5uW_O-iN12JON6xGiTg3tX0_wZglT7H80ZDcrAXvK2S81fXAvfG-Beof15dz7A",
    alt: "Exclusive sommelier wine tasting gala in warm ambient atmospheric lighting.",
  },
  {
    id: "g7",
    title: "Handmade Tortellini",
    category: "dishes",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuA9F9SyMoncZaD_LnPy5mbKuyzzzoJZE2mE8Vn64-6naPflES-dqEEALdMduSZXM7rM6vdLxsYY2s32Z8GIY9urFmqICYe35WNpeHA11u0bSj-49qZJOiufEixbIcFwm6mo2PRFlxwej4h4jhMy-Us3ReZypF3Tb2IYEifGMpzqBwbqCw0b1WX-h2lrqBHsqT8z7sjSgODxwu59b1wN66VtJVNxC1MHd1MHo1PeFXYmW25DrOaWxvspWg",
    alt: "Artisanal handmade tortellini in delicate clear broth with edible flowers.",
    span: "md:col-span-2 lg:col-span-2 xl:col-span-1",
  },
];
