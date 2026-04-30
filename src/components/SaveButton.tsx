import { StyleSheet, Text, TouchableOpacity } from 'react-native'
import React from 'react'
import { scale, verticalScale } from 'react-native-size-matters'

const SaveButton = ({onPress}) => {
  return (
    <TouchableOpacity style={styles.container}>
      <Text style={styles.text} onPress={onPress}>Save</Text>
    </TouchableOpacity>
  )
}

export default SaveButton

const styles = StyleSheet.create({
    container: {
        backgroundColor: "#3282ED",
        height: verticalScale(30),
        width: scale(250),
        justifyContent: "center",
        alignItems: "center",
        borderRadius: 10
    },
    text: {
        color: "#fff",
        fontSize: 15,
        fontWeight: "bold"
    }
})