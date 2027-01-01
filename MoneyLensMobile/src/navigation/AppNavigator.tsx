import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { MainTabs } from './MainTabs';
import { WelcomeScreen } from '../screens/welcome/WelcomeScreen';
import { AddAssetScreen } from '../screens/assets/AddAssetScreen';

type RootStackParamList = {
  Welcome: undefined;
  MainTabs: undefined;
  AddAsset: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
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
            <MainTabs onAddAsset={() => navigation.navigate('AddAsset')} />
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
