import { ReadexPro_400Regular, ReadexPro_700Bold, useFonts } from '@expo-google-fonts/readex-pro';
import { DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'react-native';
import 'react-native-reanimated';

export default function RootLayout() {
  const [loaded] = useFonts({
    ReadexPro_400Regular,
    ReadexPro_700Bold,
  });

  if (!loaded) {
    return null;
  }

  return (
    <ThemeProvider value={DefaultTheme}>
      <StatusBar  
        barStyle="dark-content"
        translucent={true}
        backgroundColor="transparent"
      />

      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="+not-found" />
      </Stack>
    </ThemeProvider>
  );
}
