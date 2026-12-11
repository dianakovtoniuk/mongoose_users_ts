import assert from 'assert';
import User, { IUser } from '../src/user';
import BlogPost, { IBlogPost } from '../src/blogPost';
import Comment, { IComment } from '../src/comment';

type PopulatedComment = Omit<IComment, 'user'> & { user: IUser };
type PopulatedBlogPost = Omit<IBlogPost, 'comments'> & { comments: PopulatedComment[] };

describe('Associations', () => {
  beforeEach(async () => {
    const joe = new User({ name: 'Joe' });
    const blogPost = new BlogPost({ title: 'JS is Great', content: 'Yep it really is' });
    const comment = new Comment({ content: 'Congrats on great post' });

    joe.blogPosts.push(blogPost._id);
    blogPost.comments.push(comment._id);
    comment.user = joe._id;

    await Promise.all([joe.save(), blogPost.save(), comment.save()]);
  });

  it('saves a relation between a user and a blogpost', async () => {
    const user = await User.findOne({ name: 'Joe' })
      .populate<{ blogPosts: IBlogPost[] }>('blogPosts');

    assert(user!.blogPosts[0].title === 'JS is Great');
  });

  it('saves a full relation graph', async () => {
    const user = await User.findOne({ name: 'Joe' })
      .populate<{ blogPosts: PopulatedBlogPost[] }>({
        path: 'blogPosts',
        populate: {
          path: 'comments',
          model: 'comment',
          populate: { path: 'user', model: 'user' }
        }
      });

    assert(user!.name === 'Joe');
    assert(user!.blogPosts[0].title === 'JS is Great');
    assert(user!.blogPosts[0].comments[0].content === 'Congrats on great post');
    assert(user!.blogPosts[0].comments[0].user.name === 'Joe');
  });
});
