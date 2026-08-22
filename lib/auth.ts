import { auth, currentUser } from '@clerk/nextjs/server';

import User from '@/database/user.model';
import connectDB from '@/lib/mongodb';

export async function getCurrentDatabaseUser() {
  const { userId } = await auth();
  if (!userId) return null;

  const clerkUser = await currentUser();
  const email = clerkUser?.primaryEmailAddress?.emailAddress;
  if (!email) throw new Error('A verified email address is required');

  await connectDB();
  return User.findOneAndUpdate(
    { clerkId: userId },
    { $set: { email: email.toLowerCase() }, $setOnInsert: { clerkId: userId, role: 'user' } },
    { upsert: true, new: true, setDefaultsOnInsert: true }
  );
}