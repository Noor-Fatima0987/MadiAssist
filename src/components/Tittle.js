import { View ,Text , Platform ,StyleSheet} from "react-native";

function Tittle ({children,customStyle}) {
    return( 
        <View style={style.tittleContainer}>
            <Text style={[style.textStyle,customStyle]} > {children} </Text>
        </View>       
    );
}

export default Tittle;

const style= StyleSheet.create({
    tittleContainer:{
        alignItems:'center',
        justifyContent:'center',
        paddingVertical: Platform.OS === "android" ? 5 : 0,
        // backgroundColor:'#83d01fff'

         //   flex:1,
    //   backgroundColor:'yellow',
    // color:'#5312eaff'
    },
    textStyle:{

       fontSize:50,
       fontWeight:'bold',
    //    color:'#001F87',
    color:'#180991ff',
    // color:'white',
       justifyContent:'center',
       alignItems:'center',
       textAlign: 'center',

    //    marginTop:20,
    }
});