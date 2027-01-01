import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { MainTabs } from './MainTabs';
import { WelcomeScreen } from '../screens/welcome/WelcomeScreen';
import { AddAssetScreen } from '../screens/assets/AddAssetScreen';

import { ActivityIndicator, View } from 'react-native';
import { useInitialSession } from './useInitialSession';
import { colors } from '../theme/colors';

type RootStackParamList = {
  Welcome: undefined;
  MainTabs: undefined;
  AddAsset: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export function AppNavigator() {
  const initialScreen = useInitialSession();

  if (initialScreen === 'loading') {
    return (
      <View
        style={{
          flex: 1,
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: colors.background,
        }}
      >
        <ActivityIndicator color={colors.primary} />
      </View>
    );
  }

  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName={initialScreen === 'home' ? 'MainTabs' : 'Welcome'}
        screenOptions={{ headerShown: false }}
      >
        <Stack.Screen name="Welcome">
          {({ navigation }) => (
            <WelcomeScreen
              onSkip={() => navigation.replace('MainTabs')}
              onSignedIn={() => navigation.replace('MainTabs')}
            />
          )}
        </Stack.Screen>

        <Stack.Screen name="MainTabs" options={{ title: 'Home' }}>
          {({ navigation }) => (
            <MainTabs
              onAddAsset={() => navigation.navigate('AddAsset')}
              onSignedOut={() => navigation.replace('Welcome')}
            />
          )}
        </Stack.Screen>

        <Stack.Screen
          name="AddAsset"
          component={AddAssetScreen}
          options={{
            headerShown: true,
            title: 'Add asset',
            headerBackVisible: true,
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
