import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import Home from './src/Screan/Home';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Root from './src/Nav/Root';
import { Bottom } from './src/Nav/Bottom';
import Provider from './src/Context/Provider';
import { SafeAreaProvider } from 'react-native-safe-area-context';

export default function App() {
const Stack = createNativeStackNavigator();

  return (
        <SafeAreaProvider>
      <StatusBar style="dark" /> 
    <Provider>
    <NavigationContainer>
    <Bottom/>
    </NavigationContainer>        
    </Provider>
    </SafeAreaProvider>
  );
}

