import { Schema, model, Types } from 'mongoose';

export interface IBlogPost {
  title?: string;
  content?: string;
  comments: Types.Array<Types.ObjectId>;
}

const BlogPostSchema = new Schema<IBlogPost>({
  title: String,
  content: String,
  comments: [{ type: Schema.Types.ObjectId, ref: 'comment' }]
});

const BlogPost = model<IBlogPost>('blogPost', BlogPostSchema);

export default BlogPost;
