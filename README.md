# Mongoose Users TS

MongoDB data modeling with Mongoose and TypeScript, covered by Mocha tests.

## Features

- CRUD operations
- Schema validation
- Embedded subdocuments and virtual fields
- Associations between users, blog posts and comments
- Nested population
- Cleanup middleware on user deletion

## Tech Stack

TypeScript, Node.js, MongoDB, Mongoose, Mocha

## Getting Started

Requires Node.js and MongoDB running locally.

    npm install
    npm test

Tests use the `users_test` database and drop its collections before each test.

## Scripts

- `npm test` runs the tests once
- `npm run test:watch` reruns tests on changes
- `npm run typecheck` checks types
