import React, {  useContext, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Profile from '../Screan/Profile';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Register from '../Screan/AuthScrean/Register';
import Login from '../Screan/AuthScrean/Login';
import Auth from './Auth';
import Provider from '../Context/Provider';
import { ValueContext } from '../Context/Provider'; 

const ProfilesNav = () => {

   const Stack = createNativeStackNavigator(); 
   const {auth} = useContext(ValueContext)


    return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
        {auth ? (
            <Stack.Screen name="Profile" component={Profile} />
        ) : (
            <Stack.Screen name='Auth' component={Auth}/>
        )}
    </Stack.Navigator> 
    );
}

const styles = StyleSheet.create({})

export default ProfilesNav;
