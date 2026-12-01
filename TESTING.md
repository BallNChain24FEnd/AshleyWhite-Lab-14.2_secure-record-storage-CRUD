# Lab 14.2: API Testing Documentation

## Testing Overview

The Secure Record Storage API was tested using the Postman extension in Visual Studio Code. Testing focused on user registration, JWT authentication, CRUD operations, ownership-based authorization, and protection against unauthenticated access.

## Testing Environment

- Server: Express.js
- Database: MongoDB Atlas
- Testing tool: Postman
- Base URL: http://localhost:3019
- Authentication: JWT Bearer Token
- JWT expiration: Two hours

## Test Accounts

Two separate test accounts were created to demonstrate ownership-based authorization.

| Account | Username | Purpose |
|---|---|---|
| User A | userA | Creates, retrieves, updates, and deletes personal notes |
| User B | userB | Verifies that another user's private notes cannot be accessed or modified |

Passwords, JWT tokens, and database credentials are intentionally excluded from this documentation.

## Authentication Tests

| Test | Description | Method | Endpoint | Expected Status | Actual Status | Result |
|---|---|---|---|---|---|---|
| 1 | Register User A | POST | /api/users/register | 201 | 201 | Passed |
| 2 | Register User B | POST | /api/users/register | 201 | 201 | Passed |
| 3 | Login User A | POST | /api/users/login | 200 | 200 | Passed |
| 4 | Login User B | POST | /api/users/login | 200 | 200 | Passed |

Both users successfully registered and authenticated using their credentials.

## Secure CRUD and Authorization Tests

| Test | Description | Method | Endpoint | Expected Status | Actual Status | Result |
|---|---|---|---|---|---|---|
| 5 | Create Note - User A | POST | /api/notes | 201 | 201 | Passed |
| 6 | Get All Notes - User A | GET | /api/notes | 200 | 200 | Passed |
| 7 | Get All Notes - User B | GET | /api/notes | 200 | 200 | Passed |
| 8 | Unauthorized Update - User B | PUT | /api/notes/:id | 403 | 403 | Passed |
| 9 | Unauthorized Delete - User B | DELETE | /api/notes/:id | 403 | 403 | Passed |
| 10 | Authorized Update - User A | PUT | /api/notes/:id | 200 | 200 | Passed |
| 11 | Authorized Delete - User A | DELETE | /api/notes/:id | 200 | 200 | Passed |
| 12 | Access Without Authentication | GET | /api/notes | 401 | 401 | Passed |
