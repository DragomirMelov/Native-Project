import React from 'react';
import { StyleSheet, Text, View } from 'react-native';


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


const Home = () => {
    return (
        <View style={styles.paddedContainer}>
            <View style={styles.cardContainer}>
           <Text style={styles.title1}>HomeScrean</Text> 
            </View>
           <Text>HomeScrean</Text> 
           <Text>HomeScrean</Text> 
           <Text>HomeScrean</Text> 
           <Text>HomeScrean</Text> 
           <Text>HomeScrean</Text> 
        </View>
    );
}

const styles = StyleSheet.create({
     
  // --- КОНТЕЙНЕРИ ---
  screenContainer: {
    flex: 1,
    backgroundColor: colors.background,
  },
  paddedContainer: {
    flex: 1,
    backgroundColor: colors.background,
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  cardContainer: {
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    // Сянка за iOS
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    // Сянка за Android
    elevation: 2,
  },

  // --- ХЕДЪРИ ---
  headerContainer: {
    backgroundColor: colors.primary,
    paddingBottom: 20,
    paddingHorizontal: 16,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  headerSubtitle: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.8)',
    marginTop: 4,
  },

  // --- ТЕКСТОВЕ ---
  title1: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 8,
  },
  title2: {
    fontSize: 20,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 8,
  },
  bodyText: {
    fontSize: 16,
    color: colors.text,
    lineHeight: 24,
  },
  secondaryText: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  linkText: {
    fontSize: 16,
    color: colors.primary,
    fontWeight: '500',
  },

  // --- БУТОНИ ---
  primaryButton: {
    backgroundColor: colors.primary,
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 8,
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  outlineButton: {
    backgroundColor: 'transparent',
    paddingVertical: 14,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.primary,
    alignItems: 'center',
  },
  outlineButtonText: {
    color: colors.primary,
    fontSize: 16,
    fontWeight: '600',
  },
  dangerButton: {
    backgroundColor: colors.danger,
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
  },

  // --- РЕДОВЕ И ГРУПИ ---
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  spaceBetween: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  separator: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: 16,
  },

  // --- ИНПУТИ (Ако използваш TextInput) ---
  inputContainer: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginBottom: 16,
  },
  inputText: {
    fontSize: 16,
    color: colors.text,
  }
})

export default Home;
