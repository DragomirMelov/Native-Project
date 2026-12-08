import React, { useState, useContext } from 'react'; // ✅ Added useContext
import { 
    View, Text, TextInput, StyleSheet, TouchableOpacity, 
    KeyboardAvoidingView, Platform, ScrollView, Alert, 
    Image, ActivityIndicator 
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { Picker } from '@react-native-picker/picker';
import Slider from '@react-native-community/slider';
import DateTimePicker from '@react-native-community/datetimepicker';

// ✅ Import the ValueContext to get the user's ID
import { ValueContext } from '../Context/Provider'; 
// ✅ Import api, storage, and placesApi
import { api, storage, placesApi } from '../api'; 
import { Ionicons } from '@expo/vector-icons';

export default function CreatePost({ navigation }) {
    // ✅ Get userData from Context
    const { userData,auth } = useContext(ValueContext);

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
    const [errorMsg, setErrorMsg] = useState(null);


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
            setForm(prev => ({ ...prev, image_url: result.assets[0].uri }));
        }
    };

    const handleSubmit = async () => {
        if (form.title.trim().length < 3) {
            Alert.alert("Validation Error", "Title must be at least 3 characters.");
            return;
        }
        if (!form.location.trim()) {
            Alert.alert("Validation Error", "Location is required.");
            return;
        }
        if (!form.image_url) {
            Alert.alert("Validation Error", "Please select an image.");
            return;
        }

        setIsLoading(true);

        try {
            let finalImageUrl = form.image_url;
            
            // Upload Image to Supabase Storage
            if (form.image_url.startsWith('file://')) {
                const fileName = `place_${Date.now()}.jpg`;
                
                // ✅ FIX: Use FormData instead of fetch().blob()
                const formData = new FormData();
                formData.append('file', {
                    uri: form.image_url,
                    name: fileName,
                    type: 'image/jpeg',
                });
                
                // ✅ Send the FormData to Supabase
                await storage.post(`/object/places/${fileName}`, formData, {
                    headers: { 
                        'Content-Type': 'multipart/form-data' 
                    }
                });

                // Get the public URL
                finalImageUrl = `${process.env.EXPO_PUBLIC_SUPABASE_URL}/storage/v1/object/public/places/${fileName}`;
            }

            // ✅ Create payload safely
            const payload = {
                ...form,
                image_url: finalImageUrl,
                date: form.date.toISOString().split('T')[0], 
                rating: Math.round(form.rating),
                user_id: userData?.id 
            };

            await placesApi.create(payload);
            
            Alert.alert("Success", "Post created!");
            navigation.goBack(); 

        } catch (error) {
            console.error("Create Post Error:", error);
            Alert.alert("Error", "Failed to create the post.");
            const dbError = error.response?.data?.message || error.message;
                     const exactError = error.response?.data || error.message;
            console.log("Supabase Error Details:", JSON.stringify(exactError, null, 2));
            console.log(dbError);
        } finally {
            setIsLoading(false);
        }
    };
     if (!auth) {
        return(
            <View style={styles.container}>
                <View style={styles.iconCircle}>
                    <Ionicons name="lock-closed" size={50} color="#007AFF" />
                </View>

                <Text style={styles.title}>Sign In Required</Text>
                
                <Text style={styles.subtitle}>
                    You need to be logged in to access this feature. Please log in or create a new account to continue.
                </Text>

            </View>
        )
     }else{
    return (
        <KeyboardAvoidingView 
            style={styles.container} 
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                <Text style={styles.headerTitle}>Create a New Post</Text>

                <TouchableOpacity style={styles.imagePicker} onPress={pickImage}>
                    {form.image_url ? (
                        <Image source={{ uri: form.image_url }} style={styles.imagePreview} />
                    ) : (
                        <View style={styles.imagePlaceholder}>
                            <Text style={styles.imagePlaceholderText}>📸 Tap to add a photo</Text>
                        </View>
                    )}
                </TouchableOpacity>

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
                            setShowDatePicker(Platform.OS === 'ios'); 
                            if (selectedDate) handleChange('date', selectedDate);
                        }}
                    />
                )}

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
}
const styles = StyleSheet.create({
    // ... ТВОИТЕ СЪЩЕСТВУВАЩИ СТИЛОВЕ (не съм ги пипал) ...
    container: { flex: 1, backgroundColor: '#ffffff' },
    scrollContent: { padding: 20, paddingBottom: 50 },
    headerTitle: { fontSize: 24, fontWeight: 'bold', color: '#1C1C1E', marginBottom: 20, textAlign: 'center' },
    imagePicker: { width: '100%', height: 200, borderRadius: 12, backgroundColor: '#F5F5F7', marginBottom: 20, overflow: 'hidden', borderWidth: 1, borderColor: '#E5E5EA', borderStyle: 'dashed' },
    imagePreview: { width: '100%', height: '100%' },
    imagePlaceholder: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    imagePlaceholderText: { color: '#8E8E93', fontSize: 16, fontWeight: '500' },
    label: { fontSize: 14, fontWeight: '600', color: '#1C1C1E', marginBottom: 8, marginLeft: 4 },
    input: { backgroundColor: '#F5F5F7', borderWidth: 1, borderColor: '#E5E5EA', borderRadius: 12, paddingHorizontal: 16, paddingVertical: 14, fontSize: 16, color: '#1C1C1E', marginBottom: 16 },
    textArea: { height: 100, paddingTop: 14 },
    pickerContainer: { backgroundColor: '#F5F5F7', borderWidth: 1, borderColor: '#E5E5EA', borderRadius: 12, marginBottom: 16, overflow: 'hidden' },
    slider: { width: '100%', height: 40, marginBottom: 16 },
    submitBtn: { backgroundColor: '#007AFF', borderRadius: 12, paddingVertical: 16, alignItems: 'center', marginTop: 20, shadowColor: '#007AFF', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8, elevation: 5 },
    submitBtnText: { color: '#ffffff', fontSize: 16, fontWeight: 'bold' },

    // ✅ НОВИТЕ СТИЛОВЕ ЗА ЗАКЛЮЧЕНИЯ ЕКРАН (Добавени са тук)
    iconCircle: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: '#E1F5FE',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 20,
        alignSelf: 'center', // Центрира иконата
        marginTop: 100,      // Отмества я надолу
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#1C1C1E',
        marginBottom: 10,
        textAlign: 'center',
    },
    subtitle: {
        fontSize: 15,
        color: '#8E8E93',
        textAlign: 'center',
        marginBottom: 30,
        lineHeight: 22,
        paddingHorizontal: 20,
    },
    button: {
        backgroundColor: '#007AFF',
        paddingVertical: 15,
        paddingHorizontal: 40,
        borderRadius: 12,
        alignSelf: 'center', // Центрира бутона
        shadowColor: '#007AFF',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 5,
    },
    buttonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    }
});