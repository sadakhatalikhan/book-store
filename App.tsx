import axios from 'axios';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Button } from 'react-native';

const endpoint = 'http://localhost:8080/books-store/api/v1/books';
const getListOfBooks = async () => {
  const response = await axios.get(endpoint);
  console.log(JSON.stringify(response.data.data));
}

export default function App() {
  return (
    <View style={styles.container}>
      <Text>Hello World</Text>
      <StatusBar style="auto" />
      <Button title="Get List of Books" onPress={getListOfBooks} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
