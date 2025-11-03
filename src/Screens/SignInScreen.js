import { View ,Text ,StyleSheet,TextInput,Pressable} from "react-native";
import {LinearGradient } from 'expo-linear-gradient';

function SignInScreen ({navigation}){

    function handleLogin() {
       console.log("Login button pressed!"); 
        navigation.navigate('DoctorDashboard');
    }

    return(
      <LinearGradient
        colors={['#3966f9ff', '#4A90E2', '#b3dbf8ff']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{ flex: 1}}
      >
         <View style={styles.container}>
            <Text style={styles.title}>Sign In</Text>

            <View style={styles.inputContainer}>
               <TextInput
                  placeholder="Enter your Email"
                  style={styles.input}
                  keyboardType="email-address"
               />
               <TextInput
                  placeholder="Enter your Password"
                  style={styles.input}
                  secureTextEntry
               />
            </View>

            <Pressable style={styles.button} onPress={handleLogin}>
               <Text style={styles.buttonText}>Login</Text>
           </Pressable>

           <Text style={styles.footerText}>
              Don't have an account?{" "}
          <Text style={styles.signupText}>Sign Up</Text>
          </Text>
         </View>
    </LinearGradient>
  );
}

export default SignInScreen;

const styles=StyleSheet.create({
container: {
    flex: 1,
    // backgroundColor: "#f9f9ff",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#001F87",
    marginBottom: 30,
  },
  inputContainer: {
    width: "100%",
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    padding: 12,
    marginBottom: 15,
    fontSize: 16,
    backgroundColor: "white",
  },
  button: {
    backgroundColor: "#3f5ec1ff",
    paddingVertical: 12,
    paddingHorizontal: 50,
    borderRadius: 10,
    elevation: 3,
  },
  buttonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "600",
  },
  footerText: {
    marginTop: 20,
    fontSize: 16,
    color: "#333",
  },
  signupText: {
    color: "#001F87",
    fontWeight: "bold",
    textDecorationLine: "underline",
  },
});