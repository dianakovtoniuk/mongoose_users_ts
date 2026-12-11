import assert from 'assert';
import User from '../src/user';
import BlogPost from '../src/blogPost';

describe('Middleware', () => {
  let joe: InstanceType<typeof User>;

  beforeEach(async () => {
    joe = new User({ name: 'Joe' });
    const blogPost = new BlogPost({ title: 'JS is Great', content: 'Yep it really is' });

    joe.blogPosts.push(blogPost._id);

    await Promise.all([joe.save(), blogPost.save()]);
  });

  it('users clean up dangling blogposts on remove', async () => {
    await joe.deleteOne();

    assert((await BlogPost.countDocuments()) === 0);
  });
});
