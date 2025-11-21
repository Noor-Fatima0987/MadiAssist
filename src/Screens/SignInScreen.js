import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  FlatList,
  Modal,
} from "react-native";

function SignInScreen ({ navigation }){
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("");
  const [modalVisible, setModalVisible] = useState(false);
  const [errors, setErrors] = useState({});

  const handleCreateAccount = () => {
    const newErrors = {};

   if (!userName.trim()) newErrors.userName = "user name is required";
    

    if (!role.trim()) newErrors.role = "Please select your role";

    if (!password.trim()) newErrors.password = "Password is required";
    else if (password.length < 8)
      newErrors.password = "Password must be at least 8 characters";


    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      if (role === "doctor") navigation.navigate("mainDoctorApp");
      else navigation.navigate("mainPatientApp");
    }
  }

  const handleSelectRole = (selectedRole) => {
    setRole(selectedRole);
    setModalVisible(false);
  };

  const formFields = [
    {
      key: "userName",
      label: "Username",
      placeholder: "Enter your username",
      value: userName,
      onChange: setUserName,
       required: true,
    },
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
      key: "roleModal",
      label: "Select Role", 
      required: true 
    },
  ]

  return (
    <View style={styles.container}>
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
            </View>
          );
        }} 
        ListFooterComponent={
          <>
            <Text style={styles.signInText}>
             You have no account?{" "}
              <Text
                 style={styles.signInLink}
                 onPress={() => navigation.navigate("SignUp")}
             >
               (Sign Up)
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

export default SignInScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    marginTop:60,
  },
  // title: {
  //   fontSize: 28,
  //   fontWeight: "bold",
  //   color: "#180991ff",
  //   textAlign: "center",
  //   marginBottom: 20,
  // },
  fieldContainer: {
    flex:1,
    marginBottom: 15,
  },
  // placeHolder:{
  //   color:"yellow",
  // },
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
  // matchText: {
  //   fontSize: 13,
  //   marginTop: 4,
  // },
  roleBox: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    padding: 12,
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