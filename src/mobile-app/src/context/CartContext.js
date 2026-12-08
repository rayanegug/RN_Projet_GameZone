import React, { createContext, useContext, useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

// Contexte global du PANIER + FAVORIS (useContext)
// Les deux sont persistés sur le téléphone avec AsyncStorage
// (exigence du cahier des charges : stockage local)
const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [cartLoading, setCartLoading] = useState(true);

  // Restaurer panier + favoris au démarrage
  useEffect(() => {
    (async () => {
      try {
        const storedCart = await AsyncStorage.getItem("gamezone_cart");
        const storedFavs = await AsyncStorage.getItem("gamezone_favorites");
        if (storedCart) setCartItems(JSON.parse(storedCart));
        if (storedFavs) setFavorites(JSON.parse(storedFavs));
      } catch (e) {
        // ignore
      }
      setCartLoading(false);
    })();
  }, []);

  // Sauvegarder à chaque changement
  useEffect(() => {
    AsyncStorage.setItem("gamezone_cart", JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    AsyncStorage.setItem("gamezone_favorites", JSON.stringify(favorites));
  }, [favorites]);

  const addToCart = (product) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [
        ...prev,
        {
          id: product.id,
          name: product.name,
          price: parseFloat(product.price),
          image: product.image,
          quantity: 1,
        },
      ];
    });
  };

  const updateQuantity = (id, quantity) => {
    if (quantity <= 0) {
      setCartItems((prev) => prev.filter((item) => item.id !== id));
    } else {
      setCartItems((prev) =>
        prev.map((item) => (item.id === id ? { ...item, quantity } : item))
      );
    }
  };

  const removeItem = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const clearCart = () => setCartItems([]);

  const toggleFavorite = (id) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]
    );
  };

  const isFavorite = (id) => favorites.includes(id);

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        cartItems,
        favorites,
        cartCount,
        cartTotal,
        cartLoading,
        addToCart,
        updateQuantity,
        removeItem,
        clearCart,
        toggleFavorite,
        isFavorite,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
