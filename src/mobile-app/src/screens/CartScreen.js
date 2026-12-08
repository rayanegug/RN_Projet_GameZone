import React, { useState } from "react";
import {
  View,
  Text,
  FlatList,
  Image,
  Pressable,
  ActivityIndicator,
  Alert,
  StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { createOrder } from "../services/api";
import { COLORS } from "../theme/colors";

// ÉCRAN : PANIER — produits sélectionnés, quantités, total
export default function CartScreen() {
  const navigation = useNavigation();
  const { user } = useAuth();
  const { cartItems, cartTotal, updateQuantity, removeItem, clearCart } = useCart();
  const [ordering, setOrdering] = useState(false);

  const handleCheckout = async () => {
    if (!user || cartItems.length === 0) return;
    setOrdering(true);
    try {
      // API REST : création de la commande
      await createOrder({
        userId: user.id,
        items: cartItems,
        total: cartTotal.toFixed(2),
      });
      clearCart();
      Alert.alert("Order Placed! 🎉", "Your order has been placed successfully.", [
        { text: "View My Orders", onPress: () => navigation.navigate("Orders") },
        { text: "Continue Shopping", onPress: () => navigation.navigate("Home") },
      ]);
    } catch (e) {
      Alert.alert("Error", e.message || "Checkout failed. Please try again.");
    } finally {
      setOrdering(false);
    }
  };

  if (cartItems.length === 0) {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>MY CART</Text>
        </View>
        <View style={styles.emptyBox}>
          <View style={styles.emptyIcon}>
            <Ionicons name="bag-outline" size={40} color={COLORS.textMuted} />
          </View>
          <Text style={styles.emptyTitle}>Your cart is empty</Text>
          <Text style={styles.emptyText}>
            Browse our products and add items to your cart
          </Text>
          <Pressable
            style={styles.shopBtn}
            onPress={() => navigation.navigate("Home")}
          >
            <Text style={styles.shopBtnText}>Start Shopping</Text>
          </Pressable>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>MY CART</Text>
        <Text style={styles.headerCount}>{cartItems.length} items</Text>
      </View>

      <FlatList
        data={cartItems}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <View style={styles.itemCard}>
            <Pressable
              onPress={() =>
                navigation.navigate("ProductDetail", { productId: item.id })
              }
            >
              <Image
                source={{ uri: item.image }}
                style={styles.itemImage}
                resizeMode="cover"
              />
            </Pressable>
            <View style={styles.itemBody}>
              <Text style={styles.itemName} numberOfLines={2}>
                {item.name}
              </Text>
              <Text style={styles.itemPrice}>${item.price.toFixed(2)}</Text>
              <View style={styles.itemActions}>
                <View style={styles.qtyControls}>
                  <Pressable
                    style={styles.qtyBtn}
                    onPress={() => updateQuantity(item.id, item.quantity - 1)}
                  >
                    <Ionicons name="remove" size={12} color={COLORS.textLight} />
                  </Pressable>
                  <Text style={styles.qtyValue}>{item.quantity}</Text>
                  <Pressable
                    style={[styles.qtyBtn, styles.qtyBtnPlus]}
                    onPress={() => updateQuantity(item.id, item.quantity + 1)}
                  >
                    <Ionicons name="add" size={12} color="#fff" />
                  </Pressable>
                </View>
                <Pressable
                  style={styles.removeBtn}
                  onPress={() => removeItem(item.id)}
                >
                  <Ionicons name="trash-outline" size={13} color={COLORS.danger} />
                  <Text style={styles.removeText}>Remove</Text>
                </Pressable>
              </View>
            </View>
          </View>
        )}
        ListFooterComponent={
          <View style={styles.summary}>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Subtotal</Text>
              <Text style={styles.summaryValue}>${cartTotal.toFixed(2)}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Shipping</Text>
              <Text style={[styles.summaryValue, { color: COLORS.success }]}>
                Free
              </Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.summaryRow}>
              <Text style={styles.totalLabel}>Total</Text>
              <Text style={styles.totalValue}>${cartTotal.toFixed(2)}</Text>
            </View>
            <Pressable
              style={({ pressed }) => [
                styles.checkoutBtn,
                pressed && { opacity: 0.85 },
              ]}
              onPress={handleCheckout}
              disabled={ordering}
            >
              {ordering ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <>
                  <Ionicons
                    name="lock-closed"
                    size={14}
                    color="#fff"
                    style={{ marginRight: 8 }}
                  />
                  <Text style={styles.checkoutText}>Continue to Payment</Text>
                </>
              )}
            </Pressable>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: COLORS.card,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    paddingHorizontal: 20,
    paddingTop: 56,
    paddingBottom: 18,
  },
  headerTitle: { color: COLORS.text, fontSize: 20, fontWeight: "bold" },
  headerCount: { color: COLORS.textMuted, fontSize: 12 },
  list: { padding: 16, paddingBottom: 32 },
  itemCard: {
    flexDirection: "row",
    gap: 12,
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 18,
    padding: 12,
    marginBottom: 12,
  },
  itemImage: {
    width: 80,
    height: 80,
    borderRadius: 14,
    backgroundColor: COLORS.surface,
  },
  itemBody: { flex: 1 },
  itemName: { color: COLORS.text, fontSize: 13, fontWeight: "600", lineHeight: 17 },
  itemPrice: { color: COLORS.primaryLight, fontSize: 16, fontWeight: "bold", marginTop: 4 },
  itemActions: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 10,
  },
  qtyControls: { flexDirection: "row", alignItems: "center", gap: 10 },
  qtyBtn: {
    width: 28,
    height: 28,
    borderRadius: 8,
    backgroundColor: COLORS.surface,
    justifyContent: "center",
    alignItems: "center",
  },
  qtyBtnPlus: { backgroundColor: COLORS.primaryDark },
  qtyValue: { color: COLORS.text, fontSize: 14, fontWeight: "bold", minWidth: 18, textAlign: "center" },
  removeBtn: { flexDirection: "row", alignItems: "center", gap: 5 },
  removeText: { color: COLORS.danger, fontSize: 12, fontWeight: "600" },
  summary: {
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 18,
    padding: 18,
    marginTop: 8,
  },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  summaryLabel: { color: COLORS.textMuted, fontSize: 13 },
  summaryValue: { color: COLORS.text, fontSize: 13, fontWeight: "600" },
  divider: { height: 1, backgroundColor: COLORS.border, marginVertical: 8 },
  totalLabel: { color: COLORS.text, fontSize: 16, fontWeight: "bold" },
  totalValue: { color: COLORS.primaryLight, fontSize: 20, fontWeight: "900" },
  checkoutBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.primaryDark,
    borderRadius: 16,
    paddingVertical: 16,
    marginTop: 10,
  },
  checkoutText: { color: "#fff", fontSize: 14, fontWeight: "bold" },
  emptyBox: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 32,
  },
  emptyIcon: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: "rgba(255,255,255,0.05)",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
  },
  emptyTitle: { color: COLORS.text, fontSize: 18, fontWeight: "bold" },
  emptyText: { color: COLORS.textMuted, fontSize: 13, marginTop: 6, textAlign: "center" },
  shopBtn: {
    backgroundColor: COLORS.primaryDark,
    borderRadius: 14,
    paddingVertical: 13,
    paddingHorizontal: 32,
    marginTop: 24,
  },
  shopBtnText: { color: "#fff", fontSize: 14, fontWeight: "bold" },
});
