import { View, Text, StyleSheet, ScrollView } from "react-native";
import SubjectCard from "../components/SubjectCard";

export default function HomeScreen({ navigation }) {
  const subjects = [
    {
      title: "Математика",
      color: "#2563eb",
    },
    {
      title: "Информатика",
      color: "#7c3aed",
    },
    {
      title: "История",
      color: "#dc2626",
    },
    {
      title: "Английский",
      color: "#059669",
    },
  ];

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>
        Выбери пробник 📚
      </Text>

      <Text style={styles.subtitle}>
        Подготовься к гранту и прокачай знания
      </Text>

      {subjects.map((item, index) => (
        <SubjectCard
          key={index}
          title={item.title}
          color={item.color}
          onPress={() =>
            navigation.navigate("Study", {
              subject: item.title,
            })
          }
        />
      ))}
    </ScrollView>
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
    fontSize: 32,
    fontWeight: "bold",
    marginTop: 20,
  },

  subtitle: {
    color: "#94a3b8",
    fontSize: 16,
    marginBottom: 30,
    marginTop: 10,
  },
});