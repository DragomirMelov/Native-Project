import React, { useState, useCallback,useContext } from 'react';
import { 
    View, Text, StyleSheet, Image, ScrollView, 
    ActivityIndicator, TouchableOpacity, Alert 
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { placesApi } from '../api';
import { ValueContext } from '../Context/Provider'; // ✅ Import Context

export default function PlaceDetailScreen({ route, navigation }) {
    // ✅ 1. Receive the data passed via route parameters (Master-Detail)
    const { placeId } = route.params; 
    
    const [place, setPlace] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
        const { userData } = useContext(ValueContext);


    // Fetch the single place data
    const fetchPlace = async () => {
        try {
            setLoading(true);
            const data = await placesApi.getById(placeId);
            setPlace(data);
            console.log(data)
            setError(null);
        } catch (err) {
            setError(err.message || "Failed to load details.");
        } finally {
            setLoading(false);
        }
    };

    // useFocusEffect ensures that if the user edits the place and comes back, 
    // the details screen updates with the new data.
    useFocusEffect(
        useCallback(() => {
            fetchPlace();
        }, [placeId])
    );

    // Handle Delete (DELETE operation)
    const handleDelete = () => {
        Alert.alert(
            "Delete Place",
            "Are you sure you want to delete this place? This cannot be undone.",
            [
                { text: "Cancel", style: "cancel" },
                { 
                    text: "Delete", 
                    style: "destructive",
                    onPress: async () => {
                        try {
                            await placesApi.remove(placeId);
                            // Go back to the Home screen after deletion
                            navigation.goBack(); 
                        } catch (err) {
                            Alert.alert("Error", "Could not delete the place.");
                        }
                    } 
                }
            ]
        );
    };

    if (loading) {
        return (
            <View style={styles.center}>
                <ActivityIndicator size="large" color="#2d6cdf" />
            </View>
        );
    }

    if (error || !place) {
        return (
            <View style={styles.center}>
                <Text style={styles.errorText}>⚠️ {error || "Place not found"}</Text>
            </View>
        );
    }

        const isOwner = userData?.id === place.user_id;
        console.log("Current User ID:", userData?.id);
        console.log("Post Owner ID:", place.user_id);
    return (
        <ScrollView style={styles.container}>
            {/* Image Header */}
            <Image 
                source={{ uri: place.image_url || 'https://via.placeholder.com/400x300?text=No+Image' }} 
                style={styles.image} 
            />

            <View style={styles.content}>
                <View style={styles.titleRow}>
                    <Text style={styles.title}>{place.title}</Text>
                    <Text style={styles.rating}>⭐ {place.rating}/5</Text>
                </View>

                <Text style={styles.location}>📍 {place.location}</Text>
                
                <View style={styles.tagContainer}>
                    <Text style={styles.tag}>Category: {place.category}</Text>
                    <Text style={styles.date}>Visited: {place.date}</Text>
                </View>

                <View style={styles.divider} />

                <Text style={styles.sectionTitle}>Description</Text>
                <Text style={styles.description}>{place.description || "No description provided."}</Text>
                {/* Action Buttons (PUT and DELETE) */}

            {/* ✅ 2. Wrap the View in the isOwner condition! */}
                {isOwner && (

                <View style={styles.actions}>
                    <TouchableOpacity 
                        style={[styles.button, styles.editButton]}
                        // ✅ Navigate to Edit screen, passing the place ID
                        onPress={() => navigation.navigate('Edit', { placeId: place.id })}
                    >
                        <Text style={styles.buttonText}>Edit</Text>
                    </TouchableOpacity>

                    <TouchableOpacity 
                        style={[styles.button, styles.deleteButton]}
                        onPress={handleDelete}
                    >
                        <Text style={styles.buttonText}>Delete</Text>
                    </TouchableOpacity>
                </View>
                )}
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#fff' },
    center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    image: { width: '100%', height: 300 },
    content: { padding: 20 },
    titleRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    title: { fontSize: 26, fontWeight: 'bold', flex: 1, marginRight: 10 },
    rating: { fontSize: 18, fontWeight: 'bold', color: '#e67e22' },
    location: { fontSize: 16, color: '#7f8c8d', marginTop: 5, marginBottom: 15 },
    tagContainer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 },
    tag: { backgroundColor: '#e1f5fe', color: '#0288d1', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20, fontWeight: 'bold' },
    date: { color: '#95a5a6', fontStyle: 'italic' },
    divider: { height: 1, backgroundColor: '#ecf0f1', marginVertical: 15 },
    sectionTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 10 },
    description: { fontSize: 16, lineHeight: 24, color: '#34495e' },
    actions: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 30, marginBottom: 20 },
    button: { flex: 1, padding: 15, borderRadius: 10, alignItems: 'center' },
    editButton: { backgroundColor: '#2d6cdf', marginRight: 10 },
    deleteButton: { backgroundColor: '#e74c3c', marginLeft: 10 },
    buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
    errorText: { color: '#c0392b', fontSize: 16 }
});