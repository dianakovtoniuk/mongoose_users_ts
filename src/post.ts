import { Schema } from 'mongoose';

export interface Post {
  title?: string;
}

const PostSchema = new Schema<Post>({
  title: String
});

export default PostSchema;
