import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

import { useLocalSearchParams } from "expo-router";
import { useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

const getQuestions = (subject: string) => {
  return [
    `(${subject}) Вопрос 1: базовое понимание темы`,
    `(${subject}) Вопрос 2: средний уровень сложности`,
    `(${subject}) Вопрос 3: логическая задача`,
    `(${subject}) Вопрос 4: сложный ЕНТ пример`,
  ];
};

export default function QuizScreen() {
  const { subject } = useLocalSearchParams();

  const questions = getQuestions(String(subject));

  const [current, setCurrent] = useState(0);
  const [favorites, setFavorites] = useState<string[]>([]);

  const question = questions[current];

  useEffect(() => {
    loadFav();
  }, []);

  async function loadFav() {
    const data = await AsyncStorage.getItem("fav");
    if (data) setFavorites(JSON.parse(data));
  }

  async function toggleFav() {
    let updated = [...favorites];

    if (updated.includes(question)) {
      updated = updated.filter((q) => q !== question);
    } else {
      updated.push(question);
    }

    setFavorites(updated);
    await AsyncStorage.setItem("fav", JSON.stringify(updated));
  }

  function next() {
    if (current < questions.length - 1) {
      setCurrent(current + 1);
    } else {
      setCurrent(0);
    }
  }

  const isFav = favorites.includes(question);

  return (
    <View style={styles.container}>
      <Text style={styles.subject}>{subject}</Text>

      <View style={styles.box}>
        <Text style={styles.question}>{question}</Text>

        <TouchableOpacity onPress={toggleFav} style={styles.star}>
          <Text style={{ color: "white" }}>
            {isFav ? "⭐ Убрать из избранного" : "☆ Добавить в избранное"}
          </Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity onPress={next} style={styles.button}>
        <Text style={styles.buttonText}>Следующий</Text>
      </TouchableOpacity>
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

  subject: {
    color: "#38bdf8",
    fontSize: 26,
    textAlign: "center",
    marginBottom: 20,
  },

  box: {
    backgroundColor: "#1e293b",
    padding: 20,
    borderRadius: 15,
  },

  question: {
    color: "white",
    fontSize: 18,
    marginBottom: 15,
  },

  star: {
    marginTop: 10,
    padding: 10,
    backgroundColor: "#334155",
    borderRadius: 10,
  },

  button: {
    marginTop: 20,
    backgroundColor: "#38bdf8",
    padding: 15,
    borderRadius: 15,
  },

  buttonText: {
    textAlign: "center",
    fontWeight: "bold",
  },
});