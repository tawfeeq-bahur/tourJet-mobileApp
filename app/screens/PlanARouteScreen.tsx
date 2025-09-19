import React, { useState, useEffect } from 'react';
import { StyleSheet, useColorScheme } from 'react-native';
import TourSelector from '../components/TourSelector';
import { useTour } from '../contexts/TourContext';
import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';

export default function PlanARouteScreen() {
  const [selectedTourId, setSelectedTourId] = useState<string | null>(null);
  const { tours } = useTour();
  const [tour, setTour] = useState(null);
  const colorScheme = useColorScheme() ?? 'light';

  useEffect(() => {
    if (selectedTourId) {
      const selected = tours.find(t => t.id === selectedTourId);
      setTour(selected);
    }
  }, [selectedTourId, tours]);

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title" style={styles.title}>Plan a Route</ThemedText>
      <TourSelector onTourSelected={setSelectedTourId} />
      {tour ? (
        <ThemedView style={styles.tourInfo}>
          <ThemedText style={styles.tourTitle}>{tour.name}</ThemedText>
          <ThemedText style={styles.tourDestination}>{tour.destination}</ThemedText>
        </ThemedView>
      ) : (
        <ThemedView style={styles.placeholderContainer}>
          <ThemedText style={styles.placeholderText}>Select a tour to see the details.</ThemedText>
        </ThemedView>
      )}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  tourInfo: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  tourTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  tourDestination: {
    fontSize: 18,
    color: '#8A8A8E',
  },
  placeholderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: {
    fontSize: 16,
    color: '#8A8A8E',
  },
});
