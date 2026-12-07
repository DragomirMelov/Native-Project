
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function ErrorBox({ message, onRetry }) {
    // If there is no message, don't render anything
    if (!message) return null;

    // Safely extract the message if Supabase sends an object
    const errorText = typeof message === 'string' 
        ? message 
        : message.message || "A bad request was sent to the server (400).";

    return (
        <View style={styles.container}>
            <View style={styles.iconContainer}>
                <Ionicons name="warning" size={24} color="#c0392b" />
            </View>
            <View style={styles.textContainer}>
                <Text style={styles.title}>Request Failed</Text>
                <Text style={styles.message}>{errorText}</Text>
            </View>
            {onRetry && (
                <TouchableOpacity style={styles.retryButton} onPress={onRetry}>
                    <Text style={styles.retryText}>Retry</Text>
                </TouchableOpacity>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fdecea', // Light red background
        borderLeftWidth: 4,
        borderLeftColor: '#c0392b',
        padding: 12,
        borderRadius: 8,
        marginVertical: 10,
        marginHorizontal: 15,
    },
    iconContainer: {
        marginRight: 10,
    },
    textContainer: {
        flex: 1,
    },
    title: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#c0392b',
        marginBottom: 2,
    },
    message: {
        fontSize: 13,
        color: '#922b21',
        lineHeight: 18,
    },
    retryButton: {
        backgroundColor: '#c0392b',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 6,
        marginLeft: 10,
    },
    retryText: {
        color: '#fff',
        fontSize: 12,
        fontWeight: 'bold',
    }
});