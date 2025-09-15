import React, { useContext } from "react";
import { View, Text, StyleSheet } from "react-native";
import { CartContext } from "../context/CartContext";

export default function DiscountBanner() {
  const { cartItems } = useContext(CartContext);

  // ✅ Ensure numeric values
  const totalAmount = cartItems.reduce(
    (sum, item) => sum + Number(item.price || 0) * Number(item.quantity || 0),
    0
  );

  const remaining = 5000 - totalAmount;
  const discount = totalAmount >= 5000;

  return (
    <View style={styles.banner}>
      {discount ? (
        <Text style={styles.text}>
          🎉 Congrats! ₹500 OFF applied to your order!
        </Text>
      ) : (
        <Text style={styles.text}>
          Add items worth ₹{remaining} more to get ₹500 OFF!
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    backgroundColor: "#FFD700",
    padding: 10,
    alignItems: "center",
  },
  text: {
    color: "#000",
    fontWeight: "700",
    fontSize: 14,
  },
});
