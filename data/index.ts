import type { Candidate, Job, Scores, Status } from "../types/index";

export const weightsDefault = {
  technical: 40,
  experience: 25,
  education: 15,
  communication: 10,
  problemSolving: 10,
};

export const jobsSeed: Job[] = [
  {
    id: "j1",
    title: "Frontend Developer",
    department: "Engineering",
    location: "Cairo, EG",
    type: "Full-time",
    experience: "3–5 years",
    skills: ["React", "TypeScript", "CSS"],
    status: "Open",
  },
  {
    id: "j2",
    title: "Backend Developer",
    department: "Engineering",
    location: "Remote",
    type: "Full-time",
    experience: "4–6 years",
    skills: ["Node.js", "PostgreSQL", "AWS"],
    status: "Open",
  },
  {
    id: "j3",
    title: "UI/UX Designer",
    department: "Design",
    location: "Remote",
    type: "Full-time",
    experience: "3+ years",
    skills: ["Figma", "Research", "Prototyping"],
    status: "Open",
  },
  {
    id: "j4",
    title: "Product Manager",
    department: "Product",
    location: "Cairo, EG",
    type: "Full-time",
    experience: "5+ years",
    skills: ["Strategy", "Analytics", "Roadmapping"],
    status: "Open",
  },
  {
    id: "j5",
    title: "Data Analyst",
    department: "Analytics",
    location: "Remote",
    type: "Contract",
    experience: "2–4 years",
    skills: ["SQL", "Python", "Tableau"],
    status: "Paused",
  },
];

export const firstNames = [
  "Ahmed Hassan",
  "Fatima Ali",
  "Omar Khalid",
  "Sara Mahmoud",
  "Layla Ahmed",
  "Youssef Mohamed",
  "Nour El-Sayed",
  "Hassan Ibrahim",
  "Mariam Said",
  "Karim Mahmoud",
  "Dina Hussein",
  "Tarek Farouk",
];

export const roles = [
  "j1",
  "j2",
  "j3",
  "j4",
  "j5",
  "j1",
  "j2",
  "j3",
  "j4",
  "j5",
  "j1",
  "j2",
];

export const scoreSeed: Scores[] = [
  {
    technical: 94,
    experience: 88,
    education: 90,
    communication: 86,
    problemSolving: 92,
  },
  {
    technical: 88,
    experience: 92,
    education: 84,
    communication: 78,
    problemSolving: 90,
  },
  {
    technical: 91,
    experience: 79,
    education: 94,
    communication: 93,
    problemSolving: 88,
  },
  {
    technical: 82,
    experience: 86,
    education: 88,
    communication: 81,
    problemSolving: 85,
  },
  {
    technical: 78,
    experience: 82,
    education: 86,
    communication: 90,
    problemSolving: 84,
  },
  {
    technical: 96,
    experience: 74,
    education: 88,
    communication: 84,
    problemSolving: 93,
  },
  {
    technical: 73,
    experience: 81,
    education: 78,
    communication: 88,
    problemSolving: 76,
  },
  {
    technical: 85,
    experience: 77,
    education: 82,
    communication: 91,
    problemSolving: 80,
  },
  {
    technical: 89,
    experience: 91,
    education: 83,
    communication: 86,
    problemSolving: 89,
  },
  {
    technical: 68,
    experience: 73,
    education: 80,
    communication: 78,
    problemSolving: 72,
  },
  {
    technical: 92,
    experience: 84,
    education: 90,
    communication: 89,
    problemSolving: 87,
  },
  {
    technical: 79,
    experience: 88,
    education: 75,
    communication: 83,
    problemSolving: 81,
  },
];

export const statusSeed: Status[] = [
  "Shortlisted",
  "Interview",
  "Under Review",
  "New",
  "Shortlisted",
  "Under Review",
  "Rejected",
  "New",
  "Interview",
  "Under Review",
  "Shortlisted",
  "New",
];

export const skillSets = [
  ["React", "TypeScript", "Next.js", "Accessibility"],
  ["Node.js", "PostgreSQL", "AWS", "Docker"],
  ["Figma", "Design systems", "Research", "Prototyping"],
  ["Product strategy", "Analytics", "Roadmapping", "Agile"],
  ["SQL", "Python", "Tableau", "Data modeling"],
];

export function seedCandidates(): Candidate[] {
  return firstNames.map((name, i) => ({
    id: `c${i + 1}`,
    name,
    email: `${name.toLowerCase().replace(" ", ".")}@mail.com`,
    phone: `+20 10${String(10000000 + i * 123456).slice(0, 8)}`,
    jobId: roles[i],
    experience: [5, 7, 4, 6, 3, 4, 2, 5, 8, 3, 6, 4][i],
    date: new Date(2025, 10 - i, Math.min(24 - i, 28))
      .toISOString()
      .slice(0, 10),
    status: statusSeed[i],
    scores: scoreSeed[i],
    skills: skillSets[(Number(roles[i].slice(1)) - 1) % 5],
    education: [
      "B.S. Computer Science",
      "M.S. Human-Computer Interaction",
      "B.A. Business Administration",
    ][i % 3],
    previousRole: [
      "Senior Product Designer",
      "Software Engineer",
      "Product Analyst",
    ][i % 3],
    location: ["Cairo, Egypt", "Alexandria, Egypt", "Giza, Egypt", "Remote"][
      i % 4
    ],
  }));
}
