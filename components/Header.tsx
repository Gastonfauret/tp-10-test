import { View, Text } from 'react-native';

export default function Header() {
  return (
    <>
      <View className="mt-[10%] h-40 w-[95%] items-center justify-center bg-red-500 rounded">
        <Text className="text-3xl font-bold text-white w-30 text-center">Header</Text>
      </View>
    </>
  );
}
