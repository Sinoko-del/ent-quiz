import { View, Text, StyleSheet } from "react-native";
import { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function Favorites() {
  const [fav, setFav] = useState<string[]>([]);

  useEffect(() => {
    load();
  }, []);

  async function load() {
    const data = await AsyncStorage.getItem("fav");
    if (data) setFav(JSON.parse(data));
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>⭐ Избранные вопросы</Text>

      {fav.length === 0 ? (
        <Text style={styles.text}>Пока пусто</Text>
      ) : (
        fav.map((q, i) => (
          <Text key={i} style={styles.item}>
            • {q}
          </Text>
        ))
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0f172a",
    padding: 20,
  },

  title: {
    color: "white",
    fontSize: 22,
    marginBottom: 20,
  },

  text: {
    color: "#94a3b8",
  },

  item: {
    color: "white",
    marginBottom: 10,
  },
});