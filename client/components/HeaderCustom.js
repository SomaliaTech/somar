import { Pressable, StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import {MaterialIcons,Entypo, Feather} from '@expo/vector-icons'
import {useNavigation} from '@react-navigation/native'

import SearchHeader from './SearchHeader'
import { useSelector } from 'react-redux'

const HeaderCustom = () => {
  const navigation = useNavigation()
  const {cart} = useSelector((state)=> state.cart)
  const {user} = useSelector((state)=> state.user)

 
  return (
    <View style={{paddingTop: 40,backgroundColorL: "red"}}>

    <View style={styles.container}>
    <MaterialIcons  name="delivery-dining" size={44} color="green" />
    <View style={styles.locationContainer}>
        <Text style={{color: "gray"}}>Delivery Now</Text>
        <Pressable  onPress={()=> navigation.navigate('address')} style={styles.location}>
            <Text>{user?.address ? user?.address[0]?.city : "Add Location"}</Text>
            <Entypo name="chevron-down" size={24} color="green" />
        </Pressable>
    </View>
    <Pressable onPress={()=> navigation.navigate('cart')}  style={styles.shop}>
        {cart.length > 0 && (

            <View style={styles.bag}>
<Text style={styles.bagText}>{cart?.length}</Text>
        </View>
            )}
    <Feather name="shopping-bag" size={24} color="green" />
    </Pressable>
    </View>
    <SearchHeader/>
    </View>
  )
}

export default HeaderCustom

const styles = StyleSheet.create({
    container: {
        height: 65,
        flexDirection: 'row',
        backgroundColorL: 'white',
        alignItems: 'center',
        paddingHorizontal: 10,
    },
    shop: {
       
    },
    locationContainer: {
        flex:1,
        marginLeft: 20
    },
    location: {
        flexDirection: "row",
        alignItems: 'center',

    },
    bag: {
        width: 20,
        height: 20,
        borderRadius: 30,
        backgroundColor: 'red',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: -15,
        zIndex: 99,
        marginLeft: 10
    },
    bagText: {color: 'white'}
})