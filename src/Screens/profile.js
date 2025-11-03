import { View ,Text ,StyleSheet} from "react-native";
import {LinearGradient } from 'expo-linear-gradient';


function profileScreen (){
    return(
      <LinearGradient
          colors={['#3966f9ff', '#4A90E2', '#b3dbf8ff']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={{ flex: 1}}
      >
        <View>
            <Text>profile Screen</Text>
        </View>

      </LinearGradient>
    );
}

export default profileScreen;