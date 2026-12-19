import type { ReactNode } from "react";

type PageTitleProps = {
  eyebrow: string;
  title: string;
  subtitle: string;
  action?: ReactNode;
};

export function PageTitle({
  eyebrow,
  title,
  subtitle,
  action,
}: PageTitleProps) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        <div className="mb-2 text-[10px] font-semibold tracking-[.15em] text-[#9297a8]">
          {eyebrow}
        </div>
        <h1 className="text-[26px] font-semibold tracking-[-.035em] text-[#20263a] md:text-[30px]">
          {title}
        </h1>
        <p className="mt-1.5 text-xs text-[#858b9b] md:text-sm">{subtitle}</p>
      </div>
      {action}
    </div>
  );
}
