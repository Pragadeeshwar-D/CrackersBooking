import React, { useContext } from "react";
import { View, Text, FlatList, StyleSheet, Image, StatusBar, TouchableOpacity, Pressable } from "react-native";
import { CartContext } from "../context/CartContext";
import DiscountBanner from "../components/DiscountBanner";

export default function Cart({ navigation }: any) {
  const { cartItems, removeFromCart, incrementQuantity, decrementQuantity } = useContext(CartContext);

  // ✅ Ensure numeric values
  const total = cartItems.reduce(
    (sum: number, item: any) =>
      sum + Number(item.price || 0) * Number(item.quantity || 0),
    0
  );

  const discount = total >= 5000 ? 500 : 0;
  const finalTotal = total - discount;

  // Count total items safely
  const totalItems = cartItems.reduce(
    (sum: number, item: any) => sum + Number(item.quantity || 0),
    0
  );

  return (
    <View style={styles.container}>
      <View style={styles.topBlack}></View>

      {/* Header */}
      <View style={styles.header}>
        <Image source={require("../../assets/logo.jpg")} style={styles.logo} />
        <Text style={styles.headerTitle}>Your Cart</Text>
      </View>

      {/* Discount Banner */}
      <DiscountBanner />

      {cartItems.length === 0 ? (
        <Text style={styles.empty}>Cart is empty</Text>
      ) : (
        <>
          <FlatList
            data={cartItems}
            keyExtractor={(item) => String(item.id)}
            renderItem={({ item }) => (
              <View style={styles.card}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.name}>{item.name}</Text>
                  <Text style={styles.price}>
                    ₹{Number(item.price || 0)} x {Number(item.quantity || 0)} = ₹
                    {Number(item.price || 0) * Number(item.quantity || 0)}
                  </Text>
                </View>

                <View style={styles.quantityContainer}>
                  <TouchableOpacity style={styles.qtyButton} onPress={() => decrementQuantity(item.id)}>
                    <Text style={styles.qtyText}>-</Text>
                  </TouchableOpacity>

                  <Text style={styles.qtyNumber}>{Number(item.quantity || 0)}</Text>

                  <TouchableOpacity style={styles.qtyButton} onPress={() => incrementQuantity(item.id)}>
                    <Text style={styles.qtyText}>+</Text>
                  </TouchableOpacity>
                </View>

                <Pressable style={styles.removeButton} onPress={() => removeFromCart(item.id)}>
                  <Text style={styles.removeText}>Remove</Text>
                </Pressable>
              </View>
            )}
            contentContainerStyle={{ paddingBottom: 120 }}
          />

          {/* Checkout and Badge */}
          <View style={styles.checkoutContainer}>
            {discount > 0 ? (
              <>
                <Text style={styles.strikeTotal}>Total: ₹{total}</Text>
                <Text style={styles.discountText}>Discount: -₹{discount}</Text>
                <Text style={styles.finalTotal}>Payable: ₹{finalTotal}</Text>
              </>
            ) : (
              <Text style={styles.total}>Total: ₹{total}</Text>
            )}

            <Pressable style={styles.checkoutButton} onPress={() => navigation.navigate("Checkout")}>
              <View style={styles.cartButtonContainer}>
                <Text style={styles.cartText}>🛒</Text>
                {totalItems > 0 && (
                  <View style={styles.badge}>
                    <Text style={styles.badgeText}>{totalItems}</Text>
                  </View>
                )}
              </View>

              <Text style={styles.checkoutText}>Proceed to Checkout</Text>
            </Pressable>
          </View>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  topBlack: { height: StatusBar.currentHeight || 35, backgroundColor: "#000" },
  header: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#000",
    paddingHorizontal: 15,
    paddingVertical: 12,
  },
  logo: { width: 40, height: 40, borderRadius: 20, marginRight: 10 },
  headerTitle: { fontSize: 22, fontWeight: "bold", color: "#FFD700" },

  empty: { fontSize: 16, color: "gray", textAlign: "center", marginTop: 20 },

  card: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    backgroundColor: "#fefefe",
    marginHorizontal: 15,
    marginBottom: 12,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 2,
  },
  name: { fontSize: 18, fontWeight: "700", marginBottom: 4 },
  price: { fontSize: 16, color: "#4CAF50", fontWeight: "600" },

  quantityContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: 10,
  },
  qtyButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#ddd",
    justifyContent: "center",
    alignItems: "center",
  },
  qtyText: { fontSize: 18, fontWeight: "bold" },
  qtyNumber: { marginHorizontal: 10, fontSize: 16 },

  removeButton: {
    backgroundColor: "#FF6B6B",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 8,
  },
  removeText: { color: "#fff", fontWeight: "700" },

  checkoutContainer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    padding: 15,
    backgroundColor: "#fff",
    borderTopWidth: 1,
    borderColor: "#ddd",
  },

  // ✅ Discount styling
  strikeTotal: {
    fontSize: 18,
    fontWeight: "600",
    textAlign: "right",
    textDecorationLine: "line-through",
    color: "gray",
  },
  discountText: {
    fontSize: 16,
    color: "green",
    fontWeight: "600",
    textAlign: "right",
  },
  finalTotal: {
    fontSize: 20,
    fontWeight: "bold",
    textAlign: "right",
    color: "#000",
    marginBottom: 10,
  },

  total: { fontSize: 20, fontWeight: "bold", marginBottom: 10, textAlign: "right" },

  checkoutButton: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FFD700",
    paddingVertical: 12,
    borderRadius: 10,
  },

  cartButtonContainer: {
    position: "relative",
    marginRight: 10,
  },
  cartText: { fontSize: 24, color: "#000" },
  badge: {
    position: "absolute",
    top: -6,
    right: -10,
    backgroundColor: "red",
    borderRadius: 10,
    minWidth: 18,
    height: 18,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 4,
  },
  badgeText: { color: "#fff", fontSize: 12, fontWeight: "bold" },

  checkoutText: { fontSize: 18, fontWeight: "700", color: "#000" },
});
