import { Schema, model, Model, Types } from 'mongoose';
import PostSchema, { Post } from './post';

export interface IUser {
  name: string;
  postCount?: number;
  posts: Types.DocumentArray<Post>;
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
  postCount: Number,
  posts: [PostSchema]
});

const User: Model<IUser> = model<IUser>('user', UserSchema);

export default User;
