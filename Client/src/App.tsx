import "./App.css";
import "./Navbar.css";
import "./DefaultCard.css";
import "./FeatureList.css";
import "./LoadingScreen.css";
import "./PromptWindow.css";
import PromptWindow from "./PromptWindow.tsx";
import ImproveCall from "./components/ImproveCall.tsx";
import { WorkbenchContent } from "./WorkbenchMain.tsx";
import "./WorkbenchMain.css";
import { useEffect, useState, type Dispatch, type SetStateAction } from "react";
import type { ReactNode } from "react";
import { Images } from "./components/images/images.tsx";
import DashboardNavbar from "./components/dashboard/DashboardNavbar.tsx";
import DashboardLeftPanelSection from "./components/dashboard/DashboardLeftPanel.tsx";
import DashboardMainPanelSection from "./components/dashboard/DashboardMainPanel.tsx";
import DashboardRightPanelSection from "./components/dashboard/DashboardRightPanel.tsx";
import type { FormatType } from "./components/workbench/StructureFormatTab.tsx";

export type DiagnosticsState = {
  health: {
    overallScore: number;
    label: string;
    trend: number;
  };

  quality: {
    clarity: number;
    specificity: number;
    completeness: number;
    structure: number;
    reliability: number;
    ambiguity: number;
  };

  risks: {
    title: string;
    severity: "High" | "Medium" | "Low";
    reason: string;
  }[];

  misinterpretations: {
    interpretation: string;
    probability: number;
  }[];

  assumptions: {
    assumption: string;
    importance: "High" | "Medium" | "Low";
    shouldClarify: boolean;
  }[];
};

export const createEmptyDiagnostics = (): DiagnosticsState => ({
  health: {
    overallScore: 0,
    label: "",
    trend: 0,
  },

  quality: {
    clarity: 0,
    specificity: 0,
    completeness: 0,
    structure: 0,
    reliability: 0,
    ambiguity: 0,
  },

  risks: [],

  misinterpretations: [],

  assumptions: [],
});

export type AnalysisState = {
  prompt: string;
  direction: DirectionNode[];
  structure: StructureAnalysis;
  constraints: ConstraintNode[];
  examples: Example[];
  refine: string[];
};

export type DirectionNode = {
  title: string;

  description: string;

  options: DirectionOption[];

  colour: "purple" | "blue" | "green" | "orange";

  selectedOption: string | null;
};

export type DirectionOption = {
  title: string;

  subtitle: string;

  tradeOff: string[];

  expectedCharacteristics: string[];
};

export type StructureAnalysis = {
  recommendedFormats: string[];

  recommendedStyles: string[];

  selectedFormat: string | null;

  selectedStyle: string | null;
};

export type ConstraintNode = {
  title: string;
  impact: string;
  reason: string;
  constraint: string;
  isAdded: boolean;
};

export type Example = {
  title: string;
  example: string;

  selected: boolean;
};

export const createEmptyAnalysis = (): AnalysisState => ({
  prompt: "",
  direction: [],
  structure: {
    recommendedFormats: [],

    recommendedStyles: [],

    selectedFormat: null,

    selectedStyle: null,
  },
  constraints: [],
  examples: [],
  refine: [],
});

function Background() {
  return <div className="background"></div>;
}

function BrandTitle() {
  return (
    <div className="hero-copy">
      <p className="eyebrow">Future-ready AI experiences</p>
      <h1 className="hero-title">prompticulate</h1>
      <p className="tagline">AI Powered Prompt Workspace</p>
    </div>
  );
}

function Searchbar({
  id = "",
  top = "",
  left = "",
  placeholder = "",
  width = "",
  height = "",
  margin = "",
  fontSize = "",
  padding = "",
  alignSelf = "",
  value = "",
  className = "searchbar",
  onChange,
}: {
  id?: string;
  top?: string;
  left?: string;
  placeholder?: string;
  width?: string;
  height?: string;
  margin?: string;
  fontSize?: string;
  padding?: string;
  alignSelf?: string;
  value?: string;
  className?: string;
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
}) {
  return (
    <div className="search-wrapper">
      <input
        id={id}
        aria-label="Search"
        className={className}
        type="search"
        placeholder={placeholder ? placeholder : "Quick search for AI tips..."}
        value={value}
        onChange={onChange}
        style={{
          top: top,
          left: left,
          width: width,
          height: height,
          margin: margin,
          fontSize: fontSize,
          padding: padding,
          alignSelf: alignSelf,
        }}
      />
    </div>
  );
}

function FallingCube({
  cubeId,
  animate = false,
}: {
  cubeId?: string;
  animate?: boolean;
}) {
  return (
    <div
      className={cubeId ? cubeId : "falling-cube"}
      id="fallingCube"
      style={{
        animationName: animate ? "drop" : "none",
      }}
    ></div>
  );
}

function LoadingScreen({
  swipeUpContent = ["Coding", "Website", "Called", "AiforAi"],
}) {
  const [currentIndex, setCurrentIndex] = useState(1);

  useEffect(() => {
    if (swipeUpContent.length <= 1) return;

    const interval = window.setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % swipeUpContent.length);
    }, 2000);

    return () => window.clearInterval(interval);
  }, [swipeUpContent.length]);

  const beforeIndex =
    currentIndex === 0 ? swipeUpContent.length - 1 : currentIndex - 1;
  const afterIndex =
    currentIndex === swipeUpContent.length - 1 ? 0 : currentIndex + 1;

  return (
    <div className="loading-screen-backdrop">
      <div className="loading-card">
        <FallingCube cubeId="falling-cube-left" animate={true} />
        <FallingCube cubeId="falling-cube-right" animate={true} />
        <div className="loading-swipeUp-content">
          <p
            key={`${currentIndex}-before`}
            className="loading-swipeUp-content-word loading-swipeUp-content-word-top"
          >
            {swipeUpContent[beforeIndex]}
          </p>
          <p
            key={`${currentIndex}-current`}
            className="loading-swipeUp-content-word loading-swipeUp-content-word-main"
          >
            {swipeUpContent[currentIndex]}
          </p>
          <p
            key={`${currentIndex}-after`}
            className="loading-swipeUp-content-word loading-swipeUp-content-word-bottom"
          >
            {swipeUpContent[afterIndex]}
          </p>
        </div>
        <div className="loading-in-text">
          <TypingText text="Loading..." active={true} speed={180} />
        </div>
        <div className="loading-card-fan" aria-hidden="true">
          {Array.from({ length: 5 }).map((_, index) => (
            <div
              key={`fan-card-${index}`}
              className={`loading-card-fan-card loading-card-fan-card-${index}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function TypingText({
  text,
  active = false,
  speed = 110,
}: {
  text: string;
  active?: boolean;
  speed?: number;
}) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!active) {
      setIndex(0);
      return;
    }

    const timeout = window.setTimeout(() => {
      setIndex((prev) => Math.min(prev + 1, text.length));
    }, speed);

    return () => window.clearTimeout(timeout);
  }, [active, index, speed, text]);

  const content = text.slice(0, index);
  const cursor = index < text.length ? "_" : "";

  return (
    <span className="typing-text">
      {content}
      <span className="typing-cursor">{cursor}</span>
    </span>
  );
}

function FeatureList({
  givenFeatures = [],
  marginTop = "0",
  marginLeft = "0",
  gap = "2rem",
  fontSize = "1rem",
  animate = false,
}: {
  givenFeatures?: string[];
  marginTop?: string;
  marginLeft?: string;
  gap?: string;
  fontSize?: string;
  animate?: boolean;
}) {
  const features =
    givenFeatures.length > 0
      ? givenFeatures
      : ["Feature 1", "Feature 2", "Feature 3"];

  return (
    <ul
      className="feature-list"
      style={{ marginTop: marginTop, marginLeft: marginLeft }}
    >
      {features.map((feature, index) => (
        <li
          key={feature}
          className="feature-item"
          style={{
            marginBottom: gap,
            fontSize: fontSize,

            animationName: animate ? "slide-out" : "none",
            animationDelay: `${1.8 + index * 0.15}s`,
          }}
        >
          <span className="feature-icon">✦</span>
          {feature}
        </li>
      ))}
    </ul>
  );
}

function CubeCluster({
  familyClass = "",
  ariaHidden = false,
  cubes = [],
}: {
  familyClass?: string;
  ariaHidden?: boolean;
  cubes?: string[];
}) {
  return (
    <div className={familyClass} aria-hidden={`${ariaHidden}`}>
      {cubes.map((cubeClass) => (
        <div className={cubeClass}></div>
      ))}
    </div>
  );
}

function DefaultCard() {
  const cubeGroup = [
    "cube cube-large",
    "cube cube-medium",
    "cube cube-small",
    "cube cube-tiny",
    "cube cube-straight",
  ];
  return (
    <div className="app-shell">
      <section className="hero-card">
        <CubeCluster
          familyClass="cube-cluster"
          ariaHidden={true}
          cubes={cubeGroup}
        />
        <div className="falling-cube" aria-hidden="true" />
        <BrandTitle />
        <FeatureList
          givenFeatures={[
            "Every masterpiece begins with a sentence.",
            "AI is only as intelligent as the prompt behind it.",
            "Stop guessing. Start engineering your prompts.",
            "Every great AI response begins with a better prompt.",
          ]}
          marginTop="2rem"
          fontSize="1.125rem"
          animate={true}
        />
      </section>
    </div>
  );
}

function Navbar() {
  const navDict = [
    { id: "/dashboard", content: "Dashboard 🏠" },
    { id: "/pricing", content: "Pricing 💰" },
    { id: "/history", content: "History 🕒" },
    { id: "/settings", content: "Settings ⚙️" },
    { id: "/profile", content: "Profile 👤" },
  ];
  return (
    <nav className="navbar">
      <div className="navbar-clip">
        <div className="navbar-logo-container">
          <a href="/" className="navbar-logo">
            AIFORAI
          </a>
        </div>
        <span className="navbar-divider" />
        <div className="navbar-links-container">
          {navDict.map((item) => (
            <>
              <a href={item.id} className="navbar-link">
                {item.content}
              </a>
              <span className="navbar-divider" />
            </>
          ))}
        </div>
      </div>
    </nav>
  );
}
/*
function App() {
  const [activeTab, setActiveTab] = useState<string>("noPrompt");
  const [analysis, setAnalysis] = useState<AnalysisState>(createEmptyAnalysis);

  return (
    <>
      <Navbar />
      <Background />
      <DefaultCard />
      <WorkbenchContent
        activeTab={activeTab}
        onTabChange={setActiveTab}
        analysis={analysis}
        setAnalysis={setAnalysis}
      />
    </>
  );
}
*/

export function DashboardCard({
  bodyClass = "Dashboard-card-body",
  children,
  width,
  height,
}: {
  bodyClass?: string;
  children?: ReactNode;
  width?: string;
  height?: string;
}) {
  return (
    <div className={bodyClass} style={{ width: width, height: height }}>
      {children}
    </div>
  );
}

function App() {
  const [activeTab, setActiveTab] = useState<string>("noPrompt");
  const [prompt, setPrompt] = useState("");
  const [openWorkbenchFirstTime, setOpenWorkbenchFirstTime] =
    useState<boolean>(true);

  const [diagnostics, setDiagnostics] = useState<DiagnosticsState>(
    createEmptyDiagnostics,
  );

  const [analysis, setAnalysis] = useState<AnalysisState>(createEmptyAnalysis);

  if (activeTab === "noPrompt") {
    return (
      <div className="Dashboard-background">
        <DashboardNavbar onBigTabChange={setActiveTab} activeTab={activeTab} />
        <div className="Dashboard-panels">
          <div className="Dashboard-left-panel">
            <DashboardLeftPanelSection
              onTabChange={setActiveTab}
              activeTab={activeTab}
            />
          </div>
          <div className="Dashboard-main-panel">
            <DashboardMainPanelSection />
          </div>
          <div className="Dashboard-right-panel"></div>
        </div>
        <PromptWindow
          setAnalysis={setAnalysis}
          onTabChange={setActiveTab}
          analysis={analysis}
          deliverMode="analyse"
          setPrompt={setPrompt}
          setDiagnostics={setDiagnostics}
          diagnostics={diagnostics}
          prompt={prompt}
        />
      </div>
    );
  } else if (activeTab === "home") {
    return (
      <div className="Dashboard-background">
        <DashboardNavbar onBigTabChange={setActiveTab} activeTab={activeTab} />
        <div className="Dashboard-panels">
          <div className="Dashboard-left-panel">
            <DashboardLeftPanelSection
              onTabChange={setActiveTab}
              activeTab={activeTab}
            />
          </div>
          <div className="Dashboard-main-panel">
            <DashboardMainPanelSection
              diagnostics={diagnostics}
              prompt={prompt}
            />
          </div>
          <div className="Dashboard-right-panel">
            <DashboardRightPanelSection diagnostics={diagnostics} />
          </div>
        </div>
      </div>
    );
  } else {
    if (openWorkbenchFirstTime) {
      console.log("done");
      return (
        <div className="Dashboard-background">
          <DashboardNavbar
            onBigTabChange={setActiveTab}
            activeTab={activeTab}
          />
          <div className="Dashboard-panels">
            <div className="Dashboard-left-panel">
              <DashboardLeftPanelSection
                onTabChange={setActiveTab}
                activeTab={activeTab}
              />
            </div>
          </div>
          <ImproveCall
            setAnalysis={setAnalysis}
            onTabChange={setActiveTab}
            prompt={prompt}
            setDone={setOpenWorkbenchFirstTime}
          />
        </div>
      );
    } else {
      return (
        <div className="Dashboard-background">
          <DashboardNavbar
            onBigTabChange={setActiveTab}
            activeTab={activeTab}
          />
          <div className="Dashboard-panels">
            <div className="Dashboard-left-panel">
              <DashboardLeftPanelSection
                onTabChange={setActiveTab}
                activeTab={activeTab}
              />
            </div>
            <WorkbenchContent
              diagnosis={diagnostics}
              setDiagnosis={setDiagnostics}
              analysis={analysis}
              setAnalysis={setAnalysis}
              prompt={prompt}
              setPrompt={setPrompt}
              activeTab={activeTab}
              onTabChange={setActiveTab}
            />
          </div>
        </div>
      );
    }
  }
}

export default App;
export { BrandTitle, FeatureList, TypingText, Searchbar, LoadingScreen };
