type TabItem = {
  key: string;
  label: string;
};

type FormTabsProps = {
  tabs: TabItem[];
  activeTab: string;
  onChange: (tabKey: string) => void;
};

export function FormTabs({ tabs, activeTab, onChange }: FormTabsProps) {
  return (
    <div className="mb-10 flex flex-wrap gap-2">
      {tabs.map((tab) => (
        <button
          key={tab.key}
          type="button"
          onClick={() => onChange(tab.key)}
          aria-pressed={activeTab === tab.key}
          className={`rounded-full border px-4 py-2 text-sm transition ${
            activeTab === tab.key
              ? 'border-blue-200 bg-blue-50 font-semibold text-blue-700'
              : 'border-ink-300 bg-white font-medium text-ink-800 hover:border-ink-400 hover:text-ink-950'
          }`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
