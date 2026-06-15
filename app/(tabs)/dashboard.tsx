import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";

import { useFocusEffect } from "@react-navigation/native";
import React, { useState } from "react";

import { useRouter } from "expo-router";

import { getReadings, GlucoseReading } from "../../services/storage";

import { calculateStreak } from "../../services/streak";

export default function Dashboard() {
  const router = useRouter();

  const [readings, setReadings] = useState<GlucoseReading[]>([]);

  const [streak, setStreak] = useState(0);

  useFocusEffect(
    React.useCallback(() => {
      loadDashboardData();
    }, []),
  );
  const loadDashboardData = async () => {
    const savedReadings = await getReadings();

    setReadings(savedReadings);

    const streakCount = await calculateStreak();

    setStreak(streakCount);
  };

  // Greeting
  const currentHour = new Date().getHours();

  let greeting = "Good Evening";

  if (currentHour < 12) {
    greeting = "Good Morning";
  } else if (currentHour < 18) {
    greeting = "Good Afternoon";
  }

  // Latest Reading
  const latestReading =
    readings.length > 0 ? readings[readings.length - 1] : null;

  const glucoseValue = latestReading ? parseInt(latestReading.glucose) : 0;

  // Previous Reading
  const previousReading =
    readings.length > 1
      ? parseInt(readings[readings.length - 2].glucose)
      : glucoseValue;

  // Trend
  let trend = "Stable →";

  if (glucoseValue > previousReading) {
    trend = "Rising ↑";
  } else if (glucoseValue < previousReading) {
    trend = "Falling ↓";
  }

  // Status
  let glucoseStatus = "Normal";

  let statusColor = "#22C55E";

  if (glucoseValue > 180) {
    glucoseStatus = "High";
    statusColor = "#EF4444";
  } else if (glucoseValue > 140) {
    glucoseStatus = "Borderline";
    statusColor = "#F59E0B";
  }

  // Statistics
  const glucoseValues = readings.map((item) => parseInt(item.glucose));
  const validReadings = readings.filter((item) => !isNaN(Number(item.glucose)));
  const average =
    validReadings.length > 0
      ? Math.round(
          validReadings.reduce((sum, item) => sum + Number(item.glucose), 0) /
            validReadings.length,
        )
      : 0;

  const max =
    validReadings.length > 0
      ? Math.max(...validReadings.map((item) => Number(item.glucose)))
      : 0;

  const min =
    validReadings.length > 0
      ? Math.min(...validReadings.map((item) => Number(item.glucose)))
      : 0;

  // Time In Range
  const safeReadings = glucoseValues.filter(
    (value) => value >= 70 && value <= 140,
  );

  const timeInRange =
    glucoseValues.length > 0
      ? Math.round((safeReadings.length / glucoseValues.length) * 100)
      : 0;

  // HbA1c Estimate
  const hba1c = average > 0 ? ((average + 46.7) / 28.7).toFixed(1) : "0";

  // Motivation
  const motivationalMessages = [
    "Consistency beats perfection.",
    "Every reading improves your health.",
    "Healthy habits create healthy lives.",
    "Stay strong and keep tracking.",
  ];

  const randomMessage =
    motivationalMessages[
      Math.floor(Math.random() * motivationalMessages.length)
    ];

  // Health Tips
  const healthTips = [
    "Drink more water daily.",
    "Walk after meals for better control.",
    "Avoid sugary drinks.",
    "Sleep properly every night.",
    "Monitor glucose regularly.",
  ];

  const randomTip = healthTips[Math.floor(Math.random() * healthTips.length)];

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <View>
          <Text style={styles.welcome}>{greeting} 👋</Text>

          <Text style={styles.headerTitle}>GlucoTrack</Text>
        </View>
      </View>

      {/* Main Meter */}
      <View style={styles.meterContainer}>
        <View
          style={[
            styles.circle,
            {
              borderWidth: 8,
              borderColor: statusColor,
            },
          ]}
        >
          <Text style={styles.glucoseLabel}>Current Glucose</Text>

          <Text style={[styles.glucoseValue, { color: statusColor }]}>
            {latestReading ? latestReading.glucose : "--"}
          </Text>

          <Text style={styles.unit}>mg/dL</Text>

          <Text style={[styles.status, { color: statusColor }]}>
            {glucoseStatus}
          </Text>

          <Text style={styles.trendText}>{trend}</Text>
        </View>
      </View>
      {readings.length === 0 && (
        <Text
          style={{
            marginTop: 10,
            color: "#64748B",
          }}
        >
          Start logging your glucose readings
        </Text>
      )}

      {/* Last Updated */}
      <View style={styles.badge}>
        <Ionicons name="time-outline" size={18} color="#6B7280" />

        <Text style={styles.badgeText}>
          Last Updated:{" "}
          {latestReading
            ? new Date(latestReading.date).toLocaleTimeString()
            : "No Data"}
        </Text>
      </View>

      <View style={styles.scoreCard}>
        <Text style={styles.scoreTitle}>Health Score</Text>

        <Text style={styles.scoreValue}>{timeInRange}%</Text>

        <Text style={styles.scoreSubtitle}>Based on safe glucose readings</Text>
      </View>

      {/* Analytics */}
      <View style={styles.analyticsRow}>
        <View style={styles.analyticsCard}>
          <Ionicons name="flame" size={40} color="#F97316" />

          <Text style={styles.analyticsValue}>{streak}</Text>

          <Text style={styles.analyticsLabel}>Day Streak</Text>

          {streak >= 7 && <Text style={styles.achievement}>🏆 Champion</Text>}
        </View>

        <View style={styles.analyticsCard}>
          <MaterialCommunityIcons name="chart-line" size={40} color="#2563EB" />

          <Text style={styles.analyticsValue}>{readings.length}</Text>

          <Text style={styles.analyticsLabel}>Total Logs</Text>
        </View>
      </View>

      <View style={styles.summaryCard}>
        <Text style={styles.summaryText}>
          You have logged {readings.length} glucose readings.
        </Text>
      </View>
      {/* Statistics */}
      <View style={styles.statsCard}>
        <Text style={styles.statsTitle}>Health Statistics</Text>

        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <Text style={styles.statValue}>{average}</Text>

            <Text style={styles.statLabel}>Avg</Text>
          </View>

          <View style={styles.statBox}>
            <Text style={styles.statValue}>{min}</Text>

            <Text style={styles.statLabel}>Min</Text>
          </View>

          <View style={styles.statBox}>
            <Text style={styles.statValue}>{max}</Text>

            <Text style={styles.statLabel}>Max</Text>
          </View>
        </View>

        <View style={styles.extraStats}>
          <Text style={styles.extraText}>Time In Range: {timeInRange}%</Text>

          <Text style={styles.extraText}>Estimated HbA1c: {hba1c}%</Text>
        </View>
      </View>
      <View style={styles.quickActions}>
        <Pressable
          style={styles.actionButton}
          onPress={() => router.push("/log")}
        >
          <Ionicons name="add-circle" size={30} color="#0D9488" />
          <Text>Add Reading</Text>
        </Pressable>

        <Pressable
          style={styles.actionButton}
          onPress={() => router.push("/report")}
        >
          <Ionicons name="stats-chart" size={30} color="#2563EB" />
          <Text>Reports</Text>
        </Pressable>

        <Pressable
          style={styles.actionButton}
          onPress={() => router.push("/reminders")}
        >
          <Ionicons name="alarm" size={30} color="#F59E0B" />
          <Text>Reminders</Text>
        </Pressable>
      </View>

      {/* Motivation */}
      <View style={styles.motivationCard}>
        <Text style={styles.motivationTitle}>Motivation</Text>

        <Text style={styles.motivationText}>{randomMessage}</Text>
      </View>

      {/* Health Tip */}
      <View style={styles.tipCard}>
        <Text style={styles.tipTitle}>Daily Health Tip</Text>

        <Text style={styles.tipText}>{randomTip}</Text>
      </View>

      {/* Reminder */}
      <Pressable
        style={styles.reminderCard}
        onPress={() => router.push("/reminders")}
      >
        <Ionicons name="alarm-outline" size={30} color="#3B82F6" />

        <View style={{ marginLeft: 15 }}>
          <Text style={styles.reminderTitle}>Next Reminder</Text>

          <Text style={styles.reminderSubtitle}>Check glucose at 7:30 PM</Text>
        </View>
      </Pressable>

      {/* Floating Button */}
      <Pressable
        style={styles.floatingButton}
        onPress={() => router.push("/log")}
      >
        <Ionicons name="add" size={30} color="white" />

        <Text style={styles.floatingText}>Log New</Text>
      </Pressable>

      <View style={{ height: 170 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F3F6FB",
    paddingHorizontal: 20,
    paddingTop: 60,
  },

  header: {
    alignItems: "flex-start",
  },

  welcome: {
    fontSize: 16,
    color: "#6B7280",
  },

  headerTitle: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#111827",
    marginTop: 5,
  },

  meterContainer: {
    alignItems: "center",
    marginTop: 25,
  },

  circle: {
    width: 250,
    height: 250,
    borderRadius: 130,
    backgroundColor: "white",
    justifyContent: "center",
    alignItems: "center",
    elevation: 8,
  },

  glucoseLabel: {
    fontSize: 22,
    color: "#374151",
  },

  glucoseValue: {
    fontSize: 72,
    fontWeight: "bold",
    marginTop: 10,
  },

  unit: {
    fontSize: 20,
    color: "#374151",
  },

  status: {
    marginTop: 12,
    fontSize: 28,
    fontWeight: "600",
  },

  trendText: {
    marginTop: 10,
    fontSize: 18,
    color: "#64748B",
  },

  badge: {
    marginTop: 20,
    backgroundColor: "white",
    alignSelf: "center",
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 30,
    elevation: 2,
  },

  badgeText: {
    marginLeft: 8,
    color: "#4B5563",
  },

  analyticsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 25,
  },

  analyticsCard: {
    width: "48%",
    backgroundColor: "white",
    borderRadius: 25,
    paddingVertical: 28,
    alignItems: "center",
    elevation: 4,
  },

  analyticsValue: {
    fontSize: 34,
    fontWeight: "bold",
    color: "#111827",
    marginTop: 12,
  },

  analyticsLabel: {
    marginTop: 8,
    color: "#64748B",
    fontSize: 15,
  },

  achievement: {
    marginTop: 8,
    color: "#F59E0B",
    fontWeight: "bold",
  },

  statsCard: {
    marginTop: 25,
    backgroundColor: "white",
    borderRadius: 28,
    padding: 24,
    elevation: 4,
  },

  statsTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#111827",
    marginBottom: 20,
  },

  statsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  statBox: {
    alignItems: "center",
  },

  statValue: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#0D9488",
  },

  statLabel: {
    marginTop: 5,
    color: "#64748B",
  },

  extraStats: {
    marginTop: 25,
  },

  extraText: {
    fontSize: 16,
    color: "#475569",
    marginBottom: 8,
  },

  motivationCard: {
    backgroundColor: "#0F172A",
    borderRadius: 28,
    padding: 24,
    marginTop: 25,
  },

  motivationTitle: {
    color: "white",
    fontSize: 22,
    fontWeight: "bold",
  },

  motivationText: {
    color: "#CBD5E1",
    marginTop: 14,
    fontSize: 16,
    lineHeight: 26,
  },

  tipCard: {
    backgroundColor: "#0D9488",
    borderRadius: 28,
    padding: 24,
    marginTop: 25,
  },

  tipTitle: {
    color: "white",
    fontSize: 22,
    fontWeight: "bold",
  },

  tipText: {
    color: "#CCFBF1",
    marginTop: 14,
    fontSize: 16,
    lineHeight: 26,
  },

  reminderCard: {
    marginTop: 25,
    backgroundColor: "white",
    borderRadius: 25,
    padding: 22,
    flexDirection: "row",
    alignItems: "center",
    elevation: 4,
  },

  reminderTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#111827",
  },

  reminderSubtitle: {
    color: "#6B7280",
    marginTop: 5,
  },

  floatingButton: {
    position: "absolute",
    right: 25,
    bottom: 220,
    backgroundColor: "#F59E0B",
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 16,
    paddingHorizontal: 22,
    borderRadius: 30,
    elevation: 8,
  },

  floatingText: {
    color: "white",
    marginLeft: 8,
    fontWeight: "bold",
    fontSize: 16,
  },
  quickActions: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 25,
  },

  actionButton: {
    width: "31%",
    backgroundColor: "white",
    borderRadius: 20,
    paddingVertical: 20,
    alignItems: "center",
    elevation: 3,
  },
  scoreCard: {
    marginTop: 20,
    backgroundColor: "#0D9488",
    borderRadius: 25,
    padding: 20,
    alignItems: "center",
  },

  scoreTitle: {
    color: "white",
    fontSize: 18,
    fontWeight: "600",
  },

  scoreValue: {
    color: "white",
    fontSize: 48,
    fontWeight: "bold",
  },

  scoreSubtitle: {
    color: "#CCFBF1",
  },
  summaryCard: {
    marginTop: 20,
    backgroundColor: "white",
    borderRadius: 20,
    padding: 18,
    elevation: 2,
  },

  summaryText: {
    fontSize: 16,
    color: "#475569",
    textAlign: "center",
  },
});
