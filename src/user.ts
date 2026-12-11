import { Schema, model, Model, Types } from 'mongoose';
import PostSchema, { Post } from './post';

export interface IUser {
  name: string;
  posts: Types.DocumentArray<Post>;
  likes?: number;
  blogPosts: Types.Array<Types.ObjectId>;
}

interface UserVirtuals {
  postCount: number;
}

type UserModel = Model<IUser, {}, {}, UserVirtuals>;

const UserSchema = new Schema<IUser, UserModel, {}, {}, UserVirtuals>({
  name: {
    type: String,
    validate: {
      validator: (name: string) => name.length > 2,
      message: 'Name must be longer than 2 characters.'
    },
    required: [true, 'Name is required.']
  },
  posts: [PostSchema],
  likes: Number,
  blogPosts: [{ type: Schema.Types.ObjectId, ref: 'blogPost' }]
});

UserSchema.virtual('postCount').get(function () {
  return this.posts.length;
});

const User = model<IUser, UserModel>('user', UserSchema);

export default User;
