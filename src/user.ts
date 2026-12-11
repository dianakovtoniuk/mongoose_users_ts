import { Schema, model, Model } from 'mongoose';

export interface IUser {
  name?: string;
}

const UserSchema = new Schema<IUser>({
  name: String
});

const User: Model<IUser> = model<IUser>('user', UserSchema);

export default User;
