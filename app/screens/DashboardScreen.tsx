import React, { useState } from 'react';
import { View, Text, Button, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { useTour } from '../contexts/TourContext';
import { useRouter } from 'expo-router';
import OrganizeTourModal from '../components/OrganizeTourModal';

export default function DashboardScreen() {
  const { user, tours } = useTour();
  const router = useRouter();
  const [modalVisible, setModalVisible] = useState(false);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome, {user?.username}!</Text>

      <View style={styles.summaryContainer}>
        <View style={styles.summaryCard}>
          <Text style={styles.summaryText}>Total Spend</Text>
          <Text style={styles.summaryValue}>$0</Text>
        </View>
        <View style={styles.summaryCard}>
          <Text style={styles.summaryText}>Total Trips</Text>
          <Text style={styles.summaryValue}>{tours.length}</Text>
        </View>
        <View style={styles.summaryCard}>
          <Text style={styles.summaryText}>Total Days Traveled</Text>
          <Text style={styles.summaryValue}>0</Text>
        </View>
      </View>

      <View style={styles.buttonContainer}>
        <Button title="Organize Tour" onPress={() => setModalVisible(true)} />
        <Button title="Join a Tour" onPress={() => router.push('/(tabs)/Join a Tour')} />
      </View>

      <Text style={styles.subtitle}>Recent Trips</Text>
      <FlatList
        data={tours}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.tripItem} onPress={() => router.push({ pathname: '/(tabs)/TourDetails', params: { tourId: item.id } })}>
            <Text style={styles.tripName}>{item.name}</Text>
            <Text>{item.destination}</Text>
          </TouchableOpacity>
        )}
      />

      <OrganizeTourModal visible={modalVisible} onClose={() => setModalVisible(false)} />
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
  summaryContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 16,
  },
  summaryCard: {
    backgroundColor: '#f0f0f0',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    width: '30%',
  },
  summaryText: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  summaryValue: {
    fontSize: 20,
    marginTop: 8,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 16,
  },
  subtitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  tripItem: {
    backgroundColor: '#f0f0f0',
    padding: 16,
    borderRadius: 8,
    marginBottom: 8,
  },
  tripName: {
    fontSize: 16,
    fontWeight: 'bold',
  },
});
