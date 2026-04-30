import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import {s, vs} from 'react-native-size-matters'
import AntDesign from '@expo/vector-icons/AntDesign';

const AddButton = ({onPress}) => {
  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
        <AntDesign name="plus" size={30} color="white" />
    </TouchableOpacity>
  )
}

export default AddButton

const styles = StyleSheet.create({
    container: {
        height: vs(40),
        width: s(45),
        backgroundColor: '#0E79EB',
        borderRadius: 25,
        alignItems: "center",
        alignSelf: "center",
        justifyContent: "center",
        marginBottom: 40
    }
})