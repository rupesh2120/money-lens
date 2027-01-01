import {useState} from 'react';
import {signInWithEmail} from '../../services/authService';
import {
  signOutCurrentUser,
  verifyBackendSession,
} from '../../services/sessionService';

export function useEmailSignIn() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function signIn(email: string, password: string): Promise<boolean> {
    if (!email.trim() || !password) {
      setError('Enter your email address and password.');
      return false;
    }

    setError(null);
    setIsLoading(true);

    let firebaseSignedIn = false;

    try {
      await signInWithEmail(email, password);
      firebaseSignedIn = true;

      await verifyBackendSession();
      return true;
    } catch {
      if (firebaseSignedIn) {
        try {
          await signOutCurrentUser();
        } catch {
          // Keep the original sign-in failure message.
        }
      }

      setError('Unable to sign in. Check your details and connection.');
      return false;
    } finally {
      setIsLoading(false);
    }
  }

  return {signIn, isLoading, error};
}