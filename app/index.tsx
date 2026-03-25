import { View, Text, ScrollView, StyleSheet } from "react-native";
import Toolbar from "../components/toolbar";
import AppTabs from "../components/app-tabs";

export default function IndexPage() {
  return (
    <ScrollView>
      <Toolbar title="Bienvenido" />

      <View style={styles.container}>
        <Text style={styles.title}>¿Qué es Expo?</Text>

        <Text style={styles.paragraph}>
          Expo es una herramienta que facilita el desarrollo de aplicaciones
          móviles con React Native. Permite crear apps sin necesidad de
          configurar Android Studio o Xcode desde el inicio. Además, ofrece
          herramientas listas para usar como navegación, acceso a hardware y
          despliegue rápido. Su objetivo es hacer el desarrollo más sencillo y
          rápido.
        </Text>

        <AppTabs />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 10,
  },
  paragraph: {
    lineHeight: 22,
    marginBottom: 20,
  },
});