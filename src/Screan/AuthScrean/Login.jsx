import { View, Text, TextInput, StyleSheet, Button, TouchableOpacity } from 'react-native'
import React, { useContext, useState } from 'react'
import { ValueContext } from '../../Context/Provider'

export default function Login({ navigation }) {
    // 1. Dynamic state object with just email and password
    const [text, setText] = useState({
        email: "",
        password: ""
    })

    // 2. Same dynamic onChange handler
    const onChangeText = (name, value) => {
        setText(state => ({
            ...state,
            [name]: value
        }))
    }
   const {Login} = useContext(ValueContext)
    // 3. Submit handler
    const submitHandler = () => {
        Login(text.email,text.password)
    }

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Login</Text>  
            
            <TextInput
                style={styles.input}
                onChangeText={(value) => onChangeText('email', value)}
                placeholder="email"
                value={text.email}
                autoCapitalize="none"
                keyboardType="email-address"
            />

            <TextInput
                style={styles.input}
                onChangeText={(value) => onChangeText('password', value)}
                placeholder="password"
                value={text.password}
                secureTextEntry={true} 
            />

            <Button
                onPress={submitHandler}
                title="Submit"
            />
            <TouchableOpacity onPress={() => navigation.navigate('Register')}>
                <Text style={{ color: 'blue', textAlign: 'center', marginTop: 20 }}>
                    Already have an account? Go to Register
                </Text>
            </TouchableOpacity>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        justifyContent: 'center', // Centers the form on the screen
        backgroundColor: '#fff'
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 20,
        textAlign: 'center'
    },
    input: {
        borderWidth: 1,
        borderColor: '#ccc',
        padding: 10,
        marginBottom: 15,
        borderRadius: 5
    }
})