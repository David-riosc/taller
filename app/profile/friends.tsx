import { View, Text, FlatList, StyleSheet } from "react-native";
import { useState, useCallback } from "react";
import { useFocusEffect } from "expo-router";
import Toolbar from "../../components/toolbar";
import { getAllFriends, initDB } from "../../database/db";

export default function FriendsPage() {
  const [friends, setFriends] = useState<any[]>([]);

  useFocusEffect(
    useCallback(() => {
      initDB();
      const data = getAllFriends();
      setFriends(data);
    }, [])
  );

  return (
    <View style={{ flex: 1 }}>
      <Toolbar title="Mis Amigos" />

      <View style={styles.container}>
        {friends.length === 0 ? (
          <Text>No tienes amigos guardados</Text>
        ) : (
          <FlatList
            data={friends}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => (
              <View style={styles.card}>
                <Text style={styles.name}>{item.name}</Text>
                <Text>{item.phone}</Text>
                <Text>{item.email}</Text>
              </View>
            )}
          />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  card: {
    borderWidth: 1,
    borderColor: "#ddd",
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },
  name: {
    fontWeight: "bold",
  },
});