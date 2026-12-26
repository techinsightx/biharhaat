export type Product = {
  id: string;
  title: string;
  titleHi: string;
  price: number; // INR
  unit: string; // e.g. "250 g"
  category: string;
  district: string;
  seller: string;
  stock: number;
  image?: string; // Cloudinary URL, baad mein
};

// Abhi sample data. Firestore banne ke baad yahan se hata denge.
export const PRODUCTS: Product[] = [
  { id: "makhana-250", title: "Phool Makhana", titleHi: "फूल मखाना", price: 399, unit: "250 g", category: "Makhana", district: "Darbhanga", seller: "Mithila Makhana Farm", stock: 40 },
  { id: "makhana-roasted", title: "Roasted Makhana (Peri Peri)", titleHi: "भुना मखाना", price: 189, unit: "100 g", category: "Makhana", district: "Madhubani", seller: "Kosi Foods", stock: 25 },
  { id: "sattu-500", title: "Chana Sattu", titleHi: "चना सत्तू", price: 120, unit: "500 g", category: "Sattu", district: "Patna", seller: "Ganga Sattu Bhandar", stock: 60 },
  { id: "sattu-mix", title: "Sattu Ready Mix", titleHi: "सत्तू रेडी मिक्स", price: 160, unit: "400 g", category: "Sattu", district: "Saran", seller: "Ganga Sattu Bhandar", stock: 18 },
  { id: "madhubani-print", title: "Madhubani Painting (A3 Print)", titleHi: "मधुबनी पेंटिंग", price: 1450, unit: "1 piece", category: "Madhubani Art", district: "Madhubani", seller: "Ranti Kala Kendra", stock: 6 },
  { id: "madhubani-coaster", title: "Madhubani Coaster Set", titleHi: "मधुबनी कोस्टर सेट", price: 499, unit: "set of 4", category: "Madhubani Art", district: "Madhubani", seller: "Ranti Kala Kendra", stock: 14 },
  { id: "silk-saree", title: "Tussar Silk Saree", titleHi: "तसर सिल्क साड़ी", price: 5200, unit: "1 piece", category: "Bhagalpuri Silk", district: "Bhagalpur", seller: "Champanagar Bunkar Samiti", stock: 4 },
  { id: "silk-dupatta", title: "Bhagalpuri Silk Dupatta", titleHi: "भागलपुरी दुपट्टा", price: 1250, unit: "1 piece", category: "Bhagalpuri Silk", district: "Bhagalpur", seller: "Champanagar Bunkar Samiti", stock: 9 },
  { id: "litchi-1kg", title: "Shahi Litchi", titleHi: "शाही लीची", price: 450, unit: "1 kg", category: "Shahi Litchi", district: "Muzaffarpur", seller: "Bochaha Orchards", stock: 30 },
  { id: "litchi-honey", title: "Litchi Honey", titleHi: "लीची शहद", price: 340, unit: "500 g", category: "Shahi Litchi", district: "Muzaffarpur", seller: "Bochaha Orchards", stock: 12 },
];

export const getProduct = (id: string) => PRODUCTS.find((p) => p.id === id);

export const formatINR = (n: number) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);