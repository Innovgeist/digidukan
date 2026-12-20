export const appUrl = (process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000").replace(/\/$/, "");

export const demoShopSlug = process.env.NEXT_PUBLIC_DEMO_SHOP_SLUG ?? "raj-ka-dhaba";

export const salesWhatsApp = (process.env.NEXT_PUBLIC_SALES_WHATSAPP ?? "").replace(/[^0-9]/g, "");

export const paidPlanPrice = process.env.NEXT_PUBLIC_PAID_PLAN_PRICE ?? "";

export function salesWhatsAppUrl(message: string): string | null {
  if (!salesWhatsApp) return null;
  return `https://wa.me/${salesWhatsApp}?text=${encodeURIComponent(message)}`;
}

export function shopHost(): string {
  return appUrl.replace(/^https?:\/\//, "");
}

export type DemoItem = {
  id: string;
  name: string;
  price: number;
  oldPrice?: number;
  category: string;
  dietaryType?: "VEG" | "NON_VEG" | "EGG";
  isBestseller?: boolean;
  image?: string;
};

export type DemoShop = {
  key: "restaurant" | "boutique" | "salon";
  name: string;
  slug: string;
  description: string;
  city: string;
  primaryColor: string;
  banner?: string;
  categories: string[];
  items: DemoItem[];
};

export const demoShops: DemoShop[] = [
  {
    key: "restaurant",
    name: "Raj Ka Dhaba",
    slug: "raj-ka-dhaba",
    description: "North Indian street food and thali meals.",
    city: "Lajpat Nagar, Delhi",
    primaryColor: "#2563EB",
    banner: "Free delivery on orders above ₹300!",
    categories: ["Starters", "Main Course", "Beverages"],
    items: [
      { id: "r1", name: "Dal Makhani", image: "/demo/food/dal-makhani.jpg", price: 180, category: "Main Course", dietaryType: "VEG", isBestseller: true },
      { id: "r2", name: "Butter Chicken", image: "/demo/food/butter-chicken.jpg", price: 280, category: "Main Course", dietaryType: "NON_VEG", isBestseller: true },
      { id: "r3", name: "Paneer Tikka", image: "/demo/food/paneer-tikka.jpg", price: 220, category: "Starters", dietaryType: "VEG" },
      { id: "r4", name: "Chicken Seekh Kebab", image: "/demo/food/seekh-kebab.jpg", price: 280, oldPrice: 320, category: "Starters", dietaryType: "NON_VEG" },
      { id: "r5", name: "Mango Lassi", image: "/demo/food/mango-lassi.jpg", price: 80, category: "Beverages", dietaryType: "VEG" },
      { id: "r6", name: "Masala Chai", image: "/demo/food/masala-chai.jpg", price: 30, category: "Beverages", dietaryType: "VEG" },
    ],
  },
  {
    key: "boutique",
    name: "Priya Couture",
    slug: "priya-couture",
    description: "Handcrafted ethnic wear and fusion fashion.",
    city: "Linking Road, Mumbai",
    primaryColor: "#7C3AED",
    banner: "Wedding season collection is here",
    categories: ["Sarees", "Kurtis", "Accessories"],
    items: [
      { id: "b1", name: "Banarasi Silk Saree", image: "/demo/boutique/banarasi-saree.jpg", price: 4500, category: "Sarees", isBestseller: true },
      { id: "b2", name: "Block Print Anarkali", price: 1800, category: "Kurtis", isBestseller: true },
      { id: "b3", name: "Chanderi Cotton Saree", image: "/demo/boutique/chanderi-saree.jpg", price: 2200, category: "Sarees" },
      { id: "b4", name: "Chikankari Kurti", price: 1400, oldPrice: 1650, category: "Kurtis" },
      { id: "b5", name: "Kundan Earrings", image: "/demo/boutique/kundan-earrings.jpg", price: 650, category: "Accessories" },
      { id: "b6", name: "Embroidered Potli Bag", price: 550, category: "Accessories" },
    ],
  },
  {
    key: "salon",
    name: "Vikram's Style Studio",
    slug: "vikram-salon",
    description: "Men's grooming and styling.",
    city: "Koramangala, Bengaluru",
    primaryColor: "#334155",
    categories: ["Haircuts", "Grooming"],
    items: [
      { id: "s1", name: "Classic Haircut", image: "/demo/salon/classic-haircut.jpg", price: 300, category: "Haircuts", isBestseller: true },
      { id: "s2", name: "Fade Haircut", image: "/demo/salon/fade-haircut.jpg", price: 400, category: "Haircuts" },
      { id: "s3", name: "Beard Trim & Shape", image: "/demo/salon/beard-trim.jpg", price: 200, category: "Grooming", isBestseller: true },
      { id: "s4", name: "Royal Facial", image: "/demo/salon/facial.jpg", price: 600, oldPrice: 750, category: "Grooming" },
      { id: "s5", name: "Hair Color", price: 800, category: "Haircuts" },
      { id: "s6", name: "Head Massage", image: "/demo/salon/head-massage.jpg", price: 250, category: "Grooming" },
    ],
  },
];
