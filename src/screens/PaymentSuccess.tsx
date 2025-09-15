// src/screens/PaymentSuccess.tsx
import React, { useEffect } from "react";
import { View, Text, StyleSheet, Animated } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function PaymentSuccess({ navigation }: any) {
  const scale = new Animated.Value(0);

  useEffect(() => {
    // Animate tick
    Animated.spring(scale, {
      toValue: 1,
      friction: 4,
      useNativeDriver: true,
    }).start();

    // Auto navigate to Home after 5s
    const timer = setTimeout(() => {
      navigation.navigate("Main");
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      <Animated.View style={{ transform: [{ scale }] }}>
        <View style={styles.circle}>
          <Ionicons name="checkmark" size={64} color="white" />
        </View>
      </Animated.View>
      <Text style={styles.text}>Payment Successful 🎉</Text>
      <Text style={styles.subText}>Redirecting to Home...</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
  },
  circle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: "#4CAF50",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },
  text: { fontSize: 22, fontWeight: "700", color: "#333" },
  subText: { fontSize: 16, color: "gray", marginTop: 8 },
});
