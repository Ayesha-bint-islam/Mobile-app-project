import { Dimensions, ScrollView, StyleSheet, Text, View } from "react-native";

import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";

import { useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { LineChart } from "react-native-chart-kit";

import { getReadings, GlucoseReading } from "../../services/storage";

const screenWidth = Dimensions.get("window").width;

export default function ReportScreen() {
  const [readings, setReadings] = useState<GlucoseReading[]>([]);
  const [hba1c, setHba1c] = useState("0.0");
  useFocusEffect(
    useCallback(() => {
      loadReadings();
    }, []),
  );

  const loadReadings = async () => {
    const data = await getReadings();
    if (data.length > 0) {
      const avg =
        data.reduce((sum, item) => sum + parseInt(item.glucose), 0) /
        data.length;

      const estimatedHbA1c = ((avg + 46.7) / 28.7).toFixed(1);

      setHba1c(estimatedHbA1c);
    }
    setReadings(data);
  };

  const glucoseValues = readings.map((item) => parseInt(item.glucose));
  const validReadings = readings.filter((item) => !isNaN(Number(item.glucose)));
  const average =
    validReadings.length > 0
      ? Math.round(
          validReadings.reduce((sum, item) => sum + Number(item.glucose), 0) /
            validReadings.length,
        )
      : 0;

  const highest =
    validReadings.length > 0
      ? Math.max(...validReadings.map((item) => Number(item.glucose)))
      : 0;

  const lowest =
    validReadings.length > 0
      ? Math.min(...validReadings.map((item) => Number(item.glucose)))
      : 0;

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Reports</Text>
      </View>

      {/* Chart Section */}
      <View style={styles.chartCard}>
        <Text style={styles.chartTitle}>Glucose Trends</Text>

        {glucoseValues.length > 0 ? (
          <LineChart
            data={{
              labels: glucoseValues.map((_, index) => `${index + 1}`),

              datasets: [
                {
                  data: glucoseValues,
                },
              ],
            }}
            width={screenWidth - 70}
            height={240}
            yAxisSuffix=""
            chartConfig={{
              backgroundGradientFrom: "#FFFFFF",

              backgroundGradientTo: "#FFFFFF",

              decimalPlaces: 0,

              color: (opacity = 1) => `rgba(13, 148, 136, ${opacity})`,

              labelColor: (opacity = 1) => `rgba(71, 85, 105, ${opacity})`,

              propsForDots: {
                r: "5",
                strokeWidth: "2",
                stroke: "#0D9488",
              },

              propsForBackgroundLines: {
                stroke: "#E2E8F0",
              },
            }}
            bezier
            style={styles.chart}
          />
        ) : (
          <Text style={styles.noData}>No readings available</Text>
        )}
      </View>

      {/* Analytics Cards */}
      <View style={styles.analyticsRow}>
        {/* Average */}
        <View style={styles.analyticsCard}>
          <MaterialCommunityIcons name="chart-line" size={38} color="#0D9488" />

          <Text style={styles.analyticsValue}>{average}</Text>

          <Text style={styles.analyticsLabel}>Average</Text>
        </View>

        {/* Highest */}
        <View style={styles.analyticsCard}>
          <Ionicons name="arrow-up-circle" size={38} color="#EF4444" />

          <Text style={styles.analyticsValue}>{highest}</Text>

          <Text style={styles.analyticsLabel}>Highest</Text>
        </View>
      </View>

      {/* Second Row */}
      <View style={styles.analyticsRow}>
        {/* Lowest */}
        <View style={styles.analyticsCard}>
          <Ionicons name="arrow-down-circle" size={38} color="#22C55E" />

          <Text style={styles.analyticsValue}>{lowest}</Text>

          <Text style={styles.analyticsLabel}>Lowest</Text>
        </View>

        {/* Readings Count */}
        <View style={styles.analyticsCard}>
          <Ionicons name="documents" size={38} color="#2563EB" />

          <Text style={styles.analyticsValue}>{readings.length}</Text>

          <Text style={styles.analyticsLabel}>Readings</Text>
        </View>
      </View>

      {/* Insights Card */}
      <View style={styles.insightCard}>
        <Text style={styles.insightTitle}>Health Insights</Text>

        <Text style={styles.insightText}>
          {average > 180
            ? "Your average glucose is high. Try reducing sugar intake and monitor meals carefully."
            : average > 140
              ? "Your glucose is slightly elevated. Maintain balanced meals and hydration."
              : "Excellent glucose control. Keep maintaining healthy habits."}
        </Text>
      </View>

      {/* Weekly Goal */}
      <View style={styles.goalCard}>
        <Text style={styles.goalTitle}>Weekly Goal</Text>

        <Text style={styles.goalValue}>{hba1c}%</Text>

        <Text style={styles.goalSubtitle}>Estimated Diabetes Control</Text>
      </View>

      <View style={{ height: 180 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
    paddingHorizontal: 20,
    paddingTop: 60,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  headerTitle: {
    fontSize: 40,
    fontWeight: "bold",
    color: "#111827",
  },

  chartCard: {
    backgroundColor: "white",

    borderRadius: 28,

    padding: 20,

    marginTop: 30,

    elevation: 4,
  },

  chartTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#111827",
    marginBottom: 15,
  },

  chart: {
    borderRadius: 20,
  },

  noData: {
    textAlign: "center",
    marginVertical: 40,
    color: "#64748B",
    fontSize: 16,
  },

  analyticsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 22,
  },

  analyticsCard: {
    width: "48%",

    backgroundColor: "white",

    borderRadius: 24,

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
    fontSize: 16,
  },

  insightCard: {
    backgroundColor: "#0F172A",

    borderRadius: 28,

    padding: 24,

    marginTop: 25,
  },

  insightTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "white",
    marginBottom: 15,
  },

  insightText: {
    color: "#CBD5E1",
    fontSize: 16,
    lineHeight: 26,
  },

  goalCard: {
    backgroundColor: "#0D9488",

    borderRadius: 28,

    paddingVertical: 30,

    marginTop: 25,

    alignItems: "center",
  },

  goalTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "white",
  },

  goalValue: {
    fontSize: 54,
    fontWeight: "bold",
    color: "white",
    marginTop: 12,
  },

  goalSubtitle: {
    marginTop: 10,
    color: "#CCFBF1",
    fontSize: 16,
  },
});
