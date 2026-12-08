import React from "react";
import { View, Text, ScrollView, Pressable, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { CATEGORIES } from "../data/categories";
import { COLORS } from "../theme/colors";

// ÉCRAN : CATÉGORIES — jeux vidéo, consoles, accessoires, jouets...
export default function CategoriesScreen() {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Categories</Text>
        <Text style={styles.subtitle}>Browse all product categories</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {CATEGORIES.map((cat) => (
          <Pressable
            key={cat.key}
            style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
            onPress={() =>
              navigation.navigate("CategoryProducts", {
                category: cat.key,
                label: cat.label,
              })
            }
          >
            <View
              style={[styles.iconWrap, { backgroundColor: cat.color + "22" }]}
            >
              <Ionicons name={cat.icon} size={28} color={cat.color} />
            </View>
            <View style={styles.cardBody}>
              <Text style={styles.cardTitle}>{cat.label}</Text>
              <Text style={styles.cardDesc}>{cat.desc}</Text>
            </View>
            <Ionicons name="chevron-forward" size={16} color={COLORS.textMuted} />
          </Pressable>
        ))}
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
  },
  title: { color: COLORS.text, fontSize: 20, fontWeight: "bold" },
  subtitle: { color: COLORS.textMuted, fontSize: 12, marginTop: 2 },
  scroll: { padding: 16, paddingBottom: 32 },
  card: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 18,
    padding: 16,
    marginBottom: 12,
  },
  cardPressed: { opacity: 0.8 },
  iconWrap: {
    width: 62,
    height: 62,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
  },
  cardBody: { flex: 1 },
  cardTitle: { color: COLORS.text, fontSize: 15, fontWeight: "bold" },
  cardDesc: { color: COLORS.textMuted, fontSize: 12, marginTop: 2 },
});
