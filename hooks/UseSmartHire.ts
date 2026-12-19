import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import type { Candidate, Job, Scores, Status } from "../types";
import { jobsSeed, seedCandidates, weightsDefault } from "../data";
import { calculateScore } from "../lib/scoring";

const statuses: Status[] = [
  "New",
  "Under Review",
  "Shortlisted",
  "Interview",
  "Rejected",
];

const statusColors = ["#8b92a5", "#667085", "#6c63e8", "#378b75", "#d16c75"];

export function useSmartHire() {
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [jobs, setJobs] = useState<Job[]>([]);
  const [weights, setWeights] = useState<Scores>(weightsDefault);
  const [ready, setReady] = useState(false);
  const [page, setPage] = useState("Overview");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All statuses");
  const [jobFilter, setJobFilter] = useState("All positions");
  const [sortDesc, setSortDesc] = useState(true);
  const [drawer, setDrawer] = useState(false);
  const [candidateModal, setCandidateModal] = useState<
    Candidate | null | boolean
  >(false);
  const [jobModal, setJobModal] = useState<Job | null | boolean>(false);
  const [profile, setProfile] = useState<Candidate | null>(null);
  const [evalCandidate, setEvalCandidate] = useState("");
  const [compare, setCompare] = useState<string[]>([]);
  const [reportRange, setReportRange] = useState("Last 6 months");
  const [settingsTab, setSettingsTab] = useState("Profile");

  useEffect(() => {
    try {
      const savedCandidates = localStorage.getItem("smarthire-candidates");
      const savedJobs = localStorage.getItem("smarthire-jobs");
      const savedWeights = localStorage.getItem("smarthire-weights");
      setCandidates(
        savedCandidates ? JSON.parse(savedCandidates) : seedCandidates(),
      );
      setJobs(savedJobs ? JSON.parse(savedJobs) : jobsSeed);
      if (savedWeights) setWeights(JSON.parse(savedWeights));
    } catch {
      setCandidates(seedCandidates());
      setJobs(jobsSeed);
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    localStorage.setItem("smarthire-candidates", JSON.stringify(candidates));
    localStorage.setItem("smarthire-jobs", JSON.stringify(jobs));
    localStorage.setItem("smarthire-weights", JSON.stringify(weights));
  }, [candidates, jobs, weights, ready]);

  const getJob = (id: string) => jobs.find((job) => job.id === id);
  const score = (candidate: Candidate) =>
    calculateScore(candidate.scores, weights);
  const ranked = useMemo(
    () => [...candidates].sort((left, right) => score(right) - score(left)),
    [candidates, weights],
  );
  const filtered = useMemo(
    () =>
      candidates
        .filter(
          (candidate) =>
            (candidate.name.toLowerCase().includes(search.toLowerCase()) ||
              candidate.email.toLowerCase().includes(search.toLowerCase())) &&
            (statusFilter === "All statuses" ||
              candidate.status === statusFilter) &&
            (jobFilter === "All positions" || candidate.jobId === jobFilter),
        )
        .sort((left, right) =>
          sortDesc ? score(right) - score(left) : score(left) - score(right),
        ),
    [candidates, search, statusFilter, jobFilter, sortDesc, weights],
  );
  const avg = candidates.length
    ? Math.round(
        candidates.reduce((total, candidate) => total + score(candidate), 0) /
          candidates.length,
      )
    : 0;
  const shortlisted = candidates.filter(
    (candidate) => candidate.status === "Shortlisted",
  ).length;
  const pending = candidates.filter((candidate) =>
    ["New", "Under Review"].includes(candidate.status),
  ).length;
  const statusData = statuses.map((status, index) => ({
    name: status,
    value: candidates.filter((candidate) => candidate.status === status).length,
    color: statusColors[index],
  }));
  const trends = Array.from({ length: 6 }, (_, index) => {
    const month = new Date();
    month.setMonth(month.getMonth() - 5 + index);
    return {
      month: month.toLocaleDateString("en-US", { month: "short" }),
      applications:
        candidates.filter(
          (candidate) =>
            new Date(candidate.date).getMonth() === month.getMonth(),
        ).length + [4, 7, 5, 9, 8, 12][index],
    };
  });
  const scoreDist = [
    {
      range: "0–49",
      count: candidates.filter((candidate) => score(candidate) < 50).length,
    },
    {
      range: "50–69",
      count: candidates.filter(
        (candidate) => score(candidate) >= 50 && score(candidate) < 70,
      ).length,
    },
    {
      range: "70–84",
      count: candidates.filter(
        (candidate) => score(candidate) >= 70 && score(candidate) < 85,
      ).length,
    },
    {
      range: "85–100",
      count: candidates.filter((candidate) => score(candidate) >= 85).length,
    },
  ];

  const saveCandidate = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const existing =
      candidateModal && candidateModal !== true ? candidateModal : null;
    const candidate: Candidate = {
      id: existing?.id || `c${Date.now()}`,
      name: String(formData.get("name")),
      email: String(formData.get("email")),
      phone: String(formData.get("phone") || ""),
      jobId: String(formData.get("jobId")),
      experience: Number(formData.get("experience")),
      date: existing?.date || new Date().toISOString().slice(0, 10),
      status: (formData.get("status") as Status) || "New",
      scores: existing?.scores || {
        technical: 70,
        experience: 70,
        education: 70,
        communication: 70,
        problemSolving: 70,
      },
      skills: String(formData.get("skills") || "")
        .split(",")
        .map((skill) => skill.trim())
        .filter(Boolean),
      education: String(formData.get("education") || "Not specified"),
      previousRole: String(formData.get("previousRole") || "Not specified"),
      location: String(formData.get("location") || "Remote"),
    };
    setCandidates((current) =>
      existing
        ? current.map((item) => (item.id === existing.id ? candidate : item))
        : [candidate, ...current],
    );
    setCandidateModal(false);
    toast.success(existing ? "Candidate updated" : "Candidate added");
  };

  const saveJob = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const existing = jobModal && jobModal !== true ? jobModal : null;
    const job: Job = {
      id: existing?.id || `j${Date.now()}`,
      title: String(formData.get("title")),
      department: String(formData.get("department")),
      location: String(formData.get("location")),
      type: String(formData.get("type")),
      experience: String(formData.get("experience")),
      skills: String(formData.get("skills"))
        .split(",")
        .map((skill) => skill.trim())
        .filter(Boolean),
      status: (formData.get("status") as Job["status"]) || "Open",
    };
    setJobs((current) =>
      existing
        ? current.map((item) => (item.id === existing.id ? job : item))
        : [job, ...current],
    );
    setJobModal(false);
    toast.success(existing ? "Position updated" : "Position created");
  };

  const updateScore = (id: string, key: keyof Scores, value: number) =>
    setCandidates((current) =>
      current.map((candidate) =>
        candidate.id === id
          ? {
              ...candidate,
              scores: {
                ...candidate.scores,
                [key]: Math.max(0, Math.min(100, value)),
              },
            }
          : candidate,
      ),
    );
  const changeStatus = (id: string, status: Status) => {
    setCandidates((current) =>
      current.map((candidate) =>
        candidate.id === id ? { ...candidate, status } : candidate,
      ),
    );
    toast.success(`Status changed to ${status}`);
  };
  const go = (nextPage: string) => {
    setPage(nextPage);
    setDrawer(false);
    setProfile(null);
    window.history.replaceState(
      null,
      "",
      `#${nextPage.toLowerCase().replaceAll(" ", "-")}`,
    );
  };
  const selectedEval =
    candidates.find((candidate) => candidate.id === evalCandidate) ||
    candidates[0];

  return {
    avg,
    candidates,
    candidateModal,
    changeStatus,
    compare,
    drawer,
    evalCandidate,
    filtered,
    getJob,
    go,
    jobFilter,
    jobModal,
    jobs,
    page,
    pending,
    profile,
    ranked,
    ready,
    reportRange,
    saveCandidate,
    saveJob,
    score,
    scoreDist,
    search,
    selectedEval,
    setCandidateModal,
    setCandidates,
    setCompare,
    setDrawer,
    setEvalCandidate,
    setJobFilter,
    setJobModal,
    setJobs,
    setPage,
    setProfile,
    setReportRange,
    setSearch,
    setSettingsTab,
    setSortDesc,
    setStatusFilter,
    setWeights,
    settingsTab,
    shortlisted,
    sortDesc,
    statusColors,
    statusData,
    statusFilter,
    statuses,
    trends,
    updateScore,
    weights,
  };
}
