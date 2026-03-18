# SWI-Prolog Compiler by Ahmad Raza

A full-stack web application that allows users to write, execute, and save Prolog code directly in the browser.

## Features

- **Online Compiler:** Write and execute SWI-Prolog code instantly.
- **Monaco Editor:** Syntax highlighting and line numbers for Prolog.
- **User Authentication:** Sign up, log in, and reset passwords using Firebase Auth (Email/Password & Google).
- **Cloud Storage:** Save, edit, and manage your Prolog programs in Firebase Firestore.
- **Secure Execution:** Backend runs Prolog code in isolated temporary files with timeouts.

## Tech Stack

- **Frontend:** React, Vite, TailwindCSS, Monaco Editor, React Router
- **Backend:** Node.js, Express.js
- **Database & Auth:** Firebase (Firestore, Authentication)
- **Deployment:** Docker (Backend), Vercel (Frontend)

## Setup Instructions

### 1. Firebase Setup
1. Create a Firebase project at [console.firebase.google.com](https://console.firebase.google.com/).
2. Enable **Authentication** (Email/Password & Google providers).
3. Enable **Firestore Database**.
4. Copy your Firebase configuration and add it to `.env` (copy from `.env.example`).
5. **Important:** You will need to create a composite index in Firestore for the `programs` collection:
   - Collection ID: `programs`
   - Fields to index: `userId` (Ascending), `updatedAt` (Descending)

### 2. Local Development
1. Install dependencies: `npm install`
2. Ensure you have SWI-Prolog installed on your machine (`swipl` command must be available).
3. Start the development server: `npm run dev`

### 3. Docker Deployment
The included `Dockerfile` sets up a Node.js environment with SWI-Prolog installed.

1. Build the image: `docker build -t swi-prolog-compiler .`
2. Run the container: `docker run -p 3000:3000 swi-prolog-compiler`

## API Endpoints

- `POST /api/run`: Executes Prolog code.
  - Body: `{ "code": "parent(john, mary).", "query": "parent(john, X)." }`
  - Response: `{ "output": "X = mary." }`
