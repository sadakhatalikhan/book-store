import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import AntDesign from '@expo/vector-icons/AntDesign';
import {s, vs} from 'react-native-size-matters';

const BookCard = ({imageURI, title, authorName, price, onDeleteItem, onEditItem}) => {
  return (
    <SafeAreaView style={styles.container}>
      {/** Image section */}
      <Image source={{uri: imageURI}}
      style={styles.coverImage}
      />

      {/** Details section */}
      <View style={styles.detailsContainer}>
        <Text style={styles.bookName}>{title}</Text>
        <Text style={styles.authorName}>{authorName}</Text>
        <Text style={styles.price}>{price}</Text>
      </View>

      {/** delete and edit section */}
      <View style={styles.delEditContainer}>
        <TouchableOpacity style={styles.circleButton} onPress={onDeleteItem}>
            <MaterialIcons name="delete" size={18} color="red" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.circleButton} onPress={onEditItem}>
            <AntDesign name="edit" size={18} color="#25a" />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  )
}

export default BookCard

const styles = StyleSheet.create({
    container:{
        flexDirection:"row",
        backgroundColor: "#fff",
        borderRadius: 10,
        padding:10,
        shadowColor:"#000",
        shadowOffset:{width:0, height:2},
        shadowOpacity: .1,
        shadowRadius:4,
        elevation: 3,
        margin: vs(10)
    },
    coverImage:{
        height: 100,
        width:"25%",
        borderRadius: 8,
        resizeMode:"stretch"
    },
    detailsContainer:{
        flex:1,
        marginHorizontal: 10,
        marginTop:10
    },
    bookName:{
        fontSize: 16,
        fontWeight:"bold",
        color:"#000"
    },
    authorName:{
        fontSize: 14,
        color:"#888",
        marginVertical: 3
    },
    price:{
        fontSize: 16,
        fontWeight:"bold",
        color:"#25a"
    },
    delEditContainer:{
        flexDirection:"row",
        alignItems:"center"
    },
    circleButton:{
        height:35,
        width:35,
        borderRadius: 20,
        backgroundColor: "#eee",
        justifyContent:"center",
        alignItems:"center",
        marginStart: 10
    }
})