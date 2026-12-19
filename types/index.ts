import type { Dispatch, FormEvent, SetStateAction } from "react";
import type { useSmartHire } from "../hooks/UseSmartHire";

export type Status =
  | "New"
  | "Under Review"
  | "Shortlisted"
  | "Interview"
  | "Rejected";

export type Scores = {
  technical: number;
  experience: number;
  education: number;
  communication: number;
  problemSolving: number;
};

export type Candidate = {
  id: string;
  name: string;
  email: string;
  phone: string;
  jobId: string;
  experience: number;
  date: string;
  status: Status;
  scores: Scores;
  skills: string[];
  education: string;
  previousRole: string;
  location: string;
};

export type Job = {
  id: string;
  title: string;
  department: string;
  location: string;
  type: string;
  experience: string;
  skills: string[];
  status: "Open" | "Paused" | "Closed";
};

export type PageName =
  | "Overview"
  | "Candidates"
  | "Job Positions"
  | "Evaluations"
  | "Decision Center"
  | "Reports"
  | "Settings";

export type ChartTip = {
  contentStyle: {
    border: string;
    borderRadius: number;
    boxShadow: string;
    fontSize: number;
  };
  cursor: { fill: string };
};

export type HiringPageContext = {
  candidates: Candidate[];
  jobs: Job[];
  weights: Scores;
  page: PageName | string;
  search: string;
  statusFilter: string;
  jobFilter: string;
  sortDesc: boolean;
  drawer: boolean;
  candidateModal: Candidate | null | boolean;
  jobModal: Job | null | boolean;
  profile: Candidate | null;
  evalCandidate: string;
  compare: string[];
  reportRange: string;
  settingsTab: string;
  statuses: Status[];
  statusColors: string[];
  statusData: { name: Status; value: number; color: string }[];
  trends: { month: string; applications: number }[];
  scoreDist: { range: string; count: number }[];
  avg: number;
  shortlisted: number;
  pending: number;
  ranked: Candidate[];
  filtered: Candidate[];
  selectedEval: Candidate | undefined;
  chartTip: ChartTip;
  getJob: (id: string) => Job | undefined;
  score: (candidate: Candidate) => number;
  recommendation: (score: number) => string;
  saveCandidate: (event: FormEvent<HTMLFormElement>) => void;
  saveJob: (event: FormEvent<HTMLFormElement>) => void;
  updateScore: (id: string, key: keyof Scores, value: number) => void;
  changeStatus: (id: string, status: Status) => void;
  go: (page: string) => void;
  setCandidates: Dispatch<SetStateAction<Candidate[]>>;
  setJobs: Dispatch<SetStateAction<Job[]>>;
  setWeights: Dispatch<SetStateAction<Scores>>;
  setSearch: Dispatch<SetStateAction<string>>;
  setStatusFilter: Dispatch<SetStateAction<string>>;
  setJobFilter: Dispatch<SetStateAction<string>>;
  setSortDesc: Dispatch<SetStateAction<boolean>>;
  setDrawer: Dispatch<SetStateAction<boolean>>;
  setCandidateModal: Dispatch<SetStateAction<Candidate | null | boolean>>;
  setJobModal: Dispatch<SetStateAction<Job | null | boolean>>;
  setProfile: Dispatch<SetStateAction<Candidate | null>>;
  setEvalCandidate: Dispatch<SetStateAction<string>>;
  setCompare: Dispatch<SetStateAction<string[]>>;
  setReportRange: Dispatch<SetStateAction<string>>;
  setSettingsTab: Dispatch<SetStateAction<string>>;
};

export type CandidateDialogProps = {
  candidate: Candidate | true;
  jobs: Job[];
  statuses: Status[];
  onClose: () => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
};

export type JobDialogProps = {
  job: Job | true;
  onClose: () => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
};

export type PageContext = ReturnType<typeof useSmartHire>;
