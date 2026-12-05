import { View, Text, TextInput, StyleSheet, Button } from 'react-native'
import React, { useState } from 'react'

export default function Register() {
    const [text, setText] = useState({
        name: "", // Changed "Name" to "name" (lowercase is standard)
        email: "",
        password: "",
        confirmPassword: ""
    })

    const onChangeText = (name, value) => {
        setText(state => ({
            ...state,
            [name]: value
        }))
    }

    const submitHandler = () => {
        console.log(text) // Now it will log a clean object!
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
                onPress={submitHandler}
                title="Submit"
            />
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