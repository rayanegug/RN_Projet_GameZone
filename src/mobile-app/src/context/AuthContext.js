import React, { createContext, useContext, useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { loginUser, registerUser, updateProfile } from "../services/api";

// Contexte global d'authentification (useContext)
// La session est conservée sur le téléphone avec AsyncStorage
const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Au démarrage : restaurer la session depuis AsyncStorage
  useEffect(() => {
    (async () => {
      try {
        const stored = await AsyncStorage.getItem("gamezone_user");
        if (stored) setUser(JSON.parse(stored));
      } catch (e) {
        // données corrompues -> on ignore
      }
      setLoading(false);
    })();
  }, []);

  // Connexion (API REST)
  const login = async (email, password) => {
    const data = await loginUser(email, password);
    setUser(data.user);
    await AsyncStorage.setItem("gamezone_user", JSON.stringify(data.user));
    return data.user;
  };

  // Inscription (API REST)
  const register = async (payload) => {
    const data = await registerUser(payload);
    setUser(data.user);
    await AsyncStorage.setItem("gamezone_user", JSON.stringify(data.user));
    return data.user;
  };

  // Déconnexion : on efface la session locale
  const logout = async () => {
    setUser(null);
    await AsyncStorage.removeItem("gamezone_user");
  };

  // Mise à jour du profil (API REST)
  const saveProfile = async (payload) => {
    const data = await updateProfile({ id: user.id, ...payload });
    setUser(data.user);
    await AsyncStorage.setItem("gamezone_user", JSON.stringify(data.user));
    return data.user;
  };

  return (
    <AuthContext.Provider
      value={{ user, loading, login, register, logout, saveProfile }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
