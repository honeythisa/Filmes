import { Stack } from 'expo-router';
import 'react-native-reanimated';


export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name='index' options={{ title: 'Telefilmes' }} />
			<Stack.Screen name='movie_screen' options={{ title: 'Filme' }} />
    </Stack>
  );
}

/*
cd my-app
npx expo start --tunnel
npx expo install @react-native-async-storage/async-storage
*/