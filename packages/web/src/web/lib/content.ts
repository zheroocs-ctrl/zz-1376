export type Lang = "ro" | "en";

export const RESTAURANT = {
  name: "The Wave",
  tagline: { ro: "by Arlington Boutique Hotel", en: "by Arlington Boutique Hotel" },
  address: "Strada Brazda lui Novac 79E, 200690 Craiova",
  phone: "0746 494 835",
  phoneReservations: "0733 466 806",
  email: "restaurantwave@yahoo.com",
  mapsQuery: "The Wave Restaurant Strada Brazda lui Novac 79E Craiova",
  rating: "5.0",
  reviewCount: "130",
  instagram: "https://www.instagram.com/the.wave.lounge/",
  facebook: "https://www.facebook.com/thewaveloungecraiova/",
};

type L = Record<Lang, string>;

export const T = {
  nav: {
    menu: { ro: "Meniu", en: "Menu" } as L,
    about: { ro: "Povestea", en: "Story" } as L,
    gallery: { ro: "Galerie", en: "Gallery" } as L,
    reviews: { ro: "Recenzii", en: "Reviews" } as L,
    contact: { ro: "Contact", en: "Contact" } as L,
    reserve: { ro: "Rezervă", en: "Reserve" } as L,
  },
  hero: {
    eyebrow: { ro: "Bucătărie mediteraneană · Craiova", en: "Mediterranean cuisine · Craiova" } as L,
    title: { ro: "The Wave", en: "The Wave" } as L,
    subtitle: {
      ro: "Esență grecească și italiană, creată cu precizie de Chef Thanos Pantelidis. Rafinament, intimitate și un vibe premium, în inima Craiovei.",
      en: "Greek & Italian essence, crafted with precision by Chef Thanos Pantelidis. Refinement, intimacy and a premium vibe, in the heart of Craiova.",
    } as L,
    ctaReserve: { ro: "Rezervă o masă", en: "Reserve a table" } as L,
    ctaMenu: { ro: "Vezi meniul", en: "Explore the menu" } as L,
    open: { ro: "Deschis zilnic · Închide la 22:00", en: "Open daily · Closes 22:00" } as L,
  },
  about: {
    eyebrow: { ro: "Povestea noastră", en: "Our story" } as L,
    title: { ro: "Un val de gust mediteranean", en: "A wave of Mediterranean taste" } as L,
    body1: {
      ro: "The Wave este un restaurant nou în Craiova, găzduit în incinta Arlington Boutique Hotel. Aici, designul elegant se împletește cu savoarea unor preparate atent gândite.",
      en: "The Wave is a new restaurant in Craiova, set inside the Arlington Boutique Hotel. Here, elegant design meets the flavor of carefully crafted dishes.",
    } as L,
    body2: {
      ro: "Sub îndrumarea Chef-ului Thanos Pantelidis, bucătăria noastră aduce esența Mediteranei — ingrediente proaspete, tehnică precisă și acea căldură familiară a mesei împărtășite.",
      en: "Under Chef Thanos Pantelidis, our kitchen brings the essence of the Mediterranean — fresh ingredients, precise technique, and the familiar warmth of a shared table.",
    } as L,
    chefName: { ro: "Chef Thanos Pantelidis", en: "Chef Thanos Pantelidis" } as L,
    chefRole: { ro: "Bucătar Executiv", en: "Executive Chef" } as L,
    stat1: { ro: "Recenzii Google", en: "Google reviews" } as L,
    stat2: { ro: "Inspirație mediteraneană", en: "Mediterranean inspired" } as L,
    stat3: { ro: "Live cooking în weekend", en: "Live cooking on weekends" } as L,
  },
  menu: {
    eyebrow: { ro: "Selecția bucătarului", en: "Chef's selection" } as L,
    title: { ro: "Preparate de neuitat", en: "Dishes to remember" } as L,
    note: {
      ro: "O selecție din meniul nostru. Meniul complet se schimbă sezonier. Meniul zilei disponibil la prânz.",
      en: "A taste of our menu. The full menu changes seasonally. Daily lunch menu available.",
    } as L,
    categories: {
      starters: { ro: "Începuturi", en: "Starters" } as L,
      mains: { ro: "Feluri principale", en: "Main courses" } as L,
      desserts: { ro: "Deserturi", en: "Desserts" } as L,
    },
  },
  gallery: {
    eyebrow: { ro: "Atmosfera", en: "Ambiance" } as L,
    title: { ro: "Un loc pentru toate serile", en: "A place for every evening" } as L,
  },
  reservation: {
    eyebrow: { ro: "Rezervări", en: "Reservations" } as L,
    title: { ro: "Rezervă o masă", en: "Book a table" } as L,
    subtitle: {
      ro: "Completează formularul și te contactăm pentru confirmare. Pentru rezervări rapide ne poți suna direct.",
      en: "Fill in the form and we'll contact you to confirm. For quick bookings you can also call us directly.",
    } as L,
    name: { ro: "Nume complet", en: "Full name" } as L,
    email: { ro: "Email", en: "Email" } as L,
    phone: { ro: "Telefon", en: "Phone" } as L,
    date: { ro: "Data", en: "Date" } as L,
    time: { ro: "Ora", en: "Time" } as L,
    guests: { ro: "Persoane", en: "Guests" } as L,
    notes: { ro: "Cerințe speciale (opțional)", en: "Special requests (optional)" } as L,
    submit: { ro: "Trimite rezervarea", en: "Send reservation" } as L,
    sending: { ro: "Se trimite...", en: "Sending..." } as L,
    success: {
      ro: "Mulțumim! Am primit rezervarea ta. Te contactăm în curând pentru confirmare.",
      en: "Thank you! We received your reservation. We'll contact you shortly to confirm.",
    } as L,
    error: { ro: "A apărut o eroare. Încearcă din nou.", en: "Something went wrong. Please try again." } as L,
  },
  reviews: {
    eyebrow: { ro: "Ce spun oaspeții", en: "What guests say" } as L,
    title: { ro: "5,0 din 130 de recenzii", en: "5.0 across 130 reviews" } as L,
  },
  contact: {
    eyebrow: { ro: "Vizitează-ne", en: "Visit us" } as L,
    title: { ro: "Ne găsești aici", en: "Find us here" } as L,
    address: { ro: "Adresă", en: "Address" } as L,
    phone: { ro: "Telefon", en: "Phone" } as L,
    email: { ro: "Email", en: "Email" } as L,
    hours: { ro: "Program", en: "Hours" } as L,
    hoursValue: { ro: "Zilnic · 12:00 – 22:00", en: "Daily · 12:00 – 22:00" } as L,
    directions: { ro: "Deschide în Google Maps", en: "Open in Google Maps" } as L,
  },
  footer: {
    tagline: {
      ro: "Bucătărie mediteraneană în inima Craiovei.",
      en: "Mediterranean cuisine in the heart of Craiova.",
    } as L,
    rights: { ro: "Toate drepturile rezervate.", en: "All rights reserved." } as L,
  },
};

export type MenuItem = {
  name: L;
  desc: L;
  price: string;
};

export const MENU: Record<"starters" | "mains" | "desserts", MenuItem[]> = {
  starters: [
    {
      name: { ro: "Salată Caesar", en: "Caesar Salad" },
      desc: { ro: "Salată crocantă, parmezan, crutoane, dressing clasic", en: "Crisp lettuce, parmesan, croutons, classic dressing" },
      price: "45 lei",
    },
    {
      name: { ro: "Calamari la grătar", en: "Grilled Calamari" },
      desc: { ro: "Calamari fragezi, lămâie, ulei de măsline, ierburi", en: "Tender calamari, lemon, olive oil, herbs" },
      price: "58 lei",
    },
    {
      name: { ro: "Onion Rings", en: "Onion Rings" },
      desc: { ro: "Inele de ceapă crocante, sos de casă (opțiune vegană)", en: "Crispy onion rings, house dip (vegan option)" },
      price: "32 lei",
    },
    {
      name: { ro: "Bruschette mediteraneene", en: "Mediterranean Bruschetta" },
      desc: { ro: "Roșii coapte, busuioc, mozzarella di bufala", en: "Roasted tomatoes, basil, buffalo mozzarella" },
      price: "38 lei",
    },
  ],
  mains: [
    {
      name: { ro: "Platou cu pește", en: "Seafood Platter" },
      desc: { ro: "Selecție de pește și fructe de mare, la grătar (1750g)", en: "A grilled selection of fish and seafood (1750g)" },
      price: "393 lei",
    },
    {
      name: { ro: "Paste cu fructe de mare", en: "Seafood Pasta" },
      desc: { ro: "Paste proaspete, creveți, calamar, sos alb cu vin", en: "Fresh pasta, prawns, calamari, white wine sauce" },
      price: "72 lei",
    },
    {
      name: { ro: "Vegetable Wellington", en: "Vegetable Wellington" },
      desc: { ro: "Legume de sezon în aluat foietaj (vegan)", en: "Seasonal vegetables in puff pastry (vegan)" },
      price: "64 lei",
    },
    {
      name: { ro: "File de vită", en: "Beef Tenderloin" },
      desc: { ro: "File maturat, cartofi rustici, sos demi-glace", en: "Aged tenderloin, rustic potatoes, demi-glace" },
      price: "98 lei",
    },
  ],
  desserts: [
    {
      name: { ro: "Clătite The Wave", en: "The Wave Pancakes" },
      desc: { ro: "Clătite fine cu ciocolată și fructe (150g)", en: "Delicate pancakes with chocolate and fruit (150g)" },
      price: "45 lei",
    },
    {
      name: { ro: "Apple Tart Tatin", en: "Apple Tart Tatin" },
      desc: { ro: "Tartă răsturnată cu mere caramelizate (vegan)", en: "Upside-down caramelized apple tart (vegan)" },
      price: "42 lei",
    },
    {
      name: { ro: "Tiramisu", en: "Tiramisu" },
      desc: { ro: "Clasicul italian, mascarpone, cafea espresso", en: "The Italian classic, mascarpone, espresso" },
      price: "40 lei",
    },
  ],
};

export const REVIEWS: { name: string; text: L; }[] = [
  {
    name: "Andreea M.",
    text: {
      ro: "Cea mai bună experiență culinară din Craiova. Preparate rafinate, atmosferă superbă și un personal impecabil.",
      en: "The best dining experience in Craiova. Refined dishes, a superb atmosphere and impeccable staff.",
    },
  },
  {
    name: "Radu P.",
    text: {
      ro: "Bucătăria mediteraneană la superlativ. Platoul cu pește a fost spectaculos. Revenim cu siguranță!",
      en: "Mediterranean cuisine at its finest. The seafood platter was spectacular. We'll definitely be back!",
    },
  },
  {
    name: "Elena D.",
    text: {
      ro: "Ambianță intimă și elegantă, perfectă pentru o seară specială. Live cooking-ul din weekend e un must.",
      en: "Intimate, elegant ambiance, perfect for a special evening. The weekend live cooking is a must.",
    },
  },
];
