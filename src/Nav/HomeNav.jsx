import { createStaticNavigation } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Home from '../Screan/Home';
import { Ionicons } from '@expo/vector-icons';

const HomeNav = () => {
    const Stack = createNativeStackNavigator();

    return (
  <Stack.Navigator initialRouteName="Home" 
  screenOptions={{
    headerRight: ()=> (<Pressable onPress={() => alert("Cart")}><Ionicons name='cart' color="black" size={24}/></Pressable>)
    }}>
    <Stack.Screen name="Home" component={Home} />
    </Stack.Navigator> 
    );
}

const styles = StyleSheet.create({})

export default HomeNav;
