import { ApplicationStatus, FinanceApplication } from '../types';

interface PipelineDonutProps {
  applications: FinanceApplication[];
}

export function PipelineStatusChart({ applications }: PipelineDonutProps) {
  const total = applications.length || 1;
  const approved = applications.filter((a) => a.status === ApplicationStatus.Approved).length;
  const underReview = applications.filter(
    (a) =>
      a.status === ApplicationStatus.UnderReview ||
      a.status === ApplicationStatus.NeedsReview
  ).length;
  const inProgress = applications.filter(
    (a) =>
      a.status === ApplicationStatus.New ||
      a.status === ApplicationStatus.MissingDocuments
  ).length;
  const declined = applications.filter((a) => a.status === ApplicationStatus.Declined).length;

  const segments = [
    { label: 'In Progress / Docs', count: inProgress, color: '#2563EB' },
    { label: 'Under / Needs Review', count: underReview, color: '#F59E0B' },
    { label: 'Approved', count: approved, color: '#10B981' },
    { label: 'Declined', count: declined, color: '#EF4444' },
  ];

  const activeRate = Math.round(((approved + underReview) / total) * 100);
  const radius = 56;
  const circumference = 2 * Math.PI * radius;

  let cumulativeOffset = 0;

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h2 className="text-sm font-bold text-[#0B1E3D]">Application Status Distribution</h2>
          <p className="text-xs text-slate-500">Demonstration pipeline mix ({total} deals)</p>
        </div>
      </div>

      <div className="mt-5 flex flex-col sm:flex-row items-center gap-6">
        <div className="relative h-40 w-40 shrink-0">
          <svg viewBox="0 0 144 144" className="h-full w-full -rotate-90">
            <circle
              cx="72"
              cy="72"
              r={radius}
              fill="none"
              stroke="#F1F5F9"
              strokeWidth="16"
            />
            {segments.map((seg) => {
              const segLen = (seg.count / total) * circumference;
              const dashArray = `${segLen} ${circumference - segLen}`;
              const dashOffset = -cumulativeOffset;
              cumulativeOffset += segLen;
              if (seg.count === 0) return null;
              return (
                <circle
                  key={seg.label}
                  cx="72"
                  cy="72"
                  r={radius}
                  fill="none"
                  stroke={seg.color}
                  strokeWidth="16"
                  strokeDasharray={dashArray}
                  strokeDashoffset={dashOffset}
                />
              );
            })}
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <span className="text-2xl font-extrabold text-[#0B1E3D] tabular-nums">
              {activeRate}%
            </span>
            <span className="text-[11px] text-slate-500">Review / Approved</span>
          </div>
        </div>

        <div className="flex-1 w-full space-y-2.5">
          {segments.map((seg) => {
            const pct = Math.round((seg.count / total) * 100);
            return (
              <div key={seg.label} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className="h-2.5 w-2.5 rounded-sm shrink-0"
                    style={{ backgroundColor: seg.color }}
                  />
                  <span className="text-slate-700 font-medium truncate">{seg.label}</span>
                </div>
                <span className="font-mono font-semibold text-slate-900 tabular-nums">
                  {seg.count} ({pct}%)
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function ApplicationVolumeChart() {
  const days = [
    { label: 'Mon', submitted: 4, reviewed: 3 },
    { label: 'Tue', submitted: 6, reviewed: 5 },
    { label: 'Wed', submitted: 5, reviewed: 4 },
    { label: 'Thu', submitted: 8, reviewed: 6 },
    { label: 'Fri', submitted: 7, reviewed: 6 },
  ];
  const maxVal = 9;

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h2 className="text-sm font-bold text-[#0B1E3D]">Weekly Pipeline Throughput</h2>
          <p className="text-xs text-slate-500">Sample daily intake vs reviewed files</p>
        </div>
        <div className="flex items-center gap-4 text-[11px] text-slate-600">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-xs bg-[#1D63ED]" />
            Received
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-xs bg-[#38BDF8]" />
            Reviewed
          </span>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-5 gap-3 items-end h-40 pt-4">
        {days.map((day) => {
          const subHeight = Math.round((day.submitted / maxVal) * 100);
          const revHeight = Math.round((day.reviewed / maxVal) * 100);
          return (
            <div key={day.label} className="flex flex-col items-center h-full justify-end gap-2">
              <div className="flex items-end gap-1.5 w-full justify-center h-28">
                <div
                  className="w-4 sm:w-5 rounded-t bg-[#1D63ED] transition-all"
                  style={{ height: `${subHeight}%` }}
                  title={`${day.label}: ${day.submitted} received`}
                />
                <div
                  className="w-4 sm:w-5 rounded-t bg-[#38BDF8] transition-all"
                  style={{ height: `${revHeight}%` }}
                  title={`${day.label}: ${day.reviewed} reviewed`}
                />
              </div>
              <div className="text-center">
                <p className="text-xs font-medium text-slate-700">{day.label}</p>
                <p className="text-[10px] font-mono text-slate-400 tabular-nums">
                  {day.submitted}/{day.reviewed}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
