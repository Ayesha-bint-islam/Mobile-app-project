import AsyncStorage from "@react-native-async-storage/async-storage";

const REMINDER_KEY = "glucose_reminders";

export interface Reminder {
  id: string;
  title: string;
  hour: number;
  minute: number;
}

export const saveReminder = async (reminder: Reminder) => {
  try {
    const existing = await AsyncStorage.getItem(REMINDER_KEY);

    const reminders: Reminder[] = existing ? JSON.parse(existing) : [];

    reminders.push(reminder);

    await AsyncStorage.setItem(REMINDER_KEY, JSON.stringify(reminders));
  } catch (error) {
    console.log(error);
  }
};

export const getReminders = async () => {
  try {
    const data = await AsyncStorage.getItem(REMINDER_KEY);

    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.log(error);

    return [];
  }
};

export const deleteReminder = async (id: string) => {
  try {
    const reminders = await getReminders();

    const filtered = reminders.filter((item: Reminder) => item.id !== id);

    await AsyncStorage.setItem(REMINDER_KEY, JSON.stringify(filtered));
  } catch (error) {
    console.log(error);
  }
};
