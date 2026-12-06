import { View, Text, TextInput, StyleSheet, Button, TouchableOpacity } from 'react-native'
import React, { useContext, useState } from 'react'
import { ValueContext } from '../../Context/Provider'
import { Link } from '@react-navigation/native'

export default function Register({ navigation }) {
    const [text, setText] = useState({
        name: "", // Changed "Name" to "name" (lowercase is standard)
        email: "",
        password: "",
        confirmPassword: ""
    })
   const {AuthRegis} = useContext(ValueContext)
    const onChangeText = (name, value) => {
        setText(state => ({
            ...state,
            [name]: value
        }))
    }
    const SubmitHandler = () => {
        AuthRegis(text.email,text.password,text.name);
    }


    return (
        <View style={styles.container}>
            <Text>Register</Text>  
            
            <TextInput
                style={styles.input}
                // ✅ FIXED: Pass 'value' (the typed text) instead of 'text'
                onChangeText={(value) => onChangeText('name', value)}
                placeholder="Name"
                value={text.name} // ✅ Added: Bind input to state
            />

            <TextInput
                style={styles.input}
                onChangeText={(value) => onChangeText('email', value)}
                placeholder="Email"
                value={text.email}
                autoCapitalize="none"
                keyboardType="email-address" // Good for emails
            />

            <TextInput
                style={styles.input}
                onChangeText={(value) => onChangeText('password', value)}
                placeholder="Password"
                value={text.password}
                secureTextEntry={true} // ✅ FIXED: Hide password instead of keyboardType="numeric"
            />

            <TextInput
                style={styles.input}
                onChangeText={(value) => onChangeText('confirmPassword', value)}
                placeholder="Confirm Password"
                value={text.confirmPassword}
                secureTextEntry={true} // ✅ FIXED
            />

            <Button
                onPress={SubmitHandler}
                title="Submit"
            />
                    <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                <Text style={{ color: 'blue', textAlign: 'center', marginTop: 20 }}>
                    Already have an account? Go to Login
                </Text>
            </TouchableOpacity>
        </View>
    )
}
const styles = StyleSheet.create({
  input: {
    height: 40,
    margin: 12,
    borderWidth: 1,
    padding: 10,
  },    container: { padding: 20, marginTop: 50 },
    input: { 
        borderWidth: 1, 
        borderColor: '#ccc', 
        padding: 10, 
        marginBottom: 10, 
        borderRadius: 5 
    }
});