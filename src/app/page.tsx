"use client";

import { useState, useEffect, useCallback } from "react";
import { AuthProvider, useAuth } from "@/components/AuthContext";
import { CartProvider } from "@/components/CartContext";
import LoginScreen from "@/components/screens/LoginScreen";
import RegisterScreen from "@/components/screens/RegisterScreen";
import HomeScreen from "@/components/screens/HomeScreen";
import CategoriesScreen from "@/components/screens/CategoriesScreen";
import ProductDetailScreen from "@/components/screens/ProductDetailScreen";
import CartScreen from "@/components/screens/CartScreen";
import OrdersScreen from "@/components/screens/OrdersScreen";
import ProfileScreen from "@/components/screens/ProfileScreen";
import CategoryProductsScreen from "@/components/screens/CategoryProductsScreen";
import BottomNav from "@/components/BottomNav";

type Screen =
  | "login"
  | "register"
  | "home"
  | "categories"
  | "category-products"
  | "product-detail"
  | "cart"
  | "orders"
  | "profile";

function AppContent() {
  const { user } = useAuth();
  const [currentScreen, setCurrentScreen] = useState<Screen>(user ? "home" : "login");
  const [selectedProductId, setSelectedProductId] = useState<number | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>("");
  const [selectedCategoryLabel, setSelectedCategoryLabel] = useState<string>("");

  useEffect(() => {
    if (!user && currentScreen !== "login" && currentScreen !== "register") {
      setCurrentScreen("login");
    }
    if (user && (currentScreen === "login" || currentScreen === "register")) {
      setCurrentScreen("home");
    }
  }, [user, currentScreen]);

  const navigate = useCallback((screen: Screen) => {
    setCurrentScreen(screen);
  }, []);

  const openProduct = useCallback((id: number) => {
    setSelectedProductId(id);
    setCurrentScreen("product-detail");
  }, []);

  const openCategory = useCallback((cat: string, label: string) => {
    setSelectedCategory(cat);
    setSelectedCategoryLabel(label);
    setCurrentScreen("category-products");
  }, []);

  const renderScreen = () => {
    switch (currentScreen) {
      case "login":
        return <LoginScreen onNavigate={navigate} />;
      case "register":
        return <RegisterScreen onNavigate={navigate} />;
      case "home":
        return <HomeScreen onNavigate={navigate} openProduct={openProduct} openCategory={openCategory} />;
      case "categories":
        return <CategoriesScreen onNavigate={navigate} openCategory={openCategory} />;
      case "category-products":
        return (
          <CategoryProductsScreen
            category={selectedCategory}
            categoryLabel={selectedCategoryLabel}
            onNavigate={navigate}
            openProduct={openProduct}
          />
        );
      case "product-detail":
        return (
          <ProductDetailScreen
            productId={selectedProductId!}
            onNavigate={navigate}
          />
        );
      case "cart":
        return <CartScreen onNavigate={navigate} openProduct={openProduct} />;
      case "orders":
        return <OrdersScreen onNavigate={navigate} />;
      case "profile":
        return <ProfileScreen onNavigate={navigate} />;
      default:
        return <HomeScreen onNavigate={navigate} openProduct={openProduct} openCategory={openCategory} />;
    }
  };

  const showBottomNav =
    user &&
    currentScreen !== "login" &&
    currentScreen !== "register";

  const activeTab =
    currentScreen === "home"
      ? "home"
      : currentScreen === "categories" || currentScreen === "category-products"
      ? "categories"
      : currentScreen === "cart"
      ? "cart"
      : currentScreen === "orders"
      ? "orders"
      : currentScreen === "profile"
      ? "profile"
      : "home";

  return (
    <div className="app-container">
      <div className={showBottomNav ? "pb-[70px]" : ""}>
        {renderScreen()}
      </div>
      {showBottomNav && <BottomNav activeTab={activeTab} onNavigate={navigate} />}
    </div>
  );
}

export default function Page() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  
  if (!mounted) {
    return (
      <div className="app-container flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-[#4A90D9] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-[#6B7280]">Loading GameZone...</p>
        </div>
      </div>
    );
  }

  return (
    <AuthProvider>
      <CartProvider>
        <AppContent />
      </CartProvider>
    </AuthProvider>
  );
}
