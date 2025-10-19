# OtakuStream Authentication Setup Guide

## Prerequisites
- Node.js 18+ installed
- MySQL database credentials (already configured)
- Google OAuth credentials (optional)

## Setup Steps

### 1. Install Dependencies
\`\`\`bash
npm install
\`\`\`

### 2. Generate Prisma Client
\`\`\`bash
npm run prisma:generate
\`\`\`

### 3. Push Database Schema
\`\`\`bash
npm run prisma:push
\`\`\`

This will create all necessary tables in your MySQL database:
- `users` - User accounts
- `accounts` - OAuth provider accounts
- `sessions` - User sessions
- `verification_tokens` - Email verification tokens
- `bookmarks` - User bookmarks

### 4. (Optional) Setup Google OAuth
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project
3. Enable Google+ API
4. Create OAuth 2.0 credentials (Web application)
5. Add authorized redirect URIs:
   - `http://localhost:3000/api/auth/callback/google`
   - `https://yourdomain.com/api/auth/callback/google` (for production)
6. Copy Client ID and Client Secret to `.env.local`:
   \`\`\`
   GOOGLE_CLIENT_ID=your_client_id
   GOOGLE_CLIENT_SECRET=your_client_secret
   \`\`\`

### 5. Start Development Server
\`\`\`bash
npm run dev
\`\`\`

Visit `http://localhost:3000` and test the authentication:
- Sign up at `/signup`
- Login at `/login`
- View dashboard at `/dashboard`

## Features

### Email/Password Authentication
- Register with email and password
- Login with credentials
- Password hashing with bcryptjs

### Google OAuth
- One-click Google login
- Automatic account creation

### User Dashboard
- View profile information
- Manage bookmarks
- Access settings

### Protected Routes
- `/dashboard` - User dashboard
- `/bookmarks` - Bookmarked anime
- `/dashboard/settings` - User settings

## Troubleshooting

### "PrismaClient not found" Error
Run: `npm run prisma:generate`

### Database Connection Error
- Verify NEON_DATABASE_URL in `.env.local`
- Check MySQL server is running
- Ensure credentials are correct

### Google OAuth Not Working
- Verify GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET are set
- Check redirect URIs match your domain
- Clear browser cookies and try again

## Database Schema

The Prisma schema includes:
- **User** - User profile with email, name, password
- **Account** - OAuth provider connections
- **Session** - Active user sessions
- **VerificationToken** - Email verification tokens
- **Bookmark** - User anime bookmarks

All tables use MySQL with proper relationships and constraints.
