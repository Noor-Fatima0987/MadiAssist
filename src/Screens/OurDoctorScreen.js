import React from "react";
import { View, Text, Image, FlatList, StyleSheet } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { doctorData } from '../data/Doctordata'

function OurDoctorScreen() {
  return (
    <LinearGradient
      colors={['#3966f9ff', '#4A90E2', '#b3dbf8ff']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={{ flex: 1,padding:20}}
    >
      {/* <Text style={styles.title}>Our Doctors</Text> */}

      <FlatList
        data={doctorData}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            {/* <Image source={{ uri: item.image }} style={styles.image} /> */}
            <View style={styles.info}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.spec}>{item.specialization}</Text>
              <Text style={styles.detail}>Experience: {item.experience}</Text>
              <Text style={styles.detail}>Contact: {item.contact}</Text>
              <Text style={styles.detail}>Location: {item.location}</Text>
              <Text style={styles.detail}>Available: {item.availableTime}</Text>
            </View>
          </View>
        )}
      />
    </LinearGradient>
  );
}

export default OurDoctorScreen;

const styles = StyleSheet.create({
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "white",
    textAlign: "center",
    marginVertical: 15,
  },
  card: {
    flexDirection: "row",
    backgroundColor: "#bcd3f9ff",
    borderRadius: 15,
    padding: 10,
    marginVertical: 8,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 4,
  },
  image: {
    width: 90,
    height: 90,
    borderRadius: 45,
  },
  info: {
    flex: 1,
    marginLeft: 15,
    justifyContent: "center",
  },
  name: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#001F87",
  },
  spec: {
    fontSize: 16,
    color: "#2196F3",
  },
  detail: {
    fontSize: 14,
    color: "#333",
  },
});

