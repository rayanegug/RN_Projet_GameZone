"use client";

import { useState, useEffect } from "react";
import { useAuth } from "../AuthContext";

interface OrderItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

interface Order {
  id: number;
  items: OrderItem[];
  total: string;
  status: string;
  createdAt: string;
}

interface Props {
  onNavigate: (screen: "home" | "categories" | "cart" | "orders" | "profile") => void;
}

const statusColors: Record<string, { bg: string; text: string; icon: string }> = {
  pending: { bg: "bg-yellow-50", text: "text-yellow-600", icon: "fa-clock" },
  confirmed: { bg: "bg-blue-50", text: "text-blue-600", icon: "fa-check-circle" },
  shipped: { bg: "bg-purple-50", text: "text-purple-600", icon: "fa-truck" },
  delivered: { bg: "bg-green-50", text: "text-green-600", icon: "fa-box-open" },
  cancelled: { bg: "bg-red-50", text: "text-red-600", icon: "fa-times-circle" },
};

export default function OrdersScreen({ onNavigate }: Props) {
  const { user } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      if (!user) return;
      setLoading(true);
      try {
        const res = await fetch(`/api/orders?userId=${user.id}`);
        const data = await res.json();
        if (Array.isArray(data)) setOrders(data);
      } catch (err) {
        console.error("Failed to fetch orders:", err);
      }
      setLoading(false);
    };
    fetchOrders();
  }, [user]);

  void onNavigate;

  return (
    <div className="min-h-screen bg-[#F0F7FF]">
      <div className="bg-white px-5 py-5 shadow-sm">
        <h1 className="text-xl font-bold text-gray-800">My Orders</h1>
        <p className="text-xs text-gray-400 mt-0.5">Track and manage your orders</p>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <div className="w-8 h-8 border-3 border-[#4A90D9] border-t-transparent rounded-full animate-spin"></div>
        </div>
      ) : orders.length === 0 ? (
        <div className="flex flex-col items-center justify-center px-6 py-20">
          <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-4">
            <i className="fa-solid fa-clipboard-list text-3xl text-gray-300"></i>
          </div>
          <h3 className="text-lg font-bold text-gray-800 mb-1">No orders yet</h3>
          <p className="text-sm text-gray-400 text-center mb-6">
            Your order history will appear here
          </p>
          <button
            onClick={() => onNavigate("home")}
            className="bg-[#4A90D9] text-white px-8 py-3 rounded-xl text-sm font-semibold"
          >
            Start Shopping
          </button>
        </div>
      ) : (
        <div className="px-4 py-4 space-y-3">
          {orders.map((order) => {
            const st = statusColors[order.status] || statusColors.pending;
            const orderItems = Array.isArray(order.items) ? order.items : [];
            return (
              <div key={order.id} className="bg-white rounded-2xl p-4 shadow-sm animate-slide-up">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <span className="text-xs text-gray-400">Order #{order.id}</span>
                    <p className="text-xs text-gray-400 mt-0.5">
                      {new Date(order.createdAt).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })}
                    </p>
                  </div>
                  <div className={`${st.bg} ${st.text} px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1`}>
                    <i className={`fa-solid ${st.icon} text-[10px]`}></i>
                    <span className="capitalize">{order.status}</span>
                  </div>
                </div>

                {/* Items preview */}
                <div className="flex gap-2 mb-3 overflow-x-auto">
                  {orderItems.slice(0, 4).map((item, idx) => (
                    <div key={idx} className="w-14 h-14 rounded-xl bg-gray-50 overflow-hidden shrink-0">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                  ))}
                  {orderItems.length > 4 && (
                    <div className="w-14 h-14 rounded-xl bg-gray-100 flex items-center justify-center shrink-0">
                      <span className="text-xs font-bold text-gray-500">+{orderItems.length - 4}</span>
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-gray-100">
                  <span className="text-xs text-gray-400">
                    {orderItems.reduce((s, i) => s + i.quantity, 0)} items
                  </span>
                  <span className="text-base font-bold text-[#4A90D9]">${order.total}</span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
