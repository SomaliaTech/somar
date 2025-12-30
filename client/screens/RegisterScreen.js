import {
  StyleSheet,
  Text,
  View,
  Image,
  TextInput,
  Pressable,
  Alert,
  ActivityIndicator,
} from "react-native";
import React, { useState } from "react";
import { useNavigation } from "@react-navigation/native";
import logo from "../assets/Contact-us.gif";
import { Entypo, FontAwesome5, FontAwesome } from "@expo/vector-icons";
import { useSelector } from "react-redux";
import * as Yup from "yup";
import { useFormik } from "formik";
import axios from "axios";

const RegisterScreen = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigation = useNavigation();
  const user = useSelector((state) => state.user.user);
  const schema = Yup.object().shape({
    email: Yup.string()
      .email("Invalid Email")
      .required("Please Enter Your Email"),
    password: Yup.string().required("Please Enter Your Password").min(4),
    name: Yup.string().required("Please Enter Full  Name").min(6),
  });

  const formik = useFormik({
    validationSchema: schema,
    initialValues: { email: "", password: "", name: "" },
    onSubmit: ({ email, password, name }) => {
      handlePress(email, password, name);
    },
  });

  const handlePress = async (email, password, name) => {
    try {
      setLoading(true);
      await axios.post("http://localhost:8080/api/v1/auth/register", {
        email,
        password,
        name,
      });
      navigation.navigate("login");

      setLoading(false);
    } catch (err) {
      Alert.alert(
        "Email or Password or name is Invalid",
        "err?.response?.dat",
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
      console.log(err);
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
          <Entypo name="email" size={24} color="gray" />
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
              errors.name && { borderColor: "orange", borderWidth: 0.5 },
          ]}
        >
          <FontAwesome name="user" size={24} color="gray" />
          <TextInput
            placeholder="Full Name"
            onBlur={() => setFieldTouched("name", "")}
            value={values.name}
            onChangeText={handleChange("name")}
          />
        </View>
        <View
          style={[
            styles.inputContainer,
            touched &&
              errors.password && { borderColor: "orange", borderWidth: 0.5 },
          ]}
        >
          <FontAwesome5 name="lock" size={24} color="gray" />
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
            <Text style={{ color: "white", fontSize: 17 }}>Register</Text>
          )}
        </Pressable>
        <Pressable onPress={() => navigation.navigate("login")}>
          <Text style={styles.text}>
            I have an Acccount{" "}
            <Text style={{ color: "#c154c1", fontSize: 18 }}>Login</Text>
          </Text>
        </Pressable>
      </View>
    </View>
  );
};

export default RegisterScreen;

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
    marginTop: 70,
    width: 300,
    height: 250,
    objectFit: "cover",
  },
  inputContainer: {
    borderColor: "lightgray",
    borderBottomWidth: 0.5,
    width: "100%",
    flexDirection: "row",
    gap: 12,
    padding: 10,
  },
  subContainer: {
    width: "100%",
    gap: 20,
    marginTop: 20,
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
