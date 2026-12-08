import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  ScrollView,
  ActivityIndicator,
  Pressable,
  StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { useAuth } from "../context/AuthContext";
import { getProducts, seedProducts } from "../services/api";
import { CATEGORIES } from "../data/categories";
import ProductCard from "../components/ProductCard";
import { COLORS } from "../theme/colors";

// ÉCRAN : HOME — barre de recherche, promotions, catégories, produits populaires
export default function HomeScreen() {
  const navigation = useNavigation();
  const { user } = useAuth();

  const [popular, setPopular] = useState([]);
  const [promo, setPromo] = useState([]);
  const [search, setSearch] = useState("");
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Chargement initial : remplit la base (54 produits) puis récupère les listes
  useEffect(() => {
    (async () => {
      setLoading(true);
      setError("");
      try {
        await seedProducts();
        const [popularData, promoData] = await Promise.all([
          getProducts({ popular: "true" }),
          getProducts({ promo: "true" }),
        ]);
        setPopular(popularData);
        setPromo(promoData);
      } catch (e) {
        setError(e.message || "Failed to load products");
      }
      setLoading(false);
    })();
  }, []);

  // Recherche avec délai (debounce) — appel API REST
  useEffect(() => {
    if (!search.trim()) {
      setResults(null);
      return;
    }
    const timer = setTimeout(async () => {
      try {
        setResults(await getProducts({ search }));
      } catch (e) {
        // ignore
      }
    }, 400);
    return () => clearTimeout(timer);
  }, [search]);

  return (
    <View style={styles.container}>
      {/* En-tête */}
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <View>
            <Text style={styles.welcome}>Welcome back,</Text>
            <Text style={styles.userName}>{user?.name || "Gamer"} 👋</Text>
          </View>
          <Pressable style={styles.bell}>
            <Ionicons name="notifications-outline" size={18} color="#fff" />
          </Pressable>
        </View>

        {/* Barre de recherche */}
        <View style={styles.searchWrap}>
          <Ionicons
            name="search-outline"
            size={16}
            color={COLORS.textMuted}
            style={styles.searchIcon}
          />
          <TextInput
            style={styles.searchInput}
            placeholder="Search games, toys, consoles..."
            placeholderTextColor={COLORS.textMuted}
            value={search}
            onChangeText={setSearch}
          />
          {search.length > 0 && (
            <Pressable onPress={() => setSearch("")}>
              <Ionicons name="close" size={16} color={COLORS.textMuted} />
            </Pressable>
          )}
        </View>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Résultats de recherche */}
        {results !== null ? (
          <>
            <Text style={styles.sectionTitle}>
              Search results ({results.length})
            </Text>
            {results.length === 0 ? (
              <View style={styles.emptyBox}>
                <Ionicons name="search-outline" size={40} color={COLORS.textMuted} />
                <Text style={styles.emptyText}>No products found</Text>
              </View>
            ) : (
              <View style={styles.grid}>
                {results.map((p) => (
                  <View key={p.id} style={styles.gridItem}>
                    <ProductCard
                      product={p}
                      onPress={() =>
                        navigation.navigate("ProductDetail", { productId: p.id })
                      }
                    />
                  </View>
                ))}
              </View>
            )}
          </>
        ) : (
          <>
            {/* Bannière promotion */}
            {promo.length > 0 && (
              <Pressable
                style={styles.banner}
                onPress={() =>
                  navigation.navigate("CategoryProducts", {
                    category: "",
                    label: "Promotions",
                  })
                }
              >
                <View style={styles.bannerCircle1} />
                <View style={styles.bannerCircle2} />
                <Text style={styles.bannerTag}>TOP SELLING PRODUCTS</Text>
                <Text style={styles.bannerTitle}>SUMMER SALE!</Text>
                <Text style={styles.bannerBig}>UP TO 50% OFF</Text>
                <View style={styles.bannerBtn}>
                  <Text style={styles.bannerBtnText}>Shop Now</Text>
                </View>
              </Pressable>
            )}

            {/* Catégories */}
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Category</Text>
              <Pressable onPress={() => navigation.navigate("Categories")}>
                <Text style={styles.seeAll}>See All</Text>
              </Pressable>
            </View>
            <View style={styles.catGrid}>
              {CATEGORIES.map((cat) => (
                <Pressable
                  key={cat.key}
                  style={styles.catTile}
                  onPress={() =>
                    navigation.navigate("CategoryProducts", {
                      category: cat.key,
                      label: cat.label,
                    })
                  }
                >
                  <View
                    style={[
                      styles.catIcon,
                      { backgroundColor: cat.color + "22" },
                    ]}
                  >
                    <Ionicons name={cat.icon} size={22} color={cat.color} />
                  </View>
                  <Text style={styles.catLabel} numberOfLines={2}>
                    {cat.label}
                  </Text>
                </Pressable>
              ))}
            </View>

            {/* Produits populaires */}
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Popular Products</Text>
              <View style={styles.filterRow}>
                <Ionicons name="options-outline" size={14} color={COLORS.primaryLight} />
                <Text style={styles.seeAll}>Filters</Text>
              </View>
            </View>

            {loading ? (
              <ActivityIndicator
                size="large"
                color={COLORS.primary}
                style={styles.loader}
              />
            ) : error ? (
              <View style={styles.errorBox}>
                <Ionicons name="alert-circle" size={20} color={COLORS.danger} />
                <Text style={styles.errorText}>{error}</Text>
              </View>
            ) : (
              <View style={styles.grid}>
                {popular.map((p) => (
                  <View key={p.id} style={styles.gridItem}>
                    <ProductCard
                      product={p}
                      onPress={() =>
                        navigation.navigate("ProductDetail", { productId: p.id })
                      }
                    />
                  </View>
                ))}
              </View>
            )}
          </>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  header: {
    backgroundColor: COLORS.card,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    paddingHorizontal: 20,
    paddingTop: 56,
    paddingBottom: 20,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  headerTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  welcome: { color: COLORS.textMuted, fontSize: 12 },
  userName: { color: COLORS.text, fontSize: 18, fontWeight: "bold" },
  bell: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.06)",
    borderWidth: 1,
    borderColor: COLORS.border,
    justifyContent: "center",
    alignItems: "center",
  },
  searchWrap: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 14,
    paddingHorizontal: 14,
  },
  searchIcon: { marginRight: 10 },
  searchInput: { flex: 1, color: COLORS.text, fontSize: 14, paddingVertical: 13 },
  scrollContent: { padding: 16, paddingBottom: 32 },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  sectionTitle: {
    color: COLORS.text,
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 12,
  },
  sectionHeader: { marginBottom: 12 },
  seeAll: { color: COLORS.primaryLight, fontSize: 12, fontWeight: "700" },
  filterRow: { flexDirection: "row", alignItems: "center", gap: 6 },
  banner: {
    backgroundColor: COLORS.primaryDark,
    borderRadius: 20,
    padding: 22,
    marginBottom: 24,
    overflow: "hidden",
  },
  bannerCircle1: {
    position: "absolute",
    top: -40,
    right: -30,
    width: 130,
    height: 130,
    borderRadius: 65,
    backgroundColor: "rgba(255,255,255,0.08)",
  },
  bannerCircle2: {
    position: "absolute",
    bottom: -30,
    right: 30,
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "rgba(0,0,0,0.15)",
  },
  bannerTag: {
    color: "rgba(255,255,255,0.75)",
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 2,
  },
  bannerTitle: { color: "#fff", fontSize: 20, fontWeight: "900", marginTop: 2 },
  bannerBig: { color: "#fff", fontSize: 26, fontWeight: "900", marginTop: 2 },
  bannerBtn: {
    alignSelf: "flex-start",
    backgroundColor: "#0A0A0F",
    borderRadius: 999,
    paddingVertical: 8,
    paddingHorizontal: 18,
    marginTop: 12,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.2)",
  },
  bannerBtnText: { color: "#fff", fontSize: 12, fontWeight: "bold" },
  catGrid: { flexDirection: "row", flexWrap: "wrap", marginBottom: 8 },
  catTile: {
    width: "31%",
    marginHorizontal: "1.16%",
    marginBottom: 12,
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 16,
    padding: 12,
    alignItems: "center",
  },
  catIcon: {
    width: 48,
    height: 48,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
  },
  catLabel: {
    color: COLORS.textLight,
    fontSize: 11,
    fontWeight: "600",
    textAlign: "center",
  },
  grid: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between" },
  gridItem: { width: "48.5%" },
  loader: { marginTop: 32 },
  emptyBox: { alignItems: "center", paddingVertical: 40 },
  emptyText: { color: COLORS.textMuted, marginTop: 10 },
  errorBox: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    backgroundColor: "rgba(239,68,68,0.10)",
    borderWidth: 1,
    borderColor: "rgba(239,68,68,0.25)",
    borderRadius: 12,
    padding: 14,
    marginTop: 12,
  },
  errorText: { color: COLORS.danger, fontSize: 12, flex: 1 },
});
