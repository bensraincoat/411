import { useRef, type KeyboardEvent, type ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { useSearchParams } from "react-router-dom";

type EducationTab = {
  id: string;
  label: string;
  icon: LucideIcon;
  content: ReactNode;
};

/** Add a tab to the config whenever a new education topic is ready. */
export function EducationTabs({ tabs }: { tabs: readonly [EducationTab, ...EducationTab[]] }) {
  const [params, setParams] = useSearchParams();
  const selected = tabs.find((tab) => tab.id === params.get("topic")) ?? tabs[0];
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  function selectTab(id: string) {
    if (id === selected.id) return;
    setParams((current) => {
      const next = new URLSearchParams(current);
      next.set("topic", id);
      return next;
    });
  }

  function onTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let nextIndex: number;
    switch (event.key) {
      case "ArrowRight":
        nextIndex = (index + 1) % tabs.length;
        break;
      case "ArrowLeft":
        nextIndex = (index + tabs.length - 1) % tabs.length;
        break;
      case "Home":
        nextIndex = 0;
        break;
      case "End":
        nextIndex = tabs.length - 1;
        break;
      default:
        return;
    }
    event.preventDefault();
    tabRefs.current[nextIndex]?.focus();
    selectTab(tabs[nextIndex].id);
  }

  return (
    <div className="education-tab-layout">
      <div className="education-tablist" role="tablist" aria-label="Patient education topics">
        {tabs.map(({ id, label, icon: Icon }, index) => (
          <button
            key={id}
            id={`education-tab-${id}`}
            ref={(node) => { tabRefs.current[index] = node; }}
            type="button"
            role="tab"
            className="education-tab"
            aria-selected={selected.id === id}
            aria-controls={`education-panel-${id}`}
            tabIndex={selected.id === id ? 0 : -1}
            onClick={() => selectTab(id)}
            onKeyDown={(event) => onTabKeyDown(event, index)}
          >
            <Icon size={18} aria-hidden="true" />
            <span>{label}</span>
          </button>
        ))}
      </div>

      {tabs.map(({ id, content }) => (
        <div
          key={id}
          id={`education-panel-${id}`}
          role="tabpanel"
          aria-labelledby={`education-tab-${id}`}
          hidden={selected.id !== id}
          tabIndex={0}
          className="education-tab-panel"
        >
          {content}
        </div>
      ))}
    </div>
  );
}
