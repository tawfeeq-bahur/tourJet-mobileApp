import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTour } from '../contexts/TourContext';

export default function MyAnalyticsScreen() {
  const { tours, user } = useTour();

  const userTours = tours.filter(tour => tour.members.includes(user?.username || ''));

  const totalSpend = userTours.reduce((acc, tour) => {
    return acc + tour.expenses
      .filter(expense => expense.user === user?.username)
      .reduce((expAcc, exp) => expAcc + exp.amount, 0);
  }, 0);

  const totalTrips = userTours.length;

  // This is a simplified calculation. A more accurate one would consider tour dates.
  const totalDaysTraveled = userTours.length * 5;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Analytics</Text>
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Total Spend</Text>
        <Text style={styles.cardValue}>${totalSpend.toFixed(2)}</Text>
      </View>
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Total Trips</Text>
        <Text style={styles.cardValue}>{totalTrips}</Text>
      </View>
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Total Days Traveled</Text>
        <Text style={styles.cardValue}>{totalDaysTraveled}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  card: {
    backgroundColor: '#f0f0f0',
    padding: 16,
    borderRadius: 8,
    marginBottom: 16,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  cardValue: {
    fontSize: 24,
    marginTop: 8,
  },
});
