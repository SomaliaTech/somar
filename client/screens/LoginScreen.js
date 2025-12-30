import {
  StyleSheet,
  Text,
  View,
  Image,
  TextInput,
  Pressable,
  ActivityIndicator,
  Alert,
} from "react-native";
import React, { useEffect, useId, useState } from "react";
import logo from "../assets/Contact-us.gif";
import { Entypo, FontAwesome5 } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";

import { useFormik } from "formik";
import { useDispatch, useSelector } from "react-redux";
import * as Yup from "yup";
import axios from "axios";
import {
  LoginFailer,
  LoginStart,
  loginSuccuss,
} from "../redux/slices/userSlice";

const LoginScreen = ({ navigation }) => {
  const dispatch = useDispatch();
  const [showPassword, setShowPassword] = useState(false);
  const schema = Yup.object().shape({
    email: Yup.string()
      .email("Invalid Email")
      .required("Please Enter Your Email"),
    password: Yup.string().required("Please Enter Your Password").min(4),
  });

  const formik = useFormik({
    validationSchema: schema,
    initialValues: { email: "", password: "" },
    onSubmit: ({ email, password }) => {
      handlePress(email, password);
    },
  });

  const { loading, user } = useSelector((state) => state.user);

  useEffect(() => {
    const checkUser = async () => {
      const id = await AsyncStorage.getItem("id");
      const userId = `user${JSON.parse(id)}`;
      try {
        const currentUser = await AsyncStorage.getItem(userId);
        if (currentUser !== null) {
          dispatch(loginSuccuss(JSON.parse(currentUser)));
        }
      } catch (err) {
        console.log(err);
      }
    };
    checkUser();
  }, []);

  const handlePress = async (email, password) => {
    try {
      dispatch(LoginStart());
      const res = await axios.post("http://localhost:8080/api/v1/auth/login", {
        email,
        password,
      });
      dispatch(loginSuccuss(res.data));
      navigation.navigate("main");
      await AsyncStorage.setItem(
        `user${res.data?._id}`,
        JSON.stringify(res.data)
      );
      await AsyncStorage.setItem("id", JSON.stringify(res.data?._id));
    } catch (err) {
      Alert.alert(
        "Email or Password Invalid",
        "Walal iska xaaqiiji passworka ama emailka midkood",
        [
          {
            text: "!OK",
            onPress: () => console.log("fahamy"),
          },
          {
            text: "CANCEL",
            onPress: () => console.log("cancel"),
          },
        ]
      );
      dispatch(LoginFailer(err?.response?.data));
    }
  };

  const {
    handleChange,
    handleSubmit,
    setFieldTouched,
    touched,
    errors,
    values,
  } = formik;

  return (
    <View style={styles.container}>
      <Image source={logo} style={styles.image} />
      <View style={styles.subContainer}>
        <View
          style={[
            styles.inputContainer,
            touched &&
              errors.email && { borderColor: "orange", borderWidth: 0.5 },
          ]}
        >
          <Entypo name="email" size={24} color="black" />
          <TextInput
            placeholder="Email"
            onBlur={() => setFieldTouched("email", "")}
            value={values.email}
            onChangeText={handleChange("email")}
          />
        </View>
        <View
          style={[
            styles.inputContainer,
            touched &&
              errors.password && { borderColor: "orange", borderWidth: 0.5 },
          ]}
        >
          <FontAwesome5 name="lock" size={24} color="black" />
          <TextInput
            placeholder="Password"
            secureTextEntry={!showPassword}
            style={styles.input}
            onBlur={() => setFieldTouched("password", "")}
            value={values.password}
            onChangeText={handleChange("password")}
          />
          {showPassword ? (
            <Entypo
              name="eye"
              size={24}
              onPress={() => setShowPassword(!showPassword)}
              color="black"
            />
          ) : (
            <Entypo
              name="eye-with-line"
              onPress={() => setShowPassword(!showPassword)}
              size={24}
              color="black"
            />
          )}
        </View>
        <Pressable onPress={handleSubmit} style={styles.login}>
          {loading ? (
            <ActivityIndicator color={"white"} size={"small"} />
          ) : (
            <Text style={{ color: "white", fontSize: 17 }}>Login</Text>
          )}
        </Pressable>
        <Pressable onPress={() => navigation.navigate("register")}>
          <Text style={styles.text}>
            Don't have an Acccount{" "}
            <Text style={{ color: "#c154c1", fontSize: 18 }}>Register</Text>
          </Text>
        </Pressable>
      </View>
    </View>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
    alignItems: "center",

    padding: 14,
    paddingTop: 50,
  },
  input: {
    flex: 1,
  },
  image: {
    marginTop: 90,
    width: 300,
    height: 250,
    objectFit: "cover",
  },
  inputContainer: {
    borderColor: "lightgray",
    borderBottomWidth: 0.5,
    width: "100%",
    flexDirection: "row",
    gap: 10,
    padding: 10,
  },
  subContainer: {
    width: "100%",
    gap: 20,
    marginTop: 40,
  },
  login: {
    padding: 15,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#c154c1",
  },
  text: {
    textAlign: "center",
  },
});
