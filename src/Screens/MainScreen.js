import { View ,Text ,Image,StyleSheet} from "react-native";
import Tittle from "../components/Tittle";
import PrassableCode from "../components/PrassableCode";
import {LinearGradient } from 'expo-linear-gradient';
import { Platform } from "react-native";
// import madiassist from '../assets/madiassist'



// const navigation = useNavigation();

function MainScreen ({navigation}){
    function handleSignIn() {
       console.log("Sign In pressed!");
       navigation.navigate('SignUp');
    }

    function handleOurDoctor() {
       console.log("Our Doctor pressed!");
       navigation.navigate('OurDoctor');
    }

    return(
      <LinearGradient
      colors={['#3966f9ff', '#4A90E2', '#b3dbf8ff']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={{ flex: 1}}
        //   colors={['#001F87', '#2196F3', '#E3F2FD']}  
        // colors={['#0D47A1', '#42A5F5', '#E3F2FD']} 
        // colors={['#001F87', '#1565C0', '#64B5F6']}
        // colors={['#1A237E', '#5C6BC0', '#BBDEFB']}
        // colors={["#001F87", "#0A4CC5", "#64B5F6", "#E3F2FD"]}
        // colors={["#002B7F", "#1565C0", "#42A5F5"]}
        // colors={["#90CAF9", "#E3F2FD", "#FFFFFF"]}
        // colors={["#0D47A1", "#1976D2", "#64B5F6", "#BBDEFB"]}
        // colors={['#001F87', '#1565C0', '#BBDEFB']}
        // start={{ x: 0, y: 0 }}
        // end={{ x: 1, y: 1 }}
        // style={{flex:1}}
      >
        <View style={style.mainContainer}>
         
          <View style={style.mainViewOne}>
            <View style={{flex:0.3,flexDirection:'row',justifyContent:"space-between",}}>
                 {/* <View style={style.tittleContainer}> */}
                 <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                       <Image
                        source={require("../../src/assets/WhatsApp Image 2025-11-03 at 4.55.31 PM.jpeg")} 
                          style={{ width: 70, height: 80, marginRight: 10 }}
                          resizeMode="contain"
                        />
                 </View>
             {/* </View> */}
                <View style={style.signInContainer}>
                  <PrassableCode 
                    mainStyle={{margin:0}}
                    textStyle={{ borderBottomWidth:2, borderBottomColor:'black', }}
                    onPress={handleSignIn}
                  >
                   SignUp
                  </PrassableCode>
                </View>
             </View>


             <View style={style.tittleContainer}>
              <Tittle> MadiAssist</Tittle>
             </View>

             <View style={style.welComeContainer}>
              <Tittle customStyle={{fontSize:35}}> WelCome!</Tittle>
             </View>
           </View>

           <View style={style.contenContainer}>
            <View style={{flex:1,margin:'10%'}}>
               <Text style={{fontSize:20,justifyContent:'center',color:'#bcd3f9ff',textAlign:'center'}}>
                   Your online doctor appointment
                   System. Now you can book appoints
                   with doctors easily and quickly from
                   home. No long waits. No phone cells.
               </Text>
            </View>
           </View>

          
   
           <View style={style.mainViewTwo}>
             <View style={style.doctorContainer}>
                <PrassableCode
                  textStyle={{fontWeight:'bold'}}
                  onPress={handleOurDoctor}
                >
                   Our Doctors 
                </PrassableCode>
             </View>

             <View style={style.bookContainer}>
               <PrassableCode
                   textStyle={{fontWeight:'bold'}}
                   onPress={handleSignIn}
               >
                   Book Appointment
                </PrassableCode>
             </View>
           </View>

        </View>
        </LinearGradient>
    );
}

export default MainScreen;

const style = StyleSheet.create({
    mainContainer:{
        flex:1,
        // backgroundColor:'red',
        padding:20,
        marginTop:30,
        marginBottom:30,
    },
    contenContainer:{
        flex:0.5,
        // margin:20,
        // backgroundColor:'#84ec87ff'
    },
    signInContainer:{
        // flex:0.2,
         justifyContent:'center',
        //  backgroundColor:'lightblue',
        //  bordeBottomWidth:3,
         alignItems:'flex-end',
        //  borderBottomColor:'black',
    },
    tittleContainer:{
        flex: 0.4,
        justifyContent: 'center',
        textAlign:'center',
        alignItems: 'center',
        // backgroundColor:'yellow'
        // padding:5,
        // marginTop: Platform.OS === 'android' ? 40 : 0,

        // fontSize:50
        // marginTop:20,
        // marginTop:10,
        // borderBottomColor:'black',
        // borderBottomRadius:2,
    },
    doctorContainer:{
        borderRadius:15,
        backgroundColor:'#3f5ec1ff',
        margin:10,
        marginBottom:10,
        alignSelf:'center',
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 5,
        elevation: 6,

    },
    bookContainer:{
        borderRadius:15,
        backgroundColor:'#3f5ec1ff',
        marginBottom:10,
        alignSelf:'center',
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 5,
        elevation: 6,

    },
    welComeContainer:{
        flex:0.3,
        // backgroundColor:'pink',
        padding:5,
        justifyContent:'center',
        textAlign:'center',
        alignItems:'center',
        fontSize:40,
    },
    mainViewOne:{
        flex:0.3,
        // backgroundColor:'green'
    },
    mainViewTwo:{
        flex:0.2,
        // backgroundColor:'blue',
        justifyContent:'center',
    },
}); 