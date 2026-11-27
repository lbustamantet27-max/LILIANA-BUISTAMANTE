//Paso 2
import { Alert, Pressable, StyleSheet, Text, View } from "react-native";

//Paso 5 y Paso 7
import {
  ensureNotificationPermission,
  getExpoPushToken,
  showLocalNotification,
} from "./src/notifications/localNotifications";
import { requestPushFromServer } from "./src/notifications/pushServer";
import { useState } from "react";

//Paso 2
export default function App() {
  //Paso 5
  const handleNotify = async () => {
    try {
      const allowed = await ensureNotificationPermission();
      if (!allowed) {
        Alert.alert(
          "Permiso denegado",
          "Activa los avisos en ajustes del teléfono.",
        );
        return;
      }
      //Alert.alert("Permiso concedido", "Ya podemos programar el aviso.");
      //Paso 7
      await showLocalNotification();
    } catch (error) {
      Alert.alert("Error", "No se pudo preparar la notificación.");
    }
  };

  const [serverStatus, setServerStatus] = useState("Sin solicitud remota");

  const handleServerPush = async () => {
    try {
      setServerStatus("Preparando token...");
      const token = await getExpoPushToken();
      setServerStatus("Solicitando al servidor...");
      const ticketId = await requestPushFromServer(token);
      setServerStatus(`Expo aceptó el envío (${ticketId}). Revisa avisos.`);
    } catch (error) {
      console.error("Error de push remoto:", error);
      setServerStatus(error instanceof Error ? error.message : String(error));
    }
  };

  //Paso 2
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Laboratorio de avisos</Text>
      <Text style={styles.description}>
        Pulsa el botón para probar una notificación.
      </Text>
      <Pressable
        style={styles.button}
        // onPress={() => Alert.alert("Botón listo", "Aún no hay notificación.")}
        //Paso 5
        onPress={handleNotify}
      >
        <Text style={styles.buttonText}>Enviar notificación</Text>
      </Pressable>
      <Pressable
        style={[styles.button, styles.pushButton]}
        onPress={handleServerPush}
      >
        <Text style={styles.buttonText}>Pedir push al servidor</Text>
      </Pressable>
      <Text style={styles.serverStatus}>{serverStatus}</Text>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },
  title: {
    fontSize: 25,
    fontWeight: "bold",
    marginBottom: 12,
  },
  description: {
    textAlign: "center",
    marginBottom: 24,
  },
  button: {
    backgroundColor: "#087f8c",
    padding: 16,
    borderRadius: 12,
  },
  buttonText: {
    color: "white",
    fontWeight: "bold",
  },
  pushButton: { marginTop: 14, backgroundColor: "#3b5bdb" },
  serverStatus: { marginTop: 14, textAlign: "center" },
});
