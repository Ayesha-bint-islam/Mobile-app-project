import { Image, Pressable, StyleSheet, Text, View } from "react-native";

import { router } from "expo-router";

export default function WelcomeScreen() {
  const handleStart = () => {
    router.push("/(tabs)/dashboard");
  };

  return (
    <View style={styles.container}>
      {/* Logo */}
      <Image
        source={{
          uri: "https://cdn-icons-png.flaticon.com/512/2966/2966488.png",
        }}
        style={styles.logo}
      />

      {/* App Name */}
      <Text style={styles.title}>GlucoTrack</Text>

      {/* Subtitle */}
      <Text style={styles.subtitle}>Smart Diabetes Tracking App</Text>

      {/* Start Button */}
      <Pressable style={styles.button} onPress={handleStart}>
        <Text style={styles.buttonText}>Get Started</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#31afd8cc",
    padding: 20,
  },

  logo: {
    width: 130,
    height: 130,
    marginBottom: 25,
  },

  title: {
    fontSize: 42,
    fontWeight: "bold",
    color: "white",
  },

  subtitle: {
    fontSize: 18,
    color: "#DCEBFF",
    marginTop: 10,
    marginBottom: 50,
  },

  button: {
    backgroundColor: "white",
    paddingVertical: 16,
    paddingHorizontal: 50,
    borderRadius: 30,
    elevation: 5,
  },

  buttonText: {
    color: "#2563EB",
    fontSize: 18,
    fontWeight: "bold",
  },
});
