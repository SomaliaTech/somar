import {
  Pressable,
  StyleSheet,
  Text,
  View,
  Image,
  Alert,
  ScrollView,
} from "react-native";
import React, { useEffect, useState, useCallback } from "react";
import { Entypo, MaterialIcons, AntDesign } from "@expo/vector-icons";
import { useFocusEffect } from "@react-navigation/native";
import { useDispatch, useSelector } from "react-redux";
import { clearCart } from "../redux/slices/cartSlice";
import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";

const Confirmation = ({ navigation }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [selected, setSelected] = useState("today");
  const [currentAdress, setCurrentAdrress] = useState(null);
  const [address, setAddress] = useState([]);
  const { user } = useSelector((state) => state.user);
  const { cart } = useSelector((state) => state.cart);
  const total = cart
    .map((item) => item.price * item.quantity)
    .reduce((curr, prev) => curr + prev, 0);

  const header = [
    { title: "Address" },
    { title: "Delivery" },
    { title: "Payment" },
    { title: "Place Order" },
  ];

  const FectchData = async () => {
    try {
      const res = await axios.get(
        `http://localhost:8080/api/v1/user/find/${user?._id}`
      );
      setAddress(res.data.address);
      console.log(res.data.address);
    } catch (err) {
      console.log(err);
    }
  };

  useFocusEffect(
    useCallback(() => {
      FectchData();
    }, [])
  );
  const handleSuccess = async (item) => {
    const data = {
      userId: user._id,

      productId: item._id,
      quantity: item.quantity,
      image: item.image,
      price: item.price,

      ammount: item?.price * item.quantity,
      address: currentAdress,
      paymentMethod: "cash",
    };
    try {
      const res = await axios.post(
        "http://localhost:8080/api/v1/orders/create",
        data
      );

      const productId = `productId${item._id}`;
      await AsyncStorage.multiRemove([productId, "i"]);
      if (res.status === 200) {
        setTimeout(() => {
          dispatch(clearCart());
          navigation.navigate("main");
        }, 1000);
      }
      // if(currentStep ===  4){

      // }
    } catch (err) {
      console.log(err);
    }
  };

  const handlePlace = () => {
    if (selected === "evc") {
      Alert.alert("Evc Plus", "Waxad Dooratay Eve Plus ma Hubtaa Walal", [
        { text: "Continue", onPress: () => navigation.navigate("evc") },
        { text: "Cencel", onPress: () => console.log("cencleed") },
      ]);
    }
    if (selected === "cash") {
      Alert.alert(
        "Cash Payment",
        "Waxad Dooratay cash Payment  ma Hubtaa Walal",
        [
          {
            text: "Continue",
            onPress: () => setCurrentStep((state) => state + 1),
          },
          { text: "Cencel", onPress: () => console.log("cencleed") },
        ]
      );
    }
  };

  const dispatch = useDispatch();

  // useEffect(()=> {
  //

  // },[currentStep])

  return (
    <View style={styles.container}>
      <View style={styles.subContainer}>
        {header.map((item, index) => (
          <View style={styles.stepContainer} key={index}>
            <View
              style={[
                styles.step,
                currentStep > index && { backgroundColor: "green" },
              ]}
            >
              {index < currentStep ? (
                <Text style={styles.check}>&#10003;</Text>
              ) : (
                <Text style={styles.textStep}>{index + 1}</Text>
              )}
            </View>
            <Text>{item.title}</Text>
          </View>
        ))}
      </View>
      {currentStep === 0 && (
        <View>
          <Text style={styles.TextAddress}>Select Your Current Address</Text>
          <Pressable
            onPress={() => navigation.navigate("add")}
            style={styles.newAdress}
          >
            <Entypo name="plus" size={24} color="green" />
            <Text>Add New Address</Text>
          </Pressable>

          <ScrollView showsVerticalScrollIndicator={false}>
            {address?.map((item) => (
              <Pressable
                key={item._id}
                onPress={() => {
                  setCurrentAdrress(item);
                }}
                style={styles.subAddress}
              >
                <View style={styles.newSubAddress}>
                  {currentAdress && currentAdress._id === item._id ? (
                    <AntDesign name="checkcircleo" size={30} color="green" />
                  ) : (
                    <MaterialIcons
                      name="radio-button-unchecked"
                      size={30}
                      color="gray"
                    />
                  )}
                  <View>
                    <View style={styles.nameContainer}>
                      <Text>{item.name}</Text>
                      <Entypo name="location-pin" size={24} color="red" />
                    </View>
                    <Text style={styles.text}>{item.streat}</Text>
                    <Text style={styles.text}>Somalia, {item.city}</Text>
                    <Text style={styles.text}>Phone No: {item.phone}</Text>
                    <Text style={styles.text}>Pink Code: {item.pinCode}</Text>
                    <View style={styles.bottom}>
                      <View style={styles.edit}>
                        <Text>Edit</Text>
                      </View>
                      <View style={styles.edit}>
                        <Text>Remove</Text>
                      </View>
                      <View style={styles.edit}>
                        <Text>Set ad Default</Text>
                      </View>
                    </View>
                  </View>
                </View>
                {currentAdress && currentAdress._id === item._id && (
                  <Pressable
                    onPress={() => setCurrentStep((state) => state + 1)}
                    style={styles.btn}
                  >
                    <Text style={styles.btnText}>Delivery Now</Text>
                  </Pressable>
                )}
              </Pressable>
            ))}
            <View style={{ height: 400 }} />
          </ScrollView>
        </View>
      )}
      {currentStep === 1 && (
        <View>
          <Text style={styles.deliveryText}>Select Your Delivery Options</Text>

          <Pressable
            onPress={() => {
              setSelected("today");
            }}
            style={styles.delivery}
          >
            {selected && selected === "today" ? (
              <AntDesign name="checkcircle" size={24} color="green" />
            ) : (
              <MaterialIcons
                name="radio-button-unchecked"
                size={24}
                color="gray"
              />
            )}
            <Text>
              <Text style={{ color: "green" }}>Today by 10 pm </Text>-- $2
              Deivery 2.5 hrs , Prime Membership
            </Text>
          </Pressable>
          <Pressable
            onPress={() => {
              setSelected("tommorow");
            }}
            style={styles.delivery}
          >
            {selected && selected === "tommorow" ? (
              <AntDesign name="checkcircle" size={24} color="green" />
            ) : (
              <MaterialIcons
                name="radio-button-unchecked"
                size={25}
                color="gray"
              />
            )}
            <Text>
              <Text style={{ color: "green" }}>Tommorrow by 10 pm </Text>--Free
              Deivery 2.5 hrs , Prime Membership
            </Text>
          </Pressable>

          <Pressable
            onPress={() => setCurrentStep((state) => state + 1)}
            style={styles.continue}
          >
            <Text style={styles.contText}>Continue</Text>
          </Pressable>
        </View>
      )}
      {currentStep === 2 && (
        <View>
          <Text style={styles.deliveryText}>Select Your Payment Options</Text>
          <Pressable
            onPress={() => {
              setSelected("evc");
            }}
            style={styles.payment}
          >
            {selected === "evc" && selected ? (
              <AntDesign name="checkcircle" size={24} color="green" />
            ) : (
              <MaterialIcons
                name="radio-button-unchecked"
                size={22}
                color="gray"
              />
            )}
            <Text style={styles.textPayment}>Evc Plus</Text>
          </Pressable>
          <Pressable
            onPress={() => {
              setSelected("strip");
            }}
            style={styles.payment}
          >
            {selected === "strip" && selected ? (
              <AntDesign name="checkcircle" size={24} color="green" />
            ) : (
              <MaterialIcons
                name="radio-button-unchecked"
                size={22}
                color="gray"
              />
            )}
            <Text style={styles.textPayment}>Stipe Payment</Text>
          </Pressable>
          <Pressable
            onPress={() => {
              setSelected("cash");
            }}
            style={styles.payment}
          >
            {selected === "cash" && selected ? (
              <AntDesign name="checkcircle" size={24} color="green" />
            ) : (
              <MaterialIcons
                name="radio-button-unchecked"
                size={22}
                color="gray"
              />
            )}
            <Text style={styles.textPayment}>Cash Payment</Text>
          </Pressable>
          <Pressable onPress={handlePlace} style={styles.continue}>
            <Text style={styles.contText}>Continue</Text>
          </Pressable>
        </View>
      )}
      {currentStep === 3 && (
        <View>
          <Text style={styles.deliveryText}>Order Now</Text>
          <View style={styles.orderSub}>
            <View>
              <Text>You Saved 20$ Dollers Presentage</Text>
              <Text>Don't forget to invite your freinds</Text>
            </View>
            <Entypo name="chevron-right" size={22} color={"black"} />
          </View>
          <View style={styles.divder} />
          <Text style={{ fontSize: 16 }}>{currentAdress.name}</Text>
          <View style={styles.divder} />
          <View style={styles.item}>
            <Text style={styles.itemText}>Subtotal: </Text>
            <Text>${total}</Text>
          </View>
          <View style={styles.divder} />
          <View style={styles.item}>
            <Text style={styles.itemText}>Delivery: </Text>
            <Text>$2</Text>
          </View>
          <View style={styles.divder} />
          <View style={styles.item}>
            <Text style={{ fontSize: 22, color: "green" }}>Total Price: </Text>
            <Text style={{ fontSize: 25 }}>${total}</Text>
          </View>
          <View style={styles.divder} />
          <Pressable
            onPress={() => setCurrentStep((currentStep) => currentStep + 1)}
            style={styles.continue}
          >
            <Text style={styles.contText}>Plcae Order</Text>
          </Pressable>
        </View>
      )}
      {currentStep === 4 && (
        <View style={styles.succussContainer}>
          <View style={styles.succuss}>
            <Text style={{ fontSize: 66, color: "white" }}>&#10003;</Text>
          </View>
          <View styl={{ alignItems: "center", justifyContent: "center" }}>
            <Text
              style={{
                fontSize: 33,
                marginBottom: 5,
                marginTop: 10,
                textAlign: "center",
              }}
            >
              Orders Successfully
            </Text>
            <Text style={{ textAlign: "center" }}>
              You can find your orders screns detials
            </Text>
          </View>
          <View style={{ marginTop: 50 }}>
            <Text style={{ fontSize: 22, marginBottom: 10 }}>
              Orders Detials
            </Text>
            {cart.map((item) => (
              <View key={item._id}>
                <View style={styles.order}>
                  <Image source={{ uri: item.image }} style={styles.image} />
                  <View style={{ marginTop: 40 }}>
                    <Text style={{ fontSize: 17 }}>Paid</Text>
                    <Text style={{ fontSize: 20 }}>${item.price}</Text>
                  </View>
                </View>
                <Pressable
                  onPress={() => handleSuccess(item)}
                  style={styles.continue}
                >
                  <Text style={styles.contText}>Successfully</Text>
                </Pressable>
              </View>
            ))}
          </View>
        </View>
      )}
    </View>
  );
};

export default Confirmation;

const styles = StyleSheet.create({
  container: {
    paddingTop: 50,
    padding: 10,
  },
  step: {
    width: 40,
    height: 40,
    borderRadius: 40,
    backgroundColor: "#c9c9c9",
    justifyContent: "center",
    alignItems: "center",
  },
  textStep: {
    fontSize: 17,
    fontWeight: "bold",
    color: "white",
  },

  stepContainer: {
    justifyContent: "center",
    alignItems: "center",
  },
  check: {
    color: "white",
    fontSize: 19,
  },
  subContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  newSubAddress: {
    alignItems: "center",
    gap: 20,
    flexDirection: "row",
    justifyContent: "center",
  },
  subAddress: {
    padding: 10,
    padding: 10,
    borderWidth: 1,
    borderColor: "#ccc",
    marginVertical: 10,
    marginBottom: 20,
  },
  nameContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  bottom: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginVertical: 10,
  },
  edit: {
    paddingHorizontal: 15,
    borderWidth: 1,
    borderColor: "#ccc",
    paddingVertical: 8,
    borderRadius: 6,
  },

  text: {
    fontSize: 14,
    paddingVertical: 5,
  },
  TextAddress: {
    fontSize: 22,
    marginVertical: 20,
    fontWeight: "600",
  },
  newAdress: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    marginBottom: 20,
  },
  btn: {
    backgroundColor: "green",
    padding: 10,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    marginHorizontal: 20,
  },
  btnText: {
    color: "white",
    fontSize: 17,
  },
  delivery: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 6,
    paddingHorizontal: 8,
    flexDirection: "row",
    paddingVertical: 12,
    gap: 5,
    marginTop: 20,
    alignItems: "center",
    // justifyContent: 'center'
  },
  payment: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 6,
    paddingHorizontal: 8,
    flexDirection: "row",
    paddingVertical: 12,
    gap: 5,
    marginTop: 20,
    alignItems: "center",
  },
  deliveryText: {
    fontSize: 22,
    marginTop: 20,
    fontWeight: "bold",
  },
  continue: {
    backgroundColor: "green",
    padding: 10,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 20,
  },
  contText: {
    color: "white",
    fontSize: 17,
  },
  textPayment: {
    fontSize: 20,
  },
  orderSub: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 10,
    borderWidth: 0.5,
    borderColor: "gray",
    borderRadius: 5,
    marginVertical: 20,
  },
  divder: {
    width: "100%",
    height: 0.5,
    backgroundColor: "gray",
    marginVertical: 10,
  },
  item: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  itemText: {
    fontSize: 18,
  },
  succuss: {
    width: 150,
    height: 150,
    borderRadius: 100,
    backgroundColor: "green",
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
  },
  succussContainer: {
    marginTop: 100,
    // justifyContent: 'center',
    // alignItems: 'center',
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
    gap: 20,
  },
  image: {
    width: 80,
    height: 80,
    borderRadius: 10,
    resizeMode: "cover",
  },
});
