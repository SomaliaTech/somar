import { ScrollView, StyleSheet, Text, View, Image, Pressable} from 'react-native'
import {useNavigation} from '@react-navigation/native'
import React from 'react'

const Product = ({item}) => {
    const navigation = useNavigation()

  return (
  

<Pressable onPress={()=> navigation.navigate('detials', {item})}  style={styles.prodcut}>
<Image
source={{uri: item.image}}
style={styles.image}
/>
<Text style={styles.name}>{item?.title}</Text>
<Text numberOfLines={1} style={styles.description}>{item.description}</Text>
<View style={styles.bottom}>
    <Text style={styles.price}>${item.price}</Text>
    <Text style={{color: 'gray'}}>Somalia</Text>
</View>
</Pressable>

  )
}

export default Product

const styles = StyleSheet.create({
    container: {
flex: 1,


    },
    prodcut: {
        backgroundColor: '#9992',
        borderRadius: 4,
        padding: 12,
        borderColor: 'white',
        borderWidth: 1,
        shadowColor: 'white',
      width: "47%",
        shadowOffset: {width: 1, height: 1,},
        shadowOpacity: 0.2,
        elevation: 1,
        gap: 5,
        

      
    },
    price: {
        fontSize: 18,
        fontWeight:'bold'
    },
    image: {
        width: 150,
        height: 150,
        objectFit: "contain"
    },

    name: {
        fontSize: 17, 
        fontWeight:'bold'
    },
    description: {
        color: 'gray',
        width :120
    },
    bottom: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems:'center'
    }
})