import React, { useContext } from "react";
import { View, Text, FlatList, Image, StyleSheet } from "react-native";
import { CartContext, Order } from "../context/CartContext";

export default function Orders() {
  const { orders } = useContext(CartContext);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Orders</Text>

      {orders.length === 0 ? (
        <Text style={styles.empty}>No orders placed yet.</Text>
      ) : (
        <FlatList
          data={orders}
          keyExtractor={(order) => order.id}
          renderItem={({ item: order }) => (
            <View style={styles.orderCard}>
              <Text style={styles.orderDate}>Order Date: {order.date}</Text>
              <Text style={styles.orderTotal}>Total: ₹{order.total}</Text>

              {order.items.map((orderItem) => (
                <View key={orderItem.id} style={styles.itemRow}>
                  <Image source={{ uri: orderItem.image }} style={styles.image} />
                  <View style={styles.itemDetails}>
                    <Text style={styles.itemName}>{orderItem.name}</Text>
                    <Text style={styles.itemPrice}>
                      ₹{orderItem.price} x {orderItem.quantity}
                    </Text>
                  </View>
                </View>
              ))}
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#fff" },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 12 },
  empty: { fontSize: 16, color: "gray", textAlign: "center", marginTop: 20 },
  orderCard: {
    backgroundColor: "#f9f9f9",
    padding: 12,
    borderRadius: 10,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  orderDate: { fontSize: 14, color: "gray", marginBottom: 4 },
  orderTotal: { fontSize: 16, fontWeight: "bold", marginBottom: 8 },
  itemRow: { flexDirection: "row", alignItems: "center", marginBottom: 8 },
  image: { width: 50, height: 50, borderRadius: 6, marginRight: 10 },
  itemDetails: { flex: 1 },
  itemName: { fontSize: 16, fontWeight: "600" },
  itemPrice: { fontSize: 14, color: "gray" },
});
