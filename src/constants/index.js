import { v4 as uuidv4 } from "uuid";

export const IMAGES_3D = [
  "https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Coin/3D/coin_3d.png",
  "https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Gem%20stone/3D/gem_stone_3d.png",
  "https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Star/3D/star_3d.png",
  "https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Rocket/3D/rocket_3d.png",
  "https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Shopping%20bags/3D/shopping_bags_3d.png",
  "https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Trophy/3D/trophy_3d.png",
];

export const MOCK_USERS = [
  { id: "u1", username: "alice", password: "pass123", avatar: "AL", role: "user" },
  { id: "u2", username: "bob",   password: "pass456", avatar: "BO", role: "user" },
  { id: "u3", username: "admin", password: "admin",   avatar: "AD", role: "admin" },
  { id: "u4", username: "bittu", password: "bitu123", avatar: "BI", role: "user" },
  { id: "u5", username: "vishnu", password: "vishnu123", avatar: "VI", role: "admin" },
];

export const CATEGORIES = ["Art", "Electronics", "Collectibles", "Watches", "Jewelry", "Vehicles"];

export const MOTIVATIONAL_QUOTES = [
  "Believe you can and you're halfway there. – Theodore Roosevelt",
  "The only way to do great work is to love what you do. – Steve Jobs",
  "The future belongs to those who believe in the beauty of their dreams. – Eleanor Roosevelt",
  "You miss 100% of the shots you don't take. – Wayne Gretzky",
  "The best way to predict the future is to create it. – Peter Drucker",
  "Don't watch the clock; do what it does. Keep going. – Sam Levenson",
  "The only limit to our realization of tomorrow will be our doubts of today. – Franklin D. Roosevelt",
  "Your time is limited, so don't waste it living someone else's life. – Steve Jobs",
  "The way to get started is to quit talking and begin doing. – Walt Disney",
  "Believe in yourself and all that you are. Know that there is something inside you that is greater than any obstacle. – Christian D. Larson",
  "The secret of getting ahead is getting started. – Mark Twain",
  "Dream big and dare to fail. – Norman Vaughan",
  "What lies behind us and what lies before us are tiny matters compared to what lies within us. – Ralph Waldo Emerson",
  "The mind is everything. What you think you become. – Buddha",
  "You can't build a reputation on what you are going to do. – Henry Ford",
  "The only person you are destined to become is the person you decide to be. – Ralph Waldo Emerson",
  "Success is not final, failure is not fatal: It is the courage to continue that counts. – Winston Churchill",
  "The best revenge is massive success. – Frank Sinatra",
  "Don't be afraid to give up the good to go for the great. – John D. Rockefeller",
  "I find that the harder I work, the more luck I seem to have. – Thomas Jefferson",
  "The only impossible journey is the one you never begin. – Tony Robbins",
  "Your work is going to fill a large part of your life, and the only way to be truly satisfied is to do what you believe is great work. – Steve Jobs",
  "The pessimist complains about the wind; the optimist expects it to change; the realist adjusts the sails. – William Arthur Ward",
  "Believe in the power of yet. – Carol Dweck",
  "The difference between ordinary and extraordinary is that little extra. – Jimmy Johnson",
  "Don't limit your challenges. Challenge your limits.",
  "The only way to achieve the impossible is to believe it is possible. – Charles Kingsleigh",
  "Success is walking from failure to failure with no loss of enthusiasm. – Winston Churchill",
  "The road to success and the road to failure are almost exactly the same. – Colin R. Davis",
  "Don't stop when you're tired. Stop when you're done.",
  "The greatest glory in living lies not in never falling, but in rising every time we fall. – Nelson Mandela",
];

export const generateSeeds = () => [
  {
    id: uuidv4(), title: "Abstract Oil Canvas #7",
    description: "Rare original abstract oil painting by emerging artist Lena Kova. Signed & certified.",
    image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=600&q=80",
    category: "Art", startPrice: 1200, currentBid: 3450, reservePrice: 5000,
    seller: "alice", bids: [
      { bidder: "bob", amount: 3450, time: Date.now() - 3600000 },
    ],
    endsAt: Date.now() + 3600000 * 18,
    sold: false,
  },
  {
    id: uuidv4(), title: "Vintage Rolex Submariner 1968",
    description: "Pristine condition. Original patina dial. Full box and papers.",
    image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=600&q=80",
    category: "Watches", startPrice: 8000, currentBid: 15200, reservePrice: 20000,
    seller: "bob", bids: [
      { bidder: "alice", amount: 15200, time: Date.now() - 7200000 },
    ],
    endsAt: Date.now() + 3600000 * 6,
    sold: false,
  },
  {
    id: uuidv4(), title: "Signed First Edition — Dune",
    description: "Frank Herbert's Dune, 1965 first edition. Author signature on title page.",
    image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=600&q=80",
    category: "Collectibles", startPrice: 500, currentBid: 2800, reservePrice: 3500,
    seller: "alice", bids: [],
    endsAt: Date.now() + 3600000 * 48,
    sold: false,
  },
  {
    id: uuidv4(), title: "Tesla Model S Plaid 2022",
    description: "2022 Tesla Model S Plaid. Full Self-Driving, 1,020 HP. One owner, 8k miles.",
    image: "https://images.unsplash.com/photo-1617788138017-80ad40651399?w=600&q=80",
    category: "Vehicles", startPrice: 65000, currentBid: 79000, reservePrice: 90000,
    seller: "admin", bids: [],
    endsAt: Date.now() + 3600000 * 72,
    sold: false,
  },
  {
    id: uuidv4(), title: "Sapphire & Diamond Necklace",
    description: "Natural Ceylon sapphire center, 4.2 carats. Set in 18k white gold with baguette diamonds.",
    image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&q=80",
    category: "Jewelry", startPrice: 3200, currentBid: 5600, reservePrice: 7000,
    seller: "bob", bids: [],
    endsAt: Date.now() + 3600000 * 36,
    sold: false,
  },
  {
    id: uuidv4(), title: "MacBook Pro M4 Max — Factory Sealed",
    description: "16-inch MacBook Pro with M4 Max chip. 64GB RAM, 4TB SSD. Still sealed.",
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&q=80",
    category: "Electronics", startPrice: 3500, currentBid: 4200, reservePrice: 4500,
    seller: "admin", bids: [],
    endsAt: Date.now() - 3600000 * 2,  // already ended → sold
    sold: true,
  },
];

export const JWT_SECRET = "bidvault_secret_2024";

export const jwtUtils = {
  encode(payload) {
    const header = btoa(JSON.stringify({ alg: "HS256", typ: "JWT" }));
    const body   = btoa(JSON.stringify({ ...payload, iat: Date.now(), exp: Date.now() + 86400000 }));
    const sig    = btoa(`${header}.${body}.${JWT_SECRET}`).replace(/=/g, "");
    return `${header}.${body}.${sig}`;
  },
  decode(token) {
    try {
      const [, body] = token.split(".");
      return JSON.parse(atob(body));
    } catch { return null; }
  },
  verify(token) {
    try {
      const payload = this.decode(token);
      if (!payload) return false;
      return payload.exp > Date.now();
    } catch { return false; }
  },
};

export const cookieUtils = {
  set(name, value, days = 1) {
    const expires = new Date(Date.now() + days * 864e5).toUTCString();
    document.cookie = `${name}=${encodeURIComponent(value)};expires=${expires};path=/;SameSite=Strict`;
  },
  get(name) {
    const match = document.cookie.match(new RegExp(`(?:^|;\\s*)${name}=([^;]*)`));
    return match ? decodeURIComponent(match[1]) : null;
  },
  delete(name) {
    document.cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/`;
  },
};

export const TOAST_ICONS = { success: "✓", error: "✕", info: "ℹ" };
export const TOAST_COLORS = {
  success: "rgba(45,212,191,0.15)",
  error:   "rgba(251,113,133,0.15)",
  info:    "rgba(167,139,250,0.15)",
};
export const TOAST_BORDERS = {
  success: "rgba(45,212,191,0.4)",
  error:   "rgba(251,113,133,0.4)",
  info:    "rgba(167,139,250,0.4)",
};

export const CAT_COLORS = {
  Art:          { bg: "rgba(167,139,250,0.15)", color: "#C4B5FD" },
  Electronics:  { bg: "rgba(45,212,191,0.15)",  color: "#2DD4BF" },
  Collectibles: { bg: "rgba(245,197,66,0.15)",  color: "#F5C542" },
  Watches:      { bg: "rgba(251,113,133,0.15)", color: "#FB7185" },
  Jewelry:      { bg: "rgba(236,72,153,0.15)",  color: "#F472B6" },
  Vehicles:     { bg: "rgba(59,130,246,0.15)",  color: "#60A5FA" },
};
