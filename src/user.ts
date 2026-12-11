import { Schema, model, Model } from 'mongoose';

export interface IUser {
  name: string;
  postCount?: number;
}

const UserSchema = new Schema<IUser>({
  name: {
    type: String,
    validate: {
      validator: (name: string) => name.length > 2,
      message: 'Name must be longer than 2 characters.'
    },
    required: [true, 'Name is required.']
  },
  postCount: Number
});

const User: Model<IUser> = model<IUser>('user', UserSchema);

export default User;
