import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

import {
  FontAwesome5,
  Ionicons,
  MaterialCommunityIcons,
} from "@expo/vector-icons";

import DateTimePicker from "@react-native-community/datetimepicker";

import * as Print from "expo-print";
import { useEffect, useState } from "react";

import * as Sharing from "expo-sharing";

import {
  deleteReading,
  getReadings,
  GlucoseReading,
  saveReading,
  updateReading,
} from "../../services/storage";

export default function LogScreen() {
  const [glucose, setGlucose] = useState("");

  const [mealTag, setMealTag] = useState("");

  const [notes, setNotes] = useState("");

  const [date, setDate] = useState(new Date());

  const [editingId, setEditingId] = useState<string | null>(null);

  const [showPicker, setShowPicker] = useState(false);

  const [readings, setReadings] = useState<GlucoseReading[]>([]);

  useEffect(() => {
    loadReadings();
  }, []);

  const loadReadings = async () => {
    const savedReadings = await getReadings();

    setReadings([...savedReadings].reverse());
  };

  const handleDelete = (id: string) => {
    Alert.alert(
      "Delete Reading",
      "Are you sure you want to delete this glucose reading?",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Delete",
          style: "destructive",
          onPress: async () => {
            await deleteReading(id);
            loadReadings();
          },
        },
      ],
    );
  };

  const handleSave = async () => {
    if (!glucose || !mealTag) {
      alert("Please fill required fields");

      return;
    }

    const newReading: GlucoseReading = {
      id: Date.now().toString(),

      glucose,

      mealType: mealTag,

      notes,

      date: date.toISOString(),
    };

    if (editingId) {
      await updateReading({
        ...newReading,
        id: editingId,
      });

      alert("Reading Updated");

      setEditingId(null);
    } else {
      await saveReading(newReading);

      alert("Reading Saved");
    }

    setGlucose("");
    setMealTag("");
    setNotes("");

    loadReadings();
  };
  const exportPDF = async () => {
    let html = `
    <h1>GlucoTrack Report</h1>
  `;

    readings.forEach((item) => {
      html += `
      <p>
        ${item.date}<br/>
        ${item.glucose} mg/dL<br/>
        ${item.mealType}
      </p>
      <hr/>
    `;
    });

    const { uri } = await Print.printToFileAsync({
      html,
    });

    await Sharing.shareAsync(uri);
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Glucose Log</Text>
      </View>

      {/* Section Title */}
      <Text style={styles.sectionTitle}>Add Glucose Reading</Text>

      {/* Glucose Input */}
      <View style={styles.inputCard}>
        <Ionicons name="water" size={24} color="#EF4444" />

        <TextInput
          placeholder="Glucose Value"
          placeholderTextColor="#94A3B8"
          keyboardType="numeric"
          style={styles.input}
          value={glucose}
          onChangeText={setGlucose}
        />
      </View>

      {/* Date & Time Picker */}
      <View style={styles.inputCard}>
        <Ionicons name="time-outline" size={24} color="#2563EB" />

        <Pressable
          onPress={() => setShowPicker(true)}
          style={{ marginLeft: 15 }}
        >
          <Text style={styles.dateText}>{date.toLocaleString()}</Text>
        </Pressable>
      </View>

      {showPicker && (
        <DateTimePicker
          value={date}
          mode="datetime"
          display="default"
          onChange={(event, selectedDate) => {
            setShowPicker(false);

            if (selectedDate) {
              setDate(selectedDate);
            }
          }}
        />
      )}

      {/* Meal Tag */}
      <View style={styles.inputCard}>
        <MaterialCommunityIcons
          name="silverware-fork-knife"
          size={24}
          color="#F59E0B"
        />

        <TextInput
          placeholder="Meal Tag"
          placeholderTextColor="#94A3B8"
          style={styles.input}
          value={mealTag}
          onChangeText={setMealTag}
        />
      </View>

      {/* Notes */}
      <View style={styles.notesCard}>
        <FontAwesome5 name="sticky-note" size={22} color="#0D9488" />

        <TextInput
          placeholder="Notes"
          placeholderTextColor="#94A3B8"
          multiline
          style={styles.notesInput}
          value={notes}
          onChangeText={setNotes}
        />
      </View>

      {/* Save Button */}
      <Pressable style={styles.saveButton} onPress={handleSave}>
        <Ionicons name="checkmark-circle" size={24} color="white" />

        <Text style={styles.saveText}>
          {editingId ? "Update Reading" : "Save Reading"}
        </Text>
      </Pressable>

      {/* Recent Readings */}
      <Text style={styles.historyTitle}>Recent Readings</Text>

      {readings.map((item, index) => {
        const glucoseValue = parseInt(item.glucose);

        let statusColor = "#22C55E";

        if (glucoseValue > 180) {
          statusColor = "#EF4444";
        } else if (glucoseValue > 140) {
          statusColor = "#F59E0B";
        }

        return (
          <Pressable
            key={item.id}
            onPress={() => {
              setEditingId(item.id);

              setGlucose(item.glucose);

              setMealTag(item.mealType);

              setNotes(item.notes);

              setDate(new Date(item.date));
            }}
            onLongPress={() => handleDelete(item.id)}
            style={[styles.historyCard, { borderLeftColor: statusColor }]}
          >
            <View>
              <Text style={styles.historyTime}>
                {new Date(item.date).toLocaleString()}
              </Text>

              <Text style={styles.historyMeal}>{item.mealType}</Text>
            </View>
            <View style={{ flexDirection: "row" }}></View>
            <View style={{ alignItems: "flex-end" }}>
              <Text style={[styles.historyValue, { color: statusColor }]}>
                {item.glucose} mg/dL
              </Text>
              <Pressable onPress={() => handleDelete(item.id)}>
                <Ionicons name="trash" size={15} color="#EF4444" />
              </Pressable>
              <View
                style={[
                  styles.statusDot,
                  {
                    backgroundColor: statusColor,
                  },
                ]}
              />
            </View>
          </Pressable>
        );
      })}

      {/* Export Buttons */}
      <View style={styles.exportRow}>
        <Pressable style={styles.exportButton} onPress={exportPDF}>
          <Ionicons name="document-text" size={20} color="white" />

          <Text style={styles.exportText}>PDF</Text>
        </Pressable>
      </View>

      <View style={{ height: 170 }} />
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
    alignItems: "center",
  },

  headerTitle: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#111827",
  },

  sectionTitle: {
    marginTop: 30,
    marginBottom: 20,
    fontSize: 24,
    fontWeight: "bold",
    color: "#111827",
  },

  inputCard: {
    backgroundColor: "white",
    borderRadius: 22,
    padding: 18,
    marginBottom: 18,
    flexDirection: "row",
    alignItems: "center",
    elevation: 3,
  },

  input: {
    marginLeft: 15,
    flex: 1,
    fontSize: 17,
    color: "#111827",
  },

  dateText: {
    fontSize: 16,
    color: "#111827",
  },

  notesCard: {
    backgroundColor: "white",
    borderRadius: 22,
    padding: 18,
    marginBottom: 25,
    flexDirection: "row",
    alignItems: "flex-start",
    elevation: 3,
  },

  notesInput: {
    marginLeft: 15,
    flex: 1,
    height: 120,
    fontSize: 16,
    color: "#111827",
    textAlignVertical: "top",
  },

  saveButton: {
    backgroundColor: "#0D9488",
    borderRadius: 25,
    paddingVertical: 18,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    elevation: 5,
  },

  saveText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
    marginLeft: 10,
  },

  historyTitle: {
    marginTop: 35,
    marginBottom: 20,
    fontSize: 24,
    fontWeight: "bold",
    color: "#111827",
  },

  historyCard: {
    backgroundColor: "white",

    borderRadius: 22,

    padding: 18,

    marginBottom: 16,

    flexDirection: "row",

    justifyContent: "space-between",

    alignItems: "center",

    borderLeftWidth: 6,

    elevation: 3,
  },

  historyTime: {
    fontSize: 15,
    color: "#475569",
  },

  historyMeal: {
    marginTop: 5,
    fontSize: 17,
    fontWeight: "600",
    color: "#111827",
  },

  historyValue: {
    fontSize: 20,
    fontWeight: "bold",
  },

  statusDot: {
    width: 14,
    height: 14,
    borderRadius: 10,
    marginTop: 10,
  },

  exportRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 30,
  },

  exportButton: {
    width: "100%",
    backgroundColor: "#1E293B",
    paddingVertical: 16,
    borderRadius: 22,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
  },

  exportText: {
    color: "white",
    fontWeight: "bold",
    marginLeft: 8,
  },
});
