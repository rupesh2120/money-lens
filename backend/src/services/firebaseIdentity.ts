import {getApps, initializeApp} from 'firebase-admin/app';
import {getAuth} from 'firebase-admin/auth';

export async function verifyFirebaseIdentity(token: string): Promise<void> {
  const projectId = process.env.FIREBASE_PROJECT_ID;

  if (!projectId) {
    throw new Error('FIREBASE_PROJECT_ID is missing');
  }

  const existingApp = getApps().find(app => app.name === 'moneylens');
  const firebaseApp =
    existingApp ?? initializeApp({projectId}, 'moneylens');

  await getAuth(firebaseApp).verifyIdToken(token);
}