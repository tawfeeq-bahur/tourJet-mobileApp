import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Modal, FlatList, useColorScheme } from 'react-native';
import { useTour } from '../contexts/TourContext';
import { Colors } from '@/constants/theme';

interface TourSelectorProps {
  onTourSelected: (tourId: string) => void;
}

export default function TourSelector({ onTourSelected }: TourSelectorProps) {
  const { tours, user } = useTour();
  const [selectedTour, setSelectedTour] = useState<string | null>(null);
  const [modalVisible, setModalVisible] = useState(false);
  const colorScheme = useColorScheme() ?? 'light';

  const handleSelect = (tourId: string) => {
    setSelectedTour(tourId);
    onTourSelected(tourId);
    setModalVisible(false);
  };

  const userTours = tours.filter(tour => tour.members.includes(user?.username || ''));
  const selectedTourName = tours.find(tour => tour.id === selectedTour)?.name || 'Select a tour...';

  return (
    <View style={styles.container}>
      <Text style={[styles.label, { color: Colors[colorScheme].text }]}>Select a Tour:</Text>
      <TouchableOpacity style={[styles.picker, { backgroundColor: colorScheme === 'dark' ? '#1C1C1E' : '#F2F2F7' }]} onPress={() => setModalVisible(true)}>
        <Text style={{ color: Colors[colorScheme].text }}>{selectedTourName}</Text>
      </TouchableOpacity>

      <Modal
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalContainer}>
          <View style={[styles.modalContent, { backgroundColor: Colors[colorScheme].background }]}>
            <FlatList
              data={userTours}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => (
                <TouchableOpacity style={styles.item} onPress={() => handleSelect(item.id)}>
                  <Text style={{ color: Colors[colorScheme].text }}>{item.name}</Text>
                </TouchableOpacity>
              )}
            />
            <TouchableOpacity style={styles.closeButton} onPress={() => setModalVisible(false)}>
              <Text style={{ color: Colors[colorScheme].tint }}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    marginBottom: 8,
  },
  picker: {
    height: 50,
    justifyContent: 'center',
    paddingHorizontal: 16,
    borderRadius: 12,
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  modalContent: {
    width: '80%',
    borderRadius: 12,
    padding: 16,
  },
  item: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
  closeButton: {
    marginTop: 16,
    alignItems: 'center',
  },
});
