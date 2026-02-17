import { get } from '@/src/api/auth';
import { cacheUser, initailize, remove } from '@/src/api/profile';
import { FirebaseAuthTypes, onAuthStateChanged } from '@react-native-firebase/auth';
import { Stack, useRouter, useSegments } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';
import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/use-color-scheme';

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
  // States
  const [initailizing, setInitailizing] = useState(true);
  const [user, setUser] = useState<FirebaseAuthTypes.User | null>();

  // Variables
  const auth = get();
  const router = useRouter();
  const segments = useSegments();
  const colorScheme = useColorScheme();

  // Functions
  const onStateChanged = async (newUser: FirebaseAuthTypes.User | null) => {
    
    cacheUser(newUser);

    if (!newUser) {
      remove();
    } else {
      await initailize();
    }

    setUser(newUser);

    if (initailizing) setInitailizing(false);
  }

  // Effects
  useEffect(() => {
    return onAuthStateChanged(auth, onStateChanged)
  })

  useEffect(() => {
    if (initailizing) return;

    const inAuthGroup = segments[0] == '(tabs)';
    if (user && !inAuthGroup) {
      router.replace('/(tabs)/workouts');
    } else if (!user && inAuthGroup) {
      router.replace('/')
    }
  }, [user, initailizing]);

  // Layout

  if (initailizing) {
    return (
      <View
        style={{
          alignItems: 'center',
          justifyContent: 'center',
          flex: 1
        }}
      >
        <ActivityIndicator size="large" />
      </View>
    )
  }

  return (
    <Stack>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="index" options={{ headerShown: false }} />
    </Stack>
  );
}
