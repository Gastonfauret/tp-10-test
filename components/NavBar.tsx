import { View, Text, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';

export default function NavBar() {

  const navigation = useNavigation();
  return (
    <>
      <View className="my-1 h-16 w-full flex-row items-center justify-around bg-gray-400">
        <TouchableOpacity onPress={() => navigation.navigate('Inicio')}>
          <Text className="font-bold text-white">Inicio</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate('Productos')}>
          <Text className="font-bold text-white">Productos</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate('Nosotros')}>
          <Text className="font-bold text-white">Nosotros</Text>
        </TouchableOpacity>
      </View>
    </>
  );
}
