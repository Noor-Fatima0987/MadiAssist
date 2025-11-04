import { View, Text, StyleSheet, Pressable} from "react-native";

function PrassableCode ({ children, onPress ,textStyle,mainStyle}) {
  return (
      <View style={mainStyle}>
      <Pressable
        style={({ pressed }) =>
          pressed
            ? [styles.buttonInnerStyle, styles.pressed]
            : styles.buttonInnerStyle
        }
        onPress={onPress}
        android_ripple={{ color: "#1336a9ff", foreground: true }}
      >
        <View style={[styles.buttonOuterStyle,mainStyle]}>
          <Text style={[styles.textStyle,textStyle,mainStyle]}>{children}</Text>
        </View>
      </Pressable>
      </View>

  );
}

export default PrassableCode;

const styles = StyleSheet.create({
  buttonOuterStyle: {
    margin: 15,   
    // borderRadius: 15,
    overflow: "hidden",
    // backgroundColor:'#c62cb9ff'
  },
  buttonInnerStyle: {
    elevation: 4,
    // borderBottomColor:'#90b8f1ff',
    // borderRadius: 15,
    alignSelf:'center',
  },
  textStyle: {
    // borderRadius: 15,
    textAlign: "center",
    color:'white',
    fontSize:20,        
  },
  pressed: {
    opacity: 0.75,
  },
});