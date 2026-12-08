"use client";

import { useState } from "react";
import { useCart } from "../CartContext";
import { useAuth } from "../AuthContext";

interface Props {
  onNavigate: (screen: "home" | "categories" | "cart" | "orders" | "profile") => void;
  openProduct: (id: number) => void;
}

export default function CartScreen({ onNavigate, openProduct }: Props) {
  const { items, updateQuantity, removeFromCart, getTotal, clearCart } = useCart();
  const { user } = useAuth();
  const [ordering, setOrdering] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);

  const handleCheckout = async () => {
    if (!user || items.length === 0) return;
    setOrdering(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: user.id,
          items: items.map((i) => ({
            id: i.id,
            name: i.name,
            price: i.price,
            quantity: i.quantity,
            image: i.image,
          })),
          total: getTotal().toFixed(2),
        }),
      });
      if (res.ok) {
        setOrderSuccess(true);
        clearCart();
        setTimeout(() => {
          setOrderSuccess(false);
          onNavigate("orders");
        }, 2000);
      }
    } catch (err) {
      console.error("Checkout failed:", err);
    }
    setOrdering(false);
  };

  if (orderSuccess) {
    return (
      <div className="min-h-screen bg-[#F0F7FF] flex flex-col items-center justify-center px-6">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-4">
          <i className="fa-solid fa-check text-3xl text-green-500"></i>
        </div>
        <h2 className="text-xl font-bold text-gray-800 mb-2">Order Placed!</h2>
        <p className="text-sm text-gray-400 text-center">Your order has been placed successfully. Redirecting to orders...</p>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-[#F0F7FF]">
        <div className="bg-white px-5 py-5 shadow-sm">
          <h1 className="text-xl font-bold text-gray-800">MY CART</h1>
        </div>
        <div className="flex flex-col items-center justify-center px-6 py-20">
          <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-4">
            <i className="fa-solid fa-shopping-bag text-3xl text-gray-300"></i>
          </div>
          <h3 className="text-lg font-bold text-gray-800 mb-1">Your cart is empty</h3>
          <p className="text-sm text-gray-400 text-center mb-6">Browse our products and add items to your cart</p>
          <button
            onClick={() => onNavigate("home")}
            className="bg-[#4A90D9] text-white px-8 py-3 rounded-xl text-sm font-semibold hover:bg-[#3A7BC8] transition-colors"
          >
            Start Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F0F7FF]">
      {/* Header */}
      <div className="bg-white px-5 py-5 shadow-sm flex items-center justify-between">
        <h1 className="text-xl font-bold text-gray-800">MY CART</h1>
        <span className="text-xs text-gray-400">{items.length} items</span>
      </div>

      {/* Cart Items */}
      <div className="px-4 py-4 space-y-3">
        {items.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-2xl p-4 flex gap-3 shadow-sm animate-slide-up"
          >
            <div
              onClick={() => openProduct(item.id)}
              className="w-20 h-20 rounded-xl bg-gray-50 overflow-hidden shrink-0 cursor-pointer"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-sm font-semibold text-gray-800 line-clamp-2 leading-tight">
                {item.name}
              </h3>
              <p className="text-base font-bold text-[#4A90D9] mt-1">
                ${item.price.toFixed(2)}
              </p>
              <div className="flex items-center justify-between mt-2">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    className="w-7 h-7 bg-gray-100 rounded-lg flex items-center justify-center hover:bg-gray-200"
                  >
                    <i className="fa-solid fa-minus text-[10px] text-gray-600"></i>
                  </button>
                  <span className="text-sm font-bold w-6 text-center">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="w-7 h-7 bg-[#4A90D9] rounded-lg flex items-center justify-center hover:bg-[#3A7BC8]"
                  >
                    <i className="fa-solid fa-plus text-[10px] text-white"></i>
                  </button>
                </div>
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="text-xs text-red-400 hover:text-red-600 font-medium flex items-center gap-1"
                >
                  <i className="fa-solid fa-trash-can text-[10px]"></i>
                  Remove
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Total & Checkout */}
      <div className="px-4 pb-4">
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-500">Subtotal</span>
            <span className="text-sm font-semibold">${getTotal().toFixed(2)}</span>
          </div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-500">Shipping</span>
            <span className="text-sm font-semibold text-green-500">Free</span>
          </div>
          <div className="border-t border-gray-100 my-3"></div>
          <div className="flex items-center justify-between mb-4">
            <span className="text-base font-bold text-gray-800">Total</span>
            <span className="text-xl font-bold text-[#4A90D9]">
              ${getTotal().toFixed(2)}
            </span>
          </div>
          <button
            onClick={handleCheckout}
            disabled={ordering}
            className="w-full bg-[#4A90D9] text-white font-bold py-4 rounded-2xl hover:bg-[#3A7BC8] transition-colors disabled:opacity-50 active:scale-[0.98] flex items-center justify-center gap-2"
          >
            {ordering ? (
              <>
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                Processing...
              </>
            ) : (
              <>
                <i className="fa-solid fa-lock text-sm"></i>
                Continue to Payment
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
