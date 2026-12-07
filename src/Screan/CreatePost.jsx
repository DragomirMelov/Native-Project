import React, { useState } from 'react';
import { 
    View, Text, TextInput, StyleSheet, TouchableOpacity, 
    KeyboardAvoidingView, Platform, ScrollView, Alert, 
    Image, ActivityIndicator 
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { Picker } from '@react-native-picker/picker';
import Slider from '@react-native-community/slider';
import DateTimePicker from '@react-native-community/datetimepicker';
import { api } from '../api'; // Your axios instance
import { placesApi } from '../api'; // To call the create function

export default function CreatePost({ navigation }) {
    // 1. Form State
    const [form, setForm] = useState({
        title: "",
        location: "",
        category: "Landmark",
        date: new Date(),
        rating: 3,
        description: "",
        image_url: null
    });

    const [isLoading, setIsLoading] = useState(false);
    const [showDatePicker, setShowDatePicker] = useState(false);

    // Update generic text fields
    const handleChange = (name, value) => {
        setForm(prev => ({ ...prev, [name]: value }));
    };

    // 2. Image Picker Logic (Native Feature)
    const pickImage = async () => {
        // Request permission
        const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (permissionResult.granted === false) {
            Alert.alert("Permission Required", "You need to allow access to your photos to upload an image.");
            return;
        }

        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            allowsEditing: true,
            aspect: [4, 3],
            quality: 0.5, // Compress to save bandwidth
        });

        if (!result.canceled) {
            setForm(prev => ({ ...prev, image_url: result.assets[0].uri }));
        }
    };

    // 3. Submit & Validation Logic
    const handleSubmit = async () => {
        // Validation rules (Exam Requirement)
        if (form.title.trim().length < 3) {
            Alert.alert("Validation Error", "Title must be at least 3 characters long.");
            return;
        }
        if (!form.location.trim()) {
            Alert.alert("Validation Error", "Location is required.");
            return;
        }
        if (!form.image_url) {
            Alert.alert("Validation Error", "Please select an image for your post.");
            return;
        }

        setIsLoading(true);

        try {
            // Upload Image to Supabase Storage (Simplified)
            let finalImageUrl = form.image_url;
            
            // If it's a local file URI, upload it
            if (form.image_url.startsWith('file://')) {
                const fileName = `place_${Date.now()}.jpg`;
                
                // Convert local URI to Blob (Standard React Native way to upload)
                const response = await fetch(form.image_url);
                const blob = await response.blob();
                
                // Upload to your storage bucket named "places"
                const uploadResult = await api.post(`/storage/v1/object/places/${fileName}`, blob, {
                    headers: { 'Content-Type': 'image/jpeg' }
                });

                // Get the public URL
                finalImageUrl = `${api.defaults.baseURL}/storage/v1/object/public/places/${fileName}`;
            }

            // Create the database record
            const payload = {
                ...form,
                image_url: finalImageUrl,
                date: form.date.toISOString().split('T')[0], // Format as YYYY-MM-DD
                rating: Math.round(form.rating), // Ensure integer for int2
                user_id: userData.id // ✅ 2. Attach the user's ID to the post!

            };

            await placesApi.create(payload);
            
            Alert.alert("Success", "Post created successfully!");
            navigation.goBack(); // Go back to the home/catalog screen

        } catch (error) {
            console.error(error);
            Alert.alert("Error", "Failed to create the post. Please try again.");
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
                
                <Text style={styles.headerTitle}>Create a New Post</Text>

                {/* IMAGE PICKER */}
                <TouchableOpacity style={styles.imagePicker} onPress={pickImage}>
                    {form.image_url ? (
                        <Image source={{ uri: form.image_url }} style={styles.imagePreview} />
                    ) : (
                        <View style={styles.imagePlaceholder}>
                            <Text style={styles.imagePlaceholderText}>📸 Tap to add a photo</Text>
                        </View>
                    )}
                </TouchableOpacity>

                {/* TITLE */}
                <Text style={styles.label}>Title *</Text>
                <TextInput
                    style={styles.input}
                    placeholder="e.g. Eiffel Tower"
                    value={form.title}
                    onChangeText={(val) => handleChange('title', val)}
                />

                {/* LOCATION */}
                <Text style={styles.label}>Location *</Text>
                <TextInput
                    style={styles.input}
                    placeholder="e.g. Paris, France"
                    value={form.location}
                    onChangeText={(val) => handleChange('location', val)}
                />

                {/* CATEGORY (Input Type #1: Picker) */}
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

                {/* DATE (Input Type #2: DatePicker) */}
                <Text style={styles.label}>Date Visited</Text>
                <TouchableOpacity style={styles.input} onPress={() => setShowDatePicker(true)}>
                    <Text style={{ color: '#1C1C1E' }}>{form.date.toLocaleDateString()}</Text>
                </TouchableOpacity>
                {showDatePicker && (
                    <DateTimePicker
                        value={form.date}
                        mode="date"
                        display="default"
                        onChange={(event, selectedDate) => {
                            setShowDatePicker(Platform.OS === 'ios'); // Keep open on iOS
                            if (selectedDate) handleChange('date', selectedDate);
                        }}
                    />
                )}

                {/* RATING (Input Type #3: Slider) */}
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

                {/* DESCRIPTION */}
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

                {/* SUBMIT BUTTON */}
                <TouchableOpacity 
                    style={[styles.submitBtn, isLoading && { opacity: 0.7 }]} 
                    onPress={handleSubmit}
                    disabled={isLoading}
                >
                    {isLoading ? (
                        <ActivityIndicator color="#fff" />
                    ) : (
                        <Text style={styles.submitBtnText}>Publish Post</Text>
                    )}
                </TouchableOpacity>

            </ScrollView>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#ffffff' },
    scrollContent: { padding: 20, paddingBottom: 50 },
    headerTitle: { fontSize: 24, fontWeight: 'bold', color: '#1C1C1E', marginBottom: 20, textAlign: 'center' },
    
    // Image Picker
    imagePicker: { width: '100%', height: 200, borderRadius: 12, backgroundColor: '#F5F5F7', marginBottom: 20, overflow: 'hidden', borderWidth: 1, borderColor: '#E5E5EA', borderStyle: 'dashed' },
    imagePreview: { width: '100%', height: '100%' },
    imagePlaceholder: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    imagePlaceholderText: { color: '#8E8E93', fontSize: 16, fontWeight: '500' },

    // Inputs
    label: { fontSize: 14, fontWeight: '600', color: '#1C1C1E', marginBottom: 8, marginLeft: 4 },
    input: { backgroundColor: '#F5F5F7', borderWidth: 1, borderColor: '#E5E5EA', borderRadius: 12, paddingHorizontal: 16, paddingVertical: 14, fontSize: 16, color: '#1C1C1E', marginBottom: 16 },
    textArea: { height: 100, paddingTop: 14 },
    
    // Picker (Specific styling for Android/iOS compatibility)
    pickerContainer: { backgroundColor: '#F5F5F7', borderWidth: 1, borderColor: '#E5E5EA', borderRadius: 12, marginBottom: 16, overflow: 'hidden' },
    slider: { width: '100%', height: 40, marginBottom: 16 },

    // Button
    submitBtn: { backgroundColor: '#007AFF', borderRadius: 12, paddingVertical: 16, alignItems: 'center', marginTop: 20, shadowColor: '#007AFF', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8, elevation: 5 },
    submitBtnText: { color: '#ffffff', fontSize: 16, fontWeight: 'bold' }
});