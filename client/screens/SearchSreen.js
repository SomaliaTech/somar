import { ScrollView, StyleSheet, Text, View , Image, Dimensions} from 'react-native'
import React, { useEffect, useState } from 'react'
import Search from '../components/Search'
import Product from '../components/Product'
import useFetch from '../redux/useFeatch'


const SearchSreen = () => {
  const[searchKey, setSearchKey] =useState("")
const {data, refetch}= useFetch(`http://localhost:8080/api/v1/products?title=${searchKey}`)

const width = Dimensions.get('window').width
const height = Dimensions.get('window').height
useEffect(()=> {
refetch()
},[searchKey])

  return (
    <View style={styles.container}>
     <Search
    setSearchKey={setSearchKey}
     
     />

{data.length === 0 && (

          <Image
          source={require('../assets/Pose23.png')}
          style={{
            height: height -300,
            width: width - 100,
            objectFit: 'contain',
       
          }}
          />
)
      
     }

<ScrollView showsVerticalScrollIndicator={false} style={{flex: 1}}>
    

   <View style={styles.product}>
  {data.map((item)=> (
  
    <Product key={item._id} item={item}/>
    ))}
      </View>





  </ScrollView>
    </View>
  )
}

export default SearchSreen

const styles = StyleSheet.create({
  container: {
    paddingTop:55,
    flex: 1,
    backgroundColor: 'white'
  },
  product: {
    flexDirection: 'row',
    gap: 10,
    padding: 5,
    flexWrap:'wrap',
    alignItems: 'center',
    justifyContent: 'center'
  },

})