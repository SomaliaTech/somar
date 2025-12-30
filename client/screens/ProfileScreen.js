import { StyleSheet, Text, View, Image, Pressable, Alert } from "react-native";
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  FontAwesome,
  MaterialCommunityIcons,
  Ionicons,
} from "@expo/vector-icons";
import { LogoutUser } from "../redux/slices/userSlice";
const ProfileScreen = ({navigation}) => {
  const {user} = useSelector((state)=> state.user)
 
  console.log(user)
  const handleExit= ()=> {
    Alert.alert("Logout", "Ma hubtaa in aad rabto in aad ka baxdo", [
      {text: "HAA", onPress: ()=> Logout()},
      {text: "MAYI", onPress: ()=> console.log('mayi')}
    ])
  }
const dispatch= useDispatch()
  const Logout =  async()=> {
    const id  =  await AsyncStorage.getItem('id')
    const userId = `user${JSON.parse(id)}`
    try{
await AsyncStorage.multiRemove([userId, "id"])
dispatch(LogoutUser())
    }catch(err){
      console.log(err)
    }
  }
  return (
    <View>
      <Image source={require("../assets/052.jpg")} style={styles.cover} />
      <View style={styles.avatorContainer}>
        <Image
          style={styles.avator}
          source={{
            uri: user?.avator ? user?.avator : "https://www.freeiconspng.com/thumbs/profile-icon-png/profile-icon-9.png",
          }}
        />
        <Text style={styles.name}>{user?.name}</Text>
        <Text style={styles.gmail}>{user?.email}</Text>
      </View>
      <View style={styles.items}>
        <Pressable onPress={()=> navigation.navigate('orders')} style={styles.item}>
          <MaterialCommunityIcons
            name="truck-delivery-outline"
            size={33}
            color="black"
          />
          <Text style={styles.text}>Orders</Text>
        </Pressable>
        <View style={styles.diver}/>
        <Pressable onPress={()=> navigation.navigate('cart')} style={styles.item}>
          <MaterialCommunityIcons name="bag-personal" size={33} color="black" />
          <Text style={styles.text}>Cart</Text>
        </Pressable>
        <View style={styles.diver}/>
        <Pressable style={styles.item}>
          <FontAwesome name="user" size={33} color="black" />
          <Text style={styles.text}>Delete Account</Text>
        </Pressable>
        <View style={styles.diver}/>
        <Pressable onPress={handleExit} style={styles.item}>
          <Ionicons name="exit-outline" size={33} color="black" />
          <Text style={styles.text}>Exit</Text>
        </Pressable>
      </View>
    </View>
  );
};

export default ProfileScreen;

const styles = StyleSheet.create({
  cover: {
    width: "100%",
    height: 300,
    objectFit: "cover",
  },
  avatorContainer: {
    justifyContent: "center",
    alignItems: "center",
    marginTop: -80,
  },
  avator: {
    width: 150,
    height: 150,
    borderRadius: 100,
  },
  name: {
    fontSize: 15,
    color: "gray",
  },
  gmail: {
    fontSize: 18,
    fontWeight: "bold",
  },
  item: {
    flexDirection: 'row',
    alignItems:'center',
    gap: 10,
    paddingVertical: 10
  },
  items: {
    paddingHorizontal: 10
  },
  text: {
    fontSize: 17,
    fontWeight:'bold'
  },
  diver: {
    height: 0.9,
    width: "100%",
    backgroundColor: '#ccc',
    marginVertical: 5
  }
});
