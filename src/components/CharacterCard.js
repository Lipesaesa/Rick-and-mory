import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';

export default function CharacterCard({ character, onPress }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <Image source={{ uri: character.image }} style={styles.image} />
      <View style={styles.info}>
        <Text style={styles.name}>{character.name}</Text>
        <Text style={styles.details}>
          {character.status} - {character.species}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: '#f4f4f4',
    margin: 8,
    borderRadius: 12,
    padding: 8,
    alignItems: 'center',
    elevation: 2
  },
  image: {
    width: 70,
    height: 70,
    borderRadius: 35
  },
  info: {
    marginLeft: 12
  },
  name: {
    fontSize: 16,
    fontWeight: 'bold'
  },
  details: {
    fontSize: 14,
    color: '#666'
  }
});
