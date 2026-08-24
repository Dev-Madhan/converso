# 🎙️ Converso - Real-time AI Teaching Platform

[![Next.js](https://img.shields.io/badge/Next.js-15.5-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-18.2-blue?style=for-the-badge&logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.0-38B2AC?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)
[![Supabase](https://img.shields.io/badge/Supabase-Database-3ECF8E?style=for-the-badge&logo=supabase)](https://supabase.com/)
[![Clerk](https://img.shields.io/badge/Clerk-Auth-6C47FF?style=for-the-badge&logo=clerk)](https://clerk.com/)

Converso is an innovative, real-time AI teaching platform that allows users to create, explore, and interact with specialized AI companions. Whether you're looking to learn a new subject, practice conversational skills, or build your own AI tutor, Converso provides a seamless, voice-enabled experience.

## ✨ Key Features

- **🗣️ Voice-Enabled AI Companions:** Real-time voice interactions powered by Vapi AI.
- **🔐 Secure Authentication:** Seamless user onboarding and session management via Clerk.
- **💾 Real-time Database:** Fast and reliable data storage and retrieval with Supabase.
- **🎨 Modern UI/UX:** Responsive, accessible, and beautiful interfaces built with Tailwind CSS, Radix UI, and Lucide React.
- **🛡️ Error Tracking:** Integrated Sentry for robust error monitoring and debugging.
- **⚡ High Performance:** Built on Next.js 15 App Router with Turbopack for lightning-fast development and rendering.

## 🛠️ Tech Stack

- **Framework:** [Next.js 15](https://nextjs.org/) (App Router)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS 4](https://tailwindcss.com/)
- **Authentication:** [Clerk](https://clerk.com/)
- **Database:** [Supabase](https://supabase.com/)
- **Voice AI:** [Vapi](https://vapi.ai/)
- **UI Components:** [Radix UI](https://www.radix-ui.com/)
- **Forms & Validation:** React Hook Form + Zod
- **Monitoring:** [Sentry](https://sentry.io/)

## 🚀 Getting Started

### Prerequisites

Ensure you have the following installed on your machine:
- Node.js (v18 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/converso.git
   cd converso
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Set up Environment Variables**
   Create a `.env.local` (or `.env`) file in the root directory and configure the following keys:

   ```env
   # Clerk Authentication
   NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
   CLERK_SECRET_KEY=your_clerk_secret_key
   NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
   NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
   NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/
   NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/

   # Supabase Database
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

   # Vapi Voice AI
   NEXT_PUBLIC_VAPI_WEB_TOKEN=your_vapi_web_token
   ```

4. **Run the Development Server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

   Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 📁 Project Structure

```text
├── app/                  # Next.js App Router (Pages, Layouts, API routes)
│   ├── api/              # API endpoints
│   ├── companions/       # AI companion features
│   ├── my-journey/       # User journey and progress
│   ├── sign-in/          # Authentication pages
│   └── subscription/     # Subscription management
├── components/           # Reusable UI components (Navbar, Cards, Forms, etc.)
│   └── ui/               # Base UI elements (Radix primitives)
├── lib/                  # Utility functions, SDK initializations, and server actions
├── public/               # Static assets (images, icons)
├── types/                # TypeScript type definitions
├── constants/            # Application constants and configuration
├── middleware.ts         # Clerk authentication middleware
└── next.config.ts        # Next.js configuration
```

## 🔒 Authentication Flow

Converso leverages **Clerk** for a secure and user-friendly authentication experience:
- Unauthenticated users are directed to the sign-in/sign-up pages.
- Protected routes ensure that only authenticated users can interact with AI companions or view their journeys.
- Clerk components (`<SignInButton />`, `<UserButton />`, `<SignedIn />`, `<SignedOut />`) are utilized throughout the app to seamlessly manage access state.

## 🤝 Contributing

Contributions are welcome! If you'd like to improve the platform, please fork the repository and submit a pull request.

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.
