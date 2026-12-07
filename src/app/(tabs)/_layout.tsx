import FontAwesome from "@expo/vector-icons/FontAwesome";
import { Tabs } from "expo-router";
import { type ColorValue } from "react-native";

import { Palette } from "@/constants/colors";

const icon =
  (name: React.ComponentProps<typeof FontAwesome>["name"], size = 22) =>
  ({ color }: { color: ColorValue }) => (
    <FontAwesome
      size={size}
      name={name}
      color={typeof color === "string" ? color : undefined}
    />
  );

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: Palette.tealWave,
        tabBarInactiveTintColor: Palette.seafoamMist,
        tabBarStyle: { backgroundColor: Palette.deepLagoon, paddingTop: 10 },
      }}
    >
      <Tabs.Screen
        name="home"
        options={{title: "Home", tabBarIcon: icon("home", 30)  }}
      />
      <Tabs.Screen
        name="universities"
        options={{ title: "Universities", tabBarIcon: icon("university") }}
      />
      <Tabs.Screen
        name="application"
        options={{ title: "Applications", tabBarIcon: icon("file-text") }}
      />
      <Tabs.Screen
        name="profile"
        options={{ title: "Profile", tabBarIcon: icon("user") }}
      />
    </Tabs>
  );
}
