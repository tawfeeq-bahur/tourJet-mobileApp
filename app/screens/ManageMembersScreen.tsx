import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TextInput, Button, Alert } from 'react-native';
import TourSelector from '../components/TourSelector';
import { useTour } from '../contexts/TourContext';

export default function ManageMembersScreen() {
  const [selectedTourId, setSelectedTourId] = useState<string | null>(null);
  const { tours, setTours, user } = useTour();
  const [newMember, setNewMember] = useState('');

  const handleAddMember = () => {
    if (newMember.trim() === '') {
      Alert.alert('Invalid Member', 'Please enter a valid member name.');
      return;
    }

    if (selectedTourId) {
      const updatedTours = tours.map(tour => {
        if (tour.id === selectedTourId) {
          // Only allow the organizer to add members
          if (tour.organizer !== user?.username) {
            Alert.alert('Permission Denied', 'You are not the organizer of this tour.');
            return tour;
          }
          return { ...tour, members: [...tour.members, newMember] };
        }
        return tour;
      });
      setTours(updatedTours);
      setNewMember('');
    }
  };

  const handleRemoveMember = (memberToRemove: string) => {
    if (selectedTourId) {
      const updatedTours = tours.map(tour => {
        if (tour.id === selectedTourId) {
          // Only allow the organizer to remove members
          if (tour.organizer !== user?.username) {
            Alert.alert('Permission Denied', 'You are not the organizer of this tour.');
            return tour;
          }
          return { ...tour, members: tour.members.filter(member => member !== memberToRemove) };
        }
        return tour;
      });
      setTours(updatedTours);
    }
  };
  
  const selectedTour = tours.find(tour => tour.id === selectedTourId);

  return (
    <View style={styles.container}>
      <TourSelector onTourSelected={setSelectedTourId} />
      {selectedTour && (
        <View>
          <Text style={styles.title}>Manage Members for {selectedTour.name}</Text>
          <FlatList
            data={selectedTour.members}
            keyExtractor={(item, index) => index.toString()}
            renderItem={({ item }) => (
              <View style={styles.memberItem}>
                <Text>{item}</Text>
                <Button title="Remove" onPress={() => handleRemoveMember(item)} color="red" />
              </View>
            )}
          />
          <View style={styles.addMemberContainer}>
            <TextInput
              style={styles.input}
              placeholder="New member name"
              value={newMember}
              onChangeText={setNewMember}
            />
            <Button title="Add Member" onPress={handleAddMember} />
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  memberItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
  addMemberContainer: {
    flexDirection: 'row',
    marginTop: 16,
  },
  input: {
    flex: 1,
    height: 40,
    borderColor: 'gray',
    borderWidth: 1,
    marginRight: 8,
    paddingHorizontal: 8,
  },
});
