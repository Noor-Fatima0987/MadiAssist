import React, { useState } from "react";
import { LinearGradient } from "expo-linear-gradient";
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  Alert,
  FlatList,
  Modal,
  ScrollView,
} from "react-native";

function SignUpScreen({ navigation }) {
  
  const [fullName, setFullName] = useState("");
  const [userName, setUserName] = useState("");
  const [gender, setGender] = useState("");
  const [role, setRole] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [cnic, setCnic] = useState("");
  const [contactNumber, setContactNumber] = useState("");
  const [address, setAddress] = useState("");
  const [modalVisible, setModalVisible] = useState(false);

  // Doctor-specific
  const [specialization, setSpecialization] = useState("");
  const [licenseNo, setLicenseNo] = useState("");

  // Patient-specific
  const [age, setAge] = useState("");
  const [medicalHistory, setMedicalHistory] = useState("");

  function handleCreateAccount() {
    if (
      !fullName.trim() ||
      !userName.trim() ||
      !gender.trim() ||
      !role.trim() ||
      !password.trim() ||
      !confirmPassword.trim() ||
      !cnic.trim() ||
      !contactNumber.trim() ||
      !address.trim()
    ) {
      Alert.alert("Error", "Please fill all fields before creating account.");
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert("Error", "Passwords do not match!");
      return;
    }

    if (role === "doctor" && (!specialization || !licenseNo)) {
      Alert.alert("Error", "Please fill all Doctor fields.");
      return;
    }

    if (role === "patient" && (!age || !medicalHistory)) {
      Alert.alert("Error", "Please fill all Patient fields.");
      return;
    }

    // Navigate based on role
    if (role === "doctor") navigation.navigate("mainDoctorApp");
    else navigation.navigate("mainPatientApp");
  }

  const handleSelectRole = (selectedRole) => {
    setRole(selectedRole);
    setModalVisible(false);
  };

  const formFields = [
    {
      key: "fullName",
      label: "Full Name",
      placeholder: "Enter your full name",
      value: fullName,
      onChange: setFullName,
    },
    {
      key: "userName",
      label: "Username",
      placeholder: "Enter your username",
      value: userName,
      onChange: setUserName,
    },
    {
      key: "contactNumber",
      label: "Contact Number",
      placeholder: "Enter your contact number",
      value: contactNumber,
      onChange: setContactNumber,
    },
    {
      key: "gender",
      label: "Gender",
      placeholder: "Enter your gender",
      value: gender,
      onChange: setGender,
    },
    {
      key: "cnic",
      label: "CNIC",
      placeholder: "Enter your CNIC (without dashes)",
      value: cnic,
      onChange: setCnic,
    },
    { key: "roleModal", label: "Select Role" },
    ...(role === "doctor"
      ? [
          {
            key: "specialization",
            label: "Specialization",
            placeholder: "Enter your specialization",
            value: specialization,
            onChange: setSpecialization,
          },
          {
            key: "licenseNo",
            label: "License Number",
            placeholder: "Enter your license number",
            value: licenseNo,
            onChange: setLicenseNo,
          },
        ]
      : []),
    ...(role === "patient"
      ? [
          {
            key: "age",
            label: "Age",
            placeholder: "Enter your age",
            value: age,
            onChange: setAge,
          },
          {
            key: "medicalHistory",
            label: "Medical History",
            placeholder: "Enter your medical history",
            value: medicalHistory,
            onChange: setMedicalHistory,
            multiline: true,
          },
        ]
      : []),
    {
      key: "password",
      label: "Password",
      placeholder: "Enter your password",
      value: password,
      onChange: setPassword,
      secureTextEntry: true,
    },
    {
      key: "confirmPassword",
      label: "Confirm Password",
      placeholder: "Re-enter your password",
      value: confirmPassword,
      onChange: setConfirmPassword,
      secureTextEntry: true,
    },
    {
      key: "address",
      label: "Address",
      placeholder: "Enter your address",
      value: address,
      onChange: setAddress,
      multiline: true,
    },
  ];

  return (
    <LinearGradient
      colors={['#3966f9ff', '#4A90E2', '#b3dbf8ff']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={{ flex: 1 }}
    >
      <View style={styles.container}>
        <Text style={styles.title}>Create Account</Text>

        <FlatList
          data={formFields}
          keyExtractor={(item) => item.key}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => {
            if (item.key === "roleModal") {
              return (
                <View style={styles.fieldContainer}>
                  <Text style={styles.label}>{item.label}</Text>
                  <Pressable
                    style={styles.roleBox}
                    onPress={() => setModalVisible(true)}
                  >
                    <Text style={styles.roleText}>
                      {role
                        ? role.charAt(0).toUpperCase() + role.slice(1)
                        : "Choose Role"}
                    </Text>
                  </Pressable>

                  {/* Modal */}
                  <Modal
                    visible={modalVisible}
                    transparent={true}
                    animationType="fade"
                    onRequestClose={() => setModalVisible(false)}
                  >
                    <View style={styles.modalOverlay}>
                      <View style={styles.modalContainer}>
                        <Text style={styles.modalTitle}>Select Your Role</Text>

                        <Pressable
                          style={styles.option}
                          onPress={() => handleSelectRole("doctor")}
                        >
                          <Text style={styles.optionText}>Doctor</Text>
                        </Pressable>

                        <Pressable
                          style={styles.option}
                          onPress={() => handleSelectRole("patient")}
                        >
                          <Text style={styles.optionText}>Patient</Text>
                        </Pressable>

                        <Pressable
                          style={styles.cancelButton}
                          onPress={() => setModalVisible(false)}
                        >
                          <Text style={styles.cancelText}>Cancel</Text>
                        </Pressable>
                      </View>
                    </View>
                  </Modal>
                </View>
              );
            }

            return (
              <View style={styles.fieldContainer}>
                <Text style={styles.label}>{item.label}</Text>
                <TextInput
                  placeholder={item.placeholder}
                  style={[styles.input, item.multiline && { height: 80 }]}
                  value={item.value}
                  onChangeText={item.onChange}
                  secureTextEntry={item.secureTextEntry}
                  multiline={item.multiline}
                />
              </View>
            );
          }}
          ListFooterComponent={
            <Pressable style={styles.button} onPress={handleCreateAccount}>
              <Text style={styles.buttonText}>Create Account</Text>
            </Pressable>
          }
        />
      </View>
    </LinearGradient>
  );
}

export default SignUpScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // backgroundColor: "#f9f9ff",
    padding: 20,
    // paddingTop: 10,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#001F87",
    textAlign: "center",
    marginBottom: 20,
  },
  fieldContainer: {
    marginBottom: 15,
  },
  label: {
    fontSize: 16,
    color: "#333",
    marginBottom: 5,
    fontWeight: "500",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    padding: 12,
    backgroundColor: '#bcd3f9ff'  ,
    fontSize: 16,
    color: "#001F87",
  },
  roleBox: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    padding: 12,
backgroundColor: '#bcd3f9ff'  ,
    elevation: 3,
  },
  roleText: {
    fontSize: 16,
    color: "#001F87",
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.3)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContainer: {
    width: "80%",
    backgroundColor: "white",
    borderRadius: 15,
    padding: 20,
    alignItems: "center",
    elevation: 5,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#001F87",
    marginBottom: 10,
  },
  option: {
    paddingVertical: 12,
    width: "100%",
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  optionText: {
    fontSize: 16,
    color: "#333",
  },
  cancelButton: {
    marginTop: 10,
    paddingVertical: 10,
    alignItems: "center",
  },
  cancelText: {
    color: "red",
    fontWeight: "bold",
  },
  button: {
    backgroundColor: "#3f5ec1ff",
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10,
    marginBottom: 40,
    elevation: 2,
  },
  buttonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },
});
