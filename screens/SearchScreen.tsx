import React, { useState, useContext } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';
import { TodoContext } from '../context/TodoContext';

const SearchScreen = () => {
  const [searchId, setSearchId] = useState('');
  const [foundTodo, setFoundTodo] = useState(null);
  const { getTodoById } = useContext(TodoContext);

  const handleSearch = () => {
    const todo = getTodoById(searchId);
    setFoundTodo(todo);
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Ingrese ID de la tarea"
        value={searchId}
        onChangeText={setSearchId}
      />
      <Button title="Buscar" onPress={handleSearch} />
      
      {foundTodo ? (
        <View style={styles.todoContainer}>
          <Text style={styles.todoTitle}>{foundTodo.title}</Text>
          <Text style={styles.todoDescription}>{foundTodo.description}</Text>
          <Text style={styles.todoId}>ID: {foundTodo.id}</Text>
        </View>
      ) : (
        <Text style={styles.noResults}>No se encontró la tarea</Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    marginBottom: 10,
    borderRadius: 5,
  },
  todoContainer: {
    marginTop: 20,
    padding: 15,
    backgroundColor: '#e1f5fe',
    borderRadius: 5,
  },
  todoTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  todoDescription: {
    fontSize: 14,
    marginBottom: 5,
  },
  todoId: {
    fontSize: 12,
    color: 'gray',
  },
  noResults: {
    marginTop: 20,
    textAlign: 'center',
    color: 'gray',
  },
});

export default SearchScreen;