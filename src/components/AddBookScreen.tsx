import { StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'
import Ionicons from '@expo/vector-icons/Ionicons';
import { SafeAreaView } from 'react-native-safe-area-context';
import AddInputText from './AddInputText';
import SaveButton from './SaveButton';
import { addBooks, updateBookByEmailId } from '../api/http';

const AddBookScreen = ({closeAddScreen, onCreateSuccess, selectedItem}) => {

    const [bookName, setBookName] = useState(selectedItem?.nameOfBook ?? "");
    const [authorName, setAuthorName] = useState(selectedItem?.nameOfAuthor ?? "");
    const [coverImage, setCoverImage] = useState(selectedItem?.cover ?? "");
    const [emailId, setEmailId] = useState(selectedItem?.emailOfSeller ?? "");
    const [price, setPrice] = useState(selectedItem?.price ?? "");

    console.log(selectedItem)

    const createNewBook = () => {
        addBooks({
            body: {
                nameOfAuthor: authorName,
                nameOfBook: bookName,
                cover: coverImage,
                emailOfSeller: emailId,
                price: price
            },
            onSuccess: () => { closeAddScreen(), onCreateSuccess() },
            onError: (err) => {console.log(err)}
        })
    }

    const editBook = () => {
        updateBookByEmailId({
            emailId: selectedItem?.emailOfSeller,
            body: {
                nameOfAuthor: authorName,
                nameOfBook: bookName,
                cover: coverImage,
                emailOfSeller: emailId,
                price: price
            },
            onSuccess: () => { closeAddScreen(), onCreateSuccess() },
            onError: (err) => {console.log(err)}
        })
    }

  return (
    <SafeAreaView style={styles.container}>
      <Ionicons name="close-circle" size={24} color="red" onPress={closeAddScreen}/>
      <View style={styles.body}>
        <Text style={styles.text}>Book Details</Text>
        <AddInputText placeholder={"Book Name"} value={bookName} onChangeText={setBookName} keyboardType={"default"}/>
        <AddInputText placeholder={"Author Name"} value={authorName} onChangeText={setAuthorName} keyboardType={"default"}/>
        <AddInputText placeholder={"Cover Image"} value={coverImage} onChangeText={setCoverImage} keyboardType={"default"}/>
        <AddInputText placeholder={"Email Address of seller"} value={emailId} onChangeText={setEmailId} keyboardType={"default"}/>
        <AddInputText placeholder={"Price"} value={price} onChangeText={setPrice} keyboardType={"numeric"}/> 
        <SaveButton onPress={!! selectedItem ? editBook : createNewBook}/>
      </View>
    </SafeAreaView>
  )
}

export default AddBookScreen

const styles = StyleSheet.create({
    container: {
        marginTop: 50,
        padding: 10
    },
    text: {
        fontWeight: "bold",
        fontSize: 16,
        marginBottom: 20,
        alignContent: "center",
        justifyContent: "center"
    },
    body: {
        justifyContent: "center",
        alignItems: "center"
    }
})