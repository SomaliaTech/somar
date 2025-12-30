import {
  StyleSheet,
  Text,
  View,
  Pressable,
  Image,
  ScrollView,
} from "react-native";
import { FontAwesome6, MaterialCommunityIcons } from "@expo/vector-icons";
import React, { useCallback, useEffect, useState } from "react";
import useFetch from "../redux/useFeatch";
import { useSelector } from "react-redux";
import { useFocusEffect } from "@react-navigation/native";
import axios from "axios";

const OrderScreen = ({ navigation }) => {
  const { user } = useSelector((state) => state.user);
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  const featchData = async () => {
    try {
      setLoading(true);
      const res = await axios.get(
        `http://localhost:8080/api/v1/orders/${user._id}`
      );
      setData(res.data);
    } catch (err) {
      console.log("err");
    } finally {
      setLoading(false);
    }
  };
  //sida loo sameeyo Store onlie ama Ecomerce website
  useFocusEffect(
    useCallback(() => {
      featchData();
    }, [])
  );

  return (
    <View style={styles.container}>
      <View style={styles.backContainer}>
        <Text style={styles.addresText}> Order Screens</Text>
        <Pressable onPress={() => navigation.goBack()} style={styles.back}>
          <FontAwesome6 name="chevron-right" size={24} color="white" />
        </Pressable>
      </View>
      <View style={{ flex: 1 }}>
        <ScrollView style={{ flex: 1 }}>
          {data.map((item) => (
            <View key={item._id} style={styles.order}>
              <Image source={{ uri: item.image }} style={styles.image} />
              <View style={{ marginTop: 40 }}>
                <Text style={{ fontSize: 17 }}>Paid</Text>
                <Text style={{ fontSize: 20 }}>${item.price}</Text>
              </View>
              <View style={styles.left}>
                <View style={styles.paid}>
                  <Text style={styles.paidText}>panding</Text>
                </View>
                <View
                  style={{
                    justifyContent: "center",
                    alignItems: "center",
                    marginTop: 5,
                    flexDirection: "row",
                    gap: 10,
                  }}
                >
                  <MaterialCommunityIcons
                    name="truck-delivery-outline"
                    size={24}
                    color="black"
                  />
                  <Text>Panding</Text>
                </View>
              </View>
            </View>
          ))}
        </ScrollView>
      </View>
    </View>
  );
};

export default OrderScreen;

const styles = StyleSheet.create({
  container: {
    paddingTop: 50,
    padding: 10,
    flex: 1,
  },
  back: {
    paddingHorizontal: 20,
    paddingVertical: 4,
    backgroundColor: "green",
    width: 60,
    borderRadius: 6,

    marginLeft: 10,
  },
  backContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 40,
  },
  order: {
    backgroundColor: "white",
    padding: 10,
    shadowColor: "white",
    shadowOpacity: 0.6,
    shadowOffset: { width: 1, height: 1 },
    elevation: 1,
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 10,

    gap: 20,
  },
  image: {
    width: 70,
    height: 80,
    borderRadius: 10,
    resizeMode: "cover",
  },
  left: {
    flex: 1,
    alignItems: "flex-end",
  },
  paid: {
    paddingHorizontal: 30,
    paddingVertical: 5,
    backgroundColor: "green",
    borderRadius: 10,
  },
  paidText: {
    color: "white",
  },
});
