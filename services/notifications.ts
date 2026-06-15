import * as Notifications from "expo-notifications";
import { Platform } from "react-native";

import * as Device from "expo-device";

Notifications.setNotificationHandler({
  handleNotification: async () => {
    return {
      shouldShowBanner: true,

      shouldShowList: true,

      shouldPlaySound: true,

      shouldSetBadge: false,
    };
  },
});

export async function registerForPushNotificationsAsync() {
  if (Platform.OS === "web") {
    return;
  }

  if (Device.isDevice) {
    const { status: existingStatus } =
      await Notifications.getPermissionsAsync();

    let finalStatus = existingStatus;

    if (existingStatus !== "granted") {
      const { status } = await Notifications.requestPermissionsAsync();

      finalStatus = status;
    }

    if (finalStatus !== "granted") {
      return;
    }
  }
}
export async function scheduleReminderNotification(
  title: string,
  body: string,
  hour: number,
  minute: number,
) {
  await Notifications.scheduleNotificationAsync({
    content: {
      title,

      body,

      sound: true,
    },

    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.DAILY,

      hour,

      minute,
    },
  });
}
