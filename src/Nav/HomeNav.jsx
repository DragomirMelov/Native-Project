import { createStaticNavigation, useNavigation } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Home from '../Screan/Home';
import { Ionicons } from '@expo/vector-icons';
import Profile from '../Screan/Profile';
import PlaceDetailScreen from '../Screan/PlaceDetailScreen';
import EditPostScreen from '../Screan/EditPostScreen';

const HomeNav = () => {
    const Stack = createNativeStackNavigator();
      const navigation = useNavigation();

    return (
  <Stack.Navigator initialRouteName="Home" 
   screenOptions={({ navigation }) => ({
     headerShown: false, 
        headerRight: () => (
          <Pressable 
            onPress={() => navigation.navigate("CatalogTab")} 
            style={{ marginRight: 16 }}
          >
            <Ionicons name='cart' color="black" size={24} />
          </Pressable>
        )
      })}
    >
    <Stack.Screen name="Home" component={Home} />
               <Stack.Screen 
            name="PlaceDetail" 
            component={PlaceDetailScreen} 
            options={{ title: 'Details' }} 
            
        />
    <Stack.Screen name="Profile" component={Profile} />
                   <Stack.Screen 
            name="Edit" 
            component={EditPostScreen} 
              options={{ title: 'Edit' }} 
        />
    </Stack.Navigator> 
    );
}

const styles = StyleSheet.create({})

export default HomeNav;
