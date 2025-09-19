import React, { useState } from 'react';
import { View, TextInput, Button, StyleSheet, Alert } from 'react-native';
import { useTour } from '../contexts/TourContext';
import { useRouter } from 'expo-router';

export default function JoinTourScreen() {
  const [inviteCode, setInviteCode] = useState('');
  const { joinTour, tours } = useTour();
  const router = useRouter();

  const handleJoin = () => {
    const tour = tours.find(t => t.inviteCode === inviteCode);
    if (tour) {
      joinTour(inviteCode);
      router.back();
    } else {
      Alert.alert('Invalid Code', 'No tour found with that invite code.');
    }
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Enter 6-character invite code"
        value={inviteCode}
        onChangeText={setInviteCode}
        maxLength={6}
      />
      <Button title="Join" onPress={handleJoin} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 16,
  },
  input: {
    height: 40,
    borderColor: 'gray',
    borderWidth: 1,
    marginBottom: 12,
    paddingHorizontal: 8,
  },
});
