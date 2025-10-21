# MiCanchaApp

This is a Next.js application for booking soccer fields, created with Firebase Studio. It uses Next.js, React, Tailwind CSS, ShadCN UI components, and Firebase for the backend.

## Prerequisites

Before you begin, ensure you have the following installed:
- [Node.js](https://nodejs.org/) (v18 or later recommended)
- [npm](https://www.npmjs.com/get-npm), [yarn](https://yarnpkg.com/), or [pnpm](https://pnpm.io/)

## Getting Started

Follow these steps to get the application running on your local machine.

### 1. Clone the repository

First, clone the project repository to your local machine.

### 2. Install Dependencies

Navigate to the project directory and install the required dependencies using your preferred package manager:

```bash
npm install
# or
yarn install
# or
pnpm install
```

### 3. Set up Firebase

This project is configured to work with Firebase.

1.  **Firebase Project**: Make sure you have a Firebase project created. If not, create one in the [Firebase Console](https://console.firebase.google.com/).
2.  **Firebase Configuration**: The Firebase configuration is located in `src/firebase/config.ts`. The current configuration is connected to a Firebase Studio project. To connect to your own project, replace the credentials with your own Firebase web app configuration.
    ```ts
    // src/firebase/config.ts
    export const firebaseConfig = {
      apiKey: "YOUR_API_KEY",
      authDomain: "YOUR_AUTH_DOMAIN",
      projectId: "YOUR_PROJECT_ID",
      storageBucket: "YOUR_STORAGE_BUCKET",
      messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
      appId: "YOUR_APP_ID"
    };
    ```
3.  **Authentication**: Enable the authentication providers you want to use (e.g., Email/Password, Google) in the Firebase Console under **Authentication > Sign-in method**.
4.  **Firestore Database**: Create a Firestore database in the Firebase Console.
5.  **Firestore Security Rules**: The security rules for this project are in `firestore.rules`. Deploy them to your Firebase project using the Firebase CLI or by copying them into the **Firestore Database > Rules** tab in the Firebase Console.

### 4. Run the Development Server

Once the dependencies are installed and Firebase is configured, you can start the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

The application will be available at [http://localhost:9002](http://localhost:9002).

## Available Scripts

- `dev`: Starts the Next.js development server with Turbopack.
- `build`: Builds the application for production.
- `start`: Starts a production server.
- `lint`: Runs the linter to check for code quality issues.
