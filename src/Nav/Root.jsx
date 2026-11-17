import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Home from '../Screan/Home';

const Root = () => {
   const Stack = createNativeStackNavigator(); 


    return (
    <Stack.Navigator initialRouteName="Home">
    <Stack.Screen name="Home" component={Home} />
    </Stack.Navigator> 
    );
}

const styles = StyleSheet.create({})

export default Root;
