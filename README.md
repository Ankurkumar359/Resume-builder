# Interview AI

Interview AI is a full-stack web app that helps a user prepare for a job interview. The user uploads a resume PDF, pastes a job description, or writes a short self-description. The backend sends that information to Gemini, saves the generated interview report in MongoDB, and the frontend shows the result as technical questions, behavioral questions, skill gaps, a match score, and a preparation roadmap.

This project is based on the `ankurdotio/interview-ai-yt` tutorial, with some local fixes and UI improvements.

## What The Project Does

The app has four main user flows:

1. A user registers or logs in.
2. The user creates an interview report from a resume and job description.
3. The user opens a saved interview report.
4. The user can generate and download a tailored resume PDF from the report.

The project is split into three folders:

```text
genAI-resume/
  Backend/    Express API, MongoDB models, authentication, AI calls
  Frontend/   React app, routes, pages, UI, animations
  LLM/        Optional local vLLM server entrypoint
```

## Why These Parts Exist

### Frontend

The frontend is the part the user sees in the browser. It is built with React and Vite.

Important frontend files:

```text
Frontend/src/app.routes.jsx
```

Defines the pages:

- `/login`
- `/register`
- `/`
- `/interview/:interviewId`

```text
Frontend/src/features/auth/
```

Handles login, register, logout, current user state, and protected routes.

```text
Frontend/src/features/interview/
```

Handles report creation, resume upload, report fetching, and PDF download.

```text
Frontend/src/index.css
```

Global styles. This is where the black, white, and lime theme lives.

### Backend

The backend is the API server. It receives requests from the frontend, talks to MongoDB, handles auth cookies, parses uploaded PDFs, and calls Gemini.

Important backend files:

```text
Backend/src/app.js
```

Creates the Express app, enables JSON, cookies, CORS, and connects routes.

```text
Backend/src/routes/auth.routes.js
```

Auth endpoints like register, login, logout, and get current user.

```text
Backend/src/routes/interview.route.js
```

Interview endpoints like generate report, get report, list reports, and generate resume PDF.

```text
Backend/src/controllers/interview.controller.js
```

Receives the uploaded resume and job description, extracts PDF text, calls AI, validates the result, and saves it.

```text
Backend/src/services/ai.service.js
```

Talks to Gemini and asks for structured JSON.

```text
Backend/src/models/interview.report.model.js
```

Defines how an interview report is stored in MongoDB.

### LLM

The `LLM` folder contains an optional local vLLM server script. The current backend uses Gemini through `@google/genai`, so this is not required for the normal app flow.

## How Frontend And Backend Connect

The frontend does not directly talk to MongoDB or Gemini. It talks to the backend API.

For example, the interview API uses:

```js
baseURL: "http://localhost:3000"
```

So when the frontend calls:

```js
POST /api/interview/
```

the real URL becomes:

```text
http://localhost:3000/api/interview/
```

The backend receives the request, checks the logged-in user, reads the uploaded PDF, calls Gemini, saves the report in MongoDB, and sends the saved report back.

## How Authentication Works

When a user logs in, the backend creates a JWT token and stores it in a cookie:

```js
res.cookie("token", token)
```

The frontend sends cookies with API requests using:

```js
withCredentials: true
```

Protected frontend pages use the `Protected` component. If there is no logged-in user, the user is redirected to `/login`.

## How Resume Upload Works

The upload box in `Home.jsx` stores the selected PDF in React state:

```js
const [resumeFile, setResumeFile] = useState(null)
```

When the user clicks generate, the file is sent using `FormData`:

```js
formData.append("resume", resumeFile)
```

The backend receives the file with Multer:

```js
upload.single("resume")
```

Then `pdf-parse` extracts text from the PDF. That text is passed to Gemini along with the job description and self-description.

## How AI Output Works

Gemini is asked to return structured JSON with:

- `title`
- `matchScore`
- `technicalQuestions`
- `behavioralQuestions`
- `skillGaps`
- `preparationPlan`

The backend validates the AI response before saving it. This is important because AI can sometimes return incomplete output. If the AI returns an empty report, the backend rejects it instead of saving a blank report with `0` score.

## How Responsiveness Is Managed

Responsiveness means the UI adjusts itself for different screen sizes like mobile, tablet, and desktop.

This project mainly uses Tailwind responsive classes.

### Example: Column On Mobile, Row On Desktop

In the home page, the form panels are stacked on small screens and placed side by side on large screens:

```jsx
className="flex flex-col lg:flex-row"
```

What this means:

- `flex-col`: default layout is vertical.
- `lg:flex-row`: on large screens, layout becomes horizontal.

So mobile users see:

```text
Job Description
Profile Upload
```

Desktop users see:

```text
Job Description | Profile Upload
```

### Example: Full Width Button On Mobile

The generate button uses:

```jsx
className="w-full sm:w-auto"
```

What this means:

- `w-full`: on mobile, button takes full width.
- `sm:w-auto`: on small screens and above, button only uses the space it needs.

This makes the button easier to tap on phones.

### Example: Report Page Layout

The interview report page uses:

```jsx
className="flex flex-col lg:flex-row"
```

On mobile:

- navigation appears at the top
- report content appears below it
- match score appears below the content

On desktop:

- navigation is on the left
- report content is in the center
- match score and skill gaps are on the right

This keeps the page readable without horizontal scrolling.

### Example: Text And Containers

The UI uses responsive spacing and text sizes like:

```jsx
className="p-4 md:p-8"
className="text-3xl md:text-5xl"
```

What this means:

- smaller padding and text on mobile
- larger padding and text on tablets/desktops

### Why This Approach Is Good

Tailwind responsive classes keep the responsiveness close to the component. You can look at one JSX element and immediately understand how it behaves on different screen sizes.

## How GSAP Animations Work

GSAP is used for entrance animations and staggered UI motion.

For example, the home page animates the title and panels:

```js
gsap.from(".home-panel", {
  y: 34,
  opacity: 0,
  duration: 0.8,
  stagger: 0.12,
  ease: "power3.out",
})
```

What this means:

- elements start slightly lower
- elements start invisible
- they move upward and fade in
- `stagger` makes them animate one after another

The interview report page also animates:

- sidebar
- right match score panel
- question cards
- roadmap days
- match score circle

## How To Run The Project

### 1. Start Backend

```bash
cd Backend
npm run dev
```

Backend runs at:

```text
http://localhost:3000
```

### 2. Start Frontend In Development

Open a second terminal:

```bash
cd Frontend
npm run dev
```

Frontend runs at:

```text
http://localhost:5173
```

Use this during development.

### 3. Build Frontend

```bash
cd Frontend
npm run build
```

This creates:

```text
Frontend/dist/
```

The `dist` folder is the production build. Do not edit files inside `dist` directly. Edit files in `Frontend/src`, then build again.

### 4. Preview The Production Build

```bash
cd Frontend
npm run preview
```

Preview usually runs at:

```text
http://localhost:4173
```

If you use preview, make sure backend CORS allows `http://localhost:4173`.

## Environment Variables

Create `Backend/.env` with:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
GEMINI_KEY=your_gemini_api_key
```

The backend uses `GEMINI_KEY` for Gemini.

## Common Beginner Notes

### Do I Edit `dist`?

No. `dist` is generated by Vite. Edit source files in:

```text
Frontend/src/
```

Then run:

```bash
npm run build
```

### Why Does Backend Need To Run?

The frontend is only the UI. It cannot safely talk to MongoDB or Gemini directly. The backend handles those private operations.

### Why Is CORS Needed?

Frontend and backend run on different ports:

```text
Frontend: http://localhost:5173
Backend:  http://localhost:3000
```

CORS tells the backend that requests from the frontend are allowed.

### Why Use Cookies?

Cookies allow the browser to remember the logged-in user. The backend reads the cookie to know who is making each request.

## Useful Commands

Frontend:

```bash
npm run dev
npm run build
npm run preview
npm run lint
```

Backend:

```bash
npm run dev
```

## Project Mental Model

Think of the app like this:

```text
User
  -> React frontend
  -> Express backend
  -> MongoDB for saved data
  -> Gemini for AI report generation
  -> Backend sends result back
  -> React displays it
```

That is the main flow of the project.
