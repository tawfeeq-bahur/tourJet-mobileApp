import React from 'react';
import { StyleSheet } from 'react-native';
import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';
import { useTour } from '../contexts/TourContext';

export default function HomeScreen() {
  const { user } = useTour();

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title" style={styles.title}>Welcome, {user?.username}!</ThemedText>
      <ThemedText style={styles.subtitle}>What would you like to do today?</ThemedText>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 18,
    color: '#8A8A8E',
  },
});
