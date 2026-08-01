import { Images } from "../images/images";
import { DashboardCard } from "../../App";
import "./DashboardLeftPanel.css";

export default function DashboardLeftPanelSection({
  onTabChange,
  activeTab,
}: {
  onTabChange: (tab: string) => void;
  activeTab?: string;
}) {
  const panelSubtitles = {
    workbench: [
      {
        id: "direction",
        title: "Give Direction",
        subtitle: "Define intent and audience",
        icon: Images.opendirection,
      },
      {
        id: "structure",
        title: "Structure & Format",
        subtitle: "Shape the output",
        icon: Images.openstructure,
      },
      {
        id: "constraints",
        title: "Constraints",
        subtitle: "Set limits and rules",
        icon: Images.openconstraints,
      },
      {
        id: "examples",
        title: "Examples",
        subtitle: "Show, don't tell",
        icon: Images.openexamples,
      },
      {
        id: "refine",
        title: "Refine & Follow-ups",
        subtitle: "Plan the next steps",
        icon: Images.openrefine,
      },
    ],
    quickActions: [
      {
        title: "Open Workbench",
        subtitle: "Edit your prompt",
        icon: Images.openworkbench,
      },
      {
        title: "Generate Final Prompt",
        subtitle: "Build the final version",
        icon: Images.opengeneratefinal,
      },
    ],
  };
  return (
    <div className="Dashboard-left-panel-wrap">
      <DashboardCard
        bodyClass="Dashboard-card-prompt-diagnostics-wrapper"
        width="100%"
        height="10%"
      >
        <DashboardCard
          width="99.5%"
          height="70px"
          bodyClass={`Dashboard-card-prompt-diagnostics${activeTab === "home" ? "-active" : ""}`}
        >
          <div
            className={"Dashboard-left-panel-workbench-clicker"}
            onClick={() => onTabChange("home")}
          >
            <img
              src={Images.showpromptdiagnostics}
              className="Dashboard-left-panel-card-icon"
            />
            <div className="Dashboard-left-panel-card-text">
              <p className="Dashboard-left-panel-workbench-title">
                Prompt Diagnostics
              </p>
              <p className="Dashboard-left-panel-workbench-subtitle">Home</p>
            </div>
          </div>
        </DashboardCard>
      </DashboardCard>
      <p className="Dashboard-left-panel-title">WORKBENCH TOOLS</p>
      {panelSubtitles.workbench.map((item) => (
        <DashboardCard
          width="100%"
          height="10%"
          bodyClass={`Dashboard-left-panel-card-type${activeTab === item.id ? "-active" : ""}`}
        >
          <div
            className="Dashboard-left-panel-workbench-clicker"
            onClick={() => onTabChange(item.id)}
          >
            <img src={item.icon} className="Dashboard-left-panel-card-icon" />
            <div className="Dashboard-left-panel-card-text">
              <p className="Dashboard-left-panel-workbench-title">
                {item.title}
              </p>
              <p className="Dashboard-left-panel-workbench-subtitle">
                {item.subtitle}
              </p>
            </div>
          </div>
        </DashboardCard>
      ))}
      <p className="Dashboard-left-panel-title">QUICK ACTIONS</p>
      {panelSubtitles.quickActions.map((item) => (
        <DashboardCard
          width="100%"
          height="10%"
          bodyClass="Dashboard-left-panel-card-type"
        >
          <div
            className="Dashboard-quick-actions-open-workbench"
            onClick={() => onTabChange("direction")}
          >
            <img src={item.icon} className="Dashboard-left-panel-card-icon" />
            <div className="Dashboard-left-panel-card-text">
              <p className="Dashboard-left-panel-workbench-title">
                {item.title}
              </p>
              <p className="Dashboard-left-panel-workbench-subtitle">
                {item.subtitle}
              </p>
            </div>
          </div>
        </DashboardCard>
      ))}
    </div>
  );
}
