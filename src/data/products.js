export const formatPrice = (amount) => `₹${Number(amount).toLocaleString("en-IN")}`;

export const ALL_SIZES = ["0-2Y", "2-5Y", "5-8Y", "8-12Y"];

export const WHATSAPP_NUMBER = "919822000000"; // Replace with store's real WhatsApp number

export const getWhatsAppOrderUrl = (itemName, size, price) => {
  const text = `Hi KiddoCloud Pune! I want to order:\n• Item: ${itemName}\n• Size: ${size}\n• Price: ${formatPrice(price)}\nPlease confirm availability (COD / UPI).`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
};

export const products = [
  {
    id: 1,
    title: "Sky Blue Cotton Shirt & Shorts",
    category: "Daily Wear",
    age: "2-5Y",
    price: 1299,
    isNew: true,
    badge: "Bestseller",
    img: "https://images.unsplash.com/photo-1503919545889-aef636e10ad4?auto=format&fit=crop&w=700&q=80",
    alt: "Child wearing a casual cotton shirt and shorts outfit",
    desc: "Soft 100% cotton shirt and matching shorts with an easy elastic waist for all-day play.",
  },
  {
    id: 2,
    title: "Sunlit Pastel Party Dress",
    category: "Party & Ethnic",
    age: "5-8Y",
    price: 1649,
    isNew: true,
    badge: "New",
    img: "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?auto=format&fit=crop&w=700&q=80",
    alt: "Young girl wearing a flared pastel party dress outdoors",
    desc: "Lightweight flared party dress with a soft inner cotton lining so it never feels itchy.",
  },
  {
    id: 3,
    title: "Soft Cotton Full-Sleeve Night Suit",
    category: "Night Suits",
    age: "0-2Y",
    price: 899,
    isNew: false,
    badge: null,
    img: "https://images.unsplash.com/photo-1522771930-78848d9293e8?auto=format&fit=crop&w=700&q=80",
    alt: "Toddler in a soft cotton full-sleeve sleepwear set",
    desc: "Breathable full-sleeve cotton top and pyjama set made for peaceful sleep.",
  },
  {
    id: 4,
    title: "Chambray Shirt & Chino Set",
    category: "Daily Wear",
    age: "2-5Y",
    price: 1399,
    isNew: true,
    badge: null,
    img: "https://images.unsplash.com/photo-1519457431-44ccd64a579b?auto=format&fit=crop&w=700&q=80",
    alt: "Child wearing a soft blue chambray cotton shirt and trousers",
    desc: "Easy-to-wear soft chambray button-down paired with relaxed cotton trousers.",
  },
  {
    id: 5,
    title: "Festive Silk-Cotton Kurta Set",
    category: "Party & Ethnic",
    age: "8-12Y",
    price: 1899,
    isNew: false,
    badge: null,
    img: "https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?auto=format&fit=crop&w=700&q=80",
    alt: "Festive traditional Indian kurta and pyjama outfit",
    desc: "Light, breathable festive kurta with soft cotton pyjama for weddings and family functions.",
  },
  {
    id: 6,
    title: "Pack of 3 Everyday Cotton Tees",
    category: "School & Play",
    age: "0-2Y",
    price: 999,
    isNew: false,
    badge: "Value Pack",
    img: "https://images.unsplash.com/photo-1514090458221-65bb69cf63e6?auto=format&fit=crop&w=700&q=80",
    alt: "Kids wearing colorful everyday cotton crew-neck t-shirts",
    desc: "Three everyday round-neck cotton t-shirts built for daily school and park runs.",
  },
  {
    id: 7,
    title: "Cozy Cotton Hoodie & Joggers",
    category: "Daily Wear",
    age: "5-8Y",
    price: 1499,
    isNew: true,
    badge: null,
    img: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=700&q=80",
    alt: "Child wearing a cozy knit top and joggers outdoors",
    desc: "Soft cotton top and cuffed track pants built for outdoor play and travel.",
  },
  {
    id: 8,
    title: "Breezy Summer Shorts Nightwear",
    category: "Night Suits",
    age: "8-12Y",
    price: 949,
    isNew: false,
    badge: null,
    img: "https://images.unsplash.com/photo-1471286174890-9c112ffca5b4?auto=format&fit=crop&w=700&q=80",
    alt: "Child relaxing indoors wearing lightweight summer cotton sleepwear",
    desc: "Cool button-down cotton sleep shirt with matching soft shorts.",
  },
];

export const comboItems = [
  {
    id: 7,
    title: "Soft Cotton Hoodie",
    detail: "100% Pure Cotton",
    price: 999,
    img: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=700&q=80",
    alt: "Soft Cotton Hoodie",
  },
  {
    id: 1,
    title: "Comfort Fit Cotton Joggers",
    detail: "Soft Elastic Waist",
    price: 899,
    img: "https://images.unsplash.com/photo-1503919545889-aef636e10ad4?auto=format&fit=crop&w=700&q=80",
    alt: "Comfort Fit Cotton Joggers",
  },
  {
    id: 6,
    title: "Everyday Inner T-Shirt",
    detail: "Tag-Free Neckline",
    price: 499,
    img: "https://images.unsplash.com/photo-1514090458221-65bb69cf63e6?auto=format&fit=crop&w=700&q=80",
    alt: "Everyday Inner T-Shirt",
  },
];