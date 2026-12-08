"use client";

import { useState, useEffect } from "react";
import { useAuth } from "../AuthContext";
import { useCart } from "../CartContext";

interface Product {
  id: number;
  name: string;
  price: string;
  image: string;
}

interface Props {
  onNavigate: (screen: "home" | "categories" | "cart" | "orders" | "profile" | "login") => void;
}

export default function ProfileScreen({ onNavigate }: Props) {
  const { user, logout, updateProfile } = useAuth();
  const { favorites } = useCart();
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(user?.name || "");
  const [phone, setPhone] = useState(user?.phone || "");
  const [address, setAddress] = useState(user?.address || "");
  const [saving, setSaving] = useState(false);
  const [showFavorites, setShowFavorites] = useState(false);
  const [favProducts, setFavProducts] = useState<Product[]>([]);
  const [loadingFavs, setLoadingFavs] = useState(false);

  useEffect(() => {
    if (showFavorites && favorites.length > 0) {
      const fetchFavorites = async () => {
        setLoadingFavs(true);
        try {
          const res = await fetch("/api/products");
          const data = await res.json();
          if (Array.isArray(data)) {
            setFavProducts(data.filter((p: Product) => favorites.includes(p.id)));
          }
        } catch {
          // ignore
        }
        setLoadingFavs(false);
      };
      fetchFavorites();
    }
  }, [showFavorites, favorites]);

  const handleSave = async () => {
    setSaving(true);
    await updateProfile({ name, phone, address });
    setSaving(false);
    setEditing(false);
  };

  const handleLogout = () => {
    logout();
    onNavigate("login");
  };

  return (
    <div className="min-h-screen bg-[#F0F7FF]">
      {/* Profile Header */}
      <div className="bg-gradient-to-r from-[#4A90D9] to-[#7BB3E8] px-5 pt-8 pb-16 rounded-b-[28px]">
        <h1 className="text-xl font-bold text-white mb-6">My Profile</h1>
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
            <span className="text-2xl font-bold text-white">
              {user?.name?.charAt(0).toUpperCase() || "U"}
            </span>
          </div>
          <div>
            <h2 className="text-lg font-bold text-white">{user?.name}</h2>
            <p className="text-white/80 text-sm">{user?.email}</p>
          </div>
        </div>
      </div>

      {/* Profile Content */}
      <div className="px-4 -mt-8">
        {showFavorites ? (
          <div className="bg-white rounded-2xl p-4 shadow-sm mb-3 animate-slide-up">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-gray-800">My Favorites</h3>
              <button
                onClick={() => setShowFavorites(false)}
                className="text-[#4A90D9] text-sm font-semibold"
              >
                Back
              </button>
            </div>
            {loadingFavs ? (
              <div className="flex items-center justify-center py-10">
                <div className="w-6 h-6 border-2 border-[#4A90D9] border-t-transparent rounded-full animate-spin"></div>
              </div>
            ) : favProducts.length === 0 ? (
              <div className="text-center py-8">
                <i className="fa-regular fa-heart text-3xl text-gray-300 mb-2"></i>
                <p className="text-sm text-gray-400">No favorites yet</p>
              </div>
            ) : (
              <div className="space-y-3">
                {favProducts.map((p) => (
                  <div key={p.id} className="flex items-center gap-3 p-2 rounded-xl bg-gray-50">
                    <div className="w-12 h-12 rounded-xl bg-white overflow-hidden shrink-0">
                      <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-800 truncate">{p.name}</p>
                      <p className="text-xs text-[#4A90D9] font-bold">${p.price}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : editing ? (
          <div className="bg-white rounded-2xl p-5 shadow-sm mb-3 animate-slide-up">
            <h3 className="font-bold text-gray-800 mb-4">Edit Profile</h3>
            <div className="space-y-3">
              <div>
                <label className="text-xs font-medium text-gray-500 mb-1 block">Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-gray-500 mb-1 block">Phone</label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-gray-500 mb-1 block">Address</label>
                <textarea
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  rows={3}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm resize-none"
                />
              </div>
            </div>
            <div className="flex gap-3 mt-4">
              <button
                onClick={() => setEditing(false)}
                className="flex-1 py-3 border border-gray-200 rounded-xl text-sm font-semibold text-gray-600 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                disabled={saving}
                className="flex-1 py-3 bg-[#4A90D9] text-white rounded-xl text-sm font-semibold hover:bg-[#3A7BC8] disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {saving ? (
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                ) : (
                  "Save"
                )}
              </button>
            </div>
          </div>
        ) : (
          <>
            {/* Info Card */}
            <div className="bg-white rounded-2xl p-5 shadow-sm mb-3">
              <h3 className="font-bold text-gray-800 mb-3">Personal Information</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center">
                    <i className="fa-solid fa-user text-sm text-[#4A90D9]"></i>
                  </div>
                  <div>
                    <p className="text-xs text-gray-400">Name</p>
                    <p className="text-sm font-medium">{user?.name}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center">
                    <i className="fa-solid fa-envelope text-sm text-[#4A90D9]"></i>
                  </div>
                  <div>
                    <p className="text-xs text-gray-400">Email</p>
                    <p className="text-sm font-medium">{user?.email}</p>
                  </div>
                </div>
                {user?.phone && (
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center">
                      <i className="fa-solid fa-phone text-sm text-[#4A90D9]"></i>
                    </div>
                    <div>
                      <p className="text-xs text-gray-400">Phone</p>
                      <p className="text-sm font-medium">{user.phone}</p>
                    </div>
                  </div>
                )}
                {user?.address && (
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center">
                      <i className="fa-solid fa-location-dot text-sm text-[#4A90D9]"></i>
                    </div>
                    <div>
                      <p className="text-xs text-gray-400">Address</p>
                      <p className="text-sm font-medium">{user.address}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Menu Items */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm mb-3">
              <button
                onClick={() => setEditing(true)}
                className="w-full flex items-center gap-3 p-4 hover:bg-gray-50 transition-colors border-b border-gray-100"
              >
                <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center">
                  <i className="fa-solid fa-pen text-sm text-[#4A90D9]"></i>
                </div>
                <span className="flex-1 text-left text-sm font-medium text-gray-700">Edit Profile</span>
                <i className="fa-solid fa-chevron-right text-gray-300 text-xs"></i>
              </button>
              <button
                onClick={() => setShowFavorites(true)}
                className="w-full flex items-center gap-3 p-4 hover:bg-gray-50 transition-colors border-b border-gray-100"
              >
                <div className="w-10 h-10 bg-red-50 rounded-xl flex items-center justify-center">
                  <i className="fa-solid fa-heart text-sm text-[#FF6B6B]"></i>
                </div>
                <span className="flex-1 text-left text-sm font-medium text-gray-700">
                  My Favorites ({favorites.length})
                </span>
                <i className="fa-solid fa-chevron-right text-gray-300 text-xs"></i>
              </button>
              <button
                onClick={() => onNavigate("orders")}
                className="w-full flex items-center gap-3 p-4 hover:bg-gray-50 transition-colors"
              >
                <div className="w-10 h-10 bg-green-50 rounded-xl flex items-center justify-center">
                  <i className="fa-solid fa-clipboard-list text-sm text-green-500"></i>
                </div>
                <span className="flex-1 text-left text-sm font-medium text-gray-700">My Orders</span>
                <i className="fa-solid fa-chevron-right text-gray-300 text-xs"></i>
              </button>
            </div>

            {/* Logout */}
            <button
              onClick={handleLogout}
              className="w-full bg-white rounded-2xl p-4 shadow-sm flex items-center gap-3 hover:bg-red-50 transition-colors"
            >
              <div className="w-10 h-10 bg-red-50 rounded-xl flex items-center justify-center">
                <i className="fa-solid fa-right-from-bracket text-sm text-red-500"></i>
              </div>
              <span className="text-sm font-semibold text-red-500">Log Out</span>
            </button>
          </>
        )}
      </div>
    </div>
  );
}
