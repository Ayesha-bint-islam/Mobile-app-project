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
  deleteReminder,
  getReminders,
  Reminder,
  saveReminder,
  updateReminder,
} from "../../services/reminderStorage";

import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";

import { useEffect, useState } from "react";

import DateTimePicker from "@react-native-community/datetimepicker";

import {
  registerForPushNotificationsAsync,
  scheduleReminderNotification,
} from "../../services/notifications";

export default function ReminderScreen() {
  const [title, setTitle] = useState("");

  const [type, setType] = useState("");

  const [time, setTime] = useState(new Date());

  const [showPicker, setShowPicker] = useState(false);

  const [reminders, setReminders] = useState<Reminder[]>([]);

  const [editingId, setEditingId] = useState<string | null>(null);
  const handleDeleteReminder = async (id: string) => {
    Alert.alert("Delete Reminder", "Are you sure?", [
      {
        text: "Cancel",
        style: "cancel",
      },
      {
        text: "Delete",
        style: "destructive",
        onPress: async () => {
          await deleteReminder(id);

          loadReminders();
        },
      },
    ]);
  };
  const handleEditReminder = (reminder: Reminder) => {
    setEditingId(reminder.id);

    setTitle(reminder.title);

    setType(reminder.type);
  };
  useEffect(() => {
    registerForPushNotificationsAsync();

    loadReminders();
  }, []);

  const loadReminders = async () => {
    const saved = await getReminders();

    setReminders(saved);
  };

  const handleSave = async () => {
    if (!title || !type) {
      alert("Please fill all fields");

      return;
    }

    const reminder: Reminder = {
      id: Date.now().toString(),

      title,

      type,

      time: time.toLocaleTimeString(),
    };

    if (editingId) {
      await updateReminder({
        ...reminder,
        id: editingId,
      });

      alert("Reminder Updated");

      setEditingId(null);
    } else {
      await saveReminder(reminder);

      alert("Reminder Saved");
    }

    try {
      await scheduleReminderNotification(
        title,
        `${type} Reminder`,
        time.getHours(),
        time.getMinutes(),
      );
    } catch (error) {
      console.log("Notification Error:", error);
    }
    alert("Reminder Saved");

    setTitle("");

    setType("");

    loadReminders();
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Reminders</Text>

        <Ionicons name="notifications" size={28} color="#0D9488" />
      </View>

      {/* Add Reminder */}
      <Text style={styles.sectionTitle}>Add Reminder</Text>

      {/* Title */}
      <View style={styles.inputCard}>
        <Ionicons name="alarm-outline" size={24} color="#2563EB" />

        <TextInput
          placeholder="Reminder Title"
          placeholderTextColor="#94A3B8"
          style={styles.input}
          value={title}
          onChangeText={setTitle}
        />
      </View>

      {/* Type */}
      <View style={styles.inputCard}>
        <MaterialCommunityIcons name="pill" size={24} color="#F59E0B" />

        <TextInput
          placeholder="Reminder Type"
          placeholderTextColor="#94A3B8"
          style={styles.input}
          value={type}
          onChangeText={setType}
        />
      </View>

      {/* Time */}
      <Pressable style={styles.inputCard} onPress={() => setShowPicker(true)}>
        <Ionicons name="time-outline" size={24} color="#0D9488" />

        <Text style={styles.timeText}>{time.toLocaleTimeString()}</Text>
      </Pressable>

      {showPicker && (
        <DateTimePicker
          value={time}
          mode="time"
          display="default"
          onChange={(event, selectedDate) => {
            setShowPicker(false);

            if (selectedDate) {
              setTime(selectedDate);
            }
          }}
        />
      )}

      {/* Save Button */}
      <Pressable style={styles.saveButton} onPress={handleSave}>
        <Ionicons name="checkmark-circle" size={24} color="white" />

        <Text style={styles.saveText}>
          {editingId ? "Update Reminder" : "Save Reminder"}
        </Text>
      </Pressable>

      {/* Reminder List */}
      <Text style={styles.sectionTitle}>Your Reminders</Text>

      {reminders.map((item) => (
        <View key={item.id} style={styles.reminderCard}>
          <View>
            <Text style={styles.reminderTitle}>{item.title}</Text>

            <Text style={styles.reminderType}>{item.type}</Text>
          </View>

          <View
            style={{
              alignItems: "center",
            }}
          >
            <Text style={styles.reminderTime}>{item.time}</Text>

            <View
              style={{
                flexDirection: "row",
                marginTop: 8,
              }}
            >
              <Pressable
                onPress={() => handleEditReminder(item)}
                style={{
                  marginRight: 12,
                }}
              >
                <Ionicons name="pencil-outline" size={18} color="#2563EB" />
              </Pressable>

              <Pressable onPress={() => handleDeleteReminder(item.id)}>
                <Ionicons name="trash-outline" size={18} color="#EF4444" />
              </Pressable>
            </View>
          </View>
        </View>
      ))}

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

  timeText: {
    marginLeft: 15,
    fontSize: 16,
    color: "#111827",
  },

  saveButton: {
    backgroundColor: "#0D9488",
    borderRadius: 25,
    paddingVertical: 18,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    elevation: 5,
    marginTop: 10,
  },

  saveText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
    marginLeft: 10,
  },

  reminderCard: {
    backgroundColor: "white",
    borderRadius: 24,
    padding: 22,
    marginBottom: 18,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    elevation: 4,
  },

  reminderTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#111827",
  },

  reminderType: {
    marginTop: 6,
    color: "#64748B",
  },

  reminderTime: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#0D9488",
  },
});
