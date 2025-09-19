import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Button, Image, FlatList } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useTour } from '../contexts/TourContext';
import * as ImagePicker from 'expo-image-picker';

export default function TourDetailsScreen() {
  const { tourId } = useLocalSearchParams();
  const { tours, setTours } = useTour();
  const [tour, setTour] = useState(null);
  const router = useRouter();

  useEffect(() => {
    const selectedTour = tours.find(t => t.id === tourId);
    if (selectedTour) {
      setTour(selectedTour);
    }
  }, [tourId, tours]);

  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled) {
      const updatedTours = tours.map(t => {
        if (t.id === tourId) {
          return { ...t, gallery: [...t.gallery, result.assets[0].uri] };
        }
        return t;
      });
      setTours(updatedTours);
    }
  };

  if (!tour) {
    return <Text>Tour not found</Text>;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{tour.name}</Text>
      <Text style={styles.destination}>{tour.destination}</Text>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Gallery</Text>
        <Button title="Add Photo" onPress={pickImage} />
        <FlatList
          data={tour.gallery}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({ item }) => <Image source={{ uri: item }} style={styles.galleryImage} />}
          horizontal
        />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Members</Text>
        <FlatList
          data={tour.members}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({ item }) => <Text style={styles.member}>{item}</Text>}
        />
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
  },
  destination: {
    fontSize: 18,
    color: 'gray',
    marginBottom: 16,
  },
  section: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  galleryImage: {
    width: 100,
    height: 100,
    marginRight: 8,
    borderRadius: 8,
  },
  member: {
    fontSize: 16,
    padding: 4,
  },
});
