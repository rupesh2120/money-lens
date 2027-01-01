import {
  getAuth,
  signInWithEmailAndPassword,
} from '@react-native-firebase/auth';

export function signInWithEmail(email: string, password: string) {
  return signInWithEmailAndPassword(
    getAuth(),
    email.trim(),
    password,
  );
}