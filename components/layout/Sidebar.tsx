import {
  BriefcaseBusiness,
  ClipboardCheck,
  FileBarChart,
  Gauge,
  LayoutDashboard,
  LogOut,
  Settings,
  Sparkles,
  Users,
  X,
} from "lucide-react";

type AppSidebarProps = {
  page: string;
  candidateCount: number;
  drawerOpen: boolean;
  onNavigate: (page: string) => void;
  onClose: () => void;
  onLogout: () => void;
};

const navigation = [
  { label: "Overview", icon: LayoutDashboard },
  { label: "Candidates", icon: Users },
  { label: "Job Positions", icon: BriefcaseBusiness },
  { label: "Evaluations", icon: ClipboardCheck },
  { label: "Decision Center", icon: Gauge },
  { label: "Reports", icon: FileBarChart },
];

export function AppSidebar({
  page,
  candidateCount,
  drawerOpen,
  onNavigate,
  onClose,
  onLogout,
}: AppSidebarProps) {
  return (
    <>
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-[248px] flex-col bg-[#171a2b] px-4 py-5 text-white transition-transform lg:translate-x-0 ${drawerOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="mb-8 flex items-center gap-3 px-2">
          <div className="flex size-9 items-center justify-center rounded-xl bg-[#786cf0]">
            <Sparkles size={19} />
          </div>
          <span className="text-[17px] font-semibold tracking-tight">
            Smart<span className="text-[#a9a2ff]">Hire</span>
          </span>
          <button
            onClick={onClose}
            className="ml-auto lg:hidden"
            aria-label="Close menu"
          >
            <X size={18} />
          </button>
        </div>
        <p className="mb-3 px-3 text-[10px] font-semibold uppercase tracking-[.16em] text-[#888ca1]">
          Workspace
        </p>
        <nav className="flex flex-col gap-1" aria-label="Workspace">
          {navigation.map(({ label, icon: Icon }) => (
            <button
              key={label}
              onClick={() => onNavigate(label)}
              className={`side-link ${page === label ? "side-active" : ""}`}
            >
              <Icon size={17} />
              <span>{label}</span>
              {label === "Candidates" && (
                <span className="ml-auto rounded-md bg-white/10 px-1.5 py-0.5 text-[10px]">
                  {candidateCount}
                </span>
              )}
            </button>
          ))}
        </nav>
        <p className="mb-3 mt-8 px-3 text-[10px] font-semibold uppercase tracking-[.16em] text-[#888ca1]">
          Manage
        </p>
        <nav aria-label="Manage">
          <button
            onClick={() => onNavigate("Settings")}
            className={`side-link ${page === "Settings" ? "side-active" : ""}`}
          >
            <Settings size={17} />
            Settings
          </button>
        </nav>
        <div className="mt-auto">
          <div className="mb-4 rounded-xl border border-white/10 bg-white/[.045] p-3">
            <div className="mb-2 flex items-center gap-2 text-xs font-medium">
              <span className="size-2 rounded-full bg-[#54c7a5]" />
              Hiring workspace
            </div>
            <p className="text-[10px] leading-relaxed text-[#9da1b3]">
              Your decision support system is ready.
            </p>
          </div>
          <div className="flex items-center gap-3 border-t border-white/10 px-2 pt-4">
            <div className="avatar avatar-purple">AM</div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-medium">Ahmed Talaat</p>
              <p className="text-[10px] text-[#a1a4b4]">HR Manager</p>
            </div>
            <button
              aria-label="Log out"
              onClick={onLogout}
              className="text-[#a1a4b4] hover:text-white"
            >
              <LogOut size={16} />
            </button>
          </div>
        </div>
      </aside>
      {drawerOpen && (
        <button
          className="fixed inset-0 z-30 bg-black/35 lg:hidden"
          onClick={onClose}
          aria-label="Close navigation"
        />
      )}
    </>
  );
}
