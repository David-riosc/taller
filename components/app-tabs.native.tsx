import { View, Text, StyleSheet } from "react-native";
import { Link } from "expo-router";


export default function AppTabs() {
  return (
    <View style={styles.container}>
      <Link href="/home" style={styles.button}>
        <Text style={styles.text}>Agregar Amigo</Text>
      </Link>

      <Link href="/profile/friends" style={styles.button}>
        <Text style={styles.text}>Ver Amigos</Text>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: 20,
  },
  button: {
    backgroundColor: "#6200ee",
    padding: 10,
    borderRadius: 8,
  },
  text: {
    color: "#fff",
  },
});