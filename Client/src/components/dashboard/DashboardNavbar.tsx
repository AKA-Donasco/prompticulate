import { Images } from "../images/images.tsx";
import { DashboardCard } from "../../App.tsx";
import "./DashboardNavbar.css";

export default function DashboardNavbar({
  activeTab,
  onBigTabChange,
}: {
  activeTab?: string;
  onBigTabChange: (tab: string) => void;
}) {
  return (
    <div className="Dashboard-navbar">
      <div className="Dashboard-navbar-logo-block">
        <img
          src={Images.iconaiforai}
          className="Dashboard-navbar-icon-aiforai"
        />
        <div className="Dashboard-left-panel-card-text">
          <p className="Dashboard-main-logo-title">prompticulate</p>
          <p className="Dashboard-left-panel-workbench-subtitle">
            AI Powered Prompt Workspace
          </p>
        </div>
      </div>
      <div className="Dashboard-tabswitch">
        <div
          className={`Dashboard-tabswitch-diagnostics${activeTab === "home" || activeTab === "noPrompt" ? "-active" : ""}`}
          onClick={() => onBigTabChange("home")}
        >
          <img src={Images.showdiagnostics} className="Dashboard-small-img" />
          <p className="Dashboard-center-align">Diagnostics</p>
        </div>
        <div
          className={`Dashboard-tabswitch-workbench${activeTab === "home" || activeTab === "noPrompt" ? "" : "-active"}`}
          onClick={() => onBigTabChange("direction")}
        >
          <img src={Images.openworkbench} className="Dashboard-small-img" />
          <p className="Dashboard-center-align">Workbench</p>
        </div>
      </div>
    </div>
  );
}
