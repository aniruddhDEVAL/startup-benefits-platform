# Startup Benefits & Partnerships Platform

A premium full-stack web application designed for startup founders to access exclusive SaaS deals and partnerships. Built with a modern tech stack focusing on high-end aesthetics, smooth animations, and robust functionality.

## 🚀 Tech Stack

### Frontend
- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **HTTP Client**: Axios

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB (Mongoose ODM)
- **Authentication**: JWT (JSON Web Tokens)
- **Security**: Bcrypt, Helmet, CORS

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v18+)
- MongoDB (Local or Atlas URI)

### 1. Backend Setup
```bash
cd server
npm install
# Create a .env file (see .env.example or use provided defaults)
npm start
# Server runs on http://localhost:5000
```
*Note: The server includes a seeding script. Run `node seed.js` to populate the database with initial deals.*

### 2. Frontend Setup
```bash
cd client
npm install
npm run dev
# App runs on http://localhost:3000
```

## 📱 Application Flow

1. **Landing Page**: New users arrive at a premium, animated landing page showcasing the value prop.
2. **Authentication**: Users must Register/Login to claim deals.
3. **Deals Browsing**:
   - Deals are listed with "Public" or "Locked" status.
   - Users can filter by Category or Type.
   - **Locked Deals** are restricted to Verified users (Backend enforcement).
4. **Deal Claims**:
   - Eligible users can click "Claim Deal" on the detail page.
   - The system verifies eligibility (User Verified check for Locked deals).
   - On success, the deal is added to the User's claims.
5. **Dashboard**: Users can track their claimed deals and viewing their verification status.

## 🔒 Security & Authorization

- **JWT Authentication**: Secure stateless authentication using Bearer tokens.
- **Role-Based Access**:
  - `isVerified` flag on Users determines access to Premium/Locked deals.
  - Verification is currently manual (db update) to simulate a vetting process.
- **Validation**: Backend validates all inputs and business logic (e.g., duplicate claims).

## ✨ UI/UX Highlights

- **Dark Mode Aesthetic**: Sleek, modern dark interface with purple/blue gradients.
- **Micro-interactions**: Hover effects on cards, buttons, and inputs.
- **Page Transitions**: Smooth entrance animations for content.
- **Responsive**: Fully functional on mobile and desktop.

## ⚠️ Known Limitations & Future Improvements

- **Verification Process**: Currently, users are unverified by default. In a real production app, an admin panel or KYC integration would be needed to toggle `isVerified`.
- **Email Sending**: Use a service like SendGrid to email the actual deal codes/links upon claim. Currently, it just records the claim in the DB.
- **Pagination**: The deals list is currently all-in-one. Pagination should be added for large datasets.

## 🤝 Contribution

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request
