import { StyleSheet, Text, View , Image, Pressable} from 'react-native'
import React,{useEffect, useState} from 'react'
import {Entypo} from '@expo/vector-icons'
import { useDispatch } from 'react-redux'
import { addTocart, deceraseQuantity, deleteCart, increaseQauntity } from '../redux/slices/cartSlice'
import AsyncStorage from '@react-native-async-storage/async-storage'



const SingleCart = ({item}) => {
    const dispatch = useDispatch()


  
    const DeleteProduct = async()=> {
        dispatch(deleteCart({item}))
        const productId = `productId${item._id}`
await AsyncStorage.multiRemove([productId, 'i'])
 
    }
    const handleMinus= ()=>{
dispatch(deceraseQuantity({item}))
    }
    const handlePlus= ()=> {
dispatch(increaseQauntity({item}))
    }
    const price = item.price * item.quantity
  return (
    <View style={styles.container}>
<View style={styles.cart}>

    <Image
    source={{uri: item.image}}
    style={styles.image}
    />
    <View style={{marginTop: 20}}> 
        <Text style={styles.text}>{item.title}</Text>
        <Text style={styles.textPrice}>${price}</Text>
        <Text style={styles.stock}>{item.inStock ?  "in Stock" : "Finished"}</Text>
    </View>
    </View>
    <View style={styles.divder}/>
    <View style={styles.ammount}>
        <Entypo onPress={handlePlus} name="plus" size={24} color="black" />
        <Text>{item.quantity}</Text>
        <Entypo onPress={handleMinus}  name="minus" size={24} color="black" />
        <Pressable onPress={DeleteProduct} style={styles.delete}>
            <Text>Delete</Text>
        </Pressable>
        </View>
        <View style={styles.divder}/>
    </View>
  )
}

export default SingleCart

const styles = StyleSheet.create({
    ammount: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        paddingLeft: 20
    },
    container: {
        marginTop: 20,
    },
    cart:{
        flexDirection: 'row',
        justifyContent: "space-around",
    },
    image: {
        width: 180,
        height: 180,
        objectFit: 'contain',
        borderRadius: 20
    },
    divder: {
        width: "100%",
        height: 0.4,
        backgroundColor: 'gray',
        marginVertical: 20
    },
    text:{
        fontSize: 18
    },
    textPrice: {
        fontWeight: "500",
        fontSize: 22,
        marginVertical: 10
    },
    stock: {
        color: 'green',
        fontSize: 17
    },
    delete: {
        paddingVertical: 4,
        backgroundColor: '#ccc',
        paddingHorizontal:10,
        borderRadius: 2
    }
})