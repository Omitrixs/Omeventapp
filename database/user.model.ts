import { Schema, model, models, Document } from 'mongoose';

export type UserRole = 'user' | 'admin';

export interface IUser extends Document {
  clerkId: string;
  email: string;
  role: UserRole;
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema = new Schema<IUser>(
  {
    clerkId: { type: String, required: true, unique: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    role: { type: String, enum: ['user', 'admin'], default: 'user', required: true },
  },
  { timestamps: true }
);

const User = models.User || model<IUser>('User', UserSchema);

export default User;