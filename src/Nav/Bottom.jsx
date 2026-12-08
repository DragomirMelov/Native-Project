import React from 'react'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Home from '../Screan/Home';
import About from '../Screan/About';
import Catalog from '../Screan/Catalog';
import HomeNav from './HomeNav';
import CartNav from './CartNav';
import ProfilesNav from './ProfilesNav';
import { Ionicons } from '@expo/vector-icons';

export const Bottom = () => {

    const Tab = createBottomTabNavigator();


  return (
    <Tab.Navigator>
      <Tab.Screen name="Discover" component={HomeNav} 
       screenOptions={{ headerShown: false }}
      options={{
        tabBarIcon: ({color,size}) => <Ionicons name='home' color={color} size={size}/>
    }} />
      <Tab.Screen name="ProfileTab" component={ProfilesNav} 
      options={{
           headerShown: false,
        tabBarIcon: ({color,size}) => <Ionicons name='person' color={color} size={size}/>
    }} />
      <Tab.Screen name="MakePost" component={CartNav}  
      options={{
           headerShown: false,
        tabBarIcon: ({color,size}) => <Ionicons name="add-circle-outline" color={color} size={size} />
    }} />
    </Tab.Navigator>


  )
}
