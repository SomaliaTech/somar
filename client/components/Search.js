import { StyleSheet, Text, TextInput, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import { FontAwesome, Feather } from '@expo/vector-icons';


const Search = ({setSearchKey}) => {

  return (
    <View style={styles.container}>
        <View style={styles.search}>

     <Feather name="search" size={24} color="black" />
     <TextInput
     placeholder='What are you looking for...'
     style={styles.input}
 onChangeText={(text)=> setSearchKey(text)}
     />
<FontAwesome name="th-list" size={24} color="gray" />
     </View>
    </View>
  )
}

export default Search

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
        
    }
})