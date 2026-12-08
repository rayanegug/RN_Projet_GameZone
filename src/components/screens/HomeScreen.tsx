"use client";

import { useState, useEffect } from "react";
import { useAuth } from "../AuthContext";
import ProductCard from "../ProductCard";

interface Product {
  id: number;
  name: string;
  price: string;
  oldPrice?: string | null;
  image: string;
  rating?: string | null;
  reviewCount?: number | null;
  isPromo?: boolean | null;
  category: string;
}

const categories = [
  { key: "jeux-video", label: "Video Games", icon: "fa-gamepad", color: "#A78BFA" },
  { key: "consoles", label: "Consoles", icon: "fa-desktop", color: "#C084FC" },
  { key: "accessoires", label: "Accessories", icon: "fa-headset", color: "#D946EF" },
  { key: "construction", label: "Construction", icon: "fa-cubes", color: "#F59E0B" },
  { key: "figurines", label: "Figurines", icon: "fa-chess-knight", color: "#10B981" },
  { key: "jouets", label: "Toys", icon: "fa-puzzle-piece", color: "#8B5CF6" },
];

interface Props {
  onNavigate: (screen: "home" | "categories" | "cart" | "orders" | "profile") => void;
  openProduct: (id: number) => void;
  openCategory: (cat: string, label: string) => void;
}

export default function HomeScreen({ onNavigate, openProduct, openCategory }: Props) {
  const { user } = useAuth();
  const [promoProducts, setPromoProducts] = useState<Product[]>([]);
  const [popularProducts, setPopularProducts] = useState<Product[]>([]);
  const [searchResults, setSearchResults] = useState<Product[] | null>(null);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [seeded, setSeeded] = useState(false);

  useEffect(() => {
    const seedAndFetch = async () => {
      if (!seeded) {
        try {
          await fetch("/api/seed", { method: "POST" });
          setSeeded(true);
        } catch {
          // ignore
        }
      }

      setLoading(true);
      try {
        const [promoRes, popularRes] = await Promise.all([
          fetch("/api/products?promo=true"),
          fetch("/api/products?popular=true"),
        ]);
        const promoData = await promoRes.json();
        const popularData = await popularRes.json();
        if (Array.isArray(promoData)) setPromoProducts(promoData);
        if (Array.isArray(popularData)) setPopularProducts(popularData);
      } catch (err) {
        console.error("Failed to fetch products:", err);
      }
      setLoading(false);
    };
    seedAndFetch();
  }, [seeded]);

  useEffect(() => {
    if (!search.trim()) {
      setSearchResults(null);
      return;
    }
    const timer = setTimeout(async () => {
      try {
        const res = await fetch(`/api/products?search=${encodeURIComponent(search)}`);
        const data = await res.json();
        if (Array.isArray(data)) setSearchResults(data);
      } catch {
        // ignore
      }
    }, 300);
    return () => clearTimeout(timer);
  }, [search]);

  return (
    <div className="bg-[#0A0A0F] min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#161622] to-[#0A0A0F] border-b border-white/5 px-5 pt-6 pb-8 rounded-b-[28px] shadow-lg">
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-gray-400 text-xs font-medium">Welcome back,</p>
            <h2 className="text-white font-bold text-lg">{user?.name || "Gamer"} 👋</h2>
          </div>
          <button className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center border border-white/10 hover:bg-white/10 transition-colors">
            <i className="fa-solid fa-bell text-white text-sm"></i>
          </button>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <i className="fa-solid fa-magnifying-glass absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 text-sm"></i>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search games, toys, consoles..."
            className="w-full pl-11 pr-4 py-3 bg-[#1E1E2E] border border-white/5 rounded-2xl text-sm text-white placeholder-gray-500 focus:border-purple-500/50 focus:ring-1 focus:ring-purple-500/50 transition-all outline-none"
          />
          {search && (
            <button
              onClick={() => setSearch("")}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500"
            >
              <i className="fa-solid fa-xmark text-sm"></i>
            </button>
          )}
        </div>
      </div>

      {/* Search Results */}
      {searchResults !== null ? (
        <div className="px-4 py-4">
          <h3 className="text-sm font-semibold text-gray-300 mb-3">
            Search results ({searchResults.length})
          </h3>
          {searchResults.length === 0 ? (
            <div className="text-center py-10">
              <i className="fa-solid fa-search text-3xl text-gray-700 mb-3"></i>
              <p className="text-gray-500 text-sm">No products found</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3">
              {searchResults.map((p) => (
                <ProductCard key={p.id} product={p} onPress={openProduct} />
              ))}
            </div>
          )}
        </div>
      ) : (
        <>
          {/* Promo Banner */}
          {promoProducts.length > 0 && (
            <div className="px-4 mt-4">
              <div className="bg-gradient-to-r from-[#7C3AED] to-[#D946EF] rounded-3xl p-5 relative overflow-hidden shadow-[0_0_20px_rgba(139,92,246,0.3)]">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-8 translate-x-8"></div>
                <div className="absolute bottom-0 right-8 w-20 h-20 bg-black/10 rounded-full translate-y-6"></div>
                <p className="text-white/80 text-xs font-semibold mb-1 tracking-wider">TOP SELLING PRODUCTS</p>
                <h3 className="text-white text-xl font-black mb-1">SUMMER SALE!</h3>
                <p className="text-white text-3xl font-black mb-3">UP TO 50% OFF</p>
                <button
                  onClick={() => openCategory("", "Promotions")}
                  className="bg-black text-white text-xs font-bold px-6 py-2 rounded-full border border-white/20 hover:bg-white/10 transition-colors"
                >
                  Shop Now
                </button>
              </div>
            </div>
          )}

          {/* Categories */}
          <div className="px-4 mt-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-bold text-white tracking-tight">Category</h3>
              <button
                onClick={() => onNavigate("categories")}
                className="text-purple-400 text-xs font-semibold hover:text-purple-300"
              >
                See All
              </button>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {categories.map((cat) => (
                <button
                  key={cat.key}
                  onClick={() => openCategory(cat.key, cat.label)}
                  className="bg-[#161622] border border-white/5 rounded-2xl p-3 flex flex-col items-center gap-2 shadow-sm hover:border-purple-500/30 transition-all active:scale-95"
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center"
                    style={{ backgroundColor: cat.color + "15" }}
                  >
                    <i
                      className={`fa-solid ${cat.icon} text-lg`}
                      style={{ color: cat.color }}
                    ></i>
                  </div>
                  <span className="text-[11px] font-semibold text-gray-400 text-center leading-tight">
                    {cat.label}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Popular Products */}
          <div className="px-4 mt-8 pb-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-bold text-white tracking-tight">Popular Products</h3>
              <div className="flex items-center gap-1.5 text-purple-400">
                <i className="fa-solid fa-sliders text-xs"></i>
                <span className="text-xs font-semibold">Filters</span>
              </div>
            </div>

            {loading ? (
              <div className="flex items-center justify-center py-10">
                <div className="w-8 h-8 border-3 border-purple-500 border-t-transparent rounded-full animate-spin"></div>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3">
                {popularProducts.map((p) => (
                  <ProductCard key={p.id} product={p} onPress={openProduct} />
                ))}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
