import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { PlaceholderScreen } from '../components/PlaceholderScreen';
import { HomeScreen } from '../screens/home/HomeScreen';
import { colors } from '../theme/colors';

import { ProfileScreen } from '../screens/profile/ProfileScreen';
import { WealthScreen } from '../screens/wealth/WealthScreen';

const Tab = createBottomTabNavigator();

type MainTabsProps = {
  guest: boolean;
  onAddAsset: () => void;
  onOpenAsset: (assetId: string) => void;
  onSignedOut: () => void;
};

export function MainTabs({
  guest,
  onAddAsset,
  onOpenAsset,
  onSignedOut,
}: MainTabsProps) {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarIconStyle: {
          display: 'none',
        },
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
      }}
    >
      <Tab.Screen name="Home">
        {() => <HomeScreen onAddAsset={onAddAsset} />}
      </Tab.Screen>

      <Tab.Screen name="Wealth">
        {() => <WealthScreen guest={guest} onOpenAsset={onOpenAsset} />}
      </Tab.Screen>

      <Tab.Screen name="Money">
        {() => <PlaceholderScreen title="Money" />}
      </Tab.Screen>

      <Tab.Screen name="Planning">
        {() => <PlaceholderScreen title="Planning" />}
      </Tab.Screen>

      <Tab.Screen name="Profile">
        {() => <ProfileScreen guest={guest} onSignedOut={onSignedOut} />}
      </Tab.Screen>
    </Tab.Navigator>
  );
}
