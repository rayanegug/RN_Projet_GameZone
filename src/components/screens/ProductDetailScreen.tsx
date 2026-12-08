"use client";

import { useState, useEffect } from "react";
import { useCart } from "../CartContext";

interface Product {
  id: number;
  name: string;
  description: string;
  price: string;
  oldPrice?: string | null;
  image: string;
  category: string;
  brand?: string | null;
  rating?: string | null;
  reviewCount?: number | null;
  inStock?: boolean | null;
  isPromo?: boolean | null;
}

interface Props {
  productId: number;
  onNavigate: (screen: "home" | "categories" | "cart" | "orders" | "profile") => void;
}

export default function ProductDetailScreen({ productId, onNavigate }: Props) {
  const { addToCart, toggleFavorite, isFavorite } = useCart();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      setError("");
      try {
        const res = await fetch(`/api/products/${productId}`);
        if (!res.ok) throw new Error("Product not found");
        const data = await res.json();
        setProduct(data);
      } catch {
        setError("Failed to load product. Please try again.");
      }
      setLoading(false);
    };
    fetchProduct();
  }, [productId]);

  const handleAddToCart = () => {
    if (!product) return;
    for (let i = 0; i < quantity; i++) {
      addToCart({
        id: product.id,
        name: product.name,
        price: parseFloat(product.price),
        image: product.image,
      });
    }
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-[#0A0A0F]">
        <div className="w-10 h-10 border-3 border-purple-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen bg-[#0A0A0F] flex flex-col items-center justify-center px-6">
        <i className="fa-solid fa-circle-exclamation text-4xl text-red-500 mb-3"></i>
        <p className="text-gray-400 text-sm mb-4">{error || "Product not found"}</p>
        <button
          onClick={() => onNavigate("home")}
          className="bg-purple-600 text-white px-6 py-2 rounded-xl text-sm font-semibold"
        >
          Go Home
        </button>
      </div>
    );
  }

  const fav = isFavorite(product.id);
  const discount = product.oldPrice
    ? Math.round(((parseFloat(product.oldPrice) - parseFloat(product.price)) / parseFloat(product.oldPrice)) * 100)
    : 0;

  return (
    <div className="bg-[#0A0A0F] min-h-screen">
      {/* Product Image */}
      <div className="relative">
        <div className="aspect-square bg-[#1E1E2E] overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Back button */}
        <button
          onClick={() => onNavigate("home")}
          className="absolute top-4 left-4 w-10 h-10 bg-black/40 rounded-full flex items-center justify-center shadow-lg backdrop-blur-md border border-white/10"
        >
          <i className="fa-solid fa-arrow-left text-white"></i>
        </button>

        {/* Favorite button */}
        <button
          onClick={() => toggleFavorite(product.id)}
          className="absolute top-4 right-4 w-10 h-10 bg-black/40 rounded-full flex items-center justify-center shadow-lg backdrop-blur-md border border-white/10"
        >
          <i className={`${fav ? "fa-solid" : "fa-regular"} fa-heart ${fav ? "text-[#D946EF]" : "text-white"}`}></i>
        </button>

        {discount > 0 && (
          <div className="absolute bottom-6 left-4 bg-[#D946EF] text-white text-xs font-bold px-3 py-1 rounded-full shadow-[0_0_15px_rgba(217,70,239,0.5)]">
            -{discount}% OFF
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="bg-[#161622] rounded-t-[40px] -mt-10 relative z-10 px-6 py-8 border-t border-white/5 shadow-2xl">
        {/* Brand & Category */}
        <div className="flex items-center gap-2 mb-3">
          {product.brand && (
            <span className="bg-purple-500/10 text-purple-400 text-[10px] font-bold px-3 py-1 rounded-full border border-purple-500/20 uppercase tracking-widest">
              {product.brand}
            </span>
          )}
          <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">
            {product.category.replace("-", " ")}
          </span>
        </div>

        <h1 className="text-2xl font-bold text-white mb-2 leading-tight">{product.name}</h1>

        {/* Rating */}
        <div className="flex items-center gap-2 mb-4">
          <div className="flex items-center gap-0.5">
            {[1, 2, 3, 4, 5].map((star) => (
              <i
                key={star}
                className={`fa-solid fa-star text-xs ${
                  star <= Math.round(parseFloat(product.rating || "0"))
                    ? "text-purple-400"
                    : "text-gray-800"
                }`}
              ></i>
            ))}
          </div>
          <span className="text-xs font-semibold text-gray-500">
            {product.rating} <span className="text-gray-700 ml-1">({product.reviewCount?.toLocaleString()} reviews)</span>
          </span>
        </div>

        {/* Price */}
        <div className="flex items-center gap-4 mb-6">
          <span className="text-3xl font-black text-purple-400">${product.price}</span>
          {product.oldPrice && (
            <span className="text-xl text-gray-700 line-through">${product.oldPrice}</span>
          )}
        </div>

        {/* Stock status status */}
        <div className="flex items-center gap-2 mb-6">
          <div className={`w-2 h-2 rounded-full ${product.inStock ? "bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.5)]" : "bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.5)]"}`}></div>
          <span className={`text-xs font-bold uppercase tracking-wider ${product.inStock ? "text-green-500" : "text-red-500"}`}>
            {product.inStock ? "Available Now" : "Currently Out of Stock"}
          </span>
        </div>

        {/* Description */}
        <div className="mb-8">
          <h3 className="text-xs font-bold text-white uppercase tracking-widest mb-3 opacity-60">Product Overview</h3>
          <p className="text-sm text-gray-400 leading-relaxed">{product.description}</p>
        </div>

        {/* Quantity selector */}
        <div className="flex items-center justify-between mb-6">
          <span className="text-xs font-bold text-white uppercase tracking-widest opacity-60">Selection</span>
          <div className="flex items-center gap-4 bg-[#1E1E2E] p-1.5 rounded-xl border border-white/5">
            <button
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="w-10 h-10 bg-[#252538] rounded-lg flex items-center justify-center hover:bg-[#2D2D45] transition-colors"
            >
              <i className="fa-solid fa-minus text-xs text-gray-400"></i>
            </button>
            <span className="text-lg font-black text-white w-6 text-center">{quantity}</span>
            <button
              onClick={() => setQuantity(quantity + 1)}
              className="w-10 h-10 bg-purple-600 rounded-lg flex items-center justify-center hover:bg-purple-500 transition-colors shadow-lg shadow-purple-600/20"
            >
              <i className="fa-solid fa-plus text-xs text-white"></i>
            </button>
          </div>
        </div>

        {/* Total */}
        <div className="flex items-center justify-between p-4 bg-[#1E1E2E] rounded-2xl mb-4 border border-white/5">
          <span className="text-sm text-gray-400">Total Price</span>
          <span className="text-xl font-bold text-purple-400">
            ${(parseFloat(product.price) * quantity).toFixed(2)}
          </span>
        </div>

        {/* Add to Cart Button */}
        <button
          onClick={handleAddToCart}
          disabled={!product.inStock}
          className={`w-full py-4 rounded-2xl font-bold text-white text-sm flex items-center justify-center gap-2 transition-all active:scale-[0.98] ${
            added
              ? "bg-green-600 shadow-[0_0_20px_rgba(22,163,74,0.3)]"
              : product.inStock
              ? "bg-gradient-to-r from-[#8B5CF6] to-[#7C3AED] shadow-[0_0_20px_rgba(139,92,246,0.3)] hover:shadow-[0_0_30px_rgba(139,92,246,0.4)]"
              : "bg-gray-800 text-gray-500 cursor-not-allowed"
          }`}
        >
          {added ? (
            <>
              <i className="fa-solid fa-check"></i>
              Added to Cart!
            </>
          ) : (
            <>
              <i className="fa-solid fa-shopping-cart"></i>
              Add to Cart
            </>
          )}
        </button>
      </div>
    </div>
  );
}
