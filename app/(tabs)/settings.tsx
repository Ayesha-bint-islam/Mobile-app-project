import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  View,
} from "react-native";

import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { useState } from "react";
import { clearAllReadings } from "../../services/storage";

export default function SettingsScreen() {
  const [notifications, setNotifications] = useState(true);
  const handleClearData = () => {
    Alert.alert(
      "Clear All Data",
      "Are you sure you want to delete all glucose readings?",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Delete",
          style: "destructive",
          onPress: async () => {
            await clearAllReadings();

            Alert.alert("Success", "All data deleted successfully.");
          },
        },
      ],
    );
  };
  return (
    <ScrollView
      style={[
        styles.container,
        {
          backgroundColor: "#F8FAFC",
        },
      ]}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <View style={styles.header}>
        <Text
          style={[
            styles.headerTitle,
            {
              color: "#111827",
            },
          ]}
        >
          Settings
        </Text>

        <Ionicons name="settings-outline" size={28} color="#0D9488" />
      </View>

      {/* Notifications */}
      <View
        style={[
          styles.card,
          {
            backgroundColor: "white",
          },
        ]}
      >
        <View style={styles.row}>
          <View style={styles.leftRow}>
            <Ionicons name="notifications" size={24} color="#F59E0B" />

            <Text
              style={[
                styles.label,
                {
                  color: "#111827",
                },
              ]}
            >
              Notifications
            </Text>
          </View>

          <Switch
            value={notifications}
            onValueChange={setNotifications}
            trackColor={{
              false: "#CBD5E1",
              true: "#0D9488",
            }}
          />
        </View>
      </View>

      {/* Language */}
      <View
        style={[
          styles.card,
          {
            backgroundColor: "white",
          },
        ]}
      >
        <View style={styles.row}>
          <View style={styles.leftRow}>
            <Ionicons name="language" size={24} color="#2563EB" />

            <Text
              style={[
                styles.label,
                {
                  color: "#111827",
                },
              ]}
            >
              Language
            </Text>
          </View>

          <Text
            style={{
              color: "#64748B",
              fontWeight: "600",
            }}
          >
            English
          </Text>
        </View>
      </View>

      {/* Clear Data */}
      <Pressable
        onPress={handleClearData}
        style={[
          styles.card,
          {
            backgroundColor: "white",
          },
        ]}
      >
        <View style={styles.row}>
          <View style={styles.leftRow}>
            <MaterialCommunityIcons
              name="delete-outline"
              size={24}
              color="#EF4444"
            />

            <Text
              style={[
                styles.label,
                {
                  color: "#111827",
                },
              ]}
            >
              Clear All Data
            </Text>
          </View>
        </View>
      </Pressable>

      {/* About */}
      <View
        style={[
          styles.aboutCard,
          {
            backgroundColor: "#0D9488",
          },
        ]}
      >
        <Ionicons name="medical" size={45} color="white" />

        <Text style={styles.appName}>GlucoTrack</Text>

        <Text style={styles.version}>Version 1.0.0</Text>

        <Text style={styles.aboutText}>
          Smart diabetes tracking and glucose monitoring application.
        </Text>
      </View>

      <View style={{ height: 150 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 60,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 30,
  },

  headerTitle: {
    fontSize: 30,
    fontWeight: "bold",
  },

  card: {
    borderRadius: 24,
    padding: 22,
    marginBottom: 18,
    elevation: 4,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  leftRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  label: {
    marginLeft: 15,
    fontSize: 17,
    fontWeight: "600",
  },

  aboutCard: {
    marginTop: 25,
    borderRadius: 30,
    padding: 30,
    alignItems: "center",
  },

  appName: {
    color: "white",
    fontSize: 28,
    fontWeight: "bold",
    marginTop: 15,
  },

  version: {
    color: "#CCFBF1",
    marginTop: 8,
    fontSize: 16,
  },

  aboutText: {
    color: "white",
    marginTop: 18,
    textAlign: "center",
    lineHeight: 24,
    fontSize: 15,
  },
});
