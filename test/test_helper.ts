import mongoose from 'mongoose';

before(async () => {
  await mongoose.connect('mongodb://localhost/users_test');
});

beforeEach(async () => {
  // The collection does not exist before the first run
  await mongoose.connection.collections.users?.drop().catch(() => {});
});

after(async () => {
  await mongoose.disconnect();
});
