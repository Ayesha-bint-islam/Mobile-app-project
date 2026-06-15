import AsyncStorage from "@react-native-async-storage/async-storage";

const STORAGE_KEY = "gluco_reminders";

export interface Reminder {
  id: string;
  title: string;
  type: string;
  time: string;
}

export const saveReminder = async (reminder: Reminder) => {
  try {
    const existing = await getReminders();

    const updated = [...existing, reminder];

    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch (error) {
    console.log(error);
  }
};

export const getReminders = async (): Promise<Reminder[]> => {
  try {
    const data = await AsyncStorage.getItem(STORAGE_KEY);

    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.log(error);

    return [];
  }
};
export const deleteReminder = async (id: string) => {
  try {
    const reminders = await getReminders();

    const updated = reminders.filter((item) => item.id !== id);

    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch (error) {
    console.log(error);
  }
};
export const updateReminder = async (updatedReminder: Reminder) => {
  try {
    const reminders = await getReminders();

    const updated = reminders.map((item) =>
      item.id === updatedReminder.id ? updatedReminder : item,
    );

    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch (error) {
    console.log(error);
  }
};
