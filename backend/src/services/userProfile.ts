import {User} from '../models/user';

export type UserProfile = {
  id: string;
  currency: string;
};

export async function findOrCreateUserProfile(
  firebaseUid: string,
): Promise<UserProfile> {
  // Wait for the model's unique index before creating profiles.
  await User.init();

  const user = await User.findOneAndUpdate(
    {authProviderId: firebaseUid},
    {
      $setOnInsert: {
        authProviderId: firebaseUid,
        currency: 'INR',
      },
    },
    {
      upsert: true,
      new: true,
      runValidators: true,
      setDefaultsOnInsert: true,
    },
  );

  if (!user) {
    throw new Error('Could not load user profile');
  }

  return {
    id: user._id.toString(),
    currency: user.currency,
  };
}