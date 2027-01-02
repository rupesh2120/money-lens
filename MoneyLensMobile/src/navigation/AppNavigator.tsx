import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { MainTabs } from './MainTabs';
import { WelcomeScreen } from '../screens/welcome/WelcomeScreen';
import { AddAssetScreen } from '../screens/assets/AddAssetScreen';

import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { useInitialSession } from './useInitialSession';
import { colors } from '../theme/colors';

type RootStackParamList = {
  Welcome: undefined;
  MainTabs: { guest: boolean };
  AddAsset: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export function AppNavigator() {
  const initialScreen = useInitialSession();

  if (initialScreen === 'loading') {
    return (
      <View style={styles.loading}>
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
              onSkip={() => navigation.replace('MainTabs', { guest: true })}
              onSignedIn={() =>
                navigation.replace('MainTabs', { guest: false })
              }
            />
          )}
        </Stack.Screen>

        <Stack.Screen
          name="MainTabs"
          initialParams={{ guest: initialScreen !== 'home' }}
          options={{ title: 'Home' }}
        >
          {({ navigation, route }) => (
            <MainTabs
              guest={route.params.guest}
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

const styles = StyleSheet.create({
  loading: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.background,
  },
});
