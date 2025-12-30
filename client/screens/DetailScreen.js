import { Pressable, StyleSheet, Text, View , Image, ScrollView, Dimensions} from 'react-native'
import React, { useEffect, useState } from 'react'
import {useRoute}from '@react-navigation/native'
import { FontAwesome6 , AntDesign, Entypo} from '@expo/vector-icons';
import { useDispatch, useSelector } from 'react-redux';
import { addTocart, deceraseQuantity, increaseQauntity } from '../redux/slices/cartSlice';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';


const DetailScreen = ({navigation}) => {
    const {user}  = useSelector((state)=> state.user)
    const router = useRoute()
    const {item} = router.params
    const dispatch =useDispatch()
    const cart =  useSelector((state)=> state.cart.cart)
   
const findProduct=  cart.find((productId)=> productId._id === item._id)





const hanldeCart = async()=> {
    dispatch(addTocart({item, quantity: findProduct?.quantity}))
    const data = {
        productId: item._id,
        quantity: findProduct?.quantity,
        userId: user._id
    }

 try{
     const res = await axios.post('http://localhost:8080/api/v1/cart', data)
        
            await AsyncStorage.setItem(`productId${item._id}`, JSON.stringify(item))
            await AsyncStorage.setItem('i', JSON.stringify(item._id))
         console.log(res.data)
 }catch(err){
    console.log(err)
}

}

const handleMinus= ()=> {
    dispatch(deceraseQuantity({item, quantity: findProduct?.quantity}))
}

const subTotal = findProduct?.price * findProduct?.quantity

const handlePlus= ()=> {
    dispatch(increaseQauntity({item, quantity: findProduct?.quantity}))
}
    const width= Dimensions.get("window").width

    const handlePay= ()=> {
        dispatch((addTocart({item, quantity: findProduct?.quantity})))
        navigation.navigate("confirmation", {cart, total: subTotal})
    }
  return (
    <View style={styles.container}>
        <Pressable onPress={()=> navigation.goBack()} style={styles.back}>

        <FontAwesome6 name="chevron-left" size={24} color="white" />
        </Pressable>
        <View>

       
        <ScrollView pagingEnabled horizontal showsHorizontalScrollIndicator={false}>

{item.images.map((item, index)=> (
    <Image 
    key={index}
    source={{uri: item}}
    style={[styles.image, {width}]}
    />
    ))}
    </ScrollView>
    </View>
    <View style={styles.priceContainer}>
        <Text style={styles.priceText}>${item.price}</Text>
        {cart.length > 1 && (

            <View style={styles.ammount}>
        <Entypo onPress={handlePlus} name="plus" size={24} color="black" />
        <Text>{findProduct?.quantity}</Text>
        <Entypo onPress={handleMinus}  name="minus" size={24} color="black" />
        </View>
            )}
    </View>
    <View style={styles.divder}/>
    <View style={styles.colors}> 
<View style={styles.subColor}>
    <Text style={{fontSize: 16, fontWeight: 'bold'}}>{item.title}</Text>
</View>
    </View>
 
    <View style={styles.colors}>
<Text>Colors:</Text>
<View style={styles.subColor}>
    {item.color.map((item,index)=> (
        <Text key={index} style={{fontSize: 16, fontWeight: 'bold'}}>{item}</Text>

    ))}
</View>
    </View>
    <View style={styles.colors}>
<Text>Sizes:</Text>

<View style={styles.subColor}>
    {item.size.map((item, index)=> (
        
        <Text key={index} style={{fontSize: 16, fontWeight: 'bold'}}>{item}</Text>
    ))}
</View>
    </View>
    <View style={styles.colors}>
<Text style={{fontSize: 17, fontWeight: 'bold'}}>SubTotal:</Text>

<View style={styles.subColor}>
  
        
        <Text style={{fontSize: 16, fontWeight: '500'}}>${subTotal}</Text>

</View>
    </View>
  
<View style={styles.divder1}/>
<Text style={{fontSize: 15, marginLeft: 10, color: 'gray', marginRight:10}}>{item.description}</Text>
<View style={{marginTop: 20}}>
    <Text style={styles.free}>Free Delivery Tommorrow by 4:0pm order within</Text>
    <View style={styles.devlivery}>
    <Entypo name="location-pin" size={24} color="black" />
    <Text>Deliver To {user.name} -- {user?.address[0]?.city}</Text>
    </View>
</View>
<View style={styles.buyContainer}>
    <Pressable onPress={handlePay} style={styles.buy}>
        <Text style={styles.buyText}>BUY NOW</Text>
    </Pressable>
    <Pressable onPress={hanldeCart} style={styles.add}>
    <Entypo name="plus" size={24} color="white" />
    </Pressable>
</View>
    </View>
  )
}

export default DetailScreen

const styles = StyleSheet.create({
    container: {
paddingTop: 50,
        flex: 1,
        backgroundColor: 'white'
    },
    back: {
        paddingHorizontal: 20,
        paddingVertical: 4,
        backgroundColor: 'green',
        width:50,
        borderRadius: 6,
        position: 'absolute',
        top: 45,
        left: 10,
        zIndex: 11,
        marginLeft: 10
    },
    image: {
        width: '100%',
        height: 290,
        objectFit: 'cover'
    },
    priceContainer: {
        flexDirection: "row",
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 10,
        marginTop: 20
    },
    ammount: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10
    },
    priceText: {
        fontSize: 22,
        color: 'black',
        fontWeight: 'bold'
    },
    divder: {
        width: "100%",
        height: 0.2,
        backgroundColor:'gray',
        marginVertical: 15
    },
    divder1: {
        width: "100%",
        height: 0.5,
        backgroundColor:'gray',
        marginVertical: 10
    },
    colors: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 5,
        marginBottom: 10,
        paddingHorizontal: 10,
    },
    subColor: {
        flexDirection: 'row',
        gap: 5,
        alignItems:'center'
    },
    buyContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginHorizontal: 10
    },
    free:{
marginHorizontal: 10,
color: 'green',
fontSize: 16,
marginVertical: 15
    },
    buy: {
        backgroundColor: 'green',
        paddingHorizontal: 70,
        paddingVertical: 15,
        borderRadius: 6,
        marginTop: 40
    },
    devlivery: {
        flexDirection: 'row',
        alignItems:"center",
        gap: 20,
        marginVertical: 10
    },
    add: {
        backgroundColor: 'green',
        paddingHorizontal: 10,
        paddingVertical: 10,
        borderRadius: 6,
        marginTop: 40
    },
    buyText: {
        color: 'white'
    }
})