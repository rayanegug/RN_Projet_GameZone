import React from "react";
import { StatusBar } from "expo-status-bar";
import { View, ActivityIndicator, Text, StyleSheet } from "react-native";
import { NavigationContainer, DefaultTheme } from "@react-navigation/native";
import { AuthProvider, useAuth } from "./src/context/AuthContext";
import { CartProvider } from "./src/context/CartContext";
import AppNavigator from "./src/navigation/AppNavigator";
import { COLORS } from "./src/theme/colors";

// Thème de navigation sombre (noir & mauve)
const navTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: COLORS.bg,
    card: COLORS.card,
    text: COLORS.text,
    border: COLORS.border,
    primary: COLORS.primaryLight,
  },
};

// Écran de démarrage pendant la lecture de la session AsyncStorage
function Root() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <View style={styles.splash}>
        <ActivityIndicator size="large" color={COLORS.primary} />
        <Text style={styles.splashText}>Loading GameZone...</Text>
      </View>
    );
  }

  // Si connecté -> onglets (Home, Categories, Cart, Orders, Profile)
  // Sinon -> écrans Login / Register
  return <AppNavigator user={user} />;
}

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <NavigationContainer theme={navTheme}>
          <StatusBar style="light" />
          <Root />
        </NavigationContainer>
      </CartProvider>
    </AuthProvider>
  );
}

const styles = StyleSheet.create({
  splash: {
    flex: 1,
    backgroundColor: COLORS.bg,
    alignItems: "center",
    justifyContent: "center",
  },
  splashText: {
    color: COLORS.textMuted,
    marginTop: 12,
    fontSize: 14,
  },
});
