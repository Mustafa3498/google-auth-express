# Google Authentication System

A secure authentication system built with **Node.js**, **Express.js**, **MongoDB**, **Passport.js**, and **Google OAuth 2.0**.

## Features

- User Registration
- User Login
- Continue with Google
- Google OAuth Authentication
- MongoDB Database Integration
- Session Authentication
- Protected Dashboard
- Logout Functionality

---

## Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- Passport.js
- Google OAuth 2.0
- Express Session
- bcryptjs
- EJS
- Tailwind CSS

---

## Installation

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/google-auth-express.git
```

### 2. Move into the Project Folder

```bash
cd google-auth-express
```

### 3. Install Dependencies

```bash
npm install
```

---

## Environment Variables

Create a `.env` file in the project root.

Copy the values from `.env.example` and replace them with your own credentials.

Example:

```env
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
CALLBACK_URL=http://localhost:3000/auth/google/callback
SESSION_SECRET=your_session_secret
MONGO_URI=your_mongodb_connection_string
PORT=3000
```

---

## Google OAuth Setup

1. Go to Google Cloud Console.
2. Create a new project.
3. Enable Google OAuth.
4. Create OAuth 2.0 Credentials.
5. Add the following Authorized Redirect URI:

```text
http://localhost:3000/auth/google/callback
```

6. Copy the Client ID and Client Secret into your `.env` file.

---

## MongoDB Setup

Create a MongoDB Atlas cluster or use a local MongoDB server.

Copy your MongoDB connection string into:

```env
MONGO_URI=your_connection_string
```

---

## Run the Project

Start the server:

```bash
npm start
```

If you are using Nodemon:

```bash
npx nodemon server.js
```

Server will run at:

```
http://localhost:3000
```

---

## Project Structure

```
google-auth-express
│
├── config
│   ├── db.js
│   └── passport.js
│
├── controllers
│   └── authController.js
│
├── models
│   └── User.js
│
├── routes
│   └── auth.js
│
├── views
│   ├── login.ejs
│   ├── register.ejs
│   ├── dashboard.ejs
│   └── partials
│
├── .env.example
├── package.json
├── server.js
└── README.md
```

---

## Default Flow

1. Register a new account.
2. Login using Email & Password.
3. Or login using Google OAuth.
4. After successful authentication, the user is redirected to the Dashboard.
5. Logout ends the session.

---

## Author

**Mustafa Umer**