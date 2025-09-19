
import React, { useState } from 'react';
import { View, Text, TextInput, Button, Modal, StyleSheet, Switch, Alert } from 'react-native';
import { useTour } from '../contexts/TourContext';

interface OrganizeTourModalProps {
  visible: boolean;
  onClose: () => void;
}

export default function OrganizeTourModal({ visible, onClose }: OrganizeTourModalProps) {
  const { addTour } = useTour();
  const [tourName, setTourName] = useState('');
  const [destination, setDestination] = useState('');
  const [tripType, setTripType] = useState<'friends' | 'family' | 'school'>('friends');
  const [schoolName, setSchoolName] = useState('');
  const [schoolLocation, setSchoolLocation] = useState('');
  const [maxGroupSize, setMaxGroupSize] = useState('');
  const [totalBudget, setTotalBudget] = useState('');
  const [travelPreference, setTravelPreference] = useState('Day');

  const handleCreateTour = () => {
    if (!tourName || !destination) {
      Alert.alert('Missing Information', 'Please fill in all required fields.');
      return;
    }

    addTour({
      name: tourName,
      destination,
      tripType,
      schoolName: tripType === 'school' ? schoolName : undefined,
    });

    onClose();
  };

  return (
    <Modal visible={visible} animationType="slide" onRequestClose={onClose}>
      <View style={styles.container}>
        <Text style={styles.title}>Organize a Tour</Text>

        <TextInput style={styles.input} placeholder="Tour Name" value={tourName} onChangeText={setTourName} />
        <TextInput style={styles.input} placeholder="Destination" value={destination} onChangeText={setDestination} />
        
        <Text>Trip Type:</Text>
        <View style={styles.switchContainer}>
          <Button title="Friends" onPress={() => setTripType('friends')} color={tripType === 'friends' ? '#007AFF' : 'gray'} />
          <Button title="Family" onPress={() => setTripType('family')} color={tripType === 'family' ? '#007AFF' : 'gray'} />
          <Button title="School" onPress={() => setTripType('school')} color={tripType === 'school' ? '#007AFF' : 'gray'} />
        </View>

        {tripType === 'school' && (
          <>
            <TextInput style={styles.input} placeholder="School Name" value={schoolName} onChangeText={setSchoolName} />
            <TextInput style={styles.input} placeholder="School Location" value={schoolLocation} onChangeText={setSchoolLocation} />
            <Button title="Upload Student CSV" onPress={() => {}} />
          </>
        )}

        <TextInput style={styles.input} placeholder="Max Group Size" value={maxGroupSize} onChangeText={setMaxGroupSize} keyboardType="numeric" />
        <TextInput style={styles.input} placeholder="Total Budget" value={totalBudget} onChangeText={setTotalBudget} keyboardType="numeric" />

        <Text>Travel Preference:</Text>
        <View style={styles.switchContainer}>
            <Button title="Day" onPress={() => setTravelPreference('Day')} color={travelPreference === 'Day' ? '#007AFF' : 'gray'} />
            <Button title="Night" onPress={() => setTravelPreference('Night')} color={travelPreference === 'Night' ? '#007AFF' : 'gray'} />
            <Button title="Whole Day" onPress={() => setTravelPreference('Whole Day')} color={travelPreference === 'Whole Day' ? '#007AFF' : 'gray'} />
        </View>

        <Button title="Create Tour" onPress={handleCreateTour} />
        <Button title="Cancel" onPress={onClose} color="red" />
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    height: 40,
    borderColor: 'gray',
    borderWidth: 1,
    marginBottom: 12,
    paddingHorizontal: 8,
  },
  switchContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 20,
  },
});
