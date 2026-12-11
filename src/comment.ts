import { Schema, model, Types } from 'mongoose';

export interface IComment {
  content?: string;
  user?: Types.ObjectId;
}

const CommentSchema = new Schema<IComment>({
  content: String,
  user: { type: Schema.Types.ObjectId, ref: 'user' }
});

const Comment = model<IComment>('comment', CommentSchema);

export default Comment;
