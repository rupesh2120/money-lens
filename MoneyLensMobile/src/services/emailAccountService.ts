import {
  createUserWithEmailAndPassword,
  getAuth,
  sendPasswordResetEmail,
} from '@react-native-firebase/auth';

export function createEmailAccount(email: string, password: string) {
  return createUserWithEmailAndPassword(
    getAuth(),
    email.trim(),
    password,
  );
}

export function sendPasswordReset(email: string) {
  return sendPasswordResetEmail(getAuth(), email.trim());
}