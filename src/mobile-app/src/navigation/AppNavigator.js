import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";

import LoginScreen from "../screens/LoginScreen";
import RegisterScreen from "../screens/RegisterScreen";
import HomeScreen from "../screens/HomeScreen";
import CategoriesScreen from "../screens/CategoriesScreen";
import CategoryProductsScreen from "../screens/CategoryProductsScreen";
import ProductDetailScreen from "../screens/ProductDetailScreen";
import CartScreen from "../screens/CartScreen";
import OrdersScreen from "../screens/OrdersScreen";
import ProfileScreen from "../screens/ProfileScreen";
import { useCart } from "../context/CartContext";
import { COLORS } from "../theme/colors";

// Réact Navigation : Stack (navigation entre écrans)
// + Bottom Tabs (5 onglets) + passage de paramètres
const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// Icône panier avec badge (nombre d'articles)
function CartTabIcon({ color, size, focused }) {
  const { cartCount } = useCart();
  return (
    <View>
      <Ionicons
        name={focused ? "bag" : "bag-outline"}
        size={size}
        color={color}
      />
      {cartCount > 0 && (
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{cartCount > 9 ? "9+" : cartCount}</Text>
        </View>
      )}
    </View>
  );
}

// Onglets principaux (visibles une fois connecté)
function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: COLORS.card,
          borderTopColor: COLORS.border,
          height: 64,
          paddingBottom: 8,
          paddingTop: 6,
        },
        tabBarActiveTintColor: COLORS.primaryLight,
        tabBarInactiveTintColor: COLORS.textMuted,
        tabBarLabelStyle: { fontSize: 10, fontWeight: "600" },
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarLabel: "Home",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="Categories"
        component={CategoriesScreen}
        options={{
          tabBarLabel: "Categories",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="grid" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="Cart"
        component={CartScreen}
        options={{
          tabBarLabel: "Cart",
          tabBarIcon: ({ color, size, focused }) => (
            <CartTabIcon color={color} size={size} focused={focused} />
          ),
        }}
      />
      <Tab.Screen
        name="Orders"
        component={OrdersScreen}
        options={{
          tabBarLabel: "Orders",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="list" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarLabel: "Profile",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="person" size={size} color={color} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}

export default function AppNavigator({ user }) {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: COLORS.bg },
        animation: "slide_from_right",
      }}
    >
      {/* Non connecté : Login / Register */}
      {!user && <Stack.Screen name="Login" component={LoginScreen} />}
      {!user && <Stack.Screen name="Register" component={RegisterScreen} />}

      {/* Connecté : onglets + écrans de détail (avec paramètres) */}
      {user && <Stack.Screen name="Main" component={MainTabs} />}
      {user && (
        <Stack.Screen name="ProductDetail" component={ProductDetailScreen} />
      )}
      {user && (
        <Stack.Screen
          name="CategoryProducts"
          component={CategoryProductsScreen}
          options={({ route }) => ({
            headerShown: true,
            title: route.params?.label || "Products",
            headerStyle: { backgroundColor: COLORS.card },
            headerTintColor: COLORS.text,
            headerShadowVisible: false,
            headerTitleStyle: { fontWeight: "bold" },
          })}
        />
      )}
    </Stack.Navigator>
  );
}

const styles = StyleSheet.create({
  badge: {
    position: "absolute",
    top: -6,
    right: -10,
    backgroundColor: COLORS.accent,
    borderRadius: 9,
    minWidth: 18,
    height: 18,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 4,
  },
  badgeText: {
    color: "#fff",
    fontSize: 10,
    fontWeight: "bold",
  },
});
