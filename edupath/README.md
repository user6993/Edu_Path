# EduPath – Study Abroad Course Finder

EduPath is a responsive React and Vite course discovery and comparison demonstration for the KC Overseas Education Web Development Assignment. Candidate: **Deepak Yadav**.

## Project overview
EduPath helps students explore sample international programmes, review destinations and compare two courses before completing a no-backend mock counselling enquiry.

## Project objectives
- Discover fictional international study programmes.
- Search and filter courses.
- Compare exactly two options.
- Provide accessible demonstration enquiry and destination information.

## Technology stack
- React 19
- Vite
- React Router DOM
- Lucide React
- JavaScript ES6+, HTML5 and CSS3

## Features
- Five complete routes and a working 404 page
- Combined course search, country, degree, duration and tuition sorting
- Course detail modal, empty states and clear filters
- Duplicate-blocking course comparison
- Reset, Differences Only and missing-value "Not listed" handling
- Validated demo counselling form with success and reset states
- Five study destination guides
- Responsive layouts and keyboard-visible focus states

## Website routes
| Route | Page |
|---|---|
| `/` | Home |
| `/courses` | Course discovery |
| `/compare` | Course comparison |
| `/counselling` | Demonstration counselling enquiry |
| `/destinations` | Study destination guide |

## Folder structure
```text
src/
  components/
  data/
  pages/
  App.jsx
  main.jsx
  index.css
public/
vercel.json
```

## Installation instructions
```powershell
npm install
```

## Local development
```powershell
npm run dev
```

Open the URL shown by Vite, normally `http://localhost:5173`.

## Build instructions
```powershell
npm run build
npm run preview
```

## Deployment instructions
Deploy to Vercel by importing the GitHub repository or running `npx vercel --prod`. The included `vercel.json` rewrites SPA routes to `index.html`, allowing direct navigation to every route.

## Fictional data disclaimer
All universities, tuition fees, intakes and programme details are fictional sample data created for this assignment. They are not verified real-world offers. Destination information is general educational context, not verified immigration or admission guidance.

## Privacy
The counselling form has no backend and does not transmit or permanently store personal information. Use fictional test data only.

## Known limitations
- Programme data is static and stored locally.
- Enquiry confirmation is client-side demonstration only.
- No live university, visa or admission API is used.

## Assignment test checklist
- Verified home navigation, course search and all CTA routes.
- Verified combined course search and filters, sorting, clear filters and empty state.
- Verified course details modal and two-course selection flow.
- Verified duplicate blocking, reset, Differences Only and "Not listed" values.
- Verified counselling required fields, email validation, selected-course population and success confirmation.
- Verified all five destinations and direct SPA route navigation.
- Verified production build and lint before submission.
