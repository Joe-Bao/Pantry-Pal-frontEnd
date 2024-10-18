import {
  CameraView,
  CameraType,
  useCameraPermissions,
  CameraViewRef,
} from "expo-camera";
import { LegacyRef, useRef, useState } from "react";
import {
  Button,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Alert,
} from "react-native";
import { Buffer } from "buffer";
import { useAuth } from "@/app/AuthContext";
import { KeyToId } from "@/utils/client/format";
import { API_BASE_URL } from "@/constants";
import { useLocalSearchParams } from "expo-router";

export default function QRCodeScannerComponent() {
  const cameraRef = useRef<CameraView>(null);
  const [facing, setFacing] = useState<CameraType>("back");
  const [permission, requestPermission] = useCameraPermissions();
  const [cameraReady, setCameraReady] = useState<boolean>(false);
  const { user } = useAuth();

  const params = useLocalSearchParams();
  const listId: string = Array.isArray(params.id) ? params.id[0] : params.id;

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

  function toggleCameraFacing() {
    setFacing((current) => (current === "back" ? "front" : "back"));
  }

  async function takePhoto() {
    if (cameraRef && cameraRef.current && cameraReady) {
      const image = await cameraRef.current.takePictureAsync({
        base64: true,
        imageType: "jpg",
      });
      if (!image || !image.base64 || !user) return;

      try {
        /**
         * TODO: list id is hardcoded but needs to be passed in as a prop (?) or
         * some other way
         */
        const url = `${API_BASE_URL}/users/${KeyToId(
          user.PK
        )}/lists/${listId}/add-items-from-image/`;
        const res = await fetch(url, {
          method: "POST",
          headers: {
            "Content-Type": "image/jpeg",
          },
          body: Buffer.from(image.base64, "base64"),
        });
        const data = await res.json();
        console.log(data);
      } catch (e) {
        console.error(e);
      }
    }
  }

  return (
    <View style={styles.container}>
      <CameraView
        ref={cameraRef}
        style={styles.camera}
        facing={facing}
        onCameraReady={() => setCameraReady(true)}
      >
        <View style={styles.buttonContainer}>
          <TouchableOpacity style={styles.button} onPress={toggleCameraFacing}>
            <Text style={styles.text}>Flip Camera</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.button} onPress={takePhoto}>
            <Text style={styles.text}>Take Photo</Text>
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
