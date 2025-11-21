import React, { useContext, useState } from "react";
import { View, Text, TextInput, StyleSheet, Pressable, ScrollView, Alert } from "react-native";
import { UserContext } from "../../store/context/UserContext";

export default function EditableProfileScreen({ navigation }) {
  const { user, updateUser } = useContext(UserContext);
  const [editedUser, setEditedUser] = useState(user);

  const handleChange = (key, value) => {
    setEditedUser({ ...editedUser, [key]: value });
  };

  const handleSave = () => {
    Object.entries(editedUser).forEach(([key, value]) => {
      updateUser(key, value);
    });
    Alert.alert("Profile Updated", "Your profile has been successfully updated!");
    navigation.goBack();
  }; 

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Edit Profile</Text>

      {Object.entries(editedUser).map(([key, value]) => {
        if (key === "password") return null; // hide password edit for now
        return (
          <View key={key} style={styles.field}>
            <Text style={styles.label}>
              {key.charAt(0).toUpperCase() + key.slice(1)}:
            </Text>
            <TextInput
              style={styles.input}
              value={value?.toString() || ""}
              onChangeText={(text) => handleChange(key, text)}
            />
          </View>
        );
      })}

      <Pressable style={styles.saveButton} onPress={handleSave}>
        <Text style={styles.saveButtonText}>Save Changes</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 20 },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#180991ff",
    marginBottom: 20,
    textAlign: "center",
  },
  field: { marginBottom: 15 },
  label: { fontWeight: "bold", color: "#180991ff", marginBottom: 5 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    padding: 10,
    fontSize: 16,
    color: "#333",
  },
  saveButton: {
    backgroundColor: "#180991ff",
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: "center",
    marginTop: 25,
  },
  saveButtonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
});
