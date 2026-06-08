# Interview AI

An AI-powered interview preparation platform that analyzes resumes and job descriptions to generate personalized interview questions, skill-gap analysis, match scores, and preparation roadmaps.

Built with React, Express.js, MongoDB, and Google's Gemini API.

## Features

* Secure user authentication (JWT + Cookies)
* Resume PDF upload and text extraction
* Job description analysis
* AI-generated technical interview questions
* AI-generated behavioral interview questions
* Candidate-job match scoring
* Skill gap identification
* Personalized preparation roadmap
* Downloadable tailored resume PDF
* Responsive UI for mobile, tablet, and desktop
* GSAP-powered animations

---

## Tech Stack

### Frontend

* React
* React Router
* Context API
* Vite
* Tailwind CSS
* GSAP

### Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT Authentication
* Multer
* pdf-parse

### AI

* Google Gemini API

---

## Project Structure

```text
genAI-resume/
│
├── Backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── routes/
│   │   ├── models/
│   │   ├── middleware/
│   │   └── services/
│   └── package.json
│
├── Frontend/
│   ├── src/
│   │   ├── features/
│   │   │   ├── auth/
│   │   │   └── interview/
│   │   ├── App.jsx
│   │   └── app.routes.jsx
│   └── package.json
│
└── README.md
```

---

## How It Works

1. User registers or logs in.
2. User uploads a resume PDF.
3. User provides a job description.
4. Backend extracts resume text.
5. Gemini analyzes the profile.
6. AI generates:

   * Match Score
   * Technical Questions
   * Behavioral Questions
   * Skill Gaps
   * Preparation Plan
7. Report is stored in MongoDB.
8. User can revisit reports and download a tailored resume.

---

## Authentication Flow

```text
Browser
   ↓
React Frontend
   ↓
Express Backend
   ↓
JWT Cookie
   ↓
Protected Routes
```

Authentication uses JWT tokens stored in HTTP cookies and validated on protected routes.

---

## API Workflow

```text
Frontend
   ↓
Express API
   ↓
Resume Parsing
   ↓
Gemini API
   ↓
MongoDB
   ↓
Response
   ↓
Frontend UI
```

---

## Environment Variables

Create `Backend/.env`

```env
MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_secret_key

GEMINI_KEY=your_gemini_api_key
```

---

## Installation

### Clone Repository

```bash
git clone <repository-url>
cd genAI-resume
```

### Backend

```bash
cd Backend
npm install
npm run dev
```

Backend runs on:

```text
http://localhost:3000
```

### Frontend

```bash
cd Frontend
npm install
npm run dev
```

Frontend runs on:

```text
http://localhost:5173
```

---

## Build For Production

```bash
cd Frontend
npm run build
```

Generated files:

```text
Frontend/dist/
```

Preview production build:

```bash
npm run preview
```

---

## Responsive Design

The application uses Tailwind responsive utilities such as:

```jsx
flex flex-col lg:flex-row
w-full sm:w-auto
text-3xl md:text-5xl
p-4 md:p-8
```

Layouts automatically adapt between mobile, tablet, and desktop screens.

---

## Animations

GSAP is used to animate:

* Home page panels
* Navigation sidebar
* Interview cards
* Match score widgets
* Roadmap timeline sections

Example:

```javascript
gsap.from(".home-panel", {
  y: 34,
  opacity: 0,
  duration: 0.8,
  stagger: 0.12,
  ease: "power3.out",
});
```

---

## Future Improvements

* Voice-based mock interviews
* Webcam interview simulation
* AI speech analysis
* Interview history dashboard
* Multiple role-specific interview templates
* Real-time coding interview support

