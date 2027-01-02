import { getApps, initializeApp } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";

import {
  allowUnverifiedTestUser,
  requireVerifiedEmailForPassword,
} from "./identityPolicy";

export async function verifyFirebaseIdentity(
  token: string,
): Promise<{ uid: string }> {
  const projectId = process.env.FIREBASE_PROJECT_ID;

  if (!projectId) {
    throw new Error("FIREBASE_PROJECT_ID is missing");
  }

  const existingApp = getApps().find((app) => app.name === "moneylens");
  const firebaseApp = existingApp ?? initializeApp({ projectId }, "moneylens");

  const decoded = await getAuth(firebaseApp).verifyIdToken(token);

  // TODO: Remove this development-only bypass before release.
  const allowUnverified = allowUnverifiedTestUser(
    process.env.APP_ENV,
    process.env.ALLOW_UNVERIFIED_TEST_USERS,
  );

  if (!allowUnverified) {
    requireVerifiedEmailForPassword({
      signInProvider: decoded.firebase.sign_in_provider,
      emailVerified: decoded.email_verified,
    });
  }

  return { uid: decoded.uid };
}
