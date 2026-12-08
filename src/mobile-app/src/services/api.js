import Constants from "expo-constants";

// ⚠️ CONFIGURATION DE L'API REST
// ---------------------------------------------------------------
// L'API tourne sur ton PC avec `npm run dev` (port 3000).
// Avec Expo Go, l'IP de ton PC est détectée automatiquement
// grâce au hostUri. Le FALLBACK_IP sert si la détection échoue :
// remplace-le par l'IP de ton PC (commande `ipconfig` sur Windows,
// cherche "Adresse IPv4", ex: 192.168.1.10).
const FALLBACK_IP = "192.168.1.10";

function getBaseUrl() {
  try {
    const hostUri =
      Constants?.expoConfig?.hostUri || Constants?.manifest?.hostUri;
    if (hostUri) {
      const ip = hostUri.split(":")[0];
      return `http://${ip}:3000/api`;
    }
  } catch (e) {
    // ignore -> fallback
  }
  return `http://${FALLBACK_IP}:3000/api`;
}

export const API_BASE_URL = getBaseUrl();

// ---------------------------------------------------------------
// Fonction générique d'appel API (fetch) avec gestion d'erreurs
// ---------------------------------------------------------------
export async function apiFetch(endpoint, options = {}) {
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      headers: { "Content-Type": "application/json" },
      ...options,
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      throw new Error(data.error || `Server error (${response.status})`);
    }
    return data;
  } catch (error) {
    if (
      error.message === "Network request failed" ||
      error.name === "TypeError"
    ) {
      throw new Error(
        "Impossible de joindre le serveur API.\n- Vérifie que `npm run dev` tourne sur ton PC\n- Vérifie que le téléphone et le PC sont sur le même WiFi"
      );
    }
    throw error;
  }
}

// ---------------- PRODUITS ----------------
export const getProducts = async (params = {}) => {
  const query = new URLSearchParams(params).toString();
  return apiFetch(`/products${query ? `?${query}` : ""}`);
};

export const getProductById = (id) => apiFetch(`/products/${id}`);

// Remplit la base avec les 54 produits (sans effet si déjà fait)
export const seedProducts = () => apiFetch("/seed", { method: "POST" });

// ---------------- AUTHENTIFICATION ----------------
export const loginUser = (email, password) =>
  apiFetch("/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });

export const registerUser = (payload) =>
  apiFetch("/auth/register", {
    method: "POST",
    body: JSON.stringify(payload),
  });

export const updateProfile = (payload) =>
  apiFetch("/auth/profile", {
    method: "PUT",
    body: JSON.stringify(payload),
  });

// ---------------- COMMANDES ----------------
export const getOrders = (userId) => apiFetch(`/orders?userId=${userId}`);

export const createOrder = (payload) =>
  apiFetch("/orders", {
    method: "POST",
    body: JSON.stringify(payload),
  });
