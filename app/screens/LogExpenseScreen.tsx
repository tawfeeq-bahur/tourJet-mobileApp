import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, Button, Alert } from 'react-native';
import TourSelector from '../components/TourSelector';
import { useTour } from '../contexts/TourContext';
import { Picker } from '@react-native-picker/picker';

export default function LogExpenseScreen() {
  const [selectedTourId, setSelectedTourId] = useState<string | null>(null);
  const { tours, setTours, user } = useTour();
  const [category, setCategory] = useState('Food');
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');

  const handleLogExpense = () => {
    if (!selectedTourId || !amount || !description) {
      Alert.alert('Missing Information', 'Please fill in all fields.');
      return;
    }

    const updatedTours = tours.map(tour => {
      if (tour.id === selectedTourId) {
        const newExpense = {
          id: Date.now().toString(),
          category,
          amount: parseFloat(amount),
          description,
          user: user?.username || 'Unknown',
        };
        return { ...tour, expenses: [...tour.expenses, newExpense] };
      }
      return tour;
    });
    setTours(updatedTours);
    setAmount('');
    setDescription('');
    Alert.alert('Expense Logged', 'Your expense has been logged successfully.');
  };

  return (
    <View style={styles.container}>
      <TourSelector onTourSelected={setSelectedTourId} />
      <Text style={styles.label}>Category:</Text>
      <Picker
        selectedValue={category}
        onValueChange={(itemValue) => setCategory(itemValue)}
      >
        <Picker.Item label="Food" value="Food" />
        <Picker.Item label="Transport" value="Transport" />
        <Picker.Item label="Accommodation" value="Accommodation" />
        <Picker.Item label="Activities" value="Activities" />
        <Picker.Item label="Other" value="Other" />
      </Picker>
      <TextInput
        style={styles.input}
        placeholder="Amount"
        value={amount}
        onChangeText={setAmount}
        keyboardType="numeric"
      />
      <TextInput
        style={styles.input}
        placeholder="Description"
        value={description}
        onChangeText={setDescription}
      />
      <Button title="Log Expense" onPress={handleLogExpense} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  label: {
    fontSize: 16,
    marginBottom: 8,
  },
  input: {
    height: 40,
    borderColor: 'gray',
    borderWidth: 1,
    marginBottom: 12,
    paddingHorizontal: 8,
  },
});
