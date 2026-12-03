/**
 * Digital Menu Data for Cappuccino Cafe, Ongole.
 * Structured cleanly as normalized categories and items so it can be replaced
 * with a Django REST Framework API response with minimal refactoring.
 */

export const MENU_CATEGORIES = [
  { id: 'hot-coffee', name: 'Hot Coffee', image: '/images/gallery-cappuccino.jpg' },
  { id: 'cold-coffee', name: 'Cold Coffee', image: '/images/gallery-iced-coffee.jpg' },
  { id: 'special-coffee', name: 'Special Coffee', image: '/images/special-vietnamese-latte.jpg' },
  { id: 'matcha', name: 'Matcha', image: '/images/special-mango-matcha.jpg' },
  { id: 'tea', name: 'Tea', image: '/images/gallery-tea.jpg' },
  { id: 'french-toast', name: 'French Toast', image: '/images/special-biscoff-toast.jpg' },
  { id: 'desserts', name: 'Desserts', image: '/images/gallery-desserts.jpg' },
  { id: 'shakes', name: 'Shakes', image: '/images/special-biscoff-shake.jpg' },
  { id: 'affogato', name: 'Affogato', image: '/images/special-biscoff-affogato.jpg' },
  { id: 'snacks', name: 'Snacks', image: '/images/gallery-snacks-pasta.jpg' },
  { id: 'pasta', name: 'Pasta', image: '/images/gallery-snacks-pasta.jpg' },
  { id: 'mojitos', name: 'Mojitos', image: '/images/gallery-mojito.jpg' },
  { id: 'maggi', name: 'Maggi', image: '/images/gallery-snacks-pasta.jpg' },
  { id: 'protein-bowls', name: 'Protein Bowls', image: '/images/gallery-protein-bowl.jpg' },
  { id: 'egg-dishes', name: 'Egg Dishes', image: '/images/story-interior.jpg' },
];

export const MENU_ITEMS = [
  // HOT COFFEE
  { id: 'hc-1', categoryId: 'hot-coffee', name: 'Americano', price: 80 },
  { id: 'hc-2', categoryId: 'hot-coffee', name: 'Double Shot Americano', price: 160 },
  { id: 'hc-3', categoryId: 'hot-coffee', name: 'Cappuccino', price: 99 },
  { id: 'hc-4', categoryId: 'hot-coffee', name: 'Double Shot Cappuccino', price: 160 },
  { id: 'hc-5', categoryId: 'hot-coffee', name: 'Hazelnut Cappuccino', price: 140 },
  { id: 'hc-6', categoryId: 'hot-coffee', name: 'Vanilla Cappuccino', price: 140 },
  { id: 'hc-7', categoryId: 'hot-coffee', name: 'Caramel Cappuccino', price: 150 },
  { id: 'hc-8', categoryId: 'hot-coffee', name: 'Cortado', price: 180 },
  { id: 'hc-9', categoryId: 'hot-coffee', name: 'Americano Sunrise', price: 180 },
  { id: 'hc-10', categoryId: 'hot-coffee', name: 'Hot White Mocha', price: 180 },
  { id: 'hc-11', categoryId: 'hot-coffee', name: 'Black Mocha', price: 180 },
  { id: 'hc-12', categoryId: 'hot-coffee', name: 'Hot Chocolate', price: 220 },
  { id: 'hc-13', categoryId: 'hot-coffee', name: 'Black Coffee', price: 50 },
  { id: 'hc-14', categoryId: 'hot-coffee', name: 'Bullet Coffee', price: 99 },

  // COLD COFFEE
  { id: 'cc-1', categoryId: 'cold-coffee', name: 'Iced Americano', price: 130 },
  { id: 'cc-2', categoryId: 'cold-coffee', name: 'Iced Cappuccino', price: 140 },
  { id: 'cc-3', categoryId: 'cold-coffee', name: 'Iced Caramel Latte', price: 160 },
  { id: 'cc-4', categoryId: 'cold-coffee', name: 'Iced Blue Vanilla Latte', price: 170 },
  { id: 'cc-5', categoryId: 'cold-coffee', name: 'Iced Pink Espresso Latte', price: 190 },
  { id: 'cc-6', categoryId: 'cold-coffee', name: 'Iced Orange Green Coffee', price: 190 },
  { id: 'cc-7', categoryId: 'cold-coffee', name: 'Orange Tonic Espresso', price: 190 },
  { id: 'cc-8', categoryId: 'cold-coffee', name: 'Iced Strawberry Latte', price: 190 },
  { id: 'cc-9', categoryId: 'cold-coffee', name: 'Iced Mango Coconut Latte', price: 220 },
  { id: 'cc-10', categoryId: 'cold-coffee', name: 'Iced Honey Oat Latte', price: 220 },
  { id: 'cc-11', categoryId: 'cold-coffee', name: 'Iced Taro Latte', price: 220 },
  { id: 'cc-12', categoryId: 'cold-coffee', name: 'Iced Chocolate Cream Latte', price: 220 },
  { id: 'cc-13', categoryId: 'cold-coffee', name: 'Iced Taro Pink Latte', price: 240 },

  // SPECIAL COFFEE
  {
    id: 'sc-1',
    categoryId: 'special-coffee',
    name: 'Vietnamese Coffee Latte',
    price: 220,
    signature: true,
    image: '/images/special-vietnamese-latte.jpg',
  },
  { id: 'sc-2', categoryId: 'special-coffee', name: 'Espresso Cream Latte', price: 220 },
  { id: 'sc-3', categoryId: 'special-coffee', name: 'Apple Cream Foam Coffee', price: 220 },
  {
    id: 'sc-4',
    categoryId: 'special-coffee',
    name: 'Cranberry Mont Blanc',
    price: 240,
    signature: true,
    image: '/images/special-cranberry-montblanc.jpg',
  },

  // MATCHA
  { id: 'ma-1', categoryId: 'matcha', name: 'Classic Matcha', price: 170 },
  { id: 'ma-2', categoryId: 'matcha', name: 'Spanish Matcha', price: 190 },
  {
    id: 'ma-3',
    categoryId: 'matcha',
    name: 'Mango Cloud Matcha',
    price: 210,
    signature: true,
    image: '/images/special-mango-matcha.jpg',
  },
  { id: 'ma-4', categoryId: 'matcha', name: 'Blueberry Matcha', price: 220 },
  { id: 'ma-5', categoryId: 'matcha', name: 'Mango Coco Paradise', price: 220 },
  { id: 'ma-6', categoryId: 'matcha', name: 'Matcha With Oat Milk', price: 240 },
  { id: 'ma-7', categoryId: 'matcha', name: 'Matcha With Date Milk', price: 240 },
  { id: 'ma-8', categoryId: 'matcha', name: 'Strawberry Matcha', price: 240 },

  // TEA
  { id: 'te-1', categoryId: 'tea', name: 'Hibiscus Cinnamon Tea', price: 60 },
  { id: 'te-2', categoryId: 'tea', name: 'Turmeric Ginger Tea', price: 60 },
  { id: 'te-3', categoryId: 'tea', name: 'Green Tea', price: 60 },
  { id: 'te-4', categoryId: 'tea', name: 'Kashmiri Kahwa Tea', price: 70 },
  { id: 'te-5', categoryId: 'tea', name: 'Ashwagandha Organic Green Tea', price: 70 },
  { id: 'te-6', categoryId: 'tea', name: 'Darjeeling Green Tea', price: 70 },
  { id: 'te-7', categoryId: 'tea', name: 'Mint Green Tea', price: 70 },
  { id: 'te-8', categoryId: 'tea', name: 'Chamomile Green Tea', price: 70 },
  { id: 'te-9', categoryId: 'tea', name: 'Dandelion Ginger Tea', price: 70 },
  { id: 'te-10', categoryId: 'tea', name: 'Jasmine Green Tea', price: 70 },
  { id: 'te-11', categoryId: 'tea', name: 'Honey Lemon Tea', price: 70 },
  { id: 'te-12', categoryId: 'tea', name: 'Detox Tea', price: 80 },

  // FRENCH TOAST
  { id: 'ft-1', categoryId: 'french-toast', name: 'Honey Cinnamon French Toast', price: 149 },
  { id: 'ft-2', categoryId: 'french-toast', name: 'Coco French Toast', price: 160 },
  { id: 'ft-3', categoryId: 'french-toast', name: 'Oreo French Toast', price: 170 },
  { id: 'ft-4', categoryId: 'french-toast', name: 'Banana & Honey French Toast', price: 190 },
  {
    id: 'ft-5',
    categoryId: 'french-toast',
    name: 'Lotus Biscoff French Toast',
    price: 220,
    signature: true,
    image: '/images/special-biscoff-toast.jpg',
  },
  { id: 'ft-6', categoryId: 'french-toast', name: 'Nutella French Toast', price: 240 },
  { id: 'ft-7', categoryId: 'french-toast', name: 'Caramelized Peanut French Toast', price: 250 },
  { id: 'ft-8', categoryId: 'french-toast', name: 'Coco Nutella French Toast', price: 270 },
  { id: 'ft-9', categoryId: 'french-toast', name: 'Berry Bliss French Toast', price: 280 },

  // DESSERTS
  { id: 'de-1', categoryId: 'desserts', name: 'Curly Churros', price: 180, image: '/images/gallery-desserts.jpg' },
  { id: 'de-2', categoryId: 'desserts', name: 'Bambolonis', price: 220 },

  // SHAKES
  { id: 'sh-1', categoryId: 'shakes', name: 'Vanilla Shake', price: 120 },
  { id: 'sh-2', categoryId: 'shakes', name: 'Caramel Shake', price: 130 },
  { id: 'sh-3', categoryId: 'shakes', name: 'Oreo Shake', price: 130 },
  { id: 'sh-4', categoryId: 'shakes', name: 'Chocolate Shake', price: 140 },
  { id: 'sh-5', categoryId: 'shakes', name: 'Strawberry Banana Shake', price: 130 },
  {
    id: 'sh-6',
    categoryId: 'shakes',
    name: 'Lotus Biscoff Shake',
    price: 220,
    signature: true,
    image: '/images/special-biscoff-shake.jpg',
  },
  { id: 'sh-7', categoryId: 'shakes', name: 'Dry Fruit Shake', price: 220 },

  // AFFOGATO
  { id: 'af-1', categoryId: 'affogato', name: 'Classic Affogato', price: 180 },
  { id: 'af-2', categoryId: 'affogato', name: 'Mocha Affogato', price: 220 },
  { id: 'af-3', categoryId: 'affogato', name: 'Caramel Affogato', price: 220 },
  {
    id: 'af-4',
    categoryId: 'affogato',
    name: 'Lotus Biscoff Affogato',
    price: 240,
    signature: true,
    image: '/images/special-biscoff-affogato.jpg',
  },
  { id: 'af-5', categoryId: 'affogato', name: 'Almond Affogato', price: 260 },

  // SNACKS
  { id: 'sn-1', categoryId: 'snacks', name: 'French Fries', price: 130 },
  { id: 'sn-2', categoryId: 'snacks', name: 'Onion Rings', price: 150 },
  { id: 'sn-3', categoryId: 'snacks', name: 'Cheese Balls', price: 160 },
  { id: 'sn-4', categoryId: 'snacks', name: 'Veg Momos', price: 160 },
  { id: 'sn-5', categoryId: 'snacks', name: 'Veg Momos With Hot Sauce', price: 170 },
  { id: 'sn-6', categoryId: 'snacks', name: 'Chicken Momos', price: 170 },
  { id: 'sn-7', categoryId: 'snacks', name: 'Chicken Momos With Hot Sauce', price: 180 },
  { id: 'sn-8', categoryId: 'snacks', name: 'Chicken Wings', price: 260 },
  { id: 'sn-9', categoryId: 'snacks', name: 'Loaded Chicken Fries', price: 280 },

  // PASTA
  { id: 'pa-1', categoryId: 'pasta', name: 'Regular Pasta', price: 160 },
  { id: 'pa-2', categoryId: 'pasta', name: 'Red Sauce Pasta', price: 180 },
  { id: 'pa-3', categoryId: 'pasta', name: 'Alfredo White Sauce Pasta', price: 250, image: '/images/gallery-snacks-pasta.jpg' },

  // MOJITOS
  { id: 'mo-1', categoryId: 'mojitos', name: 'Lime Mint Mojito', price: 90, image: '/images/gallery-mojito.jpg' },
  { id: 'mo-2', categoryId: 'mojitos', name: 'Virgin Mojito', price: 110 },
  { id: 'mo-3', categoryId: 'mojitos', name: 'Blue Lagoon Mojito', price: 110 },
  { id: 'mo-4', categoryId: 'mojitos', name: 'Green Apple Mojito', price: 130 },

  // MAGGI
  { id: 'mg-1', categoryId: 'maggi', name: 'Classic Maggi', price: 90 },
  { id: 'mg-2', categoryId: 'maggi', name: 'Butter Maggi', price: 99 },
  { id: 'mg-3', categoryId: 'maggi', name: 'Masala Maggi', price: 120 },
  { id: 'mg-4', categoryId: 'maggi', name: 'Egg Maggi', price: 130 },
  { id: 'mg-5', categoryId: 'maggi', name: 'Schezwan Maggi', price: 130 },
  { id: 'mg-6', categoryId: 'maggi', name: 'Cheese Maggi', price: 140 },

  // PROTEIN BOWLS
  { id: 'pb-1', categoryId: 'protein-bowls', name: 'Greek Yogurt Bowl', price: 260, image: '/images/gallery-protein-bowl.jpg' },
  { id: 'pb-2', categoryId: 'protein-bowls', name: 'Mango Chia Oat Bowl', price: 270 },
  { id: 'pb-3', categoryId: 'protein-bowls', name: 'Coffee Yogurt Bowl', price: 270 },
  { id: 'pb-4', categoryId: 'protein-bowls', name: 'Strawberry Yogurt Bowl', price: 290 },
  { id: 'pb-5', categoryId: 'protein-bowls', name: 'Blueberry Yogurt Bowl', price: 290 },
  { id: 'pb-6', categoryId: 'protein-bowls', name: 'Egg & Bread Protein Bowl', price: 240 },
  { id: 'pb-7', categoryId: 'protein-bowls', name: 'Paneer Protein Bowl', price: 280 },
  { id: 'pb-8', categoryId: 'protein-bowls', name: 'Grilled Chicken Bowl', price: 299 },
  { id: 'pb-9', categoryId: 'protein-bowls', name: 'Grilled Chicken With Omelette', price: 320 },
  { id: 'pb-10', categoryId: 'protein-bowls', name: 'Scrambled Eggs With Bread', price: 260 },

  // EGG DISHES
  { id: 'eg-1', categoryId: 'egg-dishes', name: 'Half-Boiled Omelette', price: 99 },
  { id: 'eg-2', categoryId: 'egg-dishes', name: 'Double Egg Bread Omelette', price: 120 },
  { id: 'eg-3', categoryId: 'egg-dishes', name: 'Boiled Eggs With Spices (4 eggs)', price: 130 },
  { id: 'eg-4', categoryId: 'egg-dishes', name: 'Cheese Omelette', price: 139 },
];

export function getWhatsAppEnquiryUrl(productName, price) {
  const message = `Hello Cappuccino Cafe, I would like to enquire about ${productName} priced at ₹${price}.`;
  return `https://wa.me/917660923954?text=${encodeURIComponent(message)}`;
}
