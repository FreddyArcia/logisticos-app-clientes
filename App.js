import * as React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useFonts } from 'expo-font';
import AppLoading from 'expo-app-loading';

export default function App() {
  const [loaded, error] = useFonts({
    Montserrat: require('./assets/fonts/Montserrat-Regular.otf'),
    MontserratBlack: require('./assets/fonts/Montserrat-Black.otf'),
  });
  
  console.log(loaded, error);
  if (!loaded) {
    return <AppLoading />;
  }

  return (
    <View style={styles.container}>
      <Text style={{ fontFamily: 'Montserrat', fontSize: 30 }}>Montserrat</Text>
      <Text style={{ fontSize: 30 }}>Montserrat</Text>
      <Text style={{ fontFamily: 'MontserratBlack', fontSize: 30 }}>Montserrat</Text>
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
