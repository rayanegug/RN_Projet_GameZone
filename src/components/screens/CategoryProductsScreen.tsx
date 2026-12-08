"use client";

import { useState, useEffect } from "react";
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

interface Props {
  category: string;
  categoryLabel: string;
  onNavigate: (screen: "home" | "categories" | "cart" | "orders" | "profile") => void;
  openProduct: (id: number) => void;
}

export default function CategoryProductsScreen({
  category,
  categoryLabel,
  onNavigate,
  openProduct,
}: Props) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      setError("");
      try {
        const url = category
          ? `/api/products?category=${encodeURIComponent(category)}`
          : "/api/products?promo=true";
        const res = await fetch(url);
        if (!res.ok) throw new Error("Failed to fetch");
        const data = await res.json();
        if (Array.isArray(data)) setProducts(data);
      } catch {
        setError("Failed to load products. Please try again.");
      }
      setLoading(false);
    };
    fetchProducts();
  }, [category]);

  return (
    <div className="min-h-screen bg-[#F0F7FF]">
      {/* Header */}
      <div className="bg-white px-5 py-4 shadow-sm flex items-center gap-3">
        <button
          onClick={() => onNavigate("categories")}
          className="w-9 h-9 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors"
        >
          <i className="fa-solid fa-arrow-left text-gray-600 text-sm"></i>
        </button>
        <div>
          <h1 className="text-lg font-bold text-gray-800">{categoryLabel}</h1>
          <p className="text-xs text-gray-400">{products.length} products</p>
        </div>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <div className="w-8 h-8 border-3 border-[#4A90D9] border-t-transparent rounded-full animate-spin"></div>
        </div>
      ) : error ? (
        <div className="text-center py-20 px-6">
          <i className="fa-solid fa-circle-exclamation text-3xl text-red-400 mb-3"></i>
          <p className="text-sm text-gray-500 mb-4">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="bg-[#4A90D9] text-white px-6 py-2 rounded-xl text-sm font-semibold"
          >
            Retry
          </button>
        </div>
      ) : products.length === 0 ? (
        <div className="text-center py-20">
          <i className="fa-solid fa-box-open text-3xl text-gray-300 mb-3"></i>
          <p className="text-sm text-gray-400">No products in this category</p>
        </div>
      ) : (
        <div className="px-4 py-4 grid grid-cols-2 gap-3">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} onPress={openProduct} />
          ))}
        </div>
      )}
    </div>
  );
}
