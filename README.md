# Lab 14.2: Secure Record Storage

## Project Overview

Secure Record Storage is a RESTful API that allows authenticated users to create, retrieve, update, and delete private notes while ensuring that users can only access and manage their own records.

The application demonstrates the difference between authentication and authorization through JSON Web Tokens (JWT) and ownership-based access control.

## Features

- Secure user registration and login using bcrypt password hashing and JWT authentication.
- Private note creation, retrieval, updating, and deletion through RESTful API endpoints.
- Ownership-based authorization using Mongoose ObjectId references to protect individual user records.
- Authentication middleware, HTTP status codes, and error handling to prevent unauthorized access.

## Technologies Used

- JavaScript (ES Modules)
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- bcrypt
- jsonwebtoken
- dotenv
- Postman
- Git and GitHub

## Installation and Setup

### 1. Clone the repository

`git clone https://github.com/BallNChain24FEnd/AshleyWhite-Lab-14.2_secure-record-storage-CRUD.git`

Navigate into the cloned project directory.

### 2. Install dependencies

`npm install`

### 3. Configure environment variables

Create a `.env` file in the root directory using the following structure:

```env
PORT=3019
MONGO_URI=YOUR_MONGODB_CONNECTION_STRING
JWT_SECRET=YOUR_SECRET_KEY
```

Replace the placeholder values with your own MongoDB connection string and JWT secret.

The `.env` file is excluded from version control to protect sensitive information.

### 4. Start the server

`npm start`

The server runs at:

`http://localhost:3019`

## API Endpoints

All note endpoints require a valid JWT through the Authorization header.

`Authorization: Bearer YOUR_JWT_TOKEN`

## Authentication and Authorization

Authentication verifies the identity of a user through their login credentials and JWT.

Authorization determines whether an authenticated user has permission to access or modify a particular record.

## Testing

The application was tested using the Postman extension in Visual Studio Code.

Two separate user accounts were used to verify authentication, CRUD functionality, and ownership-based authorization.

All 12 planned tests passed successfully.

See [TESTING.md](TESTING.md) for detailed testing results.

## Resources

- [Node.js Documentation](https://nodejs.org/docs/latest/api/)
- [Express.js Documentation](https://expressjs.com/)
- [Mongoose Documentation](https://mongoosejs.com/docs/)
- [MongoDB Atlas Documentation](https://www.mongodb.com/docs/atlas/)
- [JSON Web Token Documentation](https://github.com/auth0/node-jsonwebtoken)
- [bcrypt Documentation](https://github.com/kelektiv/node.bcrypt.js)
- [Postman Documentation](https://learning.postman.com/)

Additional guidance was provided through Per Scholas Module 14 lessons and instructor authentication examples.
