import { View, ScrollView } from 'react-native';
import { StatusBar } from 'expo-status-bar';

import Header from './Header';
import CardSlider from 'components/CardSlider';
import Publicidad from 'components/Publicidad';
import NavBar from 'components/NavBar';
import Footer from 'components/Footer';


export default function Home() {
  return (
    <>
      <ScrollView>
        <View className=" items-center justify-center bg-gray-100">
          <StatusBar style="auto" />
          <Header />
          <NavBar />
          <CardSlider />
          <Publicidad />
          <Footer />
        </View>
      </ScrollView>
    </>
  );
}
