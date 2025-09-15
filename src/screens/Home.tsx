// src/screens/Home.tsx
import React, { useContext, useEffect, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TextInput,
  ScrollView,
  Animated,
  Dimensions,
} from "react-native";
import { UserContext } from "../context/UserContext";
import DiscountBanner from "../components/DiscountBanner";
const { width } = Dimensions.get("window");

export default function Home() {
  const scrollAnim = useRef(new Animated.Value(width)).current;
  const { userName } = useContext(UserContext); // get username from context

  // Marquee animation
  useEffect(() => {
    const animate = () => {
      scrollAnim.setValue(width); // reset position
      Animated.timing(scrollAnim, {
        toValue: -width,
        duration: 8000,
        useNativeDriver: true,
      }).start(() => animate()); // repeat immediately
    };
    animate();
  }, []);

  return (
    <ScrollView style={styles.container}>
      {/* Spacer for status bar */}
      <View style={styles.topBlack}></View>

      {/* Header */}
      <View style={styles.header}>
        <View style={{ flexDirection: "row", alignItems: "center", flex: 1 }}>
          <Image source={require("../../assets/logo.jpg")} style={styles.logo} />
          <Text style={styles.headerTitle}>BMR STORES</Text>
        </View>

        {/* User info */}
        <View style={styles.userContainer}>
          <Text style={styles.userEmoji}>👤</Text>
          <Text style={styles.userName}>{userName}</Text>
        </View>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="🔍 Search Crackers..."
          placeholderTextColor="#888"
        />
      </View>
      <View style={{ flex: 1 }}>
  <DiscountBanner />
  {/* Rest of screen content */}
</View>
      {/* Big Advertisement Banner */}
      <View style={styles.bannerContainer}>
        <Image
          source={require("../../assets/banner.png")}
          style={styles.bannerImage}
          resizeMode="cover"
        />
      </View>

      {/* Marquee Offers */}
      <View style={styles.marqueeContainer}>
        <Animated.Text
          style={[
            styles.marqueeText,
            { transform: [{ translateX: scrollAnim }] },
          ]}
        >
          🔥 Offers Ends Soon! 10% Total Discount on Your Bill! 🔥
        </Animated.Text>
      </View>

      {/* Quote / Message */}
      <View style={styles.body}>
        <Text style={styles.quote}>
          “Light up your celebrations, safely and easily!”
        </Text>
      </View>
    </ScrollView>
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
    justifyContent: "space-between",
  },
  logo: { width: 40, height: 40, borderRadius: 20, marginRight: 10 },
  headerTitle: { fontSize: 20, fontWeight: "bold", color: "#FFD700" },

  // User avatar
  userContainer: { flexDirection: "row", alignItems: "center" },
  userEmoji: { fontSize: 24, marginRight: 5 },
  userName: { color: "#FFD700", fontWeight: "bold", fontSize: 16 },

  searchContainer: { backgroundColor: "#fff", padding: 10 },
  searchInput: {
    backgroundColor: "#f5f5f5",
    borderRadius: 25,
    paddingVertical: 10,
    paddingHorizontal: 20,
    fontSize: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 3,
  },
  bannerContainer: {
    margin: 15,
    borderRadius: 10,
    overflow: "hidden",
    position: "relative",
  },
  bannerImage: { width: "100%", height: 180, borderRadius: 10 },
  marqueeContainer: {
    height: 80,
    overflow: "hidden",
    backgroundColor: "#FF4500",
    marginHorizontal: 15,
    borderRadius: 5,
    justifyContent: "center",
  },
  marqueeText: { color: "#fff", fontWeight: "bold", fontSize: 19 },
  body: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20 },
  quote: { fontSize: 18, color: "black", textAlign: "center" },
});
