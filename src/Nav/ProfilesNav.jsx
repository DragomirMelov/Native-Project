import React from 'react';
import { StyleSheet, View } from 'react-native';
import Profile from '../Screan/Profile';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

const ProfilesNav = () => {
   const Stack = createNativeStackNavigator(); 


    return (
    <Stack.Navigator initialRouteName="Profile">
    <Stack.Screen name="Profile" component={Profile} />
    </Stack.Navigator> 
    );
}

const styles = StyleSheet.create({})

export default ProfilesNav;
