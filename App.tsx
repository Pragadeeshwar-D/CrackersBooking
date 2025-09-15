import React, { useContext } from "react";
import { View, Text } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";

// Screens
import Login from "./src/screens/Login";
import Signup from "./src/screens/Signup";
import Home from "./src/screens/Home";
import ProductList from "./src/screens/ProductList";
import ProductDetails from "./src/screens/ProductDetails";
import Cart from "./src/screens/Cart";
import Checkout from "./src/screens/Checkout";
import ComboPack from "./src/screens/ComboPack";
import PaymentSuccess from "./src/screens/PaymentSuccess";
import Orders from "./src/screens/Orders";

// Context
import { UserProvider } from "./src/context/UserContext";
import { CartProvider, CartContext } from "./src/context/CartContext";

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// Cart icon with badge
function CartIconWithBadge({ color, size }: { color: string; size: number }) {
  const { cartItems } = useContext(CartContext);
  const totalItems = (cartItems ?? []).reduce(
    (sum, item) => sum + Number(item.quantity || 0),
    0
  );

  return (
    <View>
      <Ionicons name="cart" size={size} color={color} />
      {totalItems > 0 && (
        <View
          style={{
            position: "absolute",
            right: -6,
            top: -3,
            backgroundColor: "red",
            borderRadius: 10,
            minWidth: 16,
            height: 16,
            justifyContent: "center",
            alignItems: "center",
            paddingHorizontal: 3,
          }}
        >
          <Text style={{ color: "#fff", fontSize: 10, fontWeight: "bold" }}>
            {totalItems}
          </Text>
        </View>
      )}
    </View>
  );
}

// Bottom Tab Navigator
function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: { backgroundColor: "#000" },
        tabBarActiveTintColor: "#FFD700",
        tabBarInactiveTintColor: "white",
        tabBarIcon: ({ color, size }) => {
          if (route.name === "Home") return <Ionicons name="home" size={size} color={color} />;
          if (route.name === "Products") return <Ionicons name="sparkles" size={size} color={color} />;
          if (route.name === "Combo Packs") return <Ionicons name="gift" size={size} color={color} />;
          if (route.name === "Cart") return <CartIconWithBadge color={color} size={size} />;
          if (route.name === "Orders") return <Ionicons name="receipt" size={size} color={color} />;
          return null;
        },
      })}
    >
      <Tab.Screen name="Home" component={Home} />
      <Tab.Screen name="Products" component={ProductList} />
      <Tab.Screen name="Combo Packs" component={ComboPack} />
      <Tab.Screen name="Cart" component={Cart} />
      <Tab.Screen name="Orders" component={Orders} />
    </Tab.Navigator>
  );
}

// App Navigator
export default function App() {
  return (
    <UserProvider>
      <CartProvider>
        <NavigationContainer>
          <Stack.Navigator initialRouteName="Login" screenOptions={{ headerShown: false }}>
            <Stack.Screen name="Login" component={Login} />
            <Stack.Screen name="Signup" component={Signup} />
            <Stack.Screen name="Main" component={MainTabs} />
            <Stack.Screen name="ProductDetails" component={ProductDetails} />
            <Stack.Screen name="Checkout" component={Checkout} />
            <Stack.Screen name="PaymentSuccess" component={PaymentSuccess} />
          </Stack.Navigator>
        </NavigationContainer>
      </CartProvider>
    </UserProvider>
  );
}
