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

UserSchema.pre('deleteOne', { document: true, query: false }, async function () {
  // Looked up by name to avoid a direct dependency between the models
  const BlogPost = model('blogPost');

  await BlogPost.deleteMany({ _id: { $in: this.blogPosts } });
});

const User = model<IUser, UserModel>('user', UserSchema);

export default User;
