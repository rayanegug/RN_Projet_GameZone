import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  ScrollView,
  Pressable,
  ActivityIndicator,
  Alert,
  Image,
  StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { getProducts } from "../services/api";
import { COLORS } from "../theme/colors";

// ÉCRAN : PROFIL — informations personnelles, favoris, déconnexion
export default function ProfileScreen() {
  const navigation = useNavigation();
  const { user, logout, saveProfile } = useAuth();
  const { favorites } = useCart();

  const [editing, setEditing] = useState(false);
  const [showFavorites, setShowFavorites] = useState(false);
  const [name, setName] = useState(user?.name || "");
  const [phone, setPhone] = useState(user?.phone || "");
  const [address, setAddress] = useState(user?.address || "");
  const [saving, setSaving] = useState(false);
  const [favProducts, setFavProducts] = useState([]);
  const [loadingFavs, setLoadingFavs] = useState(false);

  // Charger les produits favoris depuis l'API quand on ouvre la section
  useEffect(() => {
    if (!showFavorites || favorites.length === 0) return;
    (async () => {
      setLoadingFavs(true);
      try {
        const all = await getProducts();
        setFavProducts(all.filter((p) => favorites.includes(p.id)));
      } catch (e) {
        Alert.alert("Error", e.message || "Failed to load favorites");
      }
      setLoadingFavs(false);
    })();
  }, [showFavorites, favorites]);

  const handleSave = async () => {
    setSaving(true);
    try {
      await saveProfile({ name, phone, address });
      setEditing(false);
      Alert.alert("Success", "Your profile has been updated.");
    } catch (e) {
      Alert.alert("Error", e.message || "Update failed");
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = () => {
    Alert.alert("Log Out", "Are you sure you want to log out?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Log Out",
        style: "destructive",
        onPress: async () => {
          await logout();
          // La navigation revient automatiquement à l'écran Login
        },
      },
    ]);
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* En-tête profil */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Profile</Text>
        <View style={styles.profileRow}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {(user?.name || "U").charAt(0).toUpperCase()}
            </Text>
          </View>
          <View>
            <Text style={styles.profileName}>{user?.name}</Text>
            <Text style={styles.profileEmail}>{user?.email}</Text>
          </View>
        </View>
      </View>

      <View style={styles.content}>
        {showFavorites ? (
          /* -------- FAVORIS -------- */
          <View style={styles.card}>
            <View style={styles.cardHeaderRow}>
              <Text style={styles.cardTitle}>My Favorites ({favorites.length})</Text>
              <Pressable onPress={() => setShowFavorites(false)}>
                <Text style={styles.linkText}>Back</Text>
              </Pressable>
            </View>
            {loadingFavs ? (
              <ActivityIndicator color={COLORS.primary} style={{ paddingVertical: 24 }} />
            ) : favProducts.length === 0 ? (
              <View style={styles.miniEmpty}>
                <Ionicons name="heart-outline" size={34} color={COLORS.textMuted} />
                <Text style={styles.miniEmptyText}>No favorites yet</Text>
              </View>
            ) : (
              favProducts.map((p) => (
                <Pressable
                  key={p.id}
                  style={styles.favRow}
                  onPress={() =>
                    navigation.navigate("ProductDetail", { productId: p.id })
                  }
                >
                  <Image source={{ uri: p.image }} style={styles.favImage} />
                  <View style={{ flex: 1 }}>
                    <Text style={styles.favName} numberOfLines={1}>
                      {p.name}
                    </Text>
                    <Text style={styles.favPrice}>${p.price}</Text>
                  </View>
                  <Ionicons name="chevron-forward" size={14} color={COLORS.textMuted} />
                </Pressable>
              ))
            )}
          </View>
        ) : editing ? (
          /* -------- MODIFIER LE PROFIL -------- */
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Edit Profile</Text>

            <Text style={styles.label}>NAME</Text>
            <TextInput
              style={styles.input}
              value={name}
              onChangeText={setName}
              placeholder="Your name"
              placeholderTextColor={COLORS.textMuted}
            />

            <Text style={styles.label}>PHONE</Text>
            <TextInput
              style={styles.input}
              value={phone}
              onChangeText={setPhone}
              placeholder="+212 6 00 00 00 00"
              placeholderTextColor={COLORS.textMuted}
              keyboardType="phone-pad"
            />

            <Text style={styles.label}>ADDRESS</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              value={address}
              onChangeText={setAddress}
              placeholder="Your delivery address"
              placeholderTextColor={COLORS.textMuted}
              multiline
            />

            <View style={styles.formActions}>
              <Pressable style={styles.cancelBtn} onPress={() => setEditing(false)}>
                <Text style={styles.cancelText}>Cancel</Text>
              </Pressable>
              <Pressable
                style={({ pressed }) => [styles.saveBtn, pressed && { opacity: 0.85 }]}
                onPress={handleSave}
                disabled={saving}
              >
                {saving ? (
                  <ActivityIndicator color="#fff" />
                ) : (
                  <Text style={styles.saveText}>Save</Text>
                )}
              </Pressable>
            </View>
          </View>
        ) : (
          <>
            {/* -------- INFOS PERSONNELLES -------- */}
            <View style={styles.card}>
              <Text style={styles.cardTitle}>Personal Information</Text>

              <View style={styles.infoRow}>
                <View style={styles.infoIcon}>
                  <Ionicons name="person" size={15} color={COLORS.primaryLight} />
                </View>
                <View>
                  <Text style={styles.infoLabel}>Name</Text>
                  <Text style={styles.infoValue}>{user?.name}</Text>
                </View>
              </View>

              <View style={styles.infoRow}>
                <View style={styles.infoIcon}>
                  <Ionicons name="mail" size={15} color={COLORS.primaryLight} />
                </View>
                <View>
                  <Text style={styles.infoLabel}>Email</Text>
                  <Text style={styles.infoValue}>{user?.email}</Text>
                </View>
              </View>

              {user?.phone ? (
                <View style={styles.infoRow}>
                  <View style={styles.infoIcon}>
                    <Ionicons name="call" size={15} color={COLORS.primaryLight} />
                  </View>
                  <View>
                    <Text style={styles.infoLabel}>Phone</Text>
                    <Text style={styles.infoValue}>{user.phone}</Text>
                  </View>
                </View>
              ) : null}

              {user?.address ? (
                <View style={styles.infoRow}>
                  <View style={styles.infoIcon}>
                    <Ionicons name="location" size={15} color={COLORS.primaryLight} />
                  </View>
                  <View>
                    <Text style={styles.infoLabel}>Address</Text>
                    <Text style={styles.infoValue}>{user.address}</Text>
                  </View>
                </View>
              ) : null}
            </View>

            {/* -------- MENU -------- */}
            <View style={styles.card}>
              <Pressable
                style={styles.menuRow}
                onPress={() => setEditing(true)}
              >
                <View style={[styles.infoIcon, { backgroundColor: "rgba(139,92,246,0.12)" }]}>
                  <Ionicons name="create-outline" size={15} color={COLORS.primaryLight} />
                </View>
                <Text style={styles.menuText}>Edit Profile</Text>
                <Ionicons name="chevron-forward" size={14} color={COLORS.textMuted} />
              </Pressable>

              <Pressable
                style={[styles.menuRow, styles.menuRowBorder]}
                onPress={() => setShowFavorites(true)}
              >
                <View style={[styles.infoIcon, { backgroundColor: "rgba(217,70,239,0.12)" }]}>
                  <Ionicons name="heart" size={15} color={COLORS.accent} />
                </View>
                <Text style={styles.menuText}>My Favorites ({favorites.length})</Text>
                <Ionicons name="chevron-forward" size={14} color={COLORS.textMuted} />
              </Pressable>

              <Pressable
                style={styles.menuRow}
                onPress={() => navigation.navigate("Orders")}
              >
                <View style={[styles.infoIcon, { backgroundColor: "rgba(16,185,129,0.12)" }]}>
                  <Ionicons name="list" size={15} color={COLORS.success} />
                </View>
                <Text style={styles.menuText}>My Orders</Text>
                <Ionicons name="chevron-forward" size={14} color={COLORS.textMuted} />
              </Pressable>
            </View>

            {/* -------- DÉCONNEXION -------- */}
            <Pressable
              style={({ pressed }) => [
                styles.logoutBtn,
                pressed && { opacity: 0.8 },
              ]}
              onPress={handleLogout}
            >
              <Ionicons name="log-out-outline" size={16} color={COLORS.danger} />
              <Text style={styles.logoutText}>Log Out</Text>
            </Pressable>
          </>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  header: {
    backgroundColor: COLORS.primaryDark,
    paddingHorizontal: 20,
    paddingTop: 56,
    paddingBottom: 44,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
  },
  headerTitle: { color: "#fff", fontSize: 18, fontWeight: "bold", marginBottom: 18 },
  profileRow: { flexDirection: "row", alignItems: "center", gap: 14 },
  avatar: {
    width: 62,
    height: 62,
    borderRadius: 31,
    backgroundColor: "rgba(0,0,0,0.25)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.25)",
    justifyContent: "center",
    alignItems: "center",
  },
  avatarText: { color: "#fff", fontSize: 24, fontWeight: "900" },
  profileName: { color: "#fff", fontSize: 18, fontWeight: "bold" },
  profileEmail: { color: "rgba(255,255,255,0.7)", fontSize: 13 },
  content: { padding: 16, marginTop: -28 },
  card: {
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 18,
    padding: 16,
    marginBottom: 12,
  },
  cardTitle: { color: COLORS.text, fontSize: 15, fontWeight: "bold", marginBottom: 14 },
  cardHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  linkText: { color: COLORS.primaryLight, fontSize: 13, fontWeight: "700" },
  infoRow: { flexDirection: "row", alignItems: "center", gap: 12, marginBottom: 14 },
  infoIcon: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: "rgba(139,92,246,0.12)",
    justifyContent: "center",
    alignItems: "center",
  },
  infoLabel: { color: COLORS.textMuted, fontSize: 11 },
  infoValue: { color: COLORS.text, fontSize: 14, fontWeight: "600" },
  menuRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 12,
  },
  menuRowBorder: {
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: COLORS.border,
  },
  menuText: { flex: 1, color: COLORS.text, fontSize: 14, fontWeight: "500" },
  logoutBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: "rgba(239,68,68,0.3)",
    borderRadius: 18,
    paddingVertical: 16,
    marginBottom: 32,
  },
  logoutText: { color: COLORS.danger, fontSize: 14, fontWeight: "bold" },
  label: {
    color: COLORS.textLight,
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1.5,
    marginBottom: 8,
    marginTop: 12,
  },
  input: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    color: COLORS.text,
    fontSize: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  textArea: { minHeight: 76, textAlignVertical: "top" },
  formActions: { flexDirection: "row", gap: 12, marginTop: 18 },
  cancelBtn: {
    flex: 1,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    paddingVertical: 13,
    alignItems: "center",
  },
  cancelText: { color: COLORS.textLight, fontSize: 14, fontWeight: "600" },
  saveBtn: {
    flex: 1,
    backgroundColor: COLORS.primaryDark,
    borderRadius: 12,
    paddingVertical: 13,
    alignItems: "center",
  },
  saveText: { color: "#fff", fontSize: 14, fontWeight: "bold" },
  favRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: COLORS.surface,
    borderRadius: 14,
    padding: 10,
    marginBottom: 8,
  },
  favImage: {
    width: 46,
    height: 46,
    borderRadius: 12,
    backgroundColor: COLORS.card,
  },
  favName: { color: COLORS.text, fontSize: 13, fontWeight: "600" },
  favPrice: { color: COLORS.primaryLight, fontSize: 13, fontWeight: "bold" },
  miniEmpty: { alignItems: "center", paddingVertical: 24 },
  miniEmptyText: { color: COLORS.textMuted, fontSize: 13, marginTop: 8 },
});
