import Home from './components/Home';
import Productos from './components/Productos';
import Nosotros from './components/Nosotros';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import './global.css';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <>
      <NavigationContainer>
      <Stack.Navigator initialRouteName="Inicio" screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Inicio" component={Home} />
        <Stack.Screen name="Productos" component={Productos} />
        <Stack.Screen name="Nosotros" component={Nosotros} />
      </Stack.Navigator>
    </NavigationContainer>
    </>
  );
}
