import { StyleSheet, Text, View , Pressable, ScrollView} from 'react-native'
import {FontAwesome6,Entypo} from '@expo/vector-icons'
import {useFocusEffect} from '@react-navigation/native'
import { useCallback, useEffect } from 'react'
import axios from 'axios'
import { useDispatch, useSelector } from 'react-redux'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { loginSuccuss } from '../redux/slices/userSlice'

const UserAddress = ({navigation}) => {
  const {user} = useSelector((state)=> state.user)

    const dispatch = useDispatch()
 useEffect(()=>{

FectchData()
 },[])  

 const FectchData =  async()=> {
  try{
  const res = await axios.get(`http://localhost:8080/api/v1/user/find/${user?._id}`)
  await AsyncStorage.mergeItem(`user${user._id}`,JSON.stringify( res.data))
  dispatch(loginSuccuss(res.data))
  }catch(err){
      console.log(err)
  }
  }


  useFocusEffect(
  useCallback(()=> {
FectchData()
  },[])
)
  return (
    <ScrollView showsVerticalScrollIndicator={false} style={styles.container}>
          <Pressable onPress={()=> navigation.goBack()} style={styles.back}>

<FontAwesome6 name="chevron-left" size={24} color="white" />
</Pressable>
<View style={styles.address}>
<Text style={styles.addresText}>Your Address</Text>
<View style={styles.diver}/>
<Pressable onPress={()=> navigation.push('add')} style={{flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between'}}>

      <Text style={styles.textAddress}>Add New Address</Text>
      <Entypo name="chevron-right" size={24} color="gray" />
</Pressable>
<View style={styles.diver}/>
{user?.address.map((item)=> (
  <View key={item._id} style={styles.subAddress}>
    <View style={styles.nameContainer}>
<Text>Hussein Mohamed Mursal</Text>
<Entypo name="location-pin" size={24} color="red" />
    </View>
    <Text style={styles.text}>{item.streat}</Text>
    <Text style={styles.text}>Somalia, {item.city}</Text>
    <Text style={styles.text}>Phone No: {item.phone}</Text>
    <Text style={styles.text}>Pink Code: {item.pinCode}</Text>
    <View style={styles.bottom}>
        <View style={styles.edit}>
            <Text>Edit</Text>
        </View>
        <View style={styles.edit}>
            <Text>Remove</Text>
        </View>
        <View style={styles.edit}>
            <Text>Set ad Default</Text>
        </View>
    </View>
</View>
))}

</View>
    </ScrollView>
  )
}

export default UserAddress

const styles = StyleSheet.create({
    container: {
        paddingTop: 40
    },
    back: {
        paddingHorizontal: 20,
        paddingVertical: 4,
        backgroundColor: 'green',
        width:50,
        borderRadius: 6,
    
        marginLeft: 10
    },
    diver: {
        height: 0.9,
        width: "100%",
        backgroundColor: '#ccc',
        marginVertical: 5
      },
      address: {
        marginTop: 20,
        padding: 10,
      },
      addresText: {
        fontSize: 22,
        fontWeight: 'bold',
        marginBottom: 10
      },
      textAddress: {
        fontSize: 18,
        paddingVertical: 10
      },
      subAddress: {
        padding: 10,
        borderWidth: 1,
        borderColor: '#ccc',
        marginVertical: 10
      },
      nameContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 5
      },
      bottom: {
        flexDirection: "row",
        alignItems:'center',
        gap: 10,
        marginVertical: 10
      },
      edit: {
        paddingHorizontal: 15,
      borderWidth:1,
      borderColor: '#ccc',
      paddingVertical: 8,
      borderRadius: 6
      },

      text: {
        fontSize: 14,
        paddingVertical: 5
      }

})


