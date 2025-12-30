import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';
import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';
import TabNavigation from './TabNavigation';
import DetailScreen from '../screens/DetailScreen';
import UserAddress from '../screens/UserAddress';
import AddAddress from '../screens/AddAddress';
import CartScreen from '../screens/CartScreen';
import Confirmation from '../screens/Confirmation';
import EvecPlus from '../screens/EvecPlus';
import OrderScreen from '../screens/OrderScreen';
import { useSelector } from 'react-redux';




export const Navigations = ()=> {
    const Stack = createNativeStackNavigator()
    const user = useSelector((state)=> state.user.user)

    if(!user){
      return(

<NavigationContainer>
<Stack.Navigator>

<Stack.Screen
component={LoginScreen}
name='login'
options={{headerShown: false}}
/>
<Stack.Screen
component={RegisterScreen}
name='register'
options={{headerShown: false}}
/>
</Stack.Navigator>
</NavigationContainer>
      )
    }else{
      return(
        <NavigationContainer>
<Stack.Navigator>
      <Stack.Screen
    component={TabNavigation}
    name='main'
    options={{headerShown: false}}
    />
      <Stack.Screen
    component={DetailScreen}
    name='detials'
    options={{headerShown: false}}
    />
      <Stack.Screen
    component={UserAddress}
    name='address'
    options={{headerShown: false}}
    />
       <Stack.Screen
    component={AddAddress}
    name='add'
    options={{headerShown: false}}
    />
        <Stack.Screen
    component={CartScreen}
    name='cart'
    options={{headerShown: false}}
    />
       <Stack.Screen
    component={Confirmation}
    name='confirmation'
    options={{headerShown: false}}
    />
       <Stack.Screen
    component={EvecPlus}
    name='evc'
    options={{headerShown: false}}
    />
      <Stack.Screen
    component={OrderScreen}
    name='orders'
    options={{headerShown: false}}
    />
</Stack.Navigator>
        </NavigationContainer>
    )
    }
   
}