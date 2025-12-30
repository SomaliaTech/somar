import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import HomeScreen from "../screens/HomeScreen";

import {
  Feather,
  Entypo,
  EvilIcons,
  FontAwesome,
  MaterialIcons,
} from "@expo/vector-icons";
import SearchSreen from "../screens/SearchSreen";
import ProfileScreen from "../screens/ProfileScreen";
import OrderScreen from "../screens/OrderScreen";
import HeaderCustom from "../components/HeaderCustom";

const TabNavigation = () => {
  const Tab = createBottomTabNavigator();
  return (
    <Tab.Navigator screenOptions={{ headerShown: false }}>
      <Tab.Screen
        component={HomeScreen}
        name="home"
        options={{
          header: () => <HeaderCustom />,
          headerShown: true,

          tabBarShowLabel: false,
          tabBarIcon: ({ focused }) =>
            focused ? (
              <Feather name="home" size={24} color="black" />
            ) : (
              <Feather name="home" size={24} color="gray" />
            ),
        }}
      />
      <Tab.Screen
        component={SearchSreen}
        name="search"
        options={{
          tabBarShowLabel: false,

          tabBarIcon: ({ focused }) => (
            <EvilIcons
              name="search"
              style={{
                fontWeight: "900",
              }}
              size={33}
              color={focused ? "black" : "gray"}
            />
          ),
        }}
      />
      <Tab.Screen
        component={OrderScreen}
        name="orders"
        options={{
          tabBarShowLabel: false,
          tabBarIcon: ({ focused }) =>
            focused ? (
              <MaterialIcons name="dashboard" size={24} color="black" />
            ) : (
              <MaterialIcons name="dashboard" size={24} color="gray" />
            ),
        }}
      />
      <Tab.Screen
        component={ProfileScreen}
        name="profile"
        options={{
          tabBarShowLabel: false,
          tabBarIcon: ({ focused }) => (
            <FontAwesome
              name={"user"}
              size={24}
              color={focused ? "black" : "gray"}
            />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

export default TabNavigation;
