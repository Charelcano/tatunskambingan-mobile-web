export interface MenuItem {
  id: string;
  name: string;
  category: string;
  price: number;
  description: string;
  image: string;
  addOns?: AddOn[];
  isBestSeller?: boolean;
}

export interface AddOn {
  id: string;
  name: string;
  price: number;
}

export interface MenuCategory {
  id: string;
  name: string;
  icon?: string;
}

export const categories: MenuCategory[] = [
  { id: "best-sellers", name: "Best Sellers" },
  { id: "meat", name: "Meat" },
  { id: "fish", name: "Fish" },
  { id: "vegetables", name: "Vegetables" },
  { id: "dessert", name: "Dessert" },
  { id: "drinks", name: "Drinks" },
  { id: "add-ons", name: "Add-ons" },
];

export const addOns: AddOn[] = [
  { id: "addon-1", name: "Extra Rice", price: 25 },
  { id: "addon-2", name: "Extra Sauce", price: 15 },
  { id: "addon-3", name: "Fried Egg", price: 20 },
  { id: "addon-4", name: "Extra Meat", price: 50 },
  { id: "addon-5", name: "Vegetables Mix", price: 30 },
];

export const menuItems: MenuItem[] = [
  // Best Sellers
  {
    id: "item-1",
    name: "Sinigang na Baka",
    category: "best-sellers",
    price: 199,
    description: "Tender beef in a savory tamarind-based stew with vegetables. A Filipino classic comfort food.",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&h=500&fit=crop",
    isBestSeller: true,
    addOns: [
      { id: "addon-1", name: "Extra Rice", price: 25 },
      { id: "addon-3", name: "Fried Egg", price: 20 },
    ],
  },
  {
    id: "item-2",
    name: "Papaitan",
    category: "best-sellers",
    price: 189,
    description: "Goat meat cooked in a bitter broth with bile and spices. An acquired taste for adventurous eaters.",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&h=500&fit=crop",
    isBestSeller: true,
    addOns: [
      { id: "addon-1", name: "Extra Rice", price: 25 },
      { id: "addon-2", name: "Extra Sauce", price: 15 },
    ],
  },
  {
    id: "item-3",
    name: "Kampukan",
    category: "best-sellers",
    price: 189,
    description: "Goat meat stew with liver and other offal, cooked in a rich broth. Specialty of the house.",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&h=500&fit=crop",
    isBestSeller: true,
    addOns: [
      { id: "addon-1", name: "Extra Rice", price: 25 },
      { id: "addon-4", name: "Extra Meat", price: 50 },
    ],
  },
  {
    id: "item-4",
    name: "Dinuguan",
    category: "best-sellers",
    price: 189,
    description: "Pork blood stew with meat and spices, cooked in a savory sauce. Traditional Filipino delicacy.",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&h=500&fit=crop",
    isBestSeller: true,
    addOns: [
      { id: "addon-1", name: "Extra Rice", price: 25 },
      { id: "addon-2", name: "Extra Sauce", price: 15 },
    ],
  },
  {
    id: "item-5",
    name: "Crispy Pork Sisig",
    category: "best-sellers",
    price: 199,
    description: "Chopped pork with liver and spices, cooked until crispy. Served sizzling hot on a cast iron plate.",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&h=500&fit=crop",
    isBestSeller: true,
    addOns: [
      { id: "addon-1", name: "Extra Rice", price: 25 },
      { id: "addon-3", name: "Fried Egg", price: 20 },
    ],
  },

  // Meat Category
  {
    id: "item-6",
    name: "Kaldereta",
    category: "meat",
    price: 209,
    description: "Goat meat stew with potatoes, carrots, and tomato sauce. Rich and savory.",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&h=500&fit=crop",
    addOns: [
      { id: "addon-1", name: "Extra Rice", price: 25 },
      { id: "addon-5", name: "Vegetables Mix", price: 30 },
    ],
  },
  {
    id: "item-7",
    name: "Beef Kare-Kare",
    category: "meat",
    price: 219,
    description: "Beef and vegetables in a rich peanut sauce. Served with bagoong (shrimp paste).",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&h=500&fit=crop",
    addOns: [
      { id: "addon-1", name: "Extra Rice", price: 25 },
      { id: "addon-4", name: "Extra Meat", price: 50 },
    ],
  },
  {
    id: "item-8",
    name: "Beef Steak",
    category: "meat",
    price: 229,
    description: "Tender beef steak with soy-vinegar sauce. A Filipino twist on a classic.",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&h=500&fit=crop",
    addOns: [
      { id: "addon-1", name: "Extra Rice", price: 25 },
      { id: "addon-3", name: "Fried Egg", price: 20 },
    ],
  },
  {
    id: "item-9",
    name: "Adobo",
    category: "meat",
    price: 189,
    description: "Chicken or pork braised in vinegar, soy sauce, and garlic. The national dish of the Philippines.",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&h=500&fit=crop",
    addOns: [
      { id: "addon-1", name: "Extra Rice", price: 25 },
      { id: "addon-2", name: "Extra Sauce", price: 15 },
    ],
  },

  // Fish Category
  {
    id: "item-10",
    name: "Tilapia Fillet",
    category: "fish",
    price: 199,
    description: "Fresh tilapia fillet, fried until crispy. Served with lemon and tartar sauce.",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&h=500&fit=crop",
    addOns: [
      { id: "addon-1", name: "Extra Rice", price: 25 },
      { id: "addon-2", name: "Extra Sauce", price: 15 },
    ],
  },
  {
    id: "item-11",
    name: "Bangus (Milkfish)",
    category: "fish",
    price: 189,
    description: "Grilled milkfish, a Filipino favorite. Tender and flaky with a delicate flavor.",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&h=500&fit=crop",
    addOns: [
      { id: "addon-1", name: "Extra Rice", price: 25 },
      { id: "addon-5", name: "Vegetables Mix", price: 30 },
    ],
  },
  {
    id: "item-12",
    name: "Shrimp Tempura",
    category: "fish",
    price: 219,
    description: "Crispy battered shrimp served with sweet and spicy dipping sauce.",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&h=500&fit=crop",
    addOns: [
      { id: "addon-1", name: "Extra Rice", price: 25 },
      { id: "addon-2", name: "Extra Sauce", price: 15 },
    ],
  },

  // Vegetables Category
  {
    id: "item-13",
    name: "Pinakbet",
    category: "vegetables",
    price: 149,
    description: "Mixed vegetables with shrimp paste and meat. A nutritious Filipino vegetable dish.",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&h=500&fit=crop",
    addOns: [
      { id: "addon-1", name: "Extra Rice", price: 25 },
      { id: "addon-4", name: "Extra Meat", price: 50 },
    ],
  },
  {
    id: "item-14",
    name: "Laing",
    category: "vegetables",
    price: 139,
    description: "Taro leaves cooked in coconut milk with spices. Creamy and aromatic.",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&h=500&fit=crop",
    addOns: [
      { id: "addon-1", name: "Extra Rice", price: 25 },
      { id: "addon-2", name: "Extra Sauce", price: 15 },
    ],
  },
  {
    id: "item-15",
    name: "Tortang Talong",
    category: "vegetables",
    price: 129,
    description: "Eggplant omelet with ground meat. Crispy on the outside, soft on the inside.",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&h=500&fit=crop",
    addOns: [
      { id: "addon-1", name: "Extra Rice", price: 25 },
      { id: "addon-3", name: "Fried Egg", price: 20 },
    ],
  },

  // Dessert Category
  {
    id: "item-16",
    name: "Ube Cake",
    category: "dessert",
    price: 89,
    description: "Purple yam cake with creamy frosting. A Filipino dessert favorite.",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500&h=500&fit=crop",
    addOns: [],
  },
  {
    id: "item-17",
    name: "Leche Flan",
    category: "dessert",
    price: 79,
    description: "Creamy custard tart with caramel topping. Sweet and decadent.",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500&h=500&fit=crop",
    addOns: [],
  },
  {
    id: "item-18",
    name: "Halo-Halo",
    category: "dessert",
    price: 99,
    description: "Mixed shaved ice with fruits, beans, and sweet syrup. Refreshing and colorful.",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500&h=500&fit=crop",
    addOns: [],
  },

  // Drinks Category
  {
    id: "item-19",
    name: "Mango Juice",
    category: "drinks",
    price: 49,
    description: "Fresh mango juice. Sweet and tropical.",
    image: "https://images.unsplash.com/photo-1600271886742-f049cd1f3033?w=500&h=500&fit=crop",
    addOns: [],
  },
  {
    id: "item-20",
    name: "Iced Tea",
    category: "drinks",
    price: 39,
    description: "Refreshing iced tea. Perfect with Filipino food.",
    image: "https://images.unsplash.com/photo-1600271886742-f049cd1f3033?w=500&h=500&fit=crop",
    addOns: [],
  },
  {
    id: "item-21",
    name: "Calamansi Juice",
    category: "drinks",
    price: 45,
    description: "Fresh calamansi citrus juice. Tangy and refreshing.",
    image: "https://images.unsplash.com/photo-1600271886742-f049cd1f3033?w=500&h=500&fit=crop",
    addOns: [],
  },
];

export function getMenuItemsByCategory(categoryId: string): MenuItem[] {
  return menuItems.filter((item) => item.category === categoryId);
}

export function searchMenuItems(query: string): MenuItem[] {
  const lowerQuery = query.toLowerCase();
  return menuItems.filter(
    (item) =>
      item.name.toLowerCase().includes(lowerQuery) ||
      item.description.toLowerCase().includes(lowerQuery)
  );
}
