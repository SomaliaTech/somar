import { StyleSheet, Text, View , Pressable, TextInput, ScrollView, Alert} from 'react-native'
import React from 'react'
import {FontAwesome6} from '@expo/vector-icons'
import * as  Yup from 'yup'
import { useFormik } from 'formik'
import axios from 'axios'
import { useSelector } from 'react-redux'
const AddAddress = ({navigation}) => {
    const {user} = useSelector((state)=> state.user)
    const schema= Yup.object().shape({
        name: Yup.string().required('Please Enter your full Name').min(7),
        phone: Yup.string().required("Please Enter Valid Phone Number").min(6),
        city: Yup.string().required("Plase Enter you Your City"),
        vilage: Yup.string().required("Please Enter your current vilage").min(3),
        streat: Yup.string().required("Please Enter Streat Name").min(4),
        houseNo: Yup.string().required('Please Enter House Number').min(2),
        pinCode: Yup.string("Please enter pin code").required().min(4)
    })
const formik = useFormik({
    initialValues: {
        name: '',
        phone: '',
        city: '',
        vilage: '',
        streat: '',
        houseNo: '',
        pinCode: ''

    },
    validationSchema: schema,
    onSubmit: (values)=> {
        handlePress(values)
    }

})

const {handleSubmit, handleChange,setFieldTouched, errors, touched, values} =formik

const handlePress  = async(value)=>{
    console.log(value)
    try{
 await axios.put(`http://localhost:8080/api/v1/user/address/${user._id}`,value )
   navigation.goBack()
    }catch(err){
        console.log(err.response)
       Alert.alert("Invalid validation ", err?.response?.data, [
           {
               text: '!OK' , 
           }, 
           {
               text: "CANCEL"
           }
       ])
    
    
    }
   }
   
  return (
    <ScrollView style={styles.container}>
        <View style={styles.backContainer}>

        <Text style={styles.addresText}> Add New  Address</Text>
              <Pressable onPress={()=> navigation.goBack()} style={styles.back}>

<FontAwesome6 name="chevron-right" size={24} color="white" />
</Pressable>
        </View>
<View style={styles.items}>
    <View style={styles.item}>
<Text style={styles.label}>Full Name (First, and Last Name)</Text>
<TextInput
placeholder='Eneter Your Name'
style={[styles.input, touched && errors.name && {borderColor: 'orange'}]}
value={values.name}
onBlur={()=> setFieldTouched('', values.name)}
onChangeText={handleChange('name')}
/>
    </View>
  
    <View style={styles.item}>
<Text style={styles.label}>Mobile Number </Text>
<TextInput
placeholder='Mobile Number'
style={[styles.input, touched && errors.phone && {borderColor: 'orange'}]}
value={values.phone}
onBlur={()=> setFieldTouched('', values.phone)}
onChangeText={handleChange('phone')}
keyboardType='numeric'
/>
    </View>
    <View style={styles.item}>
<Text style={styles.label}>City </Text>
<TextInput
placeholder='Gali Magaalda'
style={[styles.input, touched && errors.city && {borderColor: 'orange'}]}
value={values.city}
onBlur={()=> setFieldTouched('', values.city)}
onChangeText={handleChange('city')}

/>
    </View>
    <View style={styles.item}>
<Text style={styles.label}>Vilage , Degmada </Text>
<TextInput
placeholder='Gali Xaafada ad jogto'
style={[styles.input, touched && errors.vilage && {borderColor: 'orange'}]}
value={values.vilage}
onBlur={()=> setFieldTouched('', values.vilage)}
onChangeText={handleChange('vilage')}

/>
    </View>
    <View style={styles.item}>
<Text style={styles.label}>Area , Streat, Sector</Text>
<TextInput
placeholder='Gali Wadada Degantahay ama Ku dhow'
style={[styles.input, touched && errors.streat && {borderColor: 'orange'}]}
value={values.streat}
onBlur={()=> setFieldTouched('', values.streat)}
onChangeText={handleChange('streat')}

/>
    </View>
    <View style={styles.item}>
<Text style={styles.label}>House Name</Text>
<TextInput
placeholder='Tusaale , L300'
style={[styles.input, touched && errors.houseNo && {borderColor: 'orange'}]}
value={values.houseNo}
onBlur={()=> setFieldTouched('', values.houseNo)}
onChangeText={handleChange('houseNo')}

/>
    </View>
    <View style={styles.item}>
<Text style={styles.label}>Pin Code </Text>
<TextInput
placeholder='Gali 4  Number oo sir ku ah'
style={[styles.input, touched && errors.pinCode && {borderColor: 'orange'}]}
value={values.pinCode}
onBlur={()=> setFieldTouched('', values.pinCode)}
onChangeText={handleChange('pinCode')}
keyboardType='numeric'
/>
    </View>
</View>
<Pressable onPress={handleSubmit} style={styles.btn}>
    <Text style={styles.btnText}>Add Address</Text>
</Pressable>
    </ScrollView>
  )
}

export default AddAddress

const styles = StyleSheet.create({
    container: {
        paddingTop: 50,
        padding: 10,
        flex:1
    },
    back: {
        paddingHorizontal: 20,
        paddingVertical: 4,
        backgroundColor: 'green',
        width:60,
        borderRadius: 6,
    
        marginLeft: 10
    },
    backContainer:{
        flexDirection: 'row',
        alignItems: "center",
        justifyContent: 'space-between'
    },
    addresText:{
        fontSize: 22, fontWeight: "bold"
    },
    item: {
paddingVertical: 5
    },
    items: {
marginTop: 20
    },
    label: {
        fontSize: 15,
        marginBottom: 10
    },
    input: {
        padding: 10,
        borderColor: "#ccc",
        borderWidth: 1,
        borderRadius: 3
    },
    btn: {
        padding: 12,
        backgroundColor: 'green',
        borderRadius: 6,
justifyContent: 'center',
alignItems:'center',
marginTop: 20
    },
    btnText: {
        color: 'white',
        fontSize: 16
    }
})