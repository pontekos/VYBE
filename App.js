import React from "react";
import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";

export default function App() {
  return (
    <View style={styles.container}>
      <Image
        source={{
          uri: "https://cdn.pixabay.com/photo/2017/03/15/23/53/sunset-2146238_1280.jpg",
        }}
        style={styles.background}
        blurRadius={5}
      />

      <View style={styles.overlay}>
        <Text style={styles.logo}>Vybe</Text>
        <Text style={styles.tagline}>Catch the moment. Share the Vybe.</Text>

        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Get Started</Text>
        </TouchableOpacity>

        <TouchableOpacity>
          <Text style={styles.loginText}>Already have an account? Log In</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#000" },
  background: { width: "100%", height: "100%", position: "absolute" },
  overlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  logo: {
    fontSize: 64,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 10,
  },
  tagline: { fontSize: 18, color: "#ddd", marginBottom: 40 },
  button: {
    backgroundColor: "#7A3EEB",
    paddingVertical: 15,
    paddingHorizontal: 60,
    borderRadius: 30,
    marginBottom: 20,
  },
  buttonText: { color: "#fff", fontSize: 18, fontWeight: "bold" },
  loginText: { color: "#aaa", fontSize: 16 },
});
