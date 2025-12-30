import {
  StyleSheet,
  Text,
  View,
  Image,
  ScrollView,
  FlatList,
} from "react-native";
import React, { useEffect, useState } from "react";
import Carousel from "../components/Carousel";
import { lists } from "../assets/data";
import Featured from "../components/Featured";
import useFetch from "../redux/useFeatch";
import { useDispatch } from "react-redux";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { addTocart } from "../redux/slices/cartSlice";

export default function HomeScreen({ navigation }) {
  const { data } = useFetch("http://localhost:8080/api/v1/products?new=true");
  const dispatch = useDispatch();
  useEffect(() => {
    const checkCart = async () => {
      const id = await AsyncStorage.getItem("i");
      const productId = `productId${JSON.parse(id)}`;
      const currentProduct = await AsyncStorage.getItem(productId);
      if (currentProduct !== null) {
        try {
          dispatch(
            addTocart({ item: JSON.parse(currentProduct), qunatity: 1 })
          );
        } catch (err) {
          console.log(err);
        }
      }
    };
    checkCart();
  }, []);

  return (
    <ScrollView showsVerticalScrollIndicator={false} style={styles.container}>
      <Carousel />
      <Text style={styles.text}>Todays Deals</Text>
      <View style={{ marginTop: 20 }}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {lists.map((item) => (
            <View key={item.id} style={styles.list}>
              <Image source={item.image} style={styles.imageList} />
              <View style={styles.textList}>
                <Text style={styles.textName}>{item.name}</Text>
              </View>
            </View>
          ))}
        </ScrollView>
      </View>

      <View style={styles.newCollection}>
        <Text style={styles.newText}>New Collections</Text>
        <Text
          onPress={() => navigation.navigate("search")}
          style={styles.seeText}
        >
          See More..
        </Text>
      </View>
      <View style={styles.product}>
        {data.map((item) => (
          <Featured key={item._id} item={item} />
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
  },
  text: {
    fontSize: 28,
    fontWeight: "bold",
    color: "gray",
    marginLeft: 10,
    marginTop: 20,
  },
  list: {
    backgroundColor: "white",
    shadowColor: "white",
    shadowOffset: { width: 1, height: 1 },
    shadowOpacity: 0.9,
    borderWidth: 0.2,
    borderRadius: 8,
    elevation: 1,
    margin: 10,

    padding: 10,
  },
  imageList: {
    width: 120,
    height: 120,
    borderRadius: 7,
    resizeMode: "contain",
  },
  textList: {
    padding: 10,
    backgroundColor: "red",
    textAlign: "center",
    borderRadius: 7,
  },
  textName: {
    color: "white",
    textAlign: "center",
    fontSize: 17,
  },
  product: {
    flexDirection: "row",
    gap: 10,
    padding: 5,
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "center",
  },
  newCollection: {
    flexDirection: "row",
    marginTop: 40,
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 10,
    paddingVertical: 15,
  },
  newText: {
    fontSize: 24,
    fontWeight: "bold",
  },
  seeText: {
    color: "gray",
  },
});
