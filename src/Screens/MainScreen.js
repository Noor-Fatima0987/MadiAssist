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
        <View style={style.mainContainer}>
         
          <View style={style.mainViewOne}>
            <View style={{flex:0.3,flexDirection:'row',justifyContent:"space-between",}}>
                 <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                       <Image
                        source={require("../../src/assets/WhatsApp Image 2025-11-03 at 4.55.31 PM.jpeg")} 
                          style={{ width: 70, height: 80, marginRight: 10 }}
                          resizeMode="contain"
                        />
                 </View>

                <View style={style.signInContainer}>
                  <PrassableCode 
                    mainStyle={{margin:0, color:'#180991ff'}}
                    textStyle={{ borderBottomWidth:2, borderBottomColor:'#180991ff', }}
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
               <Text style={{fontSize:20,justifyContent:'center',color:'#2c1ca4ff',textAlign:'center'}}>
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
    );
}

export default MainScreen;

const style = StyleSheet.create({
    mainContainer:{
        flex:1,
        padding:20,
        marginTop:30,
        marginBottom:30,
    },
    contenContainer:{
        flex:0.5,
    },
    signInContainer:{
         justifyContent:'center',
         alignItems:'flex-end',
    },
    tittleContainer:{
        flex: 0.4,
        justifyContent: 'center',
        textAlign:'center',
        alignItems: 'center',
    },
    doctorContainer:{
        borderRadius:15,
        backgroundColor:'#180991ff',
        margin:10,
        marginBottom:15,
        alignSelf:'center',
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 5,
        elevation: 6,

    },
    bookContainer:{
        borderRadius:15,
        backgroundColor:'#180991ff',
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
        padding:5,
        justifyContent:'center',
        textAlign:'center',
        alignItems:'center',
        fontSize:40,
    },
    mainViewOne:{
        flex:0.3,
    },
    mainViewTwo:{
        flex:0.2,
        justifyContent:'center',
    },
}); 