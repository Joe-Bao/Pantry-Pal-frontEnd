import { useAuth } from "@/app/AuthContext";
import { API_BASE_URL } from "@/constants";
import { createUserItem, Item, ItemCreate, searchItemByBarcode } from "@/utils/api";
import { ISO8601DateToEpochSeconds, KeyToId } from "@/utils/client/format";
import {
  CameraView,
  CameraType,
  useCameraPermissions,
  BarcodeScanningResult,
} from "expo-camera";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  Button,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Alert,
} from "react-native";

export default function QRCodeScannerComponent() {
  const { user } = useAuth()
  const router = useRouter();

  const [facing, setFacing] = useState<CameraType>("back");
  const [permission, requestPermission] = useCameraPermissions();
  const [scanned, setScanned] = useState<boolean>(false)

  if (!permission) {
    // Camera permissions are still loading.
    return <View />;
  }

  if (!permission.granted) {
    // Camera permissions are not granted yet.
    return (
      <View style={styles.container}>
        <Text style={styles.message}>
          We need your permission to show the camera
        </Text>
        <Button onPress={requestPermission} title="grant permission" />
      </View>
    );
  }

  const handleBarcodeScanned = async (scanningResult: BarcodeScanningResult) => {
    const { data: barCode, type } = scanningResult; // Destructure the result object to get data and type
    if (!user) return;

    setScanned(true);
    if (scanned) return;

    try {
      const { data, error } = await searchItemByBarcode({
        path: {
          userId: KeyToId(user.PK),
          barCode: barCode
        },
        baseUrl: API_BASE_URL
      })
      if (error) throw new Error()
      if (data) {
        const item = data as unknown as ItemCreate;
        Alert.prompt(
          item.name,
          "Please enter the expiry date (YYYY-MM-DD or YYYY-MM)",
          [
            { text: "Cancel", onPress: () => setScanned(false), style: "cancel" },
            {
              text: "Add to Pantry",
              onPress: (expiryDate) => {
                if (!expiryDate) {
                  Alert.alert(
                    "Error",
                    "Expiry date is required",
                    [{ text: "OK", onPress: () => setScanned(false) }]
                  )
                  return
                }
                addToPantry({
                  ...item,
                  expiresAt: ISO8601DateToEpochSeconds(expiryDate)
                })
              }
            }
          ],
          "plain-text"
        )
      }
    } catch (e: any) {
      Alert.alert("Failed to find item", "Please add this item manually", [{ text: "OK", onPress: () => setScanned(false) }])
      // console.error(e)
    }
  };

  async function addToPantry(item: ItemCreate) {
    if (!user) return;
    try {
      const { data, error } = await createUserItem({
        path: { userId: KeyToId(user.PK) },
        body: item,
        baseUrl: API_BASE_URL
      })
      if (error) throw new Error("API returned an error")
      if (data) {
        const item = data as unknown as Item;
        Alert.alert(
          "Success",
          `Item ${item.name} added to pantry successfully`,
          [
            { text: "Go Back", onPress: () => router.back() },
            { text: "Keep Scanning", onPress: () => setScanned(false) }
          ]
        )
      }
    } catch (e: any) {
      Alert.alert("Failed to add item", "Please add this item manually", [{ text: "OK", onPress: () => setScanned(false) }])
      console.error(e)
    }
  }

  function toggleCameraFacing() {
    setFacing((current) => (current === "back" ? "front" : "back"));
  }

  return (
    <View style={styles.container}>
      <CameraView
        style={styles.camera}
        facing={facing}
        barcodeScannerSettings={{
          barcodeTypes: [
            "qr",
            "ean13",
            "ean8",
            "code39",
            "code128",
            "upc_a",
            "upc_e",
            "datamatrix",
            "pdf417",
          ],
        }}
        onBarcodeScanned={handleBarcodeScanned}
      >
        <View style={styles.buttonContainer}>
          <TouchableOpacity style={styles.button} onPress={toggleCameraFacing}>
            <Text style={styles.text}>Flip Camera</Text>
          </TouchableOpacity>
        </View>
      </CameraView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
  },
  message: {
    textAlign: "center",
    paddingBottom: 10,
  },
  camera: {
    flex: 1,
  },
  buttonContainer: {
    flex: 1,
    flexDirection: "row",
    backgroundColor: "transparent",
    margin: 64,
  },
  button: {
    flex: 1,
    alignSelf: "flex-end",
    alignItems: "center",
  },
  text: {
    fontSize: 24,
    fontWeight: "bold",
    color: "white",
  },
});
