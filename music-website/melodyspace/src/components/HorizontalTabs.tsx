export interface TabItem {
  id: string;
  label: string;
  count?: number;
}

interface HorizontalTabsProps {
  tabs: TabItem[];
  activeTab: string;
  onChange: (tabId: string) => void;
}

export function HorizontalTabs({ tabs, activeTab, onChange }: HorizontalTabsProps) {
  return (
    <div
      role="tablist"
      aria-label="Section tabs"
      className="flex items-center gap-1 overflow-x-auto border-b border-[#E5E0D6] pb-px mb-6"
    >
      {tabs.map((tab) => {
        const isActive = tab.id === activeTab;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(tab.id)}
            className={`relative px-4 py-2.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
              isActive
                ? 'text-[#102D26]'
                : 'text-[#555E58] hover:text-[#202722]'
            }`}
          >
            <span className="inline-flex items-center gap-2">
              {tab.label}
              {typeof tab.count === 'number' && (
                <span className="font-mono text-xs text-[#555E58] tabular-nums">
                  ({tab.count})
                </span>
              )}
            </span>
            {isActive && (
              <span
                aria-hidden="true"
                className="absolute inset-x-0 -bottom-px h-0.5 bg-[#C47B50]"
              />
            )}
          </button>
        );
      })}
    </div>
  );
}
