import { View, Text } from 'react-native'
import React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Register from '../Screan/AuthScrean/Register';
import Login from '../Screan/AuthScrean/Login';

export default function Auth() {
       const Stack = createNativeStackNavigator(); 


  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name='Register' component={Register}/>
    <Stack.Screen name='Login' component={Login}/>
    </Stack.Navigator> 
  )
}