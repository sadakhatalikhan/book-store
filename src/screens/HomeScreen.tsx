import { FlatList, Modal, StyleSheet, Text, View } from "react-native";
import React, { useEffect, useState } from "react";
import BookCard from "../components/BookCard";
import { SafeAreaView } from "react-native-safe-area-context";
import { deleteByEmailId, getListOfBooks } from "../api/http";
import AddButton from "../components/AddButton";
import AddBookScreen from "../components/AddBookScreen";

const HomeScreen = () => {
  const [booksList, setBooksList] = useState([]);
  const [modelVisible, setModelVisible] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);

  const getListOfBooksFN = () => {
    getListOfBooks({
      onSuccess: (books) => setBooksList(books),
      onError: (err) => console.log(err),
    });
  };

  useEffect(() => {
    getListOfBooksFN();
  }, []);

  const onDeleteItem = (item) => {
    console.log(item.emailOfSeller);
    deleteByEmailId({
      onSuccess: () => getListOfBooksFN(),
      onError: (err) => console.log(err),
      emailId: item.emailOfSeller,
    });
  };

  console.log("==============books list start===========");
  console.log(booksList);
  console.log("==============books list end===========");

  const onEditItem = (item) => {
    setModelVisible(true);
    setSelectedItem(item)
    console.log("========================= item", item);

  };

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={booksList}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <BookCard
            imageURI={item.cover}
            title={item.nameOfBook}
            authorName={item.nameOfAuthor}
            price={item.price}
            onDeleteItem={() => onDeleteItem(item)}
            onEditItem={() => onEditItem(item)}
          />
        )}
      />
    <AddButton onPress={() => {
            setModelVisible(true),
            setSelectedItem(null)
        }}/>
    <Modal visible={modelVisible} animationType="slide">
        <AddBookScreen 
        closeAddScreen={() => setModelVisible(false)}
        onCreateSuccess={() => getListOfBooksFN()}
        selectedItem={selectedItem}
        />
    </Modal>
    </SafeAreaView>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
