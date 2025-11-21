import React, { useContext } from "react";
import { View, Text, StyleSheet, Pressable, ScrollView } from "react-native";
import { UserContext } from "../../store/context/UserContext";

export default function ProfileScreen({ navigation }) {
  const { user } = useContext(UserContext);

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>My Profile</Text>

      {Object.entries(user).map(([key, value]) => {
        if (!value) return null;
        if (key === "password") return null; 
        return (
          <View key={key} style={styles.field}>
            <Text style={styles.label}>
              {key.charAt(0).toUpperCase() + key.slice(1)}:
            </Text>
            <Text style={styles.value}>{value}</Text>
          </View>
        );
      })}

      <Pressable
        style={styles.editButton}
        onPress={() => navigation.navigate("Edit Profile")}
      >
        <Text style={styles.editButtonText}>Edit Profile</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, backgroundColor: "#fff", padding: 20 
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#180991ff",
    marginBottom: 20,
    textAlign: "center",
  },
  field: {
    marginBottom: 15,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderColor: "#ddd",
    flexDirection:'row'
  },
  label: { fontWeight: "bold", color: "#180991ff" },
  value: { fontSize: 16, color: "#333" },
  editButton: {
    backgroundColor: "#180991ff",
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: "center",
    marginTop: 25,
  },
  editButtonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
});
