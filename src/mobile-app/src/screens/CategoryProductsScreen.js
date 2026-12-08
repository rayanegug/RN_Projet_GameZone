import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  Pressable,
  StyleSheet,
} from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";
import { getProducts } from "../services/api";
import ProductCard from "../components/ProductCard";
import { COLORS } from "../theme/colors";

// ÉCRAN : PRODUITS D'UNE CATÉGORIE
// Reçoit les paramètres { category, label } depuis la navigation
export default function CategoryProductsScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const { category, label } = route.params || {};

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    (async () => {
      setLoading(true);
      setError("");
      try {
        // Si category vide -> promotions
        const data = category
          ? await getProducts({ category })
          : await getProducts({ promo: "true" });
        setProducts(data);
      } catch (e) {
        setError(e.message || "Failed to load products");
      }
      setLoading(false);
    })();
  }, [category]);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={COLORS.primary} />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Ionicons name="alert-circle" size={44} color={COLORS.danger} />
        <Text style={styles.errorText}>{error}</Text>
        <Pressable style={styles.retryBtn} onPress={() => navigation.goBack()}>
          <Text style={styles.retryText}>Go Back</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={products}
        keyExtractor={(item) => String(item.id)}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <Text style={styles.count}>{products.length} products in {label}</Text>
        }
        ListEmptyComponent={
          <View style={styles.center}>
            <Ionicons name="cube-outline" size={44} color={COLORS.textMuted} />
            <Text style={styles.errorText}>No products in this category</Text>
          </View>
        }
        renderItem={({ item }) => (
          <View style={styles.item}>
            <ProductCard
              product={item}
              onPress={() =>
                navigation.navigate("ProductDetail", { productId: item.id })
              }
            />
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  list: { padding: 16, paddingBottom: 32 },
  row: { justifyContent: "space-between" },
  item: { width: "48.5%" },
  count: { color: COLORS.textMuted, fontSize: 12, marginBottom: 14 },
  center: {
    flex: 1,
    backgroundColor: COLORS.bg,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  errorText: { color: COLORS.textLight, fontSize: 14, marginTop: 12, textAlign: "center" },
  retryBtn: {
    marginTop: 18,
    backgroundColor: COLORS.primaryDark,
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 24,
  },
  retryText: { color: "#fff", fontWeight: "bold", fontSize: 13 },
});
