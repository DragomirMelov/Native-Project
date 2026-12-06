import React, { useState, useCallback } from 'react';
import { 
    View, Text, FlatList, StyleSheet, Image, 
    TouchableOpacity, ActivityIndicator, RefreshControl 
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { placesApi } from '../api';

// Adjust path to your API file

export const colors = {
  primary: '#007AFF',      // Основен син цвят
  background: '#F5F5F7',   // Светло сив фон (като iOS)
  surface: '#FFFFFF',      // Бял фон за картите
  text: '#1C1C1E',         // Тъмно сив/черен текст
  textSecondary: '#8E8E93',// Сив текст за описания
  border: '#E5E5EA',       // Цвят на рамките
  danger: '#FF3B30',       // Червено за изтриване/грешки
  success: '#34C759',      // Зелено за успех
};


const Home = ({ navigation }) => {
    const [places, setPlaces] = useState([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [error, setError] = useState(null);

    // Function to fetch data
    const fetchPlaces = async (isRefresh = false) => {
        if (isRefresh) setRefreshing(true);
        else setLoading(true);
        
        setError(null);

        try {
            const data = await placesApi.getAll();
            setPlaces(data);
        } catch (err) {
            setError(err.message || "Failed to load places.");
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    };

    // useFocusEffect ensures the list reloads every time you navigate back to this screen
    useFocusEffect(
        useCallback(() => {
            fetchPlaces();
        }, [])
    );

    // Handle Pull-to-Refresh
    const onRefresh = () => {
        fetchPlaces(true);
    };

    // Render each "Post"
    const renderPost = ({ item }) => (
        <TouchableOpacity 
            style={styles.card}
            // ✅ Passing the ID to the Details screen (Master-Detail flow)
            onPress={() => navigation.navigate('PlaceDetail', { placeId: item.id })}
        >
            {/* Fallback image if image_url is null */}
            <Image 
                source={{ uri: item.image_url || 'https://via.placeholder.com/400x200?text=No+Image' }} 
                style={styles.image} 
            />
            
            <View style={styles.content}>
                <View style={styles.headerRow}>
                    <Text style={styles.title}>{item.title}</Text>
                    <Text style={styles.rating}>⭐ {item.rating}/5</Text>
                </View>

                <Text style={styles.location}>📍 {item.location}</Text>
                
                {item.category && (
                    <View style={styles.tag}>
                        <Text style={styles.tagText}>{item.category}</Text>
                    </View>
                )}

                <Text style={styles.description} numberOfLines={2}>
                    {item.description}
                </Text>
                
                <Text style={styles.date}>
                    {new Date(item.created_at).toLocaleDateString()}
                </Text>
            </View>
        </TouchableOpacity>
    );

    // Show Loading Screen
    if (loading && !refreshing) {
        return (
            <View style={styles.center}>
                <ActivityIndicator size="large" color="#2d6cdf" />
                <Text style={{ marginTop: 10 }}>Loading feed...</Text>
            </View>
        );
    }

    // Show Error Screen
    if (error && !refreshing) {
        return (
            <View style={styles.center}>
                <Text style={styles.errorText}>⚠️ {error}</Text>
                <TouchableOpacity style={styles.retryBtn} onPress={() => fetchPlaces()}>
                    <Text style={styles.retryText}>Retry</Text>
                </TouchableOpacity>
            </View>
        );
    }

    // Show Feed
    return (
        <View style={styles.container}>
            <FlatList
                data={places}
                keyExtractor={(item) => item.id}
                renderItem={renderPost}
                contentContainerStyle={{ padding: 15, paddingBottom: 50 }}
                // ✅ Pull-to-Refresh implementation
                refreshControl={
                    <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
                }
                ListEmptyComponent={
                    <Text style={styles.emptyText}>No places added yet. Go to the Add tab to create one!</Text>
                }
            />
        </View>
    );
}


const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f2f4f6' },
    center: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
    card: {
        backgroundColor: '#fff',
        borderRadius: 12,
        marginBottom: 15,
        overflow: 'hidden',
        // Shadow for iOS
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        // Shadow for Android
        elevation: 3,
    },
    image: { width: '100%', height: 180 },
    content: { padding: 15 },
    headerRow: { 
        flexDirection: 'row', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        marginBottom: 5
    },
    title: { fontSize: 18, fontWeight: 'bold', flex: 1 },
    rating: { fontSize: 14, fontWeight: '600', color: '#e67e22' },
    location: { fontSize: 14, color: '#7f8c8d', marginBottom: 8 },
    tag: {
        backgroundColor: '#e1f5fe',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 20,
        alignSelf: 'flex-start',
        marginBottom: 10,
    },
    tagText: { color: '#0288d1', fontSize: 12, fontWeight: 'bold', textTransform: 'capitalize' },
    description: { fontSize: 14, color: '#34495e', lineHeight: 20 },
    date: { fontSize: 12, color: '#bdc3c7', marginTop: 10, textAlign: 'right' },
    
    // Error & Empty styles
    errorText: { color: '#c0392b', fontSize: 16, marginBottom: 15, textAlign: 'center' },
    retryBtn: { backgroundColor: '#c0392b', paddingHorizontal: 20, paddingVertical: 10, borderRadius: 8 },
    retryText: { color: '#fff', fontWeight: 'bold' },
    emptyText: { textAlign: 'center', marginTop: 50, color: '#7f8c8d', fontSize: 16 }
});

export default Home;
