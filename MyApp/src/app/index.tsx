import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { router } from "expo-router";

const tests = [
  "Математика",
  "Физика",
  "История",
  "Информатика",
  "Химия",
  "Биология",
  "География",
  "Английский",
];

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>ENT QUIZ</Text>

      {tests.map((test, i) => (
        <TouchableOpacity
          key={i}
          style={styles.card}
          onPress={() =>
            router.push({
              pathname: "/quiz",
              params: { subject: test },
            })
          }
        >
          <Text style={styles.text}>{test}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0f172a",
    padding: 20,
    justifyContent: "center",
  },

  title: {
    color: "white",
    fontSize: 32,
    textAlign: "center",
    marginBottom: 20,
    fontWeight: "bold",
  },

  card: {
    backgroundColor: "#1e293b",
    padding: 18,
    borderRadius: 15,
    marginBottom: 10,
  },

  text: {
    color: "white",
    fontSize: 18,
  },
});