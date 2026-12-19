import { Bell, ChevronDown, ChevronRight, Menu, Search } from "lucide-react";

type AppHeaderProps = {
  page: string;
  hasProfile: boolean;
  search: string;
  onSearchChange: (value: string) => void;
  onOpenMenu: () => void;
  onNotify: () => void;
};

export function AppHeader({
  page,
  hasProfile,
  search,
  onSearchChange,
  onOpenMenu,
  onNotify,
}: AppHeaderProps) {
  return (
    <header className="sticky top-0 z-20 flex h-[68px] items-center justify-between border-b border-[#e9eaf0] bg-white/95 px-4 backdrop-blur md:px-8">
      <div className="flex items-center gap-3">
        <button
          onClick={onOpenMenu}
          className="rounded-lg p-2 hover:bg-gray-100 lg:hidden"
          aria-label="Open menu"
        >
          <Menu size={19} />
        </button>
        <div className="hidden items-center gap-2 text-xs text-[#9297a8] md:flex">
          <span>Workspace</span>
          <ChevronRight size={13} />
          <span className="font-medium text-[#343a4c]">
            {hasProfile ? "Candidate profile" : page}
          </span>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <label className="relative hidden sm:block">
          <span className="sr-only">Search candidates</span>
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 text-[#979cad]"
            size={15}
          />
          <input
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search candidates..."
            className="h-9 w-56 rounded-lg border border-[#e8e9ee] bg-[#fafbfc] pl-9 pr-3 text-xs outline-none transition focus:border-[#8a80ef] focus:ring-2 focus:ring-[#8a80ef]/10"
          />
        </label>
        <button
          className="relative rounded-lg p-2 text-[#757b8c] hover:bg-[#f5f5f9]"
          aria-label="Notifications"
          onClick={onNotify}
        >
          <Bell size={18} />
          <span className="absolute right-1.5 top-1.5 size-1.5 rounded-full bg-[#e67f82]" />
        </button>
        <div className="flex items-center gap-2 border-l border-[#e9eaf0] pl-3">
          <div className="avatar avatar-purple">AM</div>
          <div className="hidden sm:block">
            <div className="text-xs font-semibold">Alex Morgan</div>
            <div className="text-[10px] text-[#9297a8]">HR Manager</div>
          </div>
          <ChevronDown size={13} className="hidden text-[#9297a8] sm:block" />
        </div>
      </div>
    </header>
  );
}
