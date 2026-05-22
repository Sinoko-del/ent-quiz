import { TouchableOpacity, Text, StyleSheet } from "react-native";

export default function SubjectCard({
  title,
  color,
  onPress,
}) {
  return (
    <TouchableOpacity
      style={[styles.card, { backgroundColor: color }]}
      onPress={onPress}
    >
      <Text style={styles.text}>
        {title}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 30,
    borderRadius: 20,
    marginBottom: 20,
  },

  text: {
    color: "white",
    fontSize: 24,
    fontWeight: "bold",
  },
});