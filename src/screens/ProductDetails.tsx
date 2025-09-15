import React from "react";
import { View, Text, Image, Button, StyleSheet, StatusBar } from "react-native";

export default function ProductDetails({ route, navigation }: any) {
  const { product } = route.params;

  return (
    <View style={styles.container}>
      {/* Optional: leave space for status bar */}
      <View style={styles.topBlack}></View>

      {/* Header */}
      <View style={styles.header}>
        <Image source={require("../../assets/logo.jpg")} style={styles.logo} />
        <Text style={styles.headerTitle}>{product.name}</Text>
      </View>

      {/* Body */}
      <Image source={{ uri: product.image }} style={styles.image} />
      <Text style={styles.name}>{product.name}</Text>
      <Text style={styles.price}>₹{product.price}</Text>
      <Text style={styles.description}>{product.description}</Text>
      {/* <Button
        title="Add to Cart"
        onPress={() => navigation.navigate("Cart", { product })}
      /> */}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 20 },
  topBlack: {
    height: StatusBar.currentHeight || 35,
    backgroundColor: "#000",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#000",
    paddingHorizontal: 15,
    paddingVertical: 12,
    marginBottom: 15,
  },
  logo: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 10,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#FFD700",
  },
  image: { width: 150, height: 150, marginBottom: 20, alignSelf: "center" },
  name: { fontSize: 24, fontWeight: "bold", marginBottom: 10, textAlign: "center" },
  price: { fontSize: 20, color: "green", marginBottom: 10, textAlign: "center" },
  description: { fontSize: 16, textAlign: "center", marginBottom: 20 },
});
