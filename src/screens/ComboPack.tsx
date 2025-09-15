import React, { useContext } from "react";
import DiscountBanner from "../components/DiscountBanner";

import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
  Pressable,
} from "react-native";
import { CartContext } from "../context/CartContext";

const comboPacks = [
  {
    id: "combo1",
    name: "Kids Pack",
    description: "Safe and colorful crackers for kids 🎉",
    price: 499,
    image:
      "https://cdn-icons-png.flaticon.com/512/4072/4072196.png", 
  },
  {
    id: "combo2",
    name: "Family Pack",
    description: "Perfect combo for family celebrations 👨‍👩‍👧‍👦",
    price: 1499,
    image:
      "https://cdn-icons-png.flaticon.com/512/3207/3207976.png",
  },
  {
    id: "combo3",
    name: "Large Celebration Pack",
    description: "Biggest pack with everything included 🎆",
    price: 2999,
    image:
      "https://cdn-icons-png.flaticon.com/512/3081/3081875.png",
  },
];

export default function ComboPack() {
  const { addToCart } = useContext(CartContext);

  return (
    <View style={styles.container}>
      <View style={styles.topBlack}></View>

      <View style={styles.header}>
        <Image source={require("../../assets/logo.jpg")} style={styles.logo} />
        <Text style={styles.headerTitle}>Combo Packs</Text>
      </View>
       <View style={{ flex: 1 }}>
  <DiscountBanner />
  {/* Rest of screen content */}
</View>
      <FlatList
        data={comboPacks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image source={{ uri: item.image }} style={styles.image} />

            <View style={{ flex: 1, marginLeft: 10 }}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.desc}>{item.description}</Text>
              <Text style={styles.price}>₹{item.price}</Text>
            </View>

            <Pressable
              style={styles.addButton}
              onPress={() => addToCart(item)}
            >
              <Text style={styles.addText}>Add</Text>
            </Pressable>
          </View>
        )}
        contentContainerStyle={{ paddingBottom: 20 }}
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
    paddingVertical: 6,
    justifyContent: "space-between",

  },
  headerTitle: { fontSize: 22, fontWeight: "bold", color: "#FFD700",paddingRight:140 },
  logo : {width: 45,
  height: 45,
  borderRadius: 25,}
,  card: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    marginHorizontal: 15,
    marginVertical: 8,
    backgroundColor: "#fefefe",
    borderRadius: 12,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 2,
  },
  image: { width: 60, height: 60, borderRadius: 8 },
  name: { fontSize: 18, fontWeight: "700", marginBottom: 2 },
  desc: { fontSize: 14, color: "gray", marginBottom: 4 },
  price: { fontSize: 16, fontWeight: "600", color: "#4CAF50" },
  addButton: {
    backgroundColor: "#FFD700",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 8,
  },
  addText: { color: "#000", fontWeight: "700" },
});
