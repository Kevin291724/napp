import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';
import { NavigationContainer } from '@react-navigation/native';
import HomeScreen from '../screens/HomeScreen';
import AddTodoScreen from '../screens/AddTodoScreen';
import SearchScreen from '../screens/SearchScreen';

// 1. Definición de tipos para rutas
type RootTabParamList = {
  HomeStack: undefined;
  SearchStack: undefined;
};

type HomeStackParamList = {
  Home: undefined;
  AddTodo: undefined;
};

// 2. Creación de navegadores
const Tab = createBottomTabNavigator<RootTabParamList>();
const HomeStack = createStackNavigator<HomeStackParamList>();

// 3. Componente de Stack para Home
const HomeStackScreen = () => (
  <HomeStack.Navigator screenOptions={{ headerShown: false }}>
    <HomeStack.Screen 
      name="Home" 
      component={HomeScreen} 
      options={{ title: 'Lista de Tareas' }}
    />
    <HomeStack.Screen 
      name="AddTodo" 
      component={AddTodoScreen}
      options={{ title: 'Nueva Tarea' }} 
    />
  </HomeStack.Navigator>
);

// 4. Componente principal de navegación
export const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarIcon: ({ focused, color, size }) => {
            let iconName: keyof typeof Ionicons.glyphMap;

            if (route.name === 'HomeStack') {
              iconName = focused ? 'home' : 'home-outline';
            } else {
              iconName = focused ? 'search' : 'search-outline';
            }

            return <Ionicons name={iconName} size={size} color={color} />;
          },
          tabBarActiveTintColor: 'tomato',
          tabBarInactiveTintColor: 'gray',
          headerShown: false,
        })}
      >
        <Tab.Screen 
          name="HomeStack" 
          component={HomeStackScreen} 
          options={{ title: 'Inicio' }} 
        />
        <Tab.Screen 
          name="SearchStack" 
          component={SearchScreen} 
          options={{ title: 'Buscar' }} 
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
};