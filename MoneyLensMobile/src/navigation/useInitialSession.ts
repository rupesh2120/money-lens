import { useEffect, useState } from 'react';
import { getAuth, onAuthStateChanged } from '@react-native-firebase/auth';
import { verifyBackendSession } from '../services/sessionService';

type InitialScreen = 'loading' | 'welcome' | { uid: string };

export function useInitialSession(): InitialScreen {
  const [initialScreen, setInitialScreen] = useState<InitialScreen>('loading');

  useEffect(() => {
    const auth = getAuth();
    let active = true;
    let finished = false;
    let latestCheck = 0;

    const unsubscribe = onAuthStateChanged(auth, user => {
      if (finished) return;

      const check = ++latestCheck;

      if (!user) {
        finished = true;
        setInitialScreen('welcome');
        return;
      }

      const uid = user.uid;
      async function checkSession() {
        try {
          await verifyBackendSession();

          if (
            active &&
            check === latestCheck &&
            auth.currentUser?.uid === uid
          ) {
            finished = true;
            setInitialScreen({ uid });
          }
        } catch {
          if (
            active &&
            check === latestCheck &&
            auth.currentUser?.uid === uid
          ) {
            finished = true;
            setInitialScreen('welcome');
          }
        }
      }

      checkSession();
    });

    return () => {
      active = false;
      unsubscribe();
    };
  }, []);

  return initialScreen;
}
