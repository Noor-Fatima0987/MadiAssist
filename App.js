import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import {LinearGradient } from 'expo-linear-gradient';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createDrawerNavigator } from '@react-navigation/drawer';


import MainScreen from './src/Screens/MainScreen';
import OurDoctorScreen from './src/Screens/OurDoctorScreen';
import PatientDashboard from './src/Screens/PatientDashboard';
import DoctorDashboardScreen from './src/Screens/DoctorDashboardScreen';
import LoginScreen from './src/Screens/LoginScreen';
import SignInScreen from './src/Screens/SignInScreen';
import profile from './src/Screens/profile';
import setting from './src/Screens/setting';


const Stack = createNativeStackNavigator();
const Drawer = createDrawerNavigator();


export default function App() {
  function MainDoctorApp(){
    return(
        // <NavigationContainer>
          <Drawer.Navigator screenOptions={{
           headerStyle:{
            backgroundColor:'#3966f9ff'
           }
         }} >
            <Drawer.Screen name="DoctorDashboard" component={DoctorDashboardScreen}/>
            <Drawer.Screen name="profile" component={profile}/>
            <Drawer.Screen name="setting" component={setting}/>
         </Drawer.Navigator>
        // </NavigationContainer>
    )

  }

  function MainPatienApp(){
    return(
        // <NavigationContainer>
          <Drawer.Navigator screenOptions={{
           headerStyle:{
            backgroundColor:'#3966f9ff'
           }, 
         }} >
            <Drawer.Screen name="PatientDashboard" component={PatientDashboard}/>
            <Drawer.Screen name="profile" component={profile}/>
            <Drawer.Screen name="setting" component={setting}/>
         </Drawer.Navigator>
        // </NavigationContainer>
    )

  }
  return (
    <>
     <StatusBar translucent backgroundColor="transparent" barStyle="light-content" />
       <NavigationContainer>
         <Stack.Navigator screenOptions={{
           headerStyle:{
            backgroundColor:'#3966f9ff'
           },
           headerBackTitleVisible: false, 
         }} >
            <Stack.Screen 
              name="Main" 
              component={MainScreen}
              options={{
                headerShown: false,
              }}
            />
            <Stack.Screen name="OurDoctor" component={OurDoctorScreen} 
            options={{
              headerBackTitleVisible: false,
              headerBackTitle: '',
              headerTintColor: 'white'
              }}/>
            {/* <Stack.Screen name="PatientDashboard" component={PatientDashboard} /> */}
            {/* <Stack.Screen name="DoctorDashboard" component={DoctorDashboardScreen} /> */}
            <Stack.Screen name="SignUp" component={LoginScreen} 
               options={{headerBackTitleVisible: false,
                 headerBackTitle: '',
                 headerTintColor: 'white'
              }}/>
            <Stack.Screen name="SignIn" component={SignInScreen} 
            options={{headerBackTitleVisible: false,
               headerBackTitle: '',
               headerTintColor: 'white'
               }}/>
            <Stack.Screen 
             name="mainDoctorApp"
             component={MainDoctorApp} 
             options={{headerShown: false }}
            />
            <Stack.Screen
             name="mainPatientApp" 
             component={MainPatienApp} 
             options={{headerShown: false }}
             />
         </Stack.Navigator>
       </NavigationContainer>
    </>


  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
