import React, {useState} from 'react';
import {
  StyleSheet,
  SafeAreaView,
  StatusBar,
  Platform,
  View,
  TouchableOpacity,
  Text,
  useWindowDimensions,
} from 'react-native';

export default function App() {

  const [message, setMessage] = useState('');

  const { width, height } = useWindowDimensions();

  const orientation =
    width > height
      ? 'Landscape'
      : 'Portrait';

  // Show everything in console
  console.log('Width:', width);
  console.log('Height:', height);
  console.log('Orientation:', orientation);

  return (
    <SafeAreaView style={styles.container}>

      <View
        style={{
          backgroundColor: 'dodgerblue',
          width: width * 0.9,
          height: height * 0.3,
          borderRadius: 10,
          justifyContent: 'center',
          alignItems: 'center',
        }}>
        <Text style={styles.message}>
        {message}
      </Text>
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={() => setMessage('Button Clicked!')}
      >
        <Text style={styles.buttonText}>
          Click Me
        </Text>
      </TouchableOpacity>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: '#fff',

    paddingTop:
      Platform.OS === 'android'
        ? StatusBar.currentHeight
        : 0,
  },

  button: {
    backgroundColor: 'red',
    marginTop: 20,
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 20,
    alignItems: 'center',
  },

  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },

  message: {
    color: 'white',
    fontSize: 35,
    fontWeight: 'bold',
  }
});