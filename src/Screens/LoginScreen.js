import React, { useState,useContext } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  FlatList,
  Modal,
} from "react-native";
import { UserContext } from "../../store/context/UserContext";


function SignUpScreen({ navigation }) {
  const { saveUser } = useContext(UserContext);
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

  // Validation states
  const [errors, setErrors] = useState({});

  const handleCreateAccount = () => {
    const newErrors = {};

    if (!fullName.trim()) newErrors.fullName = "Full name is required";
    if (!contactNumber.trim()) newErrors.contactNumber = "Contact number is required";
    else if (contactNumber.length !== 11)
      newErrors.contactNumber = "Contact number must be 11 digits";

    if (!cnic.trim()) newErrors.cnic = "CNIC is required";
    else if (cnic.length !== 13) newErrors.cnic = "CNIC must be 11 digits";

    if (!role.trim()) newErrors.role = "Please select your role";

    if (!password.trim()) newErrors.password = "Password is required";
    else if (password.length < 8)
      newErrors.password = "Password must be at least 8 characters";

    if (!confirmPassword.trim())
      newErrors.confirmPassword = "Please confirm your password";
    else if (confirmPassword !== password)
      newErrors.confirmPassword = "Passwords do not match";

    if (!address.trim()) newErrors.address = "Address is required";

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      const userData = {
      fullName,
      userName,
      gender,
      role,
      cnic,
      contactNumber,
      address,
      password,
      specialization,
      licenseNo,
      age,
      medicalHistory,
    };
     saveUser(userData);

      if (role === "doctor") navigation.navigate("mainDoctorApp");
      else navigation.navigate("mainPatientApp");
    }
  };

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
      required: true,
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
      required: true,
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
      required: true,
    },
    { key: "roleModal", label: "Select Role", required: true },
    ...(role === "doctor"
      ? [
          {
            key: "specialization",
            label: "Specialization",
            placeholder: "Enter your specialization",
            value: specialization,
            onChange: setSpecialization,
            required: true,
          },
          {
            key: "licenseNo",
            label: "License Number",
            placeholder: "Enter your license number",
            value: licenseNo,
            onChange: setLicenseNo,
            required: true,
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
            required: true,
          },
          {
            key: "medicalHistory",
            label: "Medical History",
            placeholder: "Enter your medical history",
            value: medicalHistory,
            onChange: setMedicalHistory,
            multiline: true,
            required: true,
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
      required: true,
    },
    {
      key: "confirmPassword",
      label: "Confirm Password",
      placeholder: "Re-enter your password",
      value: confirmPassword,
      onChange: setConfirmPassword,
      secureTextEntry: true,
      required: true,
    },
    {
      key: "address",
      label: "Address",
      placeholder: "Enter your address",
      value: address,
      onChange: setAddress,
      multiline: true,
      required: true,
    },
  ];

  return (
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
                <Text style={styles.label}>
                  {item.label}
                  {item.required && <Text style={styles.required}> *</Text>}
                </Text>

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

                {errors.role && <Text style={styles.error}>{errors.role}</Text>}

                <Modal
                  visible={modalVisible}
                  transparent={true}
                  // animationType="fade"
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
              <Text style={styles.label}>
                {item.label}
                {item.required && <Text style={styles.required}> *</Text>}
              </Text>
              <TextInput
                placeholder={item.placeholder}
                placeholderTextColor="#2c1ca4ff" 
                style={[styles.input, item.multiline && { height: 80 }]}
                value={item.value}
                onChangeText={item.onChange}
                secureTextEntry={item.secureTextEntry}
                multiline={item.multiline}
                keyboardType={
                  item.key === "contactNumber" || item.key === "cnic"
                    ? "numeric"
                    : "default"
                }
              />
              {errors[item.key] && (
                <Text style={styles.error}>{errors[item.key]}</Text>
              )}
              {item.key === "confirmPassword" &&
                confirmPassword.length > 0 &&
                password.length > 0 && (
                  <Text
                    style={[
                      styles.matchText,
                      {
                        color:
                          confirmPassword === password ? "green" : "red",
                      },
                    ]}
                  >
                    {confirmPassword === password
                      ? "Password match ✅"
                      : "Password not match ❌"}
                  </Text>
                )}
            </View>
          );
        }}
        ListFooterComponent={
          <>
           <Text style={styles.signInText}>
              You already have an account?{" "}
              <Text
                style={styles.signInLink}
                onPress={() => navigation.navigate("SignIn")}
              >
                (Sign In)
              </Text>
            </Text>
            <Pressable style={styles.button} onPress={handleCreateAccount}>
              <Text style={styles.buttonText}>Create Account</Text>
            </Pressable>
          </>
        }
      />
    </View>
  );
}

export default SignUpScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#180991ff",
    textAlign: "center",
    marginBottom: 20,
  },
  fieldContainer: {
    marginBottom: 15,
  },
  placeHolder:{
    color:"yellow",
  },
  label: {
    fontSize: 16,
    color: "#180991ff",
    marginBottom: 5,
    fontWeight: "500",
  },
  required: {
    color: "red",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    padding: 12,
    fontSize: 16,
    color: "#180991ff",
  },
  error: {
    color: "red",
    fontSize: 13,
    marginTop: 4,
  },
  matchText: {
    fontSize: 13,
    marginTop: 4,
  },
  roleBox: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    padding: 12,
    // elevation: 3,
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
    backgroundColor: "#180991ff",
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10,
    marginBottom: 10,
    elevation: 2,
  },
  buttonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },
  signInText: {
    textAlign: "center",
    marginTop: 10,
    fontSize: 15,
    color: "#333",
  },
  signInLink: {
    color: "#180991ff",
    fontWeight: "bold",
  },
});

