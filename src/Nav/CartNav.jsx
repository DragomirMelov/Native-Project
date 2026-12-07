import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import Catalog from '../Screan/Catalog';
import CreatePost from '../Screan/CreatePost';

const CartNav = () => {
   const Stack = createNativeStackNavigator(); 


    return (
    <Stack.Navigator initialRouteName="MainCatalog">
    <Stack.Screen name="MainCatalog" component={CreatePost} />
    </Stack.Navigator> 
    );
}

const styles = StyleSheet.create({})

export default CartNav;
