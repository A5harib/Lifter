# 🏋️‍♂️ LiftLogger

A premium gym lift logging application built with Next.js, Convex, and Clerk.

## Features
- **Modern UI**: Dark mode with glassmorphism and smooth animations.
- **Mobile Optimized**: Bottom navigation and touch-friendly interface.
- **Progress Tracking**: Visual graphs of your strength over time.
- **1RM Calculator**: Automatic estimation of your One Rep Max using the Epley formula.
- **Data Import**: Easily migrate your history from JSON files.
- **Secure Auth**: Powered by Clerk.
- **Real-time DB**: Powered by Convex.

## Setup Instructions

### 1. Clerk Setup
1. Create a [Clerk](https://clerk.com) account.
2. Create a new application.
3. Get your **Publishable Key** and **Secret Key**.

### 2. Convex Setup
1. Create a [Convex](https://convex.dev) account.
2. Initialize Convex in this project:
   ```bash
   npx convex dev
   ```

### 3. Environment Variables
Create a `.env.local` file in the root directory (use `.env.local.example` as a template):
```env
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_key
CLERK_SECRET_KEY=your_secret
NEXT_PUBLIC_CONVEX_URL=your_convex_url
```

### 4. Install & Run
```bash
npm install
npm run dev
```

## Migration
To import your training data:
1. Sign in to the app.
2. Go to the **Stats** tab.
3. Scroll to the bottom and use the **Import Training Data** section to upload your `csvjson.json` file.
