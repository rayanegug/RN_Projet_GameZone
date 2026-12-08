"use client";

import { useCart } from "./CartContext";

interface BottomNavProps {
  activeTab: string;
  onNavigate: (screen: "home" | "categories" | "cart" | "orders" | "profile") => void;
}

const tabs = [
  { key: "home", icon: "fa-house", label: "Home" },
  { key: "categories", icon: "fa-th-large", label: "Categories" },
  { key: "cart", icon: "fa-shopping-bag", label: "Cart" },
  { key: "orders", icon: "fa-clipboard-list", label: "Orders" },
  { key: "profile", icon: "fa-user", label: "Profile" },
] as const;

export default function BottomNav({ activeTab, onNavigate }: BottomNavProps) {
  const { getItemCount } = useCart();
  const count = getItemCount();

  return (
    <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[480px] bg-[#161622] border-t border-white/5 z-50 shadow-[0_-2px_20px_rgba(0,0,0,0.3)]">
      <div className="flex justify-around items-center h-[65px] px-2">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              onClick={() => onNavigate(tab.key as "home" | "categories" | "cart" | "orders" | "profile")}
              className={`flex flex-col items-center justify-center gap-1 py-1 px-3 rounded-xl transition-all relative ${
                isActive
                  ? "text-[#A78BFA]"
                  : "text-gray-500 hover:text-gray-400"
              }`}
            >
              <div className="relative">
                <i className={`fa-solid ${tab.icon} text-[18px]`}></i>
                {tab.key === "cart" && count > 0 && (
                  <span className="absolute -top-2 -right-3 bg-[#D946EF] text-white text-[10px] font-bold rounded-full w-[18px] h-[18px] flex items-center justify-center border-2 border-[#161622]">
                    {count > 9 ? "9+" : count}
                  </span>
                )}
              </div>
              <span className={`text-[10px] font-medium ${isActive ? "font-semibold" : ""}`}>
                {tab.label}
              </span>
              {isActive && (
                <div className="absolute -top-[1px] left-1/2 -translate-x-1/2 w-8 h-[3px] bg-[#A78BFA] rounded-b-full shadow-[0_0_8px_rgba(167,139,250,0.6)]"></div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
