import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from "react-native";

export default function StudyScreen({ route }) {
  const { subject } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        {subject}
      </Text>

      <Text style={styles.quote}>
        “Успех — это подготовка +
        дисциплина.”
      </Text>

      <View style={styles.box}>
        <Text style={styles.boxTitle}>
          Сегодняшняя цель
        </Text>

        <Text style={styles.boxText}>
          Решить 20 задач и пройти
          мини-пробник
        </Text>
      </View>

      <View style={styles.progress}>
        <Text style={styles.progressText}>
          Прогресс: 65%
        </Text>
      </View>

      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>
          Начать подготовку 🚀
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#020617",
    padding: 20,
    justifyContent: "center",
  },

  title: {
    color: "white",
    fontSize: 36,
    fontWeight: "bold",
    marginBottom: 20,
  },

  quote: {
    color: "#cbd5e1",
    fontSize: 18,
    marginBottom: 30,
  },

  box: {
    backgroundColor: "#1e293b",
    padding: 20,
    borderRadius: 20,
    marginBottom: 20,
  },

  boxTitle: {
    color: "white",
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
  },

  boxText: {
    color: "#cbd5e1",
    fontSize: 16,
  },

  progress: {
    backgroundColor: "#334155",
    padding: 20,
    borderRadius: 20,
    marginBottom: 30,
  },

  progressText: {
    color: "white",
    fontSize: 18,
  },

  button: {
    backgroundColor: "#2563eb",
    padding: 20,
    borderRadius: 20,
    alignItems: "center",
  },

  buttonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },
});