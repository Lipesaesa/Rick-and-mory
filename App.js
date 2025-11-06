import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import CharactersListScreen from './src/screens/CharactersListScreen';
import CharacterDetailScreen from './src/screens/CharacterDetailScreen';

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="CharactersListScreen" component={CharactersListScreen} />
        <Stack.Screen name="CharacterDetailScreen" component={CharacterDetailScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
