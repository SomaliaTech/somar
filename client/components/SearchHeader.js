import { ScrollView, StyleSheet, Text, TextInput, View , Image, Pressable} from 'react-native'
import React, { useEffect, useState } from 'react'
import { FontAwesome, Feather } from '@expo/vector-icons';
import useFetch from '../redux/useFeatch';
import {useNavigation} from '@react-navigation/native'


const SearchHeader = () => {
    const[searchKey, setSearchKey] =useState("")
    const navigation  = useNavigation()
    const {data, refetch}= useFetch(`http://localhost:8080/api/v1/products?title=${searchKey}`)
    
    // const width = Dimensions.get('window').width
    // const height = Dimensions.get('window').height
    useEffect(()=> {
    refetch()
    },[searchKey])
  return (
    <View style={styles.container}>
        <View style={styles.search}>

     
     <TextInput
     placeholder='What are you looking for...'
     style={styles.input}
onChangeText={(text)=> setSearchKey(text)}
     />
<Feather name="search" size={24} color="black" />
     </View>
     <View style={styles.product}>
        <ScrollView showsVerticalScrollIndicator={false}>
            {searchKey && data.map((item)=> (
                <Pressable onPress={()=> navigation.navigate("detials", {item})} style={styles.sub} key={item._id}>
                    <Image
                    source={{uri: item.image}}
                    style={styles.image}
                    />
                    <Text style={{fontSize: 17, fontWeight: 'bold'}}>$ {item.price}</Text>
                    <Text>{item.title}</Text>
                </Pressable>
            ))}

        </ScrollView>
        {data.length === 0 && (
            <Text style={{fontSize: 17, marginTop: 5, color:'green', textAlign: 'center'}}>This prodcut  not found</Text>
        )}
     </View>
    </View>
  )
}

export default SearchHeader

const styles = StyleSheet.create({
    container: {
            paddingHorizontal: 10,
            paddingVertical:10
    },
    search: {
        flexDirection: 'row',
        alignItems:'center',
        padding: 10,
        borderColor: 'green',
        borderRadius: 10,
        borderWidth: 1,
        
    },
    input: {
        flex: 1,
        marginLeft: 10,
        
    },
    product: {
        maxHeight: 700,
backgroundColor:'reds'
    },
    sub:{
        padding: 5,
        borderWidth: 1,
        borderColor: 'green',
        margin: 4,
        flexDirection: 'row', 
        justifyContent: 'space-around',
        alignItems:'center',
        borderRadius: 5
    },
    image: {
        width: 40,
        height: 40
    }
})