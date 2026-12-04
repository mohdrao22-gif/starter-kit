import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet, Button } from "react-native";
import {
  getAuth,
  onAuthStateChanged,
  signOut,
} from "@react-native-firebase/auth";
import LoginScreen from "./src/screens/LoginScreen";

export default function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const auth = getAuth();
    const subscriber = onAuthStateChanged(auth, setUser);
    return subscriber;
  }, []);

  if (!user) {
    return <LoginScreen onLogin={() => {}} />;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome to the Starter Kit!</Text>
      <Text style={styles.subtitle}>Logged in as: {user.email}</Text>
      <Button title="Logout" onPress={() => signOut(getAuth())} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 10 },
  subtitle: { fontSize: 16, color: "gray", marginBottom: 20 },
});
