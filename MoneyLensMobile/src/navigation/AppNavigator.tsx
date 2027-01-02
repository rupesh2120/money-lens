import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { MainTabs } from './MainTabs';
import { WelcomeScreen } from '../screens/welcome/WelcomeScreen';
import { AddAssetScreen } from '../screens/assets/AddAssetScreen';

import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { useInitialSession } from './useInitialSession';
import { colors } from '../theme/colors';

import { useCallback, useEffect, useRef, useState } from 'react';
import { getAuth, onAuthStateChanged } from '@react-native-firebase/auth';
import { clearUserData } from '../store/clearUserData';
import { useAppDispatch } from '../store/hooks';

import { AssetDetailsScreen } from '../screens/assets/AssetDetailsScreen';

type RootStackParamList = {
  Welcome: undefined;
  MainTabs: undefined;
  AddAsset: undefined;
  AssetDetails: { assetId: string };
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
    <SessionNavigator
      restoredUid={initialScreen === 'welcome' ? undefined : initialScreen.uid}
    />
  );
}

type Session =
  | { mode: 'welcome' | 'guest' }
  | { mode: 'authenticated'; uid: string };

function verifiedSession(): Session {
  const uid = getAuth().currentUser?.uid;
  return uid ? { mode: 'authenticated', uid } : { mode: 'welcome' };
}

function SessionNavigator({ restoredUid }: { restoredUid?: string }) {
  const dispatch = useAppDispatch();
  const [session, setSession] = useState<Session>(() =>
    restoredUid && restoredUid === getAuth().currentUser?.uid
      ? { mode: 'authenticated', uid: restoredUid }
      : { mode: 'welcome' },
  );

  const currentSession = useRef(session);
  const changeSession = useCallback(
    (next: Session) => {
      // A callback from a previous screen must not reset the current account.
      if (currentSession.current !== session) return;
      currentSession.current = next;
      dispatch(clearUserData());
      setSession(next);
    },
    [dispatch, session],
  );

  useEffect(() => {
    if (session.mode !== 'authenticated') return;
    // A different identity must pass verification before accessing these tabs.
    let active = true;
    const unsubscribe = onAuthStateChanged(getAuth(), user => {
      if (active && user?.uid !== session.uid) {
        changeSession({ mode: 'welcome' });
      }
    });
    return () => {
      active = false;
      unsubscribe();
    };
  }, [changeSession, session]);

  return (
    <NavigationContainer>
      <Stack.Navigator
        key={session.mode}
        screenOptions={{ headerShown: false }}
      >
        {session.mode === 'welcome' ? (
          <Stack.Screen name="Welcome">
            {() => (
              <WelcomeScreen
                onSkip={() => changeSession({ mode: 'guest' })}
                onSignedIn={() => changeSession(verifiedSession())}
              />
            )}
          </Stack.Screen>
        ) : (
          <>
            <Stack.Screen name="MainTabs" options={{ title: 'Home' }}>
              {({ navigation }) => (
                <MainTabs
                  guest={session.mode === 'guest'}
                  onOpenAsset={assetId =>
                    navigation.navigate('AssetDetails', { assetId })
                  }
                  onAddAsset={() => navigation.navigate('AddAsset')}
                  onSignedOut={() => changeSession({ mode: 'welcome' })}
                />
              )}
            </Stack.Screen>
            <Stack.Screen
              name="AssetDetails"
              options={{
                headerShown: true,
                title: 'Asset details',
                headerBackVisible: true,
              }}
            >
              {({ route }) => (
                <AssetDetailsScreen assetId={route.params.assetId} />
              )}
            </Stack.Screen>
            <Stack.Screen
              name="AddAsset"
              options={{
                headerShown: true,
                title: 'Add asset',
                headerBackVisible: true,
              }}
            >
              {({ navigation }) => (
                <AddAssetScreen
                  uid={
                    session.mode === 'authenticated' ? session.uid : undefined
                  }
                  onSaved={() => navigation.goBack()}
                />
              )}
            </Stack.Screen>
          </>
        )}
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
