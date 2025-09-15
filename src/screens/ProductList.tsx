import React, { useContext } from "react";
import DiscountBanner from "../components/DiscountBanner";
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  StyleSheet,
  Pressable,
} from "react-native";
import { crackers } from "../data/crackers";
import { CartContext } from "../context/CartContext";

export default function ProductList({ navigation }: any) {
  const { addToCart } = useContext(CartContext);

  const handleAddToCart = (product: any) => {
    addToCart(product); // ✅ only add, no redirect
  };

  return (
    <View style={styles.container}>
      {/* Spacer for status bar */}
      <View style={styles.topBlack}></View>

      {/* Header */}
      <View style={styles.header}>
        <Image
          source={require("../../assets/logo.jpg")}
          style={styles.logo}
        />
        <Text style={styles.headerTitle}>Available Crackers</Text>
      </View>

      {/* Fixed Discount Banner */}
      <DiscountBanner />

      {/* Scrollable product list */}
      <FlatList
        data={crackers}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <TouchableOpacity
              style={styles.productInfo}
              onPress={() =>
                navigation.navigate("ProductDetails", { product: item })
              }
            >
              <Image source={{ uri: item.image }} style={styles.image} />
              <View>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.price}>₹{item.price}</Text>
              </View>
            </TouchableOpacity>

            <Pressable
              style={styles.addButton}
              onPress={() => handleAddToCart(item)}
            >
              <Text style={styles.addButtonText}>Add to Cart</Text>
            </Pressable>
          </View>
        )}
        contentContainerStyle={{
          paddingBottom: 20,
          paddingTop: 10, // add spacing below banner
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  topBlack: { height: 35, backgroundColor: "#000" },
  header: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#000",
    paddingHorizontal: 15,
    paddingVertical: 12,
  },
  logo: { width: 40, height: 40, borderRadius: 20, marginRight: 10 },
  headerTitle: { fontSize: 22, fontWeight: "bold", color: "#FFD700" },

  card: {
    backgroundColor: "#fefefe",
    padding: 12,
    marginHorizontal: 15,
    marginBottom: 12,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 3,
  },
  productInfo: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },
  image: { width: 70, height: 70, marginRight: 15, borderRadius: 8 },
  name: { fontSize: 18, fontWeight: "700", marginBottom: 4 },
  price: { fontSize: 16, color: "#4CAF50", fontWeight: "600" },

  addButton: {
    backgroundColor: "#FFD700",
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  addButtonText: { color: "#000", fontSize: 16, fontWeight: "700" },
});
