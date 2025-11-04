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
          <Drawer.Navigator screenOptions={{ 
             headerTintColor: '#180991ff',
          }} >
            <Drawer.Screen name="DoctorDashboard" component={DoctorDashboardScreen}/>
            <Drawer.Screen name="profile" component={profile}/>
            <Drawer.Screen name="setting" component={setting}/>
         </Drawer.Navigator>
    )

  }

  function MainPatienApp(){
    return(
          <Drawer.Navigator screenOptions={{ 
             headerTintColor: '#180991ff',
          }} >
            <Drawer.Screen name="PatientDashboard" component={PatientDashboard}/>
            <Drawer.Screen name="profile" component={profile}/>
            <Drawer.Screen name="setting" component={setting}/>
         </Drawer.Navigator>
    )

  }
  return (
    <>
     <StatusBar translucent backgroundColor="transparent" barStyle="light-content" />
       <NavigationContainer>
         <Stack.Navigator 
         screenOptions={{
           headerBackTitleVisible: false, 
           headerBackTitle: '',
           headerTintColor: '#180991ff',
         }} > 
            <Stack.Screen 
              name="Main" 
              component={MainScreen}
              options={{
                headerShown: false,
                headerBackTitle: 'back',
              }}
            />
            <Stack.Screen name="OurDoctor" component={OurDoctorScreen} 
            options={{
              headerBackTitle: 'back',
              }}/>
            <Stack.Screen name="SignUp" component={LoginScreen} 
               options={{headerBackTitleVisible: false,
                 headerBackTitle: 'back',
              }}/>
            <Stack.Screen name="SignIn" component={SignInScreen} 
            options={{headerBackTitleVisible: false,
               headerBackTitle: 'back',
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
    backgroundColor: 'white',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
