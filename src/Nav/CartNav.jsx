import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import Catalog from '../Screan/Catalog';

const CartNav = () => {
   const Stack = createNativeStackNavigator(); 


    return (
    <Stack.Navigator initialRouteName="MainCatalog">
    <Stack.Screen name="MainCatalog" component={Catalog} />
    </Stack.Navigator> 
    );
}

const styles = StyleSheet.create({})

export default CartNav;
