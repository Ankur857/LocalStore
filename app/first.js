import { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  FlatList,
  TextInput,
  ScrollView,
} from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import { router } from "expo-router";
import { heightPercentageToDP as hp } from "react-native-responsive-screen";
import * as NavigationBar from "expo-navigation-bar";

const services = [
  { id: "1", name: "Mess", image: require("../assets/images/mess.png") },
  { id: "2", name: "Home Food", image: require("../assets/images/tifin.png") },
  { id: "3", name: "Maid", image: require("../assets/images/maid.png") },
  { id: "4", name: "Restaurants", image: require("../assets/images/res.png") },
  { id: "5", name: "Tailor Shop", image: require("../assets/images/tailor.png") },
  { id: "6", name: "Doctor's Clinic", image: require("../assets/images/doctor.png") },
  { id: "7", name: "Electrician", image: require("../assets/images/electrician.png") },
  { id: "8", name: "Salon", image: require("../assets/images/salon.png") },
];

export default function FirstScreen() {
  const [showAll, setShowAll] = useState(false);
  const [search, setSearch] = useState("");

  useEffect(() => {
    // Hide Android system navigation bar
    NavigationBar.setBehaviorAsync("overlay-swipe"); // swipe up to show temporarily
    NavigationBar.setVisibilityAsync("hidden"); // hide on load
  }, []);

  const filteredServices = services.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  const dataToShow = showAll ? filteredServices : filteredServices.slice(0, 4);

  const renderItem = ({ item }) => (
    <TouchableOpacity style={styles.card}>
      <Image source={item.image} style={styles.image} />
      <Text style={styles.label}>{item.name}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backbtn} onPress={() => router.back()}>
          <Ionicons name="return-up-back-outline" size={34} color="black" />
        </TouchableOpacity>
        <Text style={styles.text}>Find Local Services</Text>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color="#888" style={styles.searchIcon} />
        <TextInput
          style={styles.searchBar}
          placeholder="Search services..."
          value={search}
          onChangeText={setSearch}
        />
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 100 }}>
        <FlatList
          data={dataToShow}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          numColumns={2}
          columnWrapperStyle={styles.row}
          scrollEnabled={false}
        />
        {filteredServices.length > 4 && (
          <TouchableOpacity
            style={styles.viewAllBtn}
            onPress={() => setShowAll(!showAll)}
          >
            <Text style={styles.viewAllText}>
              {showAll ? "Show Less" : "View All"}
            </Text>
          </TouchableOpacity>
        )}
      </ScrollView>

      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navButton}>
          <Ionicons name="home-outline" size={26} color="#007BFF" />
          <Text style={styles.navText}>Home</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navButton}>
          <Ionicons name="list-outline" size={26} color="#007BFF" />
          <Text style={styles.navText}>Request</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navButton}>
          <Ionicons name="person-outline" size={26} color="#007BFF" />
          <Text style={styles.navText}>Account</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navButton}>
          <Ionicons name="settings-outline" size={26} color="#007BFF" />
          <Text style={styles.navText}>Settings</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    marginTop: 60,
     paddingHorizontal: 20,
      flex: 1 
    },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10,
  },
  text: { 
    fontSize: 22, 
    fontWeight: "bold" 
},
  backbtn: { 
    position: "absolute", 
    left: 0, 
    padding: 5 
},
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    paddingHorizontal: 10,
    marginBottom: 35,
    backgroundColor: "#fff",
    marginTop:20,
  },
  searchIcon: { 
    marginRight: 8
 },
  searchBar: { 
    flex: 1, 
    paddingVertical: 8,
},
  row: {  
    justifyContent: "space-between",
     marginBottom: 30
     },
  card: {
    borderColor: "#ccc",
    borderWidth: 1,
    borderRadius: 12,
    width: "48%",
    height: hp(20),
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f6f9fbff",
    elevation: 2,
  },
  image: { 
    height: hp(12), 
    width: hp(12),
     resizeMode: "contain",
      marginBottom: 8 
    },
  label: { 
    fontSize: 16, 
    fontWeight: "500",
     textAlign: "center"
     },
  viewAllBtn: {
    backgroundColor: "#007BFF",
    paddingVertical: 10,
    borderRadius: 8,
    alignSelf:'center',
    alignItems:'center',
    marginTop: 10,
    width:hp(14),
  },
  viewAllText: { 
    color: "#fff", 
    fontSize: 16, 
    fontWeight: "600"
 },

  bottomNav: {
    position: "absolute",
    bottom: 35,
    left: 15,
    right: 15,
    flexDirection: "row",
    backgroundColor: "#e9e9e9ff",
    borderTopWidth: 1,
    borderColor: "#ccc",
    paddingVertical: 8,
    justifyContent: "space-around",
    elevation: 5,
    borderRadius: 15,
  },
  navButton: { alignItems: "center" },
  navText: { 
    fontSize: 12,
     color: "#003c7dff",
      marginTop: 2 },
});
