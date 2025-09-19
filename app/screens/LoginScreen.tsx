import React, { useState } from 'react';
import { TextInput, StyleSheet, useColorScheme, TouchableOpacity } from 'react-native';
import { useTour } from '../contexts/TourContext';
import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';
import { Colors } from '@/constants/theme';

export default function LoginScreen() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useTour();
  const colorScheme = useColorScheme() ?? 'light';

  const handleLogin = () => {
    if (username.trim() !== '' && password.trim() !== '') {
      login(username, password);
    }
  };

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title" style={styles.title}>Welcome!</ThemedText>
      <ThemedText style={styles.subtitle}>Sign in to continue</ThemedText>
      <TextInput
        style={[styles.input, { color: Colors[colorScheme].text, borderColor: Colors[colorScheme].icon, backgroundColor: colorScheme === 'dark' ? '#1C1C1E' : '#F2F2F7' }]}
        placeholder="e.g., Arun / Priya / Ravi"
        placeholderTextColor={Colors[colorScheme].icon}
        value={username}
        onChangeText={setUsername}
      />
      <TextInput
        style={[styles.input, { color: Colors[colorScheme].text, borderColor: Colors[colorScheme].icon, backgroundColor: colorScheme === 'dark' ? '#1C1C1E' : '#F2F2F7' }]}
        placeholder="123"
        placeholderTextColor={Colors[colorScheme].icon}
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />
      <TouchableOpacity style={[styles.button, { backgroundColor: Colors[colorScheme].tint }]} onPress={handleLogin}>
        <ThemedText style={[styles.buttonText, { color: colorScheme === 'dark' ? Colors.dark.background : Colors.light.background }]}>Login</ThemedText>
      </TouchableOpacity>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 32,
  },
  title: {
    fontSize: 40,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 40,
    color: '#8A8A8E',
  },
  input: {
    height: 50,
    borderWidth: 1,
    borderRadius: 12,
    marginBottom: 16,
    paddingHorizontal: 16,
    fontSize: 16,
  },
  button: {
    height: 50,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 16,
  },
  buttonText: {
    fontSize: 18,
    fontWeight: 'bold',
  },
});
