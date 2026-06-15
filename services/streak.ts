import { getReadings } from "./storage";

export const calculateStreak = async () => {
  const readings = await getReadings();

  if (readings.length === 0) {
    return 0;
  }

  const uniqueDates = readings.map((item) => {
    return new Date(item.date).toDateString();
  });

  const uniqueDays = [...new Set(uniqueDates)];

  uniqueDays.sort((a, b) => {
    return new Date(b).getTime() - new Date(a).getTime();
  });

  let streak = 1;

  for (let i = 0; i < uniqueDays.length - 1; i++) {
    const currentDate = new Date(uniqueDays[i]!);

    const previousDate = new Date(uniqueDays[i + 1]!);

    const difference =
      (currentDate.getTime() - previousDate.getTime()) / (1000 * 60 * 60 * 24);

    if (difference === 1) {
      streak++;
    } else {
      break;
    }
  }

  return streak;
};
