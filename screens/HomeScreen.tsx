import React, { useContext } from 'react';
import { View, FlatList, Button, StyleSheet } from 'react-native';
import { TodoContext } from '../context/TodoContext';
import TodoItem from '../components/TodoItem';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

type Props = NativeStackScreenProps<HomeStackParamList, 'Home'>;

const HomeScreen = ({ navigation }: Props) => {
  const { todos } = useContext(TodoContext)!;

  return (
    <View style={styles.container}>
      <FlatList
        data={todos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <TodoItem item={item} />}
      />
      <Button
        title="Agregar Tarea"
        onPress={() => navigation.navigate('AddTodo')}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
});

export default HomeScreen;