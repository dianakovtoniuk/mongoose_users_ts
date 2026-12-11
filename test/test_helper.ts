import mongoose from 'mongoose';

before(async () => {
  await mongoose.connect('mongodb://localhost/users_test');
});

beforeEach(async () => {
  const { users, comments, blogposts } = mongoose.connection.collections;

  // Collections may not exist before the first run
  for (const collection of [users, comments, blogposts]) {
    await collection?.drop().catch(() => {});
  }
});

after(async () => {
  await mongoose.disconnect();
});
