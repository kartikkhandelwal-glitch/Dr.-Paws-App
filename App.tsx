import {
  Fraunces_600SemiBold,
  Fraunces_700Bold,
} from '@expo-google-fonts/fraunces';
import {
  OpenSans_400Regular,
  OpenSans_500Medium,
  OpenSans_600SemiBold,
  OpenSans_700Bold,
  useFonts,
} from '@expo-google-fonts/open-sans';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { ActivityIndicator, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { GroomingBookingScreen } from './src/screens/GroomingBookingScreen';
import { HomeScreen } from './src/screens/HomeScreen';
import { colors } from './src/theme/tokens';

type Route = 'home' | 'grooming-booking';

export default function App() {
  const [route, setRoute] = React.useState<Route>('home');
  const [fontsLoaded] = useFonts({
    Fraunces_600SemiBold,
    Fraunces_700Bold,
    OpenSans_400Regular,
    OpenSans_500Medium,
    OpenSans_600SemiBold,
    OpenSans_700Bold,
  });

  if (!fontsLoaded) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.bg.primary }}>
        <ActivityIndicator color={colors.brand.navy} />
      </View>
    );
  }

  return (
    <SafeAreaProvider>
      {route === 'home' ? (
        <HomeScreen onNavigateToGrooming={() => setRoute('grooming-booking')} />
      ) : (
        <GroomingBookingScreen onBack={() => setRoute('home')} />
      )}
      <StatusBar style="dark" />
    </SafeAreaProvider>
  );
}
