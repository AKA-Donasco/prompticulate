import type { Dispatch, SetStateAction } from "react";
import PromptWindow from "./PromptWindow";
import type { AnalysisState, DiagnosticsState } from "./App";
import DirectionNode from "./components/DirectionNode";
import StructureBlock from "./components/StructureBlock";
import type { ReactNode } from "react";
import "./components/DirectionNode.css";
import { Searchbar } from "./App";
import "./components/StructureBlock.css";
import { useState } from "react";
import ConstraintNode from "./components/ConstraintNode";
import type { ConstraintNode as TypeConstraintNode } from "./App";
import "./components/ConstraintNode.css";
import { Images } from "./components/images/images";
import StructureFormatTab from "./components/workbench/StructureFormatTab";
import GiveDirectionTab from "./components/workbench/GiveDirectionTab";

function WorkbenchTabs({
  activeTab,
  onTabChange,
}: {
  activeTab: string;
  onTabChange: (tab: string) => void;
}) {
  const tabs = [
    { id: "direction", content: "Give Direction", icon: "🧭" },
    { id: "structure", content: "Structure & Format", icon: "🏗️" },
    { id: "constraints", content: "Add Constraints", icon: "🧩" },
    { id: "examples", content: "Give Examples", icon: "📝" },
    { id: "refine", content: "Refine Output", icon: "✨" },
  ];

  return (
    <aside className="workbench-tabs">
      {tabs.map((tabItem) => (
        <button
          key={tabItem.id}
          className={`workbench-tab${activeTab === tabItem.id ? `-${tabItem.id}-active` : `-${tabItem.id}`}`}
          onClick={() => onTabChange(tabItem.id)}
        >
          {tabItem.icon}
          <span>{tabItem.content}</span>
        </button>
      ))}
    </aside>
  );
}

function TabBody({
  activeTab = "",
  onTabChange = () => {},
  children,
  tint,
}: {
  activeTab?: string;
  onTabChange?: (tab: string) => void;
  children?: ReactNode;
  tint?: string;
}) {
  return (
    <div className="workbench-content">
      <section className="workbench-content-tabs">
        <WorkbenchTabs activeTab={activeTab} onTabChange={onTabChange} />
      </section>

      <div className="workbench-content-body">{children}</div>
    </div>
  );
}

function RefineOutputTab({}: {}) {
  return (
    <div className="workbench-content">
      <div className="workbench-content-header">
        <img src={Images.openrefine} />
        <div className="workbench-content-header-title-block">
          <p className="workbench-content-header-main-title">
            Refine & Follow-ups
          </p>
          <p className="workbench-content-header-sub-title">
            Plan the next steps
          </p>
        </div>
      </div>
    </div>
  );
}

function AddConstraintsTab() {
  return (
    <div className="workbench-content">
      <div className="workbench-content-header">
        <img src={Images.openconstraints} />
        <div className="workbench-content-header-title-block">
          <p className="workbench-content-header-main-title">Constraints</p>
          <p className="workbench-content-header-sub-title">
            Set limits and rules
          </p>
        </div>
      </div>
    </div>
  );
}

function GiveExamplesTab() {
  return (
    <div className="workbench-content">
      <div className="workbench-content-header">
        <img src={Images.openexamples} />
        <div className="workbench-content-header-title-block">
          <p className="workbench-content-header-main-title">Examples</p>
          <p className="workbench-content-header-sub-title">Show, don't tell</p>
        </div>
      </div>
    </div>
  );
}

function WorkbenchContent({
  activeTab,
  onTabChange,
  analysis,
  setAnalysis,
  prompt,
  setPrompt,
  setDiagnosis,
  diagnosis,
}: {
  activeTab: string;
  onTabChange: (tab: string) => void;
  analysis: AnalysisState;
  setAnalysis: Dispatch<SetStateAction<AnalysisState>>;
  prompt?: string;
  setPrompt: Dispatch<SetStateAction<string>>;
  setDiagnosis: Dispatch<SetStateAction<DiagnosticsState>>;
  diagnosis?: DiagnosticsState;
}) {
  switch (activeTab) {
    case "direction":
      return (
        <GiveDirectionTab
          activeTab={activeTab}
          onTabChange={onTabChange}
          analysis={analysis}
          setAnalysis={setAnalysis}
        />
      );
    case "structure":
      return (
        <StructureFormatTab
          activeTab={activeTab}
          onTabChange={onTabChange}
          analysis={analysis}
          setAnalysis={setAnalysis}
        />
      );
    case "constraints":
      return <AddConstraintsTab />;
    case "examples":
      return <GiveExamplesTab />;
    case "refine":
      return <RefineOutputTab />;
    case "noPrompt":
      return (
        <div className="workbench-content">
          <section className="workbench-content-tabs">
            <WorkbenchTabs activeTab={activeTab} onTabChange={onTabChange} />
          </section>

          <div className="workbench-content-body">
            {/* Workbench content goes here */}
          </div>

          <PromptWindow
            onTabChange={onTabChange}
            analysis={analysis}
            setAnalysis={setAnalysis}
            diagnostics={diagnosis}
            setPrompt={setPrompt}
            prompt={prompt}
            setDiagnostics={setDiagnosis}
            deliverMode="improve"
          />
        </div>
      );
    default:
      return null;
  }
}

export { WorkbenchContent };
