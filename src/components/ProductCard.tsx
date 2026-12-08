"use client";

import { useCart } from "./CartContext";

interface Product {
  id: number;
  name: string;
  price: string;
  oldPrice?: string | null;
  image: string;
  rating?: string | null;
  reviewCount?: number | null;
  isPromo?: boolean | null;
}

interface ProductCardProps {
  product: Product;
  onPress: (id: number) => void;
}

export default function ProductCard({ product, onPress }: ProductCardProps) {
  const { addToCart, toggleFavorite, isFavorite } = useCart();
  const fav = isFavorite(product.id);

  return (
    <div
      className="bg-[#161622] rounded-2xl overflow-hidden border border-white/5 shadow-lg hover:shadow-purple-500/10 transition-all cursor-pointer animate-slide-up"
      onClick={() => onPress(product.id)}
    >
      <div className="relative">
        <div className="aspect-square bg-[#1E1E2E] overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
            loading="lazy"
          />
        </div>
        {product.isPromo && product.oldPrice && (
          <div className="absolute top-2 left-2 bg-[#D946EF] text-white text-[10px] font-bold px-2 py-1 rounded-full shadow-lg">
            -{Math.round(((parseFloat(product.oldPrice) - parseFloat(product.price)) / parseFloat(product.oldPrice)) * 100)}%
          </div>
        )}
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleFavorite(product.id);
          }}
          className="absolute top-2 right-2 w-8 h-8 bg-black/40 backdrop-blur-md rounded-full flex items-center justify-center shadow-sm hover:scale-110 transition-transform"
        >
          <i className={`${fav ? "fa-solid" : "fa-regular"} fa-heart text-sm ${fav ? "text-[#D946EF]" : "text-white/60"}`}></i>
        </button>
      </div>
      <div className="p-3">
        <h3 className="text-sm font-medium text-gray-200 line-clamp-2 leading-tight mb-1.5 h-10">
          {product.name}
        </h3>
        <div className="flex items-center gap-1 mb-1.5">
          <div className="flex items-center">
            {[1, 2, 3, 4, 5].map((star) => (
              <i
                key={star}
                className={`fa-solid fa-star text-[10px] ${
                  star <= Math.round(parseFloat(product.rating || "0"))
                    ? "text-purple-400"
                    : "text-gray-700"
                }`}
              ></i>
            ))}
          </div>
          <span className="text-[10px] text-gray-500">
            ({product.reviewCount?.toLocaleString()})
          </span>
        </div>
        <div className="flex items-center justify-between">
          <div>
            <span className="text-base font-bold text-[#A78BFA]">
              ${product.price}
            </span>
            {product.oldPrice && (
              <span className="text-xs text-gray-600 line-through ml-1">
                ${product.oldPrice}
              </span>
            )}
          </div>
        </div>
        <button
          onClick={(e) => {
            e.stopPropagation();
            addToCart({
              id: product.id,
              name: product.name,
              price: parseFloat(product.price),
              image: product.image,
            });
          }}
          className="w-full mt-2 bg-gradient-to-r from-[#8B5CF6] to-[#7C3AED] text-white text-xs font-semibold py-2 rounded-lg hover:shadow-[0_0_15px_rgba(139,92,246,0.4)] transition-all active:scale-95"
        >
          Add to cart
        </button>
      </div>
    </div>
  );
}
