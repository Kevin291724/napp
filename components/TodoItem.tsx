import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Todo } from '../types';

const TodoItem = ({ item }: { item: Todo }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{item.title}</Text>
      {item.description && <Text style={styles.description}>{item.description}</Text>}
      <Text style={styles.id}>ID: {item.id}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#f9c2ff',
    padding: 20,
    marginVertical: 8,
    borderRadius: 5,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  description: {
    fontSize: 14,
    color: 'gray',
    marginVertical: 5,
  },
  id: {
    fontSize: 12,
    color: 'blue',
  },
});

export default TodoItem;