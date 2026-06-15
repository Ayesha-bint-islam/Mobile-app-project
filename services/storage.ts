import AsyncStorage from "@react-native-async-storage/async-storage";

const STORAGE_KEY = "glucose_readings";

export interface GlucoseReading {
  glucose: string;
  mealType: string;
  notes: string;
  date: string;
  id: string;
}

export const saveReading = async (reading: GlucoseReading) => {
  try {
    const existingReadings = await AsyncStorage.getItem(STORAGE_KEY);

    const readings: GlucoseReading[] = existingReadings
      ? JSON.parse(existingReadings)
      : [];

    readings.push(reading);

    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(readings));
  } catch (error) {
    console.log("Error saving reading:", error);
  }
};

export const getReadings = async (): Promise<GlucoseReading[]> => {
  try {
    const readings = await AsyncStorage.getItem(STORAGE_KEY);

    return readings ? JSON.parse(readings) : [];
  } catch (error) {
    console.log("Error getting readings:", error);

    return [];
  }
};
export const deleteReading = async (id: string) => {
  try {
    const readings = await getReadings();

    const updated = readings.filter((item) => item.id !== id);

    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch (error) {
    console.log("Delete Error:", error);
  }
};
export const updateReading = async (updatedReading: GlucoseReading) => {
  try {
    const readings = await getReadings();

    const updated = readings.map((item) =>
      item.id === updatedReading.id ? updatedReading : item,
    );

    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch (error) {
    console.log("Update Error:", error);
  }
};
export const clearAllReadings = async () => {
  try {
    await AsyncStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.log("Clear Error:", error);
  }
};
export const getReadingById = async (id: string) => {
  try {
    const readings = await getReadings();

    return readings.find((item) => item.id === id);
  } catch (error) {
    console.log(error);

    return null;
  }
};
