# Smart Hiring DSS 🎯

### AI-Free, Data-Driven Recruitment Decision Support System

Smart Hiring DSS is a modern frontend-only recruitment decision support platform designed to help HR managers evaluate, compare, rank, and shortlist job candidates through a transparent multi-criteria evaluation process.

The system uses a **Weighted Scoring Model** to calculate candidate scores based on technical skills, work experience, education, communication, and problem-solving abilities.

> This project was developed as a practical university project for the Decision Support Systems course.

---

## Features

### 📊 Dashboard
- Recruitment statistics and KPI cards.
- Candidate application trends.
- Candidate status distribution.
- Score analytics and visual charts.
- Recent applicants and activities.

### 👥 Candidate Management
- Add, edit, view, and delete candidates.
- Search and filter candidates.
- Track candidate application statuses.
- View detailed candidate profiles.

### 💼 Job Positions
- Manage available job positions.
- Define job requirements and required skills.
- Track applicants for each position.
- Configure evaluation criteria.

### 🧮 Candidate Evaluation
- Evaluate candidates using multiple criteria.
- Calculate weighted scores automatically.
- View individual criterion scores.
- Customize evaluation weights.
- Save and update evaluations.

### 🏆 Decision Center
- Rank candidates based on their final scores.
- Compare multiple candidates side by side.
- Identify candidate strengths and skill gaps.
- Generate explainable recommendations.
- Support HR managers in making informed decisions.

### 📈 Reports & Analytics
- Recruitment funnel visualization.
- Candidate performance analytics.
- Application trends.
- Candidate score distribution.
- Printable reports.

### ⚙️ Settings
- Manage evaluation criteria.
- Customize recommendation thresholds.
- Configure application preferences.

---

## Decision-Making Algorithm

The system implements a Weighted Scoring Model (WSM).

Each candidate is evaluated using five criteria:

| Evaluation Criterion | Weight |
|---|---:|
| Technical Skills | 40% |
| Work Experience | 25% |
| Education | 15% |
| Communication | 10% |
| Problem Solving | 10% |
| **Total** | **100%** |


### Recommendation Levels

| Score | Recommendation |
|---|---|
| 85–100 | Highly Recommended |
| 70–84 | Recommended |
| 50–69 | Needs Further Review |
| Below 50 | Not Recommended |

The system provides recommendations as decision-support suggestions. Final hiring decisions remain with human HR managers.

---

## Tech Stack

| Technology | Purpose |
|---|---|
| Next.js | React framework |
| React | User interface |
| TypeScript | Type safety |
| Tailwind CSS | Styling |
| shadcn/ui | UI components |
| Recharts | Data visualization |
| Lucide React | Icons |
| LocalStorage | Client-side data persistence |

---

## 📂 Project Structure

```text
smart-hiring-dss/
│
├── public/
│   ├── images/
│   └── screenshots/
│
├── src/
│   ├── app/
│   │   ├── dashboard/
│   │   ├── candidates/
│   │   ├── jobs/
│   │   ├── evaluations/
│   │   ├── decision-center/
│   │   ├── reports/
│   │   ├── settings/
│   │   ├── layout.tsx
│   │   └── page.tsx
│   │
│   ├── components/
│   │   ├── layout/
│   │   ├── dashboard/
│   │   ├── candidates/
│   │   ├── evaluations/
│   │   ├── decision-center/
│   │   ├── charts/
│   │   └── ui/
│   │
│   ├── lib/
│   │   ├── utils.ts
│   │   ├── scoring.ts
│   │   └── storage.ts
│   │
│   ├── data/
│   │   └── mock-data.ts
│   │
│   ├── types/
│   │   └── index.ts
│   │
│   └── hooks/
│
├── README.md
├── package.json
├── tsconfig.json
└── .gitignore
```

---

## ⚙️ Installation & Setup

### 1. Clone the repository

```bash
git clone https://github.com/ahmedtalaat-dev/smart-hiring-dss.git
```

### 2. Navigate to the project directory

```bash
cd smart-hiring-dss
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

### 5. Open in your browser

```text
http://localhost:3000
```

---

## 💾 Data Storage

This project is a frontend-only application.

- Uses realistic mock data for demonstration.
- Stores application data in browser LocalStorage.
- Does not require a backend server.
- Does not require an external database or API.

Data is stored locally in the user's browser and is not shared across devices.

---

## 🔒 Responsible Decision Support

Smart Hiring DSS is designed to assist human decision-makers, not replace them.

- Candidate recommendations are based on job-related evaluation criteria.
- Protected personal characteristics are excluded from ranking.
- Evaluation scores and recommendations are transparent.
- Human review is required before any hiring decision.

---

## 🎓 Academic Information

**Project:** Smart Hiring Decision Support System  
**Course:** Decision Support Systems (DSS)  
**Project Type:** Frontend Web Application  
**Purpose:** University Practical Project

---

## 👨‍💻 Author

**Ahmed Talaat**
