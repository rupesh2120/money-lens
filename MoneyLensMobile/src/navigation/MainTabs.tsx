import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { PlaceholderScreen } from '../components/PlaceholderScreen';
import { HomeScreen } from '../screens/home/HomeScreen';
import { colors } from '../theme/colors';

const Tab = createBottomTabNavigator();

type MainTabsProps = {
  onAddAsset: () => void;
};

export function MainTabs({ onAddAsset }: MainTabsProps) {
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
        {() => <PlaceholderScreen title="Wealth" />}
      </Tab.Screen>

      <Tab.Screen name="Money">
        {() => <PlaceholderScreen title="Money" />}
      </Tab.Screen>

      <Tab.Screen name="Planning">
        {() => <PlaceholderScreen title="Planning" />}
      </Tab.Screen>

      <Tab.Screen name="Profile">
        {() => <PlaceholderScreen title="Profile" />}
      </Tab.Screen>
    </Tab.Navigator>
  );
}
