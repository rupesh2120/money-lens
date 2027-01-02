import {useState} from 'react';
import {
  createEmailAccount,
  sendPasswordReset,
} from '../../services/emailAccountService';
import {
  signOutCurrentUser,
  verifyBackendSession,
} from '../../services/sessionService';
import {EmailVerificationRequired} from '../../services/authErrors';

export function useEmailAccount() {
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function createAccount(
    email: string,
    password: string,
  ): Promise<boolean> {
    setMessage(null);
    setError(null);

    if (!email.trim() || !password) {
      setError('Enter your email address and password.');
      return false;
    }

    setIsLoading(true);
    let accountCreated = false;

    try {
      await createEmailAccount(email, password);
      accountCreated = true;

      await verifyBackendSession({sendVerification: true});
      return true;
    } catch (accountError) {
      if (accountCreated) {
        try {
          await signOutCurrentUser();
        } catch {
          // Keep the original error message.
        }
      }

      setError(
        accountError instanceof EmailVerificationRequired
          ? 'Check your email for a verification link, then sign in.'
          : accountCreated
          ? 'Your account was created, but sign-in could not finish. Try signing in again.'
          : 'Unable to create the account. Check your details and try again.',
      );

      return false;
    } finally {
      setIsLoading(false);
    }
  }

  async function resetPassword(email: string): Promise<void> {
    setMessage(null);
    setError(null);

    if (!email.trim()) {
      setError('Enter your email address first.');
      return;
    }

    setIsLoading(true);

    try {
      await sendPasswordReset(email);
      setMessage(
        'If an account exists for this email, a reset link will be sent.',
      );
    } catch {
      setError('Unable to request a reset link. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }

  function clearFeedback() {
    setMessage(null);
    setError(null);
  }

  return {createAccount, resetPassword, clearFeedback, isLoading, message, error};
}
