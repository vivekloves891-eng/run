# KV Luxury Website - Authentication Setup

## Overview
Successfully implemented an invite-only authentication system for the KV luxury website using NextAuth.js and Prisma with SQLite database.

## Features Implemented

### 🔐 Authentication System
- **NextAuth.js** with custom credentials provider
- **Invite code validation** with expiration dates
- **Protected routes** with session management
- **SQLite database** for user and invite code storage

### 🎨 User Experience
- **Luxury dark theme** with gold accents (#C6A75E)
- **Responsive design** with Tailwind CSS
- **Elegant sign-in page** with invite code input
- **Personalized welcome** for authenticated users
- **Sign out functionality** in navigation

### 📊 Database Schema
- **User model** with email, name, and session data
- **InviteCode model** with unique codes, expiration, and usage tracking
- **Session management** with secure token handling

## Sample Invite Codes
The following invite codes have been created for testing:
- `KV2024VIP`
- `EXCLUSIVE24`
- `LUXURYKV24`

## How to Use

1. **Visit the website** at http://localhost:3000
2. **Click "Request Access"** to go to the sign-in page
3. **Enter your details**:
   - Full Name
   - Email Address
   - Invite Code (use one of the sample codes above)
4. **Submit** to authenticate and access the full website

## Authentication Flow
1. User enters credentials + invite code
2. System validates invite code (exists, not used, not expired)
3. Invite code is marked as used
4. User account is created or updated
5. Session is established
6. User is redirected to the protected main page

## Admin Features
- **Generate new invite codes** via `/api/admin/generate-codes`
- **Validate invite codes** via `/api/validate-invite`
- **Track usage** and expiration dates

## Security Features
- **One-time use** invite codes
- **Expiration dates** for time-limited access
- **Secure session management** with NextAuth
- **Protected API routes** for admin functions

## Technical Stack
- **Next.js 16** for React framework
- **NextAuth.js 4** for authentication
- **Prisma 7** for database ORM
- **SQLite** for local database
- **Tailwind CSS** for styling
- **TypeScript** for type safety

## Development Commands
```bash
npm run dev          # Start development server
npm run build        # Build for production
npx prisma studio   # Open database viewer
```

The authentication system is now fully functional and ready for use!
