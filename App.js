import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";

const App = () => {
  const [itemCode, setItemCode] = useState("");
  const [location, setLocation] = useState(null);

  const handleFindLocation = () => {
    // Dummy result for now
    setLocation({ block: "A3", shelf: "B7" });
  };

  return (
    <View style={styles.container}>
      {/* App Header */}
      <View style={styles.header}>
        <Text style={styles.logo}>📍 LocateIt</Text>
        <Text style={styles.subtitle}>Find your item. Instantly.</Text>
      </View>

      {/* Input Section */}
      <View style={styles.card}>
        <Text style={styles.label}>Enter Item Code</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter code here"
          value={itemCode}
          onChangeText={setItemCode}
          keyboardType="numeric"
        />

        <TouchableOpacity style={styles.button} onPress={handleFindLocation}>
          <Text style={styles.buttonText}>Find Location</Text>
        </TouchableOpacity>

        {/* Location Result */}
        {location && (
          <View style={styles.resultBox}>
            <Text style={styles.resultText}>
              Block: <Text style={styles.highlight}>{location.block}</Text>
            </Text>
            <Text style={styles.resultText}>
              Shelf: <Text style={styles.highlight}>{location.shelf}</Text>
            </Text>
          </View>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#e30613", // red background
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  header: {
    alignItems: "center",
    marginBottom: 30,
  },
  logo: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#fff",
  },
  subtitle: {
    fontSize: 16,
    color: "#fff",
    marginTop: 5,
  },
  card: {
    width: "100%",
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 20,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },
  label: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 10,
  },
  input: {
    width: "100%",
    height: 50,
    borderColor: "#e30613",
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 15,
    fontSize: 16,
    marginBottom: 20,
  },
  button: {
    backgroundColor: "#e30613",
    paddingVertical: 15,
    borderRadius: 10,
    width: "100%",
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
  },
  resultBox: {
    marginTop: 20,
    alignItems: "flex-start",
    width: "100%",
  },
  resultText: {
    fontSize: 18,
    marginBottom: 5,
  },
  highlight: {
    fontWeight: "bold",
    color: "#e30613",
  },
});

export default App;