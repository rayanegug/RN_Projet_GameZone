import React from "react";
import { View, Text, Image, Pressable, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useCart } from "../context/CartContext";
import { COLORS } from "../theme/colors";

// Carte produit réutilisable (Home, Catégories, Recherche)
export default function ProductCard({ product, onPress }) {
  const { addToCart, toggleFavorite, isFavorite } = useCart();
  const fav = isFavorite(product.id);

  const discount =
    product.oldPrice && parseFloat(product.oldPrice) > 0
      ? Math.round(
          ((parseFloat(product.oldPrice) - parseFloat(product.price)) /
            parseFloat(product.oldPrice)) *
            100
        )
      : 0;

  return (
    <Pressable style={styles.card} onPress={onPress}>
      <View>
        <Image
          source={{ uri: product.image }}
          style={styles.image}
          resizeMode="cover"
        />
        {product.isPromo && discount > 0 && (
          <View style={styles.promoBadge}>
            <Text style={styles.promoText}>-{discount}%</Text>
          </View>
        )}
        <Pressable
          style={styles.heart}
          onPress={() => toggleFavorite(product.id)}
        >
          <Ionicons
            name={fav ? "heart" : "heart-outline"}
            size={16}
            color={fav ? COLORS.accent : "#ffffff"}
          />
        </Pressable>
      </View>

      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={2}>
          {product.name}
        </Text>
        <View style={styles.ratingRow}>
          <Ionicons name="star" size={11} color={COLORS.primaryLight} />
          <Text style={styles.rating}>
            {product.rating || "4.5"} ({product.reviewCount || 0})
          </Text>
        </View>
        <View style={styles.priceRow}>
          <Text style={styles.price}>${product.price}</Text>
          {product.oldPrice ? (
            <Text style={styles.oldPrice}>${product.oldPrice}</Text>
          ) : null}
        </View>
        <Pressable
          style={styles.addBtn}
          onPress={() => addToCart(product)}
        >
          <Text style={styles.addBtnText}>Add to cart</Text>
        </Pressable>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.card,
    borderRadius: 16,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 12,
  },
  image: {
    width: "100%",
    aspectRatio: 1,
    backgroundColor: COLORS.surface,
  },
  promoBadge: {
    position: "absolute",
    top: 8,
    left: 8,
    backgroundColor: COLORS.accent,
    borderRadius: 999,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  promoText: {
    color: "#fff",
    fontSize: 10,
    fontWeight: "bold",
  },
  heart: {
    position: "absolute",
    top: 8,
    right: 8,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "rgba(0,0,0,0.45)",
    justifyContent: "center",
    alignItems: "center",
  },
  info: {
    padding: 10,
  },
  name: {
    color: COLORS.text,
    fontSize: 13,
    fontWeight: "600",
    height: 34,
  },
  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginTop: 4,
  },
  rating: {
    color: COLORS.textMuted,
    fontSize: 10,
  },
  priceRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginTop: 6,
  },
  price: {
    color: COLORS.primaryLight,
    fontSize: 16,
    fontWeight: "bold",
  },
  oldPrice: {
    color: COLORS.textMuted,
    fontSize: 12,
    textDecorationLine: "line-through",
  },
  addBtn: {
    marginTop: 10,
    backgroundColor: COLORS.primaryDark,
    borderRadius: 10,
    paddingVertical: 9,
    alignItems: "center",
  },
  addBtnText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "700",
  },
});
