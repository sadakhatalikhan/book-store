import axios from "axios";
import {Alert} from "react-native"
import { useState } from "react";


  const endpoint = "http://localhost:8080/books-store/api/v1/books";

  type Callback<T> = (data: T) => void;

  export const getListOfBooks = async ({onSuccess, onError}: {onSuccess?: Callback<any>; onError?: Callback<any>;}) => {
    try {
      const response = await axios.get(endpoint);
      onSuccess && onSuccess(response.data.data);
    } catch (error) {
      onError && onError(error);  
      console.error("Error fetching list of books:", error);
    }
  };

  const emailId = "poppy.thomas@gmail.com";
  export const getBookById = async ({onSuccess, onError}: {onSuccess?: Callback<any>; onError?: Callback<any>}) => {
    try {
      const response = await axios.get(`${endpoint}/${emailId}`);
      onSuccess && onSuccess(response.data.data)
    } catch (error) {
       onError && onError(error);
       console.error("Error fetching book by ID:", error);
    }
  };

  export const deleteByEmailId = async ({onSuccess, onError, emailId}: {onSuccess?: Callback<any>; onError?: Callback<any>; emailId?: Callback<any>}) => {
    try {
        console.log("delete emailId in http.ts file ", emailId)
      const response = await axios.delete(`${endpoint}/${emailId}`);
      onSuccess && onSuccess(response.data.data)
      Alert.alert("Book deleted successfully");
    } catch (error) {
        onError && onError(error);
      console.error("Error deleting book:", error);
    }
  };

 const requestBody = {
    nameOfAuthor: "Marta Branco",
    nameOfBook: "Marta Branco Books",
    cover: "https://images.pexels.com/photos/31881619/pexels-photo-31881619.jpeg",
    emailOfSeller: "marta.branco@gmail.com",
  };

  export const addBooks = async ({body, onSuccess, onError}) => {
    try {
      const response = await axios.post(`${endpoint}`, body);
      Alert.alert("Book added successfully");
      onSuccess && onSuccess(response.data.data);
    } catch (error) {
        onError && onError(error);
      console.error("Error adding book:", error);
    }
  };

  export const updateBookByEmailId = async ({emailId, body, onSuccess, onError}) => {
    try {
      const response = await axios.put(`${endpoint}/${emailId}`, body);
      Alert.alert("Book updated successfully");
      onSuccess && onSuccess(response.data.data);  
    } catch (error) {
        onError && onError(error);
      console.error("Error updating book:", error);
    }
  };