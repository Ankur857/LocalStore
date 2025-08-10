import { router } from "expo-router";
import { View, Text, StyleSheet, Image, TouchableOpacity, Animated } from "react-native";
import { useRef } from "react";
import { useFocusEffect } from "@react-navigation/native"; // <-- added
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";

export default function Index() {
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const fadeAnim = useRef(new Animated.Value(1)).current;

  // Reset animation when screen comes back into focus
  useFocusEffect(() => {
    scaleAnim.setValue(1);
    fadeAnim.setValue(1);
  });

  const handlePress = () => {
    Animated.parallel([
      Animated.timing(scaleAnim, {
        toValue: 0.8,
        duration: 250,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 250,
        useNativeDriver: true,
      }),
    ]).start(() => {
      router.push("/first");
    });
  };

  return (
    <Animated.View
      style={[
        styles.home,
        { transform: [{ scale: scaleAnim }], opacity: fadeAnim },
      ]}
    >
      <Text style={styles.hometext}>HyperLocal Service Finder</Text>
      <Image
        style={styles.homeimg}
        source={require("../assets/images/store.png")}
      />
      <Text style={styles.extext}>Find Local Services Easily</Text>

      <View style={styles.homebuttons}>
        <TouchableOpacity style={styles.button} onPress={handlePress}>
          <Text style={styles.buttonText}>Browse as Guest</Text>
        </TouchableOpacity>
        <Text style={styles.signUpText}>Don't have Account? Sign Up</Text>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  home: {
    marginTop: 140,
    gap: 40,
    alignItems: "center",
  },
  homeimg: {
    height: hp(30),
    width: hp(50),
  },
  homebuttons: {
    gap: 18,
    alignItems: "center",
  },
  button: {
    backgroundColor: "orange",
    borderRadius: 20,
    height: hp(6),
    width: hp(25),
    alignItems: "center",
    justifyContent: "center",
  },
  buttonText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "black",
  },
  signUpText: {
    fontSize: 16,
    fontWeight: "600",
    color: "gray",
  },
  hometext: {
    fontWeight: "bold",
    fontSize: 30,
    height: hp(10),
  },
  extext: {
    fontSize: 25,
  },
});
