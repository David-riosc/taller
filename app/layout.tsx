import { Stack } from "expo-router";

export default function Layout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: "Inicio" }} />
      <Stack.Screen name="home" options={{ title: "Agregar Amigo" }} />
      <Stack.Screen
        name="profile/friends"
        options={{ title: "Mis Amigos" }}
      />
    </Stack>
  );
}