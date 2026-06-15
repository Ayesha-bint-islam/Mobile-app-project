import { Tabs } from "expo-router";

import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,

        tabBarStyle: {
          position: "absolute",

          bottom: 18,

          left: 15,

          right: 15,

          elevation: 10,

          backgroundColor: "#FFFFFF",

          borderRadius: 28,

          height: 78,

          paddingBottom: 10,

          paddingTop: 10,

          borderTopWidth: 0,
        },

        tabBarActiveTintColor: "#0D9488",

        tabBarInactiveTintColor: "#94A3B8",

        tabBarLabelStyle: {
          fontSize: 12,

          fontWeight: "600",
        },
      }}
    >
      {/* Dashboard */}
      <Tabs.Screen
        name="dashboard"
        options={{
          title: "Home",

          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home" size={size} color={color} />
          ),
        }}
      />

      {/* Log */}
      <Tabs.Screen
        name="log"
        options={{
          title: "Log",

          tabBarIcon: ({ color, size }) => (
            <Ionicons name="add-circle" size={size} color={color} />
          ),
        }}
      />

      {/* Reports */}
      <Tabs.Screen
        name="report"
        options={{
          title: "Reports",

          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons
              name="chart-line"
              size={size}
              color={color}
            />
          ),
        }}
      />

      {/* Reminders */}
      <Tabs.Screen
        name="reminders"
        options={{
          title: "Alerts",

          tabBarIcon: ({ color, size }) => (
            <Ionicons name="notifications" size={size} color={color} />
          ),
        }}
      />

      {/* Settings */}
      <Tabs.Screen
        name="settings"
        options={{
          title: "Settings",

          tabBarIcon: ({ color, size }) => (
            <Ionicons name="settings" size={size} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
