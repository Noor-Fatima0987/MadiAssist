import { StatusBar } from 'expo-status-bar';
import { StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native'; 
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createDrawerNavigator, DrawerContentScrollView, DrawerItemList, DrawerItem } from '@react-navigation/drawer'; 
import { useContext } from 'react'; import MainScreen from './src/Screens/MainScreen'; 

import OurDoctorScreen from './src/Screens/OurDoctorScreen';
import PatientDashboard from './src/Screens/PatientDashboard';
import DoctorDashboardScreen from './src/Screens/DoctorDashboardScreen'; 
import LoginScreen from './src/Screens/LoginScreen'; 
import SignInScreen from './src/Screens/SignInScreen'; 
import Profile from './src/Screens/profile';
import Setting from './src/Screens/setting';
import Editableprofile from './src/Screens/EditableProfile';
import Notification from './src/Screens/Notification';
import HelpAndSupport from './src/Screens/HelpAndSupport';
import AboutUs from './src/Screens/AboutUs'; 
import DarwerStackFunction from './src/components/DarwerStackFunction'; 
import { UserProvider, UserContext } from './store/context/UserContext';
          
  const Stack = createNativeStackNavigator(); 
  const Drawer = createDrawerNavigator(); 
          
function CustomDrawerContent(props) { 
  const { logout } = useContext(UserContext); 
  return ( 
    <DrawerContentScrollView {...props}> 
      <DrawerItemList {...props} />
        <DrawerItem label="Logout"
          labelStyle={{ color: "white", fontWeight: "bold" }}
          style={{ backgroundColor: "#180991ff", borderRadius: 15, marginTop: 10, padding:5,  }} 
          onPress={() => { logout(); props.navigation.reset({ index: 0, routes: [{ name: "Main" }], }); }} />
    </DrawerContentScrollView> 
  ); 
} 

function MainDoctorApp() {
  return ( 
    <Drawer.Navigator 
      screenOptions={{ headerTintColor: '#180991ff', }} 
      drawerContent={(props) => <CustomDrawerContent {...props} />}
    >
      <Drawer.Screen name="DoctorDashboard" component={DoctorDashboardScreen} />
      <Drawer.Screen name="Profile" component={Profile} /> 
      <Drawer.Screen name="About Us" component={AboutUs}/>
      <Drawer.Screen name="Help" component={HelpAndSupport} />
      <Drawer.Screen name="Notification1" component={Notification}  /> 
      <Drawer.Screen name="Setting" component={Setting}/> 
    </Drawer.Navigator>
  ); 
} 
            
function MainPatienApp() {
  return ( 
    <Drawer.Navigator screenOptions={{ headerTintColor: '#180991ff', }} drawerContent={(props) => <CustomDrawerContent {...props} />} >
      <Drawer.Screen name="PatientDashboard" component={PatientDashboard} />
      <Drawer.Screen name="Profile" component={Profile} />
      <Drawer.Screen name="About Us" component={AboutUs} />
      <Drawer.Screen name="Help" component={HelpAndSupport} />
      <Drawer.Screen name="Notification" component={Notification} />
      <Drawer.Screen name="Setting" component={Setting} />
    </Drawer.Navigator> 
  );
}

export default function App() { 
  return (
   <> 
    <StatusBar translucent backgroundColor="transparent" barStyle="light-content" />
      <UserProvider>
        <NavigationContainer> 
          <Stack.Navigator 
            screenOptions={{ headerBackTitle: '', headerTintColor: '#180991ff', }}
          >
            <Stack.Screen
              name="Main"
              component={MainScreen} 
              options={{ headerShown: false, }} 
            />
            <Stack.Screen 
              name="Profile" 
              component={Profile} 
              options={{ headerBackTitle: 'back', }} 
            /> 
            <Stack.Screen 
              name="OurDoctor" 
              component={OurDoctorScreen} 
              options={{ headerBackTitle: 'back', }} 
            /> 
            <Stack.Screen 
              name="SignUp" 
              component={LoginScreen} 
              options={{ headerBackTitleVisible: false, headerBackTitle: 'back', }} 
            /> 
            <Stack.Screen 
              name="SignIn" 
              component={SignInScreen} 
              options={{ headerBackTitleVisible: false, headerBackTitle: 'back', }} 
            /> 
            <Stack.Screen 
              name="mainDoctorApp" 
              component={MainDoctorApp} 
              options={{ headerShown: false }} 
            /> 
            <Stack.Screen 
              name="mainPatientApp" 
              component={MainPatienApp} 
              options={{ headerShown: false }} 
            /> 
            <Stack.Screen 
              name="Edit Profile" 
              component={Editableprofile} 
              options={{ headerShown: false }} 
            /> 
          </Stack.Navigator> 
        </NavigationContainer>
      </UserProvider>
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