import React, { useState, useEffect } from 'react';
import { 
    View, Text, TextInput, StyleSheet, TouchableOpacity, 
    KeyboardAvoidingView, Platform, ScrollView, Alert, 
    Image, ActivityIndicator 
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { Picker } from '@react-native-picker/picker';
import Slider from '@react-native-community/slider';
// ✅ DateTimePicker import removed
import { api, placesApi } from '../api'; 

export default function EditPostScreen({ route, navigation }) {
    const { placeId } = route.params; 

    const [form, setForm] = useState({
        title: "",
        location: "",
        category: "Landmark",
        date: "", // Will just hold the original string from the DB
        rating: 3,
        description: "",
        image_url: ""
    });

    const [localImageUri, setLocalImageUri] = useState(null);
    const [isFetching, setIsFetching] = useState(true);
    const [isSubmitting, setIsSubmitting] = useState(false);
    // ✅ showDatePicker state removed

    useEffect(() => {
        const loadData = async () => {
            try {
                const data = await placesApi.getById(placeId); 
                if (data) {
                    setForm({
                        title: data.title || "",
                        location: data.location || "",
                        category: data.category || "Landmark",
                        date: data.date || "", // ✅ Just save the raw string, no parsing!
                        rating: data.rating || 3,
                        description: data.description || "",
                        image_url: data.image_url || ""
                    });
                }
            } catch (error) {
                Alert.alert("Error", "Could not load the post data.");
                navigation.goBack();
            } finally {
                setIsFetching(false);
            }
        };

        loadData();
    }, [placeId]);

    const handleChange = (name, value) => {
        setForm(prev => ({ ...prev, [name]: value }));
    };

    const pickImage = async () => {
        const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (permissionResult.granted === false) {
            Alert.alert("Permission Required", "You need to allow access to your photos.");
            return;
        }

        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            allowsEditing: true,
            aspect: [4, 3],
            quality: 0.5,
        });

        if (!result.canceled) {
            setLocalImageUri(result.assets[0].uri);
            handleChange('image_url', ''); 
        }
    };

    const handleSubmit = async () => {
        if (form.title.trim().length < 3) {
            Alert.alert("Validation Error", "Title must be at least 3 characters long.");
            return;
        }
        if (!form.location.trim()) {
            Alert.alert("Validation Error", "Location is required.");
            return;
        }
        if (!localImageUri && !form.image_url.trim()) {
            Alert.alert("Validation Error", "Please pick an image or paste a URL.");
            return;
        }

        setIsSubmitting(true);

        try {
            let finalImageUrl = form.image_url;

            if (localImageUri) {
                const fileName = `place_${Date.now()}.jpg`;
                const response = await fetch(localImageUri);
                const blob = await response.blob();
                
                await api.post(`/storage/v1/object/places/${fileName}`, blob, {
                    headers: { 'Content-Type': 'image/jpeg' }
                });

                finalImageUrl = `${api.defaults.baseURL}/storage/v1/object/public/places/${fileName}`;
            }

            // ✅ No more Date formatting! Just send the string back.
            const payload = {
                ...form,
                image_url: finalImageUrl,
                // date: form.date is already in the payload via ...form
                rating: Math.round(form.rating)
            };

            await placesApi.update(placeId, payload);
            
            Alert.alert("Success", "Post updated successfully!");
            navigation.goBack(); 

        } catch (error) {
            console.error(error);
            Alert.alert("Error", "Failed to update the post.");
        } finally {
            setIsSubmitting(false);
        }
    };

    if (isFetching) {
        return (
            <View style={styles.center}>
                <ActivityIndicator size="large" color="#007AFF" />
                <Text style={{ marginTop: 10, color: '#666' }}>Loading post data...</Text>
            </View>
        );
    }

    return (
        <KeyboardAvoidingView 
            style={styles.container} 
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                
                <Text style={styles.headerTitle}>Edit Post</Text>

                <Text style={styles.label}>Image</Text>
                
                <TouchableOpacity style={styles.imagePickerBtn} onPress={pickImage}>
                    <Text style={styles.imagePickerBtnText}>📸 Pick New Image</Text>
                </TouchableOpacity>

                <Text style={styles.orText}>— OR paste a URL below —</Text>

                <TextInput
                    style={styles.input}
                    placeholder="https://example.com/image.jpg"
                    value={form.image_url}
                    onChangeText={(val) => {
                        handleChange('image_url', val);
                        if (val.length > 0) setLocalImageUri(null); 
                    }}
                    keyboardType="url"
                    autoCapitalize="none"
                />

                {(localImageUri || form.image_url.startsWith('http')) && (
                    <Image 
                        source={{ uri: localImageUri || form.image_url }} 
                        style={styles.imagePreview} 
                        resizeMode="cover"
                    />
                )}

                <Text style={styles.label}>Title *</Text>
                <TextInput
                    style={styles.input}
                    placeholder="e.g. Eiffel Tower"
                    value={form.title}
                    onChangeText={(val) => handleChange('title', val)}
                />

                <Text style={styles.label}>Location *</Text>
                <TextInput
                    style={styles.input}
                    placeholder="e.g. Paris, France"
                    value={form.location}
                    onChangeText={(val) => handleChange('location', val)}
                />

                <Text style={styles.label}>Category</Text>
                <View style={styles.pickerContainer}>
                    <Picker
                        selectedValue={form.category}
                        onValueChange={(val) => handleChange('category', val)}
                    >
                        <Picker.Item label="Landmark" value="Landmark" />
                        <Picker.Item label="Restaurant" value="Restaurant" />
                        <Picker.Item label="Museum" value="Museum" />
                        <Picker.Item label="Park" value="Park" />
                        <Picker.Item label="Other" value="Other" />
                    </Picker>
                </View>

                {/* ✅ Date Visited section removed entirely */}

                <Text style={styles.label}>Rating: {Math.round(form.rating)} ⭐</Text>
                <Slider
                    style={styles.slider}
                    minimumValue={1}
                    maximumValue={5}
                    step={1}
                    value={form.rating}
                    onValueChange={(val) => handleChange('rating', val)}
                    minimumTrackTintColor="#007AFF"
                    maximumTrackTintColor="#E5E5EA"
                    thumbTintColor="#007AFF"
                />

                <Text style={styles.label}>Description</Text>
                <TextInput
                    style={[styles.input, styles.textArea]}
                    placeholder="Write a little about your experience..."
                    multiline={true}
                    numberOfLines={4}
                    textAlignVertical="top"
                    value={form.description}
                    onChangeText={(val) => handleChange('description', val)}
                />

                <TouchableOpacity 
                    style={[styles.submitBtn, isSubmitting && { opacity: 0.7 }]} 
                    onPress={handleSubmit}
                    disabled={isSubmitting}
                >
                    {isSubmitting ? (
                        <ActivityIndicator color="#fff" />
                    ) : (
                        <Text style={styles.submitBtnText}>Save Changes</Text>
                    )}
                </TouchableOpacity>

            </ScrollView>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#ffffff' },
    center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    scrollContent: { padding: 20, paddingBottom: 50 },
    headerTitle: { fontSize: 24, fontWeight: 'bold', color: '#1C1C1E', marginBottom: 20, textAlign: 'center' },
    
    label: { fontSize: 14, fontWeight: '600', color: '#1C1C1E', marginBottom: 8, marginLeft: 4 },
    input: { backgroundColor: '#F5F5F7', borderWidth: 1, borderColor: '#E5E5EA', borderRadius: 12, paddingHorizontal: 16, paddingVertical: 14, fontSize: 16, color: '#1C1C1E', marginBottom: 16 },
    textArea: { height: 100, paddingTop: 14 },
    
    imagePickerBtn: { backgroundColor: '#E1F5FE', padding: 16, borderRadius: 12, alignItems: 'center', borderWidth: 1, borderColor: '#B3E5FC', borderStyle: 'dashed', marginBottom: 10 },
    imagePickerBtnText: { color: '#0288D1', fontWeight: 'bold', fontSize: 16 },
    orText: { textAlign: 'center', color: '#8E8E93', marginVertical: 10, fontSize: 12, fontStyle: 'italic' },
    imagePreview: { width: '100%', height: 200, borderRadius: 12, marginBottom: 16, backgroundColor: '#E5E5EA' },

    pickerContainer: { backgroundColor: '#F5F5F7', borderWidth: 1, borderColor: '#E5E5EA', borderRadius: 12, marginBottom: 16, overflow: 'hidden' },
    slider: { width: '100%', height: 40, marginBottom: 16 },

    submitBtn: { backgroundColor: '#34C759', borderRadius: 12, paddingVertical: 16, alignItems: 'center', marginTop: 20, shadowColor: '#34C759', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8, elevation: 5 },
    submitBtnText: { color: '#ffffff', fontSize: 16, fontWeight: 'bold' }
});