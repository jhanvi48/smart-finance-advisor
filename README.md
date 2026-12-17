# Smart Personal Finance Advisor PWA

A production-grade, AI-powered financial management application built for final year BSc. IT project.

## Tech Stack
- **Frontend**: React.js, Tailwind CSS, Vite, Recharts, Framer Motion
- **Backend**: Node.js, Express.js, Socket.io, Prisma ORM
- **Database**: PostgreSQL
- **AI**: OpenAI GPT-4o (Function Calling)
- **Auth**: AWS Cognito

## Getting Started

### Prerequisites
- Node.js (v18+)
- PostgreSQL instance
- OpenAI API Key
- AWS Cognito User Pool

### Installation

1. **Clone the repository**
2. **Setup Server**
   ```bash
   cd server
   npm install
   # Create a .env file and add your credentials
   npx prisma generate
   npx prisma db push
   npm run dev
   ```
3. **Setup Client**
   ```bash
   cd client
   npm install
   npm run dev
   ```

## Core Architecture
### Automatic User Synchronization & Role Management
The application uses a "Just-in-Time" synchronization strategy. When a user authenticates via AWS Cognito or Social Login (GitHub/Google), the backend `authMiddleware` automatically:
1.  **Silent Auto-Confirmation**: Programmatically confirms the user in Cognito to bypass manual email verification steps.
2.  **Database Sync**: Upserts the full user record (Email, Name, Provider) into PostgreSQL.
3.  **Request Decoration**: Attaches the complete DB user record (including the `role` field) to every request for instant access in the frontend.

## Features
- **UI Security**: Advanced signup flow with "Confirm Password" and visibility toggles.
- **Profile Management**: Dedicated high-fidelity profile page for managing secure identity data.
- **Custom AI Chatbot**: Personalized AI advisor with context-aware financial suggestions.
- **Intelligent Search**: Advanced real-time transaction filtering by description, category, and type.
- **Admin Control Center**: Integrated user management system to oversee activity and manage member accounts.
- **Financial Scenarios**: "What-If" simulator to project long-term wealth growth based on savings adjustments.
- **Intelligent Reports**: Instant PDF/CSV generation of financial history for tax or auditing purposes.
- **Easy Cloud Deployment**: Pre-configured with Render Blueprints and Vercel optimization for 1-click launch.

## Deployment

### Backend (Render)
1. Use the "Blueprint" feature with the included `render.yaml`.
2. Provide your Neon `DATABASE_URL` and AWS/Cognito/OpenAI keys.

### Frontend (Vercel)
1. Connect your repo and set `VITE_API_URL` to your Render service address.
2. Update the `destination` in `vercel.json` to point to your backend.

### Final Steps
- Update Cognito Callback URLs to your Vercel production domain.
- Update GitHub OAuth Callback URL to your Render production domain.
