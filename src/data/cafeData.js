export const CAFE_INFO = {
  brandName: 'Cappuccino Cafe',
  brandWordmark: 'CAPPUCCINO CAFE',
  tagline: 'Your Everyday Coffee Escape',
  category: 'Coffee Shop',
  address: {
    line1: 'Mangamuru Road, Near SBI Bank,',
    line2: 'Pandaripuram, Ongole,',
    line3: 'Andhra Pradesh 523001.',
    full: 'Mangamuru Road, Near SBI Bank, Pandaripuram, Ongole, Andhra Pradesh 523001.',
  },
  phone: '+91 7660923954',
  phoneHref: 'tel:+917660923954',
  whatsappNumber: '917660923954',
  whatsappBaseUrl: 'https://wa.me/917660923954',
  mapsUrl: 'https://maps.app.goo.gl/Cv91rYCmHHwzjV4o9',
  hours: {
    label: 'Every day: 7:00 AM – 10:30 PM',
    short: '7:00 AM – 10:30 PM',
    days: 'Open Daily',
  },
  rating: {
    score: '4.2',
    outOf: '5',
    totalReviews: 164,
  },
  services: ['Outdoor Seating', 'Delivery', 'Takeaway', 'Dine-in'],
  highlights: [
    'Great Coffee',
    'Great Desserts',
    'Great Tea Selection',
    'Good for Working on a Laptop',
    'Casual and Trendy Atmosphere',
  ],
  reviewThemes: [
    {
      title: 'Affordable Prices',
      summary: 'Accessible everyday pricing across specialty coffees, teas, and cafe plates.',
    },
    {
      title: 'Variety of Coffees',
      summary: 'From classic espresso and bullet coffee to iced botanical lattes and Vietnamese brews.',
    },
    {
      title: 'Good Taste',
      summary: 'Consistent craft across signature Biscoff creations, matcha pours, and warm food.',
    },
    {
      title: 'Pleasant Ambience',
      summary: 'A casual, contemporary setting designed for unhurried catch-ups and focused work.',
    },
  ],
};

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Our Story', href: '#our-story' },
  { label: 'Menu', href: '#menu' },
  { label: 'Signature Specials', href: '#specials' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

export const SIGNATURE_SPECIALS = [
  {
    id: 'lotus-biscoff-french-toast',
    name: 'Lotus Biscoff French Toast',
    price: 220,
    category: 'French Toast',
    editorialNumber: '01',
    subtitle: 'House Plate',
    image: '/images/special-biscoff-toast.jpg',
    imageAlt: 'Warm caramelized Lotus Biscoff French Toast plated at Cappuccino Cafe',
  },
  {
    id: 'lotus-biscoff-shake',
    name: 'Lotus Biscoff Shake',
    price: 220,
    category: 'Shakes',
    editorialNumber: '02',
    subtitle: 'Chilled Indulgence',
    image: '/images/special-biscoff-shake.jpg',
    imageAlt: 'Creamy Lotus Biscoff Shake served chilled in a tall glass',
  },
  {
    id: 'lotus-biscoff-affogato',
    name: 'Lotus Biscoff Affogato',
    price: 240,
    category: 'Affogato',
    editorialNumber: '03',
    subtitle: 'Espresso Dessert',
    image: '/images/special-biscoff-affogato.jpg',
    imageAlt: 'Hot espresso poured over ice cream with Lotus Biscoff crumble',
  },
  {
    id: 'cranberry-mont-blanc',
    name: 'Cranberry Mont Blanc',
    price: 240,
    category: 'Special Coffee',
    editorialNumber: '04',
    subtitle: 'Layered Specialty',
    image: '/images/special-cranberry-montblanc.jpg',
    imageAlt: 'Layered Cranberry Mont Blanc specialty iced coffee',
  },
  {
    id: 'mango-cloud-matcha',
    name: 'Mango Cloud Matcha',
    price: 210,
    category: 'Matcha',
    editorialNumber: '05',
    subtitle: 'Matcha Bar',
    image: '/images/special-mango-matcha.jpg',
    imageAlt: 'Iced Mango Cloud Matcha layered in a clear glass',
  },
  {
    id: 'vietnamese-coffee-latte',
    name: 'Vietnamese Coffee Latte',
    price: 220,
    category: 'Special Coffee',
    editorialNumber: '06',
    subtitle: 'Signature Pour',
    image: '/images/special-vietnamese-latte.jpg',
    imageAlt: 'Vietnamese Coffee Latte with rich coffee and condensed milk over ice',
  },
];

export const GALLERY_ITEMS = [
  {
    id: 'gal-cappuccino',
    title: 'Crafted Cappuccino',
    category: 'Hot Coffee',
    image: '/images/gallery-cappuccino.jpg',
    alt: 'Freshly poured cappuccino with microfoam latte art in ceramic cup',
    layout: 'tall',
  },
  {
    id: 'gal-iced-coffee',
    title: 'Iced Coffee Craft',
    category: 'Cold Coffee',
    image: '/images/gallery-iced-coffee.jpg',
    alt: 'Chilled iced coffee swirling with milk in natural cafe light',
    layout: 'standard',
  },
  {
    id: 'gal-matcha',
    title: 'Matcha Bar',
    category: 'Matcha',
    image: '/images/special-mango-matcha.jpg',
    alt: 'Vibrant iced matcha latte served in glass',
    layout: 'standard',
  },
  {
    id: 'gal-french-toast',
    title: 'French Toast Plates',
    category: 'French Toast',
    image: '/images/special-biscoff-toast.jpg',
    alt: 'Caramelized French toast served on stoneware plate',
    layout: 'wide',
  },
  {
    id: 'gal-desserts',
    title: 'Warm Desserts',
    category: 'Desserts',
    image: '/images/gallery-desserts.jpg',
    alt: 'Crisp churros and sweet cafe desserts',
    layout: 'standard',
  },
  {
    id: 'gal-interior',
    title: 'The Space Inside',
    category: 'Cafe Interior',
    image: '/images/story-interior.jpg',
    alt: 'Warm contemporary coffee shop interior with wooden seating',
    layout: 'wide',
  },
  {
    id: 'gal-food-snacks',
    title: 'Kitchen & Plates',
    category: 'Food & Snacks',
    image: '/images/gallery-snacks-pasta.jpg',
    alt: 'Pasta and cafe snacks served fresh for dine-in',
    layout: 'standard',
  },
];

export const EXPERIENCE_FEATURES = [
  {
    id: 'coffee-desserts',
    title: 'Coffee & Desserts',
    description:
      'Pair classic hot pours, iced signature coffees, and ceremonial matcha with warm French toast, churros, bambolonis, and affogatos.',
  },
  {
    id: 'comfortable-seating',
    title: 'Comfortable Seating',
    description:
      'Relaxed indoor tables crafted for lingering conversations, quick solo espresso breaks, or unhurried evening catch-ups.',
  },
  {
    id: 'outdoor-seating',
    title: 'Outdoor Seating',
    description:
      'Breezy outdoor tables ideal for Ongole mornings at 7:00 AM or laid-back twilight coffees with friends.',
  },
  {
    id: 'laptop-friendly',
    title: 'Laptop-Friendly Atmosphere',
    description:
      'Calm ambient energy and welcoming seating tailored for remote work, reading, study sessions, and creative focus.',
  },
];
