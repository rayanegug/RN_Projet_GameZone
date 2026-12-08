import React, { useState, useCallback } from "react";
import {
  View,
  Text,
  FlatList,
  Image,
  ActivityIndicator,
  Pressable,
  StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation, useFocusEffect } from "@react-navigation/native";
import { useAuth } from "../context/AuthContext";
import { getOrders } from "../services/api";
import { COLORS } from "../theme/colors";

// ÉCRAN : MES COMMANDES — commandes, statut, historique
const STATUS_STYLE = {
  pending: { bg: "rgba(245,158,11,0.12)", text: "#FBBF24", icon: "time-outline" },
  confirmed: { bg: "rgba(59,130,246,0.12)", text: "#60A5FA", icon: "checkmark-circle-outline" },
  shipped: { bg: "rgba(139,92,246,0.14)", text: "#A78BFA", icon: "rocket-outline" },
  delivered: { bg: "rgba(16,185,129,0.12)", text: "#34D399", icon: "cube-outline" },
  cancelled: { bg: "rgba(239,68,68,0.12)", text: "#F87171", icon: "close-circle-outline" },
};

export default function OrdersScreen() {
  const navigation = useNavigation();
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // useFocusEffect : recharge la liste à chaque affichage de l'écran
  useFocusEffect(
    useCallback(() => {
      (async () => {
        if (!user) return;
        setLoading(true);
        setError("");
        try {
          setOrders(await getOrders(user.id));
        } catch (e) {
          setError(e.message || "Failed to load orders");
        }
        setLoading(false);
      })();
    }, [user])
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Orders</Text>
        <Text style={styles.headerSub}>Track and manage your orders</Text>
      </View>

      {loading ? (
        <ActivityIndicator size="large" color={COLORS.primary} style={styles.loader} />
      ) : error ? (
        <View style={styles.center}>
          <Ionicons name="alert-circle" size={40} color={COLORS.danger} />
          <Text style={styles.errorText}>{error}</Text>
        </View>
      ) : orders.length === 0 ? (
        <View style={styles.center}>
          <View style={styles.emptyIcon}>
            <Ionicons name="list-outline" size={40} color={COLORS.textMuted} />
          </View>
          <Text style={styles.emptyTitle}>No orders yet</Text>
          <Text style={styles.emptyText}>Your order history will appear here</Text>
          <Pressable
            style={styles.shopBtn}
            onPress={() => navigation.navigate("Home")}
          >
            <Text style={styles.shopBtnText}>Start Shopping</Text>
          </Pressable>
        </View>
      ) : (
        <FlatList
          data={orders}
          keyExtractor={(item) => String(item.id)}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => {
            const st = STATUS_STYLE[item.status] || STATUS_STYLE.pending;
            const items = Array.isArray(item.items) ? item.items : [];
            return (
              <View style={styles.orderCard}>
                <View style={styles.orderTop}>
                  <View>
                    <Text style={styles.orderId}>Order #{item.id}</Text>
                    <Text style={styles.orderDate}>
                      {new Date(item.createdAt).toLocaleDateString("en-GB", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </Text>
                  </View>
                  <View style={[styles.statusBadge, { backgroundColor: st.bg }]}>
                    <Ionicons name={st.icon} size={12} color={st.text} />
                    <Text style={[styles.statusText, { color: st.text }]}>
                      {String(item.status).toUpperCase()}
                    </Text>
                  </View>
                </View>

                {/* Miniatures des produits */}
                <View style={styles.thumbsRow}>
                  {items.slice(0, 4).map((it, idx) => (
                    <Image
                      key={idx}
                      source={{ uri: it.image }}
                      style={styles.thumb}
                      resizeMode="cover"
                    />
                  ))}
                  {items.length > 4 && (
                    <View style={styles.thumbMore}>
                      <Text style={styles.thumbMoreText}>+{items.length - 4}</Text>
                    </View>
                  )}
                </View>

                <View style={styles.orderBottom}>
                  <Text style={styles.orderItemsCount}>
                    {items.reduce((s, i) => s + i.quantity, 0)} items
                  </Text>
                  <Text style={styles.orderTotal}>${item.total}</Text>
                </View>
              </View>
            );
          }}
        />
      )}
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
    paddingBottom: 18,
  },
  headerTitle: { color: COLORS.text, fontSize: 20, fontWeight: "bold" },
  headerSub: { color: COLORS.textMuted, fontSize: 12, marginTop: 2 },
  loader: { marginTop: 60 },
  list: { padding: 16, paddingBottom: 32 },
  orderCard: {
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 18,
    padding: 16,
    marginBottom: 12,
  },
  orderTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 12,
  },
  orderId: { color: COLORS.text, fontSize: 14, fontWeight: "bold" },
  orderDate: { color: COLORS.textMuted, fontSize: 11, marginTop: 2 },
  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  statusText: { fontSize: 10, fontWeight: "bold", letterSpacing: 1 },
  thumbsRow: { flexDirection: "row", gap: 8, marginBottom: 12 },
  thumb: {
    width: 52,
    height: 52,
    borderRadius: 12,
    backgroundColor: COLORS.surface,
  },
  thumbMore: {
    width: 52,
    height: 52,
    borderRadius: 12,
    backgroundColor: COLORS.surface,
    justifyContent: "center",
    alignItems: "center",
  },
  thumbMoreText: { color: COLORS.textLight, fontSize: 12, fontWeight: "bold" },
  orderBottom: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingTop: 10,
  },
  orderItemsCount: { color: COLORS.textMuted, fontSize: 12 },
  orderTotal: { color: COLORS.primaryLight, fontSize: 17, fontWeight: "900" },
  center: { flex: 1, alignItems: "center", justifyContent: "center", padding: 32 },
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
  errorText: { color: COLORS.textLight, fontSize: 13, marginTop: 12, textAlign: "center" },
});
