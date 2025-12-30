import { StyleSheet, Text, View , Pressable, Alert, ScrollView} from 'react-native'
import React, { useEffect } from 'react'
import {FontAwesome6} from '@expo/vector-icons'
import SingleCart from '../components/SingleCart'
import { useSelector } from 'react-redux'
import AsyncStorage from '@react-native-async-storage/async-storage'

const CartScreen = ({navigation}) => {
    const {cart} = useSelector((state)=> state.cart)
const total = cart.map((item)=> item.price * item.quantity).reduce((curr, prev)=> curr + prev, 0 )


    const handlePress= ()=> {
        if(cart.length === 0){
            Alert.alert('Please Select Some Product', "Waxan filyaa in aad fahay walal soo dooro product", [
                {text: "OK"},
                {text: "CANCEL"}
            ])
        }else{
            navigation.navigate('confirmation', {cart, total})
        }
    }

 
  return (
    <View style={styles.container}>
        <View style={{flexDirection: 'row', alignItems: 'center', gap: 20}}>

         <Pressable onPress={()=> navigation.goBack()} style={styles.back}>

<FontAwesome6 name="chevron-left" size={24} color="white" />
</Pressable>
      <Text style={styles.cartText}>Cart</Text>
        </View>
        <View style={styles.total}>

        <Text style={styles.totalText}>Total:</Text>
        <Text style={styles.totalPrice}>${total}</Text>
        </View>
        <Pressable onPress={handlePress} style={styles.item}>
            <Text style={styles.itemText}>Procces to Buy ({cart?.length}) items</Text>
        </Pressable>
        <View style={styles.divider}/>
        <ScrollView showsVerticalScrollIndicator={false}>

        {cart?.map((item)=> (
            
            <SingleCart key={item._id} item={item}/>
            ))}
            </ScrollView>
    </View>
  )
}

export default CartScreen

const styles = StyleSheet.create({
    container: {
        paddingTop: 50,
                flex: 1,
                backgroundColor: 'white',
                padding: 10
            },
            back: {
                paddingHorizontal: 20,
                paddingVertical: 4,
                backgroundColor: 'green',
                width:50,
                borderRadius: 6,
                marginLeft: 10
            },
            cartText: {
                fontSize: 22,
                color:'gray'
            },
            total:{
                flexDirection: 'row',
                alignItems:'center',
                gap: 5,
                marginTop: 20
            },
            totalText: {
                fontSize: 22,
                color: 'gray'
            },
            totalPrice: {
                fontSize: 22,
                color: 'black'
            },
            itemText: {
                color: 'white'
            },
            item: {
padding: 10,
backgroundColor: 'green',
borderRadius: 5,
marginTop: 20,
justifyContent:'center',
alignItems: 'center'
            },
            divider: {
                width: "100%",
                height: 0.4,
                backgroundColor: 'gray',
                marginVertical: 20
            }
})