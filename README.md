# Interview AI (Resume Analyzer)

A full-stack web application designed to help job seekers generate comprehensive, AI-driven interview preparation reports. By uploading a resume and providing a job description, the platform leverages Google's Gemini AI to analyze your profile and provide a tailored interview roadmap.

## 🚀 Features

- **User Authentication:** Secure registration and login system utilizing JWT cookies and bcrypt.
- **AI-Powered Analysis:** Leverages the Google GenAI (`gemini-3.6-flash`) model to analyze resumes against job descriptions.
- **Detailed Reports:**
  - **Match Score:** A percentage representing how well your profile matches the role.
  - **Technical & Behavioral Questions:** Custom questions with intended answers/intentions.
  - **Skill Gap Analysis:** Highlights missing skills and categorizes them by severity.
  - **Preparation Plan:** A day-by-day task-oriented roadmap to prepare for the interview.
- **PDF Export:** Download your personalized interview reports as a polished PDF.
- **Dashboard:** A centralized dashboard to view, manage, and delete your past evaluations.

## 🛠️ Tech Stack

### Frontend
- **Framework:** React 19 (via Vite)
- **Styling:** Tailwind CSS (Modern, dark-themed glassmorphic UI)
- **Routing:** React Router v7
- **HTTP Client:** Axios (Configured for credentials/cookies)

### Backend
- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB (via Mongoose)
- **AI Integration:** Google GenAI SDK
- **File Parsing:** `multer` (file uploads) and `pdf-parse` (extracting text from PDFs)
- **PDF Generation:** Puppeteer

## 💻 Getting Started

### Prerequisites
- Node.js (v18+ recommended)
- MongoDB Cluster (e.g., MongoDB Atlas)
- Google Gemini API Key

### Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the `backend` root and configure the following variables:
   ```env
   PORT=3000
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret
   GEMINI_API_KEY=your_gemini_api_key
   FRONTEND_URL=http://localhost:5173
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```

### Frontend Setup
1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the `frontend` root:
   ```env
   VITE_API_URL=http://localhost:3000
   ```
4. Start the Vite development server:
   ```bash
   npm run dev
   ```

## 🌐 Deployment
This project is configured to easily deploy to cloud hosting providers:
- **Backend:** Configured for [Render](https://render.com/). Add a `start` script (`node server.js`) and ensure your `.env` variables are loaded in your Render dashboard.
- **Frontend:** Configured for [Vercel](https://vercel.com/). Vercel automatically detects Vite. Set the `VITE_API_URL` to your Render backend URL. Ensure `FRONTEND_URL` in your Render backend matches your deployed Vercel domain.

---
*Built as a next-generation recruitment and preparation suite.*
