import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

export default function CharacterDetailScreen({ route }) {
  const { character } = route.params;

  return (
    <View style={styles.container}>
      <Image source={{ uri: character.image }} style={styles.image} />
      <Text style={styles.name}>{character.name}</Text>
      <Text style={styles.info}>Status: {character.status}</Text>
      <Text style={styles.info}>Espécie: {character.species}</Text>
      <Text style={styles.info}>Gênero: {character.gender}</Text>
      <Text style={styles.info}>Origem: {character.origin.name}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16
  },
  image: {
    width: 200,
    height: 200,
    borderRadius: 100,
    marginBottom: 16
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8
  },
  info: {
    fontSize: 16,
    color: '#555'
  }
});
