import React, { useContext, useState } from 'react';
import { 
    View, Text, TextInput, StyleSheet, TouchableOpacity, 
    KeyboardAvoidingView, Platform, ScrollView, Alert, ActivityIndicator 
} from 'react-native';
import { ValueContext } from '../../Context/Provider';

export default function Register({ navigation }) {
    const [text, setText] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: ""
    });
    const [isLoading, setIsLoading] = useState(false);
    const { AuthRegis } = useContext(ValueContext);

    const onChangeText = (name, value) => {
        setText(state => ({
            ...state,
            [name]: value
        }));
    };

    const SubmitHandler = async () => {
        // 1. Validation (Required for exam points)
        if (!text.name || !text.email || !text.password || !text.confirmPassword) {
            Alert.alert("Error", "Please fill in all fields.");
            return;
        }
        if (text.password !== text.confirmPassword) {
            Alert.alert("Error", "Passwords do not match.");
            return;
        }
        if (text.password.length < 6) {
            Alert.alert("Error", "Password must be at least 6 characters.");
            return;
        }

        // 2. Submit to Context/Supabase
        setIsLoading(true);
        try {
            await AuthRegis(text.email, text.password, text.name);
            // Navigation will happen automatically because of the Provider's auth state!
        } catch (error) {
            // Error is already alerted in Provider, but we catch it here to stop loading
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <KeyboardAvoidingView 
            style={styles.container} 
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                
                <View style={styles.headerContainer}>
                    <Text style={styles.title}>Create Account</Text>
                    <Text style={styles.subtitle}>Sign up to start tracking your places</Text>
                </View>

                <View style={styles.formContainer}>
                    <Text style={styles.label}>Full Name</Text>
                    <TextInput
                        style={styles.input}
                        onChangeText={(value) => onChangeText('name', value)}
                        placeholder="John Doe"
                        placeholderTextColor="#999"
                        value={text.name}
                    />

                    <Text style={styles.label}>Email Address</Text>
                    <TextInput
                        style={styles.input}
                        onChangeText={(value) => onChangeText('email', value)}
                        placeholder="john@example.com"
                        placeholderTextColor="#999"
                        value={text.email}
                        autoCapitalize="none"
                        keyboardType="email-address"
                    />

                    <Text style={styles.label}>Password</Text>
                    <TextInput
                        style={styles.input}
                        onChangeText={(value) => onChangeText('password', value)}
                        placeholder="Min. 6 characters"
                        placeholderTextColor="#999"
                        value={text.password}
                        secureTextEntry={true}
                    />

                    <Text style={styles.label}>Confirm Password</Text>
                    <TextInput
                        style={styles.input}
                        onChangeText={(value) => onChangeText('confirmPassword', value)}
                        placeholder="Repeat password"
                        placeholderTextColor="#999"
                        value={text.confirmPassword}
                        secureTextEntry={true}
                    />

                    <TouchableOpacity 
                        style={[styles.button, isLoading && styles.buttonDisabled]} 
                        onPress={SubmitHandler}
                        disabled={isLoading}
                    >
                        {isLoading ? (
                            <ActivityIndicator color="#fff" />
                        ) : (
                            <Text style={styles.buttonText}>Register</Text>
                        )}
                    </TouchableOpacity>

                    <View style={styles.footerContainer}>
                        <Text style={styles.footerText}>Already have an account? </Text>
                        <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                            <Text style={styles.linkText}>Log In</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#ffffff',
    },
    scrollContent: {
        flexGrow: 1,
        justifyContent: 'center',
        padding: 24,
    },
    headerContainer: {
        marginBottom: 30,
        alignItems: 'center',
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#1C1C1E',
        marginBottom: 8,
    },
    subtitle: {
        fontSize: 16,
        color: '#8E8E93',
    },
    formContainer: {
        width: '100%',
    },
    label: {
        fontSize: 14,
        fontWeight: '600',
        color: '#1C1C1E',
        marginBottom: 8,
        marginLeft: 4,
    },
    input: {
        backgroundColor: '#F5F5F7',
        borderWidth: 1,
        borderColor: '#E5E5EA',
        borderRadius: 12,
        paddingHorizontal: 16,
        paddingVertical: 14,
        fontSize: 16,
        color: '#1C1C1E',
        marginBottom: 16,
    },
    button: {
        backgroundColor: '#007AFF', // iOS Blue
        borderRadius: 12,
        paddingVertical: 16,
        alignItems: 'center',
        marginTop: 10,
        shadowColor: '#007AFF',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 5,
    },
    buttonDisabled: {
        backgroundColor: '#A0C4FF',
    },
    buttonText: {
        color: '#ffffff',
        fontSize: 16,
        fontWeight: 'bold',
    },
    footerContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginTop: 24,
    },
    footerText: {
        fontSize: 15,
        color: '#8E8E93',
    },
    linkText: {
        fontSize: 15,
        fontWeight: 'bold',
        color: '#007AFF',
    }
});