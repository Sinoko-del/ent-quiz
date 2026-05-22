import { Tabs } from "expo-router";

export default function Layout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: { backgroundColor: "#0f172a" },
        tabBarActiveTintColor: "#38bdf8",
      }}
    >
      <Tabs.Screen name="index" title="Тест" />
      <Tabs.Screen name="favorites" title="Избранные" />
    </Tabs>
  );
}