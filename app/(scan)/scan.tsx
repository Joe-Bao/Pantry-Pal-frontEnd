import React from "react";
import { View, StyleSheet, Text, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router"; // Import the router for navigation
import QRCodeScannerComponent from "@/components/QRCodeScannerComponent"; // Import the QR Code Scanner component

export default function ScanPage() {
  const router = useRouter(); // Get the navigation router

  return (
    <SafeAreaView style={styles.container}>
      {/* Page title */}

      {/* QR Code Scanner Component */}
      <View style={styles.scanner}>
        <QRCodeScannerComponent />
      </View>

      {/* Back button */}
      <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
        <Text style={styles.backButtonText}>Go Back</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF",
  },
  header: {
    padding: 16,
    backgroundColor: "#007bff",
    alignItems: "center",
  },
  title: {
    fontSize: 20,
    color: "#FFF",
    fontWeight: "bold",
  },
  scanner: {
    flex: 1,
  },
  backButton: {
    padding: 16,
    backgroundColor: "#007bff",
    alignItems: "center",
    margin: 20,
    borderRadius: 8,
  },
  backButtonText: {
    fontSize: 16,
    color: "#FFF",
  },
});
