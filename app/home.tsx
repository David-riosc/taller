import {
  View,
  Alert,
  Pressable,
  Text,
  StyleSheet,
} from "react-native";
import { useState, useEffect } from "react";
import Toolbar from "../components/toolbar";
import TextField from "../components/text-field";
import { initDB, insertFriend } from "../database/db";

export default function HomePage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");

  useEffect(() => {
    initDB();
  }, []);

  const handleSave = () => {
    if (!name) {
      Alert.alert("El nombre es obligatorio");
      return;
    }

    insertFriend(name, phone, email);
    Alert.alert("Amigo guardado");

    setName("");
    setPhone("");
    setEmail("");
  };

  return (
    <View>
      <Toolbar title="Agregar Amigo" />

      <View style={styles.container}>
        <TextField
          label="Nombre"
          value={name}
          onChangeText={setName}
          placeholder="Nombre"
        />

        <TextField
          label="Teléfono"
          value={phone}
          onChangeText={setPhone}
          placeholder="Teléfono"
        />

        <TextField
          label="Email"
          value={email}
          onChangeText={setEmail}
          placeholder="Email"
        />

        <Pressable style={styles.button} onPress={handleSave}>
          <Text style={styles.buttonText}>Guardar</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  button: {
    backgroundColor: "#6200ee",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
  },
});