import { StyleSheet, Text, TextInput, View } from 'react-native'
import React from 'react'
import {s, vs} from 'react-native-size-matters'

const AddInputText = ({placeholder, value, onChangeText, keyboardType}) => {
  return (
    <View style={styles.container}>
        <TextInput style={styles.inputField}
            placeholder={placeholder}
            onChangeText={onChangeText}
            keyboardType={keyboardType}
            value={value}
            contextMenuHidden={false}
            editable={true}
        />
    </View>
  )
}

export default AddInputText

const styles = StyleSheet.create({
    container: {
        justifyContent: "center",
        alignItems: "center"
    },
    inputField: {
        height: vs(30),
        width: s(300),
        backgroundColor: "#E9ECF0",
        borderRadius: 10,
        justifyContent: "center",
        alignItems: "center",
        paddingHorizontal: 8,
        marginBottom: 20
    }
})