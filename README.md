# 🎓 CampusHire — AI-Powered Campus Placement Automation

> An end-to-end, AI-driven placement management system built for Training & Placement (T&P) cells and students — eliminating manual resume screening, Excel sheets, and WhatsApp coordination.

---

## 📌 Table of Contents

- [Overview](#overview)
- [Problem Statement](#problem-statement)
- [Solution](#solution)
- [Tech Stack](#tech-stack)
- [Features](#features)
- [AI Agent Pipeline](#ai-agent-pipeline)
- [Project Structure](#project-structure)
- [Application Routes](#application-routes)
- [Data Storage](#data-storage)
- [Getting Started](#getting-started)
- [Usage Walkthrough](#usage-walkthrough)
- [Screenshots](#screenshots)
- [Future Improvements](#future-improvements)

---

## 📖 Overview

**CampusHire** is an AI-powered web application that automates the end-to-end campus recruitment process. It allows students to register once per placement season, upload their resume, and get automatically screened and ranked for multiple placement drives — without any manual intervention from T&P officers or HR teams.

The system is built entirely as a **client-side React application** with no backend required, making it extremely lightweight and easy to deploy.

---

## ❗ Problem Statement

Traditional campus placement processes suffer from major inefficiencies:

| Problem | Impact |
|---|---|
| T&P officers collect resumes manually | Time-consuming and error-prone |
| HR teams review resumes one-by-one | Hours of manual effort per drive |
| Students repeatedly upload resumes | Redundant effort each drive |
| Communication via WhatsApp/Excel | Unstructured, untracked data |
| No standardized shortlisting | Subjective and inconsistent results |

---

## ✅ Solution

CampusHire replaces the entire manual process with an automated, AI-driven workflow:

1. **Students register once** at the start of the placement season and upload their resume.
2. **T&P creates a drive** with job description and eligibility criteria (CGPA, branch, backlogs, batch year).
3. **AI pipeline runs automatically** — screening, ranking, and generating aptitude tests without any manual step.
4. **Shortlisted candidates are exported** as CSV/PDF and shared with the company HR.

---

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| Frontend Framework | React 19 (with Vite) |
| Routing | React Router DOM v6 |
| Styling | Tailwind CSS v3 |
| PDF Parsing | PDF.js (`pdfjs-dist`) |
| Data Storage | Browser `localStorage` |
| Build Tool | Vite |
| Linting | ESLint 9 |

> No backend, no database, no cloud — fully client-side and deployable as a static site.

---

## ✨ Features

### 👨‍🎓 Student Side
- **One-time Registration** — Register with personal details, branch, CGPA, backlog status, and batch year.
- **Resume Upload** — Upload PDF resume once; parsed and stored locally for all drives.
- **Student Portal** — View all available placement drives, apply, and track application status.
- **Aptitude Test** — Attempt auto-generated aptitude test directly in the app.

### 🏢 T&P / HR Side
- **Create Drive** — Set up a new placement drive with:
  - Company name, role, CTC
  - Job description
  - Eligible branches (CSE, IT, ECE, ME, Civil, EE)
  - Minimum CGPA threshold
  - Backlog policy
  - Batch year
  - Screening score threshold (0–100)
  - Timeline: Application open/close, aptitude dates, interview date
  - HR contact info
- **Drive Dashboard** — View all eligible and applied candidates in a ranked list.
- **AI Screening** — Run the AI agent pipeline with a single click.
- **Export** — Export the shortlist as CSV or PDF for sharing with HR.

---

## 🤖 AI Agent Pipeline

CampusHire implements a **modular agentic AI design** where each step of the hiring process is a discrete, composable agent task:

```
┌──────────────────────────────────────────────────────────────────────┐
│                        AI Hiring Agent Pipeline                      │
├──────────────┬──────────────────┬───────────────┬────────────────────┤
│  Step 1      │  Step 2          │  Step 3       │  Step 4            │
│  Eligibility │  Resume          │  Ranking      │  Aptitude Test     │
│  Filtering   │  Screening       │               │  Generation        │
│              │  + Scoring       │               │                    │
│  (Rule-based)│  (AI-scored)     │  (Sorted by   │  (Auto-generated   │
│              │                  │   score)      │   MCQs)            │
└──────────────┴──────────────────┴───────────────┴────────────────────┘
                                                         │
                                                   Step 5 Summary
                                              Shortlist report generated
```

### Pipeline Steps Explained

| Step | Task | How It Works |
|---|---|---|
| **1. Eligibility Filter** | Removes ineligible students | Checks branch, CGPA, backlog status, batch year against drive criteria |
| **2. Resume Screening** | Scores each eligible resume | Keyword-based AI scoring on resume content (React, Node, SQL, Python, etc.) + content length bonus |
| **3. Strength & Gap Analysis** | Identifies pros/cons | Scans resume for presence of key skills to determine strengths and gaps |
| **4. Ranking** | Orders candidates | Sorts all screened candidates by AI score descending; assigns rank |
| **5. Aptitude Test Generation** | Creates MCQ test | Auto-generates 10 aptitude questions per drive |
| **6. Summary Report** | Generates insight text | Provides count of shortlisted candidates, average score, and narrative |

---

## 📁 Project Structure

```
campushire/
├── public/                     # Static assets
├── src/
│   ├── App.jsx                 # Root component — routing setup
│   ├── main.jsx                # React entry point
│   ├── App.css / index.css     # Global styles
│   │
│   ├── pages/                  # Route-level page components
│   │   ├── StudentRegister.jsx # Student registration form with PDF upload
│   │   ├── StudentPortal.jsx   # View all drives, apply to drives
│   │   ├── CreateDrive.jsx     # T&P: create a new placement drive
│   │   ├── ApplyDrive.jsx      # Student application flow for a drive
│   │   └── DriveDetails.jsx    # T&P dashboard: view candidates, run AI, export
│   │
│   ├── components/             # Reusable UI components
│   │   ├── Navbar.jsx          # Top navigation bar
│   │   ├── DriveCard.jsx       # Card UI for a placement drive
│   │   ├── CandidateRow.jsx    # Table row for a candidate in drive details
│   │   ├── AptitudeTest.jsx    # MCQ aptitude test interface
│   │   ├── ExportButton.jsx    # CSV / PDF export button
│   │   └── StageTimeline.jsx   # Visual drive stage timeline
│   │
│   └── utils/                  # Business logic & utilities
│       ├── claudeApi.js        # 🤖 Agentic AI pipeline (entry point: runHiringAgent)
│       ├── eligibility.js      # Eligibility check + drive stage logic
│       ├── parseResume.js      # PDF parsing using PDF.js
│       └── storage.js          # localStorage CRUD for students, drives, applications
│
├── index.html                  # HTML shell
├── package.json                # Dependencies & scripts
├── vite.config.js              # Vite configuration
├── tailwind.config.js          # Tailwind CSS configuration
└── .env                        # Environment variables (API keys, if any)
```

---

## 🗺 Application Routes

| Route | Component | Description |
|---|---|---|
| `/` or `/register` | `StudentRegister` | Student registration & resume upload |
| `/portal` | `StudentPortal` | Student: view & apply to drives |
| `/create-drive` | `CreateDrive` | T&P: create a new placement drive |
| `/apply/:driveId` | `ApplyDrive` | Student: apply to a specific drive |
| `/drive/:id` | `DriveDetails` | T&P: view drive candidates, run AI pipeline |
| `/test/:applicationId` | `AptitudeTest` | Student: take aptitude test |

---

## 💾 Data Storage

All data is persisted using **browser `localStorage`** under these keys:

| Key | Contents |
|---|---|
| `campushire_students` | Array of registered student profiles |
| `campushire_drives` | Array of created placement drives |
| `campushire_applications` | Array of student applications to drives |

Each entity is stored as a JSON array. The `storage.js` utility provides CRUD functions:
- `saveStudent / getAllStudents / getStudent / updateStudent`
- `saveDrive / getAllDrives / getDrive / updateDrive`
- `saveApplication / getAllApplications / getApplicationsByDrive / updateApplication`

> **Note:** Since data is stored in `localStorage`, it is browser-specific and not shared across devices or users. Clearing browser data will reset all records.

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** v18 or higher
- **npm** v9 or higher

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/your-username/campushire.git
cd campushire

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

The app will be available at **http://localhost:5173**

### Build for Production

```bash
npm run build
```

Output will be in the `dist/` folder. This can be deployed to any static hosting (Netlify, Vercel, GitHub Pages).

### Preview Production Build

```bash
npm run preview
```

---

## 📋 Usage Walkthrough

### Step 1 — Student Registration
1. Go to `http://localhost:5173/register`
2. Fill in: Name, Roll No, Branch, CGPA, Batch Year, backlog status
3. Upload your resume PDF
4. Click **Register** — your profile and resume are saved for the entire placement season

### Step 2 — T&P Creates a Drive
1. Go to `/create-drive`
2. Enter company name, role, CTC, job description
3. Select eligible branches, set minimum CGPA, batch year, backlog policy
4. Set a **screening threshold** (AI score cutoff, e.g., 60)
5. Set application/aptitude/interview dates and HR contact
6. Click **Create Drive**

### Step 3 — Students Apply
1. Go to `/portal` to view all active drives
2. Click **Apply** on a drive — the system checks eligibility automatically
3. If eligible, application is recorded

### Step 4 — AI Pipeline Runs
1. T&P officer goes to `/drive/:id` (Drive Details page)
2. Clicks **Run AI Screening**
3. The system:
   - Filters eligible students
   - Scores and screens resumes
   - Ranks all candidates
   - Generates 10 aptitude MCQs
   - Produces a shortlist summary
4. Results are displayed in a ranked table with scores, strengths, and gaps

### Step 5 — Aptitude Test
1. Shortlisted students go to `/test/:applicationId`
2. Complete the auto-generated 10-question MCQ test in the browser

### Step 6 — Export Shortlist
1. On the Drive Details page, click **Export CSV** or **Export PDF**
2. Share the file directly with the company HR

---

## 🔮 Future Improvements

- [ ] **Real AI Integration** — Connect to Claude/OpenAI API for true LLM-based resume analysis
- [ ] **Backend & Database** — Add Node.js/Express + PostgreSQL for multi-user, multi-device support
- [ ] **Authentication** — Separate login flows for Students, T&P Officers, and HR
- [ ] **Email Notifications** — Auto-notify shortlisted candidates via email
- [ ] **Resume Ranking Improvements** — NLP-based semantic similarity scoring against JD
- [ ] **Analytics Dashboard** — Placement statistics across years and companies
- [ ] **Multi-round Support** — Group discussion, technical interview, and HR round tracking
- [ ] **Mobile App** — React Native companion app for students


