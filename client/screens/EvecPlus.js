import { StyleSheet, Text, View, Pressable, TextInput } from 'react-native'
import {FontAwesome6} from "@expo/vector-icons"
import React from 'react'

const EvecPlus = ({navigation}) => {
  const handlePyament = async () => {
		try {
			setLoading(true);
			const body = {
				schemaVersion: "1.0",
				requestId: "10111331033",
				timestamp: 1590587436057686,
				channelName: "WEB",
				serviceName: "API_PURCHASE",
				serviceParams: {
					merchantUid: process.env.REACT_APP_MERCHANT_U_ID,
					apiUserId: process.env.REACT_APP_MERCHANT_API_USER_ID,
					apiKey: process.env.REACT_APP_MERCHANT_API_KEY,
					paymentMethod: "mwallet_account",
					payerInfo: {
						accountNo: phone,
					},
					transactionInfo: {
						referenceId: "12334",
						invoiceId: "7896504",
						amount: total,
						currency: "USD",
						description: "React Shopping Cart",
					},
				},
			};
			const { data } = await axios.post(process.env.REACT_APP_END_POINT, body);
			setLoading(false);

			const info = data.responseMsg.split("ERRCODE");

			if (info.length == 1) {
				clearCart();

				setUpdate(!update);
			} else {
				if (data.responseMsg.split("ERRCODE")[2].includes("404")) {
					toast.error("User rejected");
			
				}

				if (data.responseMsg.split("ERRCODE")[2].includes("6002")) {
					toast.error("Numberka sirta ah waa khalad");
					setUpdate(!update);
				}
			}
		} catch (err) {
			setLoading(false);
			toast.error(err);
		}
	};
  return (
    <View style={styles.container}>
      <View style={styles.backContainer}>

<Text style={styles.addresText}> Order Now</Text>
      <Pressable onPress={()=> navigation.goBack()} style={styles.back}>

<FontAwesome6 name="chevron-right" size={24} color="white" />
</Pressable>
</View>
<View style={styles.divder}/>
            <Text style={{fontSize: 16}}>Hussein Mohamed Mursal</Text>
            <View style={styles.divder}/>
            <View style={styles.item}>
                <Text style={styles.itemText}>Subtotal: </Text>
                <Text>$999</Text>
                </View>
                <View  style={styles.divder}/>
                <View style={styles.item}>
                <Text style={styles.itemText}>Delivery: </Text>
                <Text>$2</Text>
                </View>
                <View style={styles.divder}/>
                <View style={styles.item}>
                <Text style={{fontSize: 22, color: 'green'}}>Total Price: </Text>
                <Text style={{fontSize: 25}}>$999</Text>
                </View>
                <View style={styles.divder}/>
                <View style={styles.inputContainer}>
                    <View style={styles.code}>
                        <Text style={styles.codeText}>+252</Text>
                    </View>
                    <TextInput 
                    style={styles.input}
                    placeholder='6xxxxxxxx'
                    placeholderTextColor={"lightgray"}
                    />
                </View>
                <Pressable onPress={handlePyament} style={styles.continue}>
                    <Text style={styles.contText}>Pay Now</Text>
                </Pressable>
    </View>
  )
}

export default EvecPlus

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
        justifyContent: 'space-between',
        marginBottom: 40
    },
    addresText:{
        fontSize: 22, fontWeight: "bold"
    },
    divder: {
        width: '100%',
        height: 0.5,
        backgroundColor: 'gray',
        marginVertical: 10
    },
    item: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between'
    },
    itemText: {
        fontSize: 18
    },
    continue: {
        backgroundColor:'green',
        padding: 10,
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 20
    
      },
      contText: {
        color: 'white',
        fontSize: 17
      },
      inputContainer:{
        flexDirection: 'row',
        backgroundColor: 'green',
        borderRadius: 5

      },
      input: {
flex: 1,
color: 'white',
marginLeft: 10,
fontSize: 17
      },
      code:{
        padding: 10,
        backgroundColor: 'black',
      },
      codeText: {color: 'white', fontSize: 17}
})