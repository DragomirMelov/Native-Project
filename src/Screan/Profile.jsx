import React, { useContext } from 'react';
import { 
    View, Text, StyleSheet, ScrollView, 
    TouchableOpacity, SafeAreaView 
} from 'react-native';
import { ValueContext } from '../Context/Provider';


export default function Profile({ navigation }) {
    const { userData, Logout } = useContext(ValueContext);

    // If for some reason userData is missing, show a loading state
    if (!userData) {
        return (
            <View style={styles.center}>
                <Text>No user data found.</Text>
            </View>
        );
    }

    // Extract the display name from metadata, fallback to email prefix
    const displayName = userData.user_metadata?.display_name || userData.email.split('@')[0];
    const firstLetter = displayName.charAt(0).toUpperCase();

    // Format dates nicely
    const formatDate = (dateString) => {
        if (!dateString) return "N/A";
        return new Date(dateString).toLocaleString();
    };

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContent}>
                
                {/* Header Section */}
                <View style={styles.header}>
                    <View style={styles.avatar}>
                        <Text style={styles.avatarText}>{firstLetter}</Text>
                    </View>
                    <Text style={styles.name}>{displayName}</Text>
                    <Text style={styles.email}>{userData.email}</Text>
                    <View style={styles.roleBadge}>
                        <Text style={styles.roleText}>{userData.role || 'User'}</Text>
                    </View>
                </View>

                {/* Data Section */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Account Details</Text>

                    <View style={styles.card}>
                        <InfoRow label="User ID" value={userData.id} />
                        <InfoRow label="Email Verified" value={userData.email_verified ? "Yes" : "No"} />
                        <InfoRow label="Provider" value={userData.app_metadata?.provider} />
                        <InfoRow label="Audience" value={userData.aud} />
                    </View>

                    <Text style={styles.sectionTitle}>Timestamps</Text>

                    <View style={styles.card}>
                        <InfoRow label="Created At" value={formatDate(userData.created_at)} />
                        <InfoRow label="Last Sign In" value={formatDate(userData.last_sign_in_at)} />
                        <InfoRow label="Updated At" value={formatDate(userData.updated_at)} />
                    </View>
                </View>

                {/* Logout Button */}
                <TouchableOpacity style={styles.logoutBtn} onPress={Logout}>
                    <Text style={styles.logoutText}>Log Out</Text>
                </TouchableOpacity>

            </ScrollView>
        </SafeAreaView>
    );
}

// A reusable component for the rows
const InfoRow = ({ label, value }) => (
    <View style={styles.row}>
        <Text style={styles.rowLabel}>{label}</Text>
        <Text style={styles.rowValue} numberOfLines={1} ellipsizeMode="tail">
            {value || "N/A"}
        </Text>
    </View>
);

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f6fa',
    },
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center'
    },
    scrollContent: {
        padding: 20,
        paddingBottom: 40,
    },
    header: {
        alignItems: 'center',
        marginBottom: 30,
        marginTop: 10,
    },
    avatar: {
        width: 90,
        height: 90,
        borderRadius: 45,
        backgroundColor: '#2d6cdf',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 15,
        shadowColor: '#2d6cdf',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 5,
    },
    avatarText: {
        fontSize: 40,
        color: '#fff',
        fontWeight: 'bold',
    },
    name: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#2c3e50',
        marginBottom: 4,
    },
    email: {
        fontSize: 15,
        color: '#7f8c8d',
        marginBottom: 10,
    },
    roleBadge: {
        backgroundColor: '#e1f5fe',
        paddingHorizontal: 12,
        paddingVertical: 4,
        borderRadius: 20,
    },
    roleText: {
        color: '#0288d1',
        fontSize: 12,
        fontWeight: 'bold',
        textTransform: 'uppercase',
    },
    section: {
        marginBottom: 20,
    },
    sectionTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: '#7f8c8d',
        marginBottom: 10,
        marginLeft: 5,
        textTransform: 'uppercase',
        letterSpacing: 1,
    },
    card: {
        backgroundColor: '#fff',
        borderRadius: 12,
        paddingHorizontal: 15,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 5,
        elevation: 2,
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingVertical: 15,
        borderBottomWidth: 1,
        borderBottomColor: '#f1f2f6',
    },
    rowLabel: {
        fontSize: 15,
        color: '#576574',
        fontWeight: '500',
    },
    rowValue: {
        fontSize: 15,
        color: '#2c3e50',
        fontWeight: '600',
        maxWidth: '60%', // Prevents long IDs from breaking the layout
    },
    logoutBtn: {
        backgroundColor: '#fff',
        borderWidth: 1,
        borderColor: '#e74c3c',
        paddingVertical: 15,
        borderRadius: 12,
        alignItems: 'center',
        marginTop: 10,
    },
    logoutText: {
        color: '#e74c3c',
        fontSize: 16,
        fontWeight: 'bold',
    }
});