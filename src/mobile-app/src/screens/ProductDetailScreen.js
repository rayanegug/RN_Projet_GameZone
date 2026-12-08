import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  Image,
  ScrollView,
  ActivityIndicator,
  Pressable,
  StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation, useRoute } from "@react-navigation/native";
import { getProductById } from "../services/api";
import { useCart } from "../context/CartContext";
import { COLORS } from "../theme/colors";

// ÉCRAN : DÉTAIL PRODUIT — photo, prix, description, ajouter au panier
// Reçoit le paramètre { productId } depuis la navigation
export default function ProductDetailScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const { productId } = route.params || {};

  const { addToCart, toggleFavorite, isFavorite } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    (async () => {
      setLoading(true);
      setError("");
      try {
        setProduct(await getProductById(productId));
      } catch (e) {
        setError(e.message || "Failed to load product");
      }
      setLoading(false);
    })();
  }, [productId]);

  const handleAddToCart = () => {
    if (!product) return;
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={COLORS.primary} />
      </View>
    );
  }

  if (error || !product) {
    return (
      <View style={styles.center}>
        <Ionicons name="alert-circle" size={44} color={COLORS.danger} />
        <Text style={styles.errorText}>{error || "Product not found"}</Text>
        <Pressable style={styles.retryBtn} onPress={() => navigation.goBack()}>
          <Text style={styles.retryText}>Go Back</Text>
        </Pressable>
      </View>
    );
  }

  const fav = isFavorite(product.id);
  const discount =
    product.oldPrice && parseFloat(product.oldPrice) > 0
      ? Math.round(
          ((parseFloat(product.oldPrice) - parseFloat(product.price)) /
            parseFloat(product.oldPrice)) *
            100
        )
      : 0;
  const total = parseFloat(product.price) * quantity;

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        {/* Grande photo du produit */}
        <View style={styles.imageWrap}>
          <Image
            source={{ uri: product.image }}
            style={styles.image}
            resizeMode="cover"
          />
          <Pressable style={styles.backBtn} onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={18} color="#fff" />
          </Pressable>
          <Pressable
            style={styles.favBtn}
            onPress={() => toggleFavorite(product.id)}
          >
            <Ionicons
              name={fav ? "heart" : "heart-outline"}
              size={18}
              color={fav ? COLORS.accent : "#fff"}
            />
          </Pressable>
          {discount > 0 && (
            <View style={styles.discountBadge}>
              <Text style={styles.discountText}>-{discount}% OFF</Text>
            </View>
          )}
        </View>

        {/* Informations */}
        <View style={styles.info}>
          <View style={styles.tagRow}>
            {product.brand && (
              <View style={styles.brandTag}>
                <Text style={styles.brandText}>
                  {String(product.brand).toUpperCase()}
                </Text>
              </View>
            )}
            <Text style={styles.categoryText}>
              {String(product.category).replace("-", " ").toUpperCase()}
            </Text>
          </View>

          <Text style={styles.name}>{product.name}</Text>

          {/* Note */}
          <View style={styles.ratingRow}>
            {[1, 2, 3, 4, 5].map((star) => (
              <Ionicons
                key={star}
                name={star <= Math.round(parseFloat(product.rating || "0")) ? "star" : "star-outline"}
                size={14}
                color={COLORS.primaryLight}
              />
            ))}
            <Text style={styles.ratingText}>
              {product.rating} ({product.reviewCount} reviews)
            </Text>
          </View>

          {/* Prix */}
          <View style={styles.priceRow}>
            <Text style={styles.price}>${product.price}</Text>
            {product.oldPrice ? (
              <Text style={styles.oldPrice}>${product.oldPrice}</Text>
            ) : null}
          </View>

          {/* Stock */}
          <View style={styles.stockRow}>
            <View
              style={[
                styles.stockDot,
                { backgroundColor: product.inStock ? COLORS.success : COLORS.danger },
              ]}
            />
            <Text
              style={[
                styles.stockText,
                { color: product.inStock ? COLORS.success : COLORS.danger },
              ]}
            >
              {product.inStock ? "AVAILABLE NOW" : "OUT OF STOCK"}
            </Text>
          </View>

          {/* Description */}
          <Text style={styles.descTitle}>PRODUCT OVERVIEW</Text>
          <Text style={styles.description}>{product.description}</Text>

          {/* Quantité */}
          <View style={styles.qtyRow}>
            <Text style={styles.qtyLabel}>QUANTITY</Text>
            <View style={styles.qtyControls}>
              <Pressable
                style={styles.qtyBtn}
                onPress={() => setQuantity(Math.max(1, quantity - 1))}
              >
                <Ionicons name="remove" size={14} color={COLORS.textLight} />
              </Pressable>
              <Text style={styles.qtyValue}>{quantity}</Text>
              <Pressable
                style={[styles.qtyBtn, styles.qtyBtnPlus]}
                onPress={() => setQuantity(quantity + 1)}
              >
                <Ionicons name="add" size={14} color="#fff" />
              </Pressable>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Barre d'achat fixe en bas */}
      <View style={styles.bottomBar}>
        <View>
          <Text style={styles.totalLabel}>Total Price</Text>
          <Text style={styles.totalValue}>${total.toFixed(2)}</Text>
        </View>
        <Pressable
          style={({ pressed }) => [
            styles.addCartBtn,
            pressed && { opacity: 0.85 },
            !product.inStock && { backgroundColor: "#3A3A4A" },
            added && { backgroundColor: COLORS.success },
          ]}
          onPress={handleAddToCart}
          disabled={!product.inStock}
        >
          <Ionicons
            name={added ? "checkmark" : "cart"}
            size={16}
            color="#fff"
            style={{ marginRight: 8 }}
          />
          <Text style={styles.addCartText}>
            {added ? "Added!" : "Add to Cart"}
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  scroll: { paddingBottom: 16 },
  center: {
    flex: 1,
    backgroundColor: COLORS.bg,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  imageWrap: { backgroundColor: COLORS.surface },
  image: { width: "100%", aspectRatio: 1 },
  backBtn: {
    position: "absolute",
    top: 52,
    left: 16,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(0,0,0,0.45)",
    justifyContent: "center",
    alignItems: "center",
  },
  favBtn: {
    position: "absolute",
    top: 52,
    right: 16,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(0,0,0,0.45)",
    justifyContent: "center",
    alignItems: "center",
  },
  discountBadge: {
    position: "absolute",
    bottom: 20,
    left: 16,
    backgroundColor: COLORS.accent,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 5,
  },
  discountText: { color: "#fff", fontSize: 11, fontWeight: "bold" },
  info: {
    backgroundColor: COLORS.card,
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    marginTop: -24,
    paddingHorizontal: 22,
    paddingTop: 26,
    paddingBottom: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  tagRow: { flexDirection: "row", alignItems: "center", gap: 10, marginBottom: 10 },
  brandTag: {
    backgroundColor: "rgba(139,92,246,0.14)",
    borderWidth: 1,
    borderColor: "rgba(139,92,246,0.3)",
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  brandText: { color: COLORS.primaryLight, fontSize: 10, fontWeight: "bold", letterSpacing: 1.5 },
  categoryText: { color: COLORS.textMuted, fontSize: 10, fontWeight: "bold", letterSpacing: 1.5 },
  name: { color: COLORS.text, fontSize: 22, fontWeight: "bold", lineHeight: 28 },
  ratingRow: { flexDirection: "row", alignItems: "center", gap: 3, marginTop: 10 },
  ratingText: { color: COLORS.textMuted, fontSize: 11, marginLeft: 6 },
  priceRow: { flexDirection: "row", alignItems: "center", gap: 12, marginTop: 14 },
  price: { color: COLORS.primaryLight, fontSize: 28, fontWeight: "900" },
  oldPrice: {
    color: COLORS.textMuted,
    fontSize: 18,
    textDecorationLine: "line-through",
  },
  stockRow: { flexDirection: "row", alignItems: "center", gap: 8, marginTop: 12 },
  stockDot: { width: 8, height: 8, borderRadius: 4 },
  stockText: { fontSize: 11, fontWeight: "bold", letterSpacing: 1 },
  descTitle: {
    color: COLORS.textMuted,
    fontSize: 11,
    fontWeight: "bold",
    letterSpacing: 2,
    marginTop: 22,
    marginBottom: 8,
  },
  description: { color: COLORS.textLight, fontSize: 13, lineHeight: 20 },
  qtyRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 22,
  },
  qtyLabel: {
    color: COLORS.textMuted,
    fontSize: 11,
    fontWeight: "bold",
    letterSpacing: 2,
  },
  qtyControls: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 14,
    paddingHorizontal: 8,
    paddingVertical: 6,
  },
  qtyBtn: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: "#2A2A3D",
    justifyContent: "center",
    alignItems: "center",
  },
  qtyBtnPlus: { backgroundColor: COLORS.primaryDark },
  qtyValue: { color: COLORS.text, fontSize: 17, fontWeight: "900", minWidth: 24, textAlign: "center" },
  bottomBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: COLORS.card,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingHorizontal: 20,
    paddingVertical: 14,
  },
  totalLabel: { color: COLORS.textMuted, fontSize: 12 },
  totalValue: { color: COLORS.primaryLight, fontSize: 20, fontWeight: "900" },
  addCartBtn: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.primaryDark,
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 26,
  },
  addCartText: { color: "#fff", fontSize: 14, fontWeight: "bold" },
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
