# Converso - Real-time AI Teaching Platform

## Overview
Converso is a real-time AI teaching platform that allows users to create and interact with AI companions.

## Authentication
This project uses [Clerk](https://clerk.com/) for authentication. Clerk provides a complete authentication and user management solution.

## Getting Started

### Prerequisites
- Node.js (version 18 or higher)
- npm or yarn

### Installation
1. Clone the repository
2. Install dependencies:
```bash
npm install
# or
yarn install
```

### Environment Variables
Create a `.env` file in the root directory with the following variables:
```
# Clerk Authentication
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_publishable_key
CLERK_SECRET_KEY=your_secret_key

# Clerk URLs
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/
```

You can get your Clerk API keys by signing up at [clerk.com](https://clerk.com) and creating a new application.

### Running the Development Server
```bash
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Authentication Details

### Authentication Components
The following Clerk components are used in the application:
- `SignInButton`: Button to sign in
- `SignUpButton`: Button to sign up
- `UserButton`: Button to access user profile and sign out
- `SignedIn`: Wrapper component to show content only to signed-in users
- `SignedOut`: Wrapper component to show content only to signed-out users

### Authentication Flow
1. Users can sign up or sign in using the buttons in the navigation bar
2. After signing in, users will see their user profile button
3. Users can sign out by clicking on their user profile button and selecting "Sign out"

## Project Structure
- `app/`: Next.js App Router pages and layouts
- `components/`: Reusable UI components
- `public/`: Static assets
- `middleware.ts`: Clerk authentication middleware
