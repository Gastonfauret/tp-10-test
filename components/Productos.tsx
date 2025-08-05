import Header from './Header';
import NavBar from './NavBar';
import Footer from './Footer';

import { View, Text, ScrollView } from 'react-native';

export default function Productos() {
  return (
    <ScrollView>
    <View className="items-center justify-center bg-gray-100">
      <Header />
      <NavBar />

      <View className=" h-[50rem] w-full items-center justify-center gap-1">

        <View className='w-full h-[12rem] flex-row items-center justify-around '>
            <View className='w-44 h-44 bg-lime-500 items-center justify-center'>
                <Text>Producto Random 1</Text>
            </View>
            <View className='w-44 h-44 bg-lime-500 items-center justify-center'>
                <Text>Producto Random 2</Text>
            </View>
        </View>
        <View className='w-full h-[12rem] flex-row items-center justify-around '>
            <View className='w-44 h-44 bg-lime-500 items-center justify-center'>
                <Text>Producto Random 3</Text>
            </View>
            <View className='w-44 h-44 bg-lime-500 items-center justify-center'>
                <Text>Producto Random 4</Text>
            </View>
        </View>
        <View className='w-full h-[12rem] flex-row items-center justify-around '>
            <View className='w-44 h-44 bg-lime-500 items-center justify-center'>
                <Text>Producto Random 5</Text>
            </View>
            <View className='w-44 h-44 bg-lime-500 items-center justify-center'>
                <Text>Producto Random 6</Text>
            </View>
        </View>
        <View className='w-full h-[12rem] flex-row items-center justify-around '>
            <View className='w-44 h-44 bg-lime-500 items-center justify-center'>
                <Text>Producto Random 7</Text>
            </View>
            <View className='w-44 h-44 bg-lime-500 items-center justify-center'>
                <Text>Producto Random 8</Text>
            </View>
        </View>
      </View>
      <Footer />
    </View>
    </ScrollView>
  );
}
