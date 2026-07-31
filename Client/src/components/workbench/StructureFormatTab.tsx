import "./StructureFormatTab.css";
import { useState } from "react";
import {
  Searchbar,
  type AnalysisState,
  type DiagnosticsState,
} from "../../App";
import type { Dispatch, JSX, SetStateAction } from "react";
import { Images } from "../images/images";

function isFormatType(value: string | null | undefined): value is FormatType {
  return typeof value === "string" && value in formatPresets;
}

export const formatPresets = {
  "Step-by-step guide": {
    type: "steps",
    content: [
      "Introduction",
      "Main concept breakdown",
      "Detailed explanation",
      "Practical examples",
      "Summary",
    ],
  },

  "Markdown report": {
    type: "markdown",
    content: {
      title: "Report Title",
      sections: ["Overview", "Key Findings", "Analysis", "Conclusion"],
    },
  },

  "Bullet points": {
    type: "bullets",
    content: [
      "Main point",
      "Supporting detail",
      "Important consideration",
      "Final takeaway",
    ],
  },

  "Executive summary": {
    type: "summary",
    content: {
      heading: "Executive Summary",
      points: ["Problem overview", "Important insights", "Recommended action"],
    },
  },

  "Table format": {
    type: "table",
    content: {
      headers: ["Category", "Description", "Details"],
      rows: [
        ["Item 1", "Example description", "Information"],
        ["Item 2", "Example description", "Information"],
      ],
    },
  },

  "JSON output": {
    type: "json",
    content: {
      title: "Example Object",
      data: {
        key: "value",
        property: "example",
      },
    },
  },

  Paragraph: {
    type: "paragraph",
    content:
      "This format produces a continuous written response using connected paragraphs with natural transitions.",
  },

  Checklist: {
    type: "checklist",
    content: [
      {
        task: "Complete first step",
        checked: false,
      },
      {
        task: "Review requirements",
        checked: false,
      },
      {
        task: "Finalize output",
        checked: false,
      },
    ],
  },

  Timeline: {
    type: "timeline",
    content: [
      {
        date: "Stage 1",
        event: "Initial planning",
      },
      {
        date: "Stage 2",
        event: "Development",
      },
      {
        date: "Stage 3",
        event: "Final review",
      },
    ],
  },

  Comparison: {
    type: "comparison",
    content: {
      left: {
        title: "Option A",
        points: ["Advantage", "Limitation"],
      },
      right: {
        title: "Option B",
        points: ["Advantage", "Limitation"],
      },
    },
  },
};

export type FormatType = keyof typeof formatPresets;

function StructureSection({
  analysis,
  mode,
  selectFormatOption,
  selectStyleOption,
  colour,
}: {
  analysis?: AnalysisState;
  mode?: string;
  selectFormatOption: (format: string) => void;
  selectStyleOption: (style: string) => void;
  colour?: string;
}) {
  const selectedFormat = analysis?.structure?.selectedFormat;
  const selectedStyle = analysis?.structure?.selectedStyle;
  const recommendedFormats = analysis?.structure?.recommendedFormats ?? [];
  const recommendedStyles = analysis?.structure?.recommendedStyles ?? [];
  const options = mode === "formats" ? recommendedFormats : recommendedStyles;

  return (
    <div className="structure-section-card">
      <h1>
        {mode === "formats" ? "Recommended Formats" : "Recommended Styles"}
      </h1>
      <h2>
        Choose the best {mode === "formats" ? "format" : "style"} for your
        output
      </h2>
      <div className="structure-options-block">
        {options.map((format, index) =>
          index < 3 ? (
            <div
              className={`structure-option-card${
                (
                  mode === "formats"
                    ? selectedFormat === format
                    : selectedStyle === format
                )
                  ? "-active"
                  : ""
              }-${colour}`}
              onClick={() => {
                mode === "formats"
                  ? selectFormatOption(format)
                  : selectStyleOption(format);
              }}
            >
              <h1>{format}</h1>
            </div>
          ) : null,
        )}
      </div>
      <div className="structure-options-block">
        {options.map((format, index) =>
          index >= 3 ? (
            <div
              className={`structure-option-card${
                (
                  mode === "formats"
                    ? selectedFormat === format
                    : selectedStyle === format
                )
                  ? "-active"
                  : ""
              }-${colour}`}
              onClick={() => {
                mode === "formats"
                  ? selectFormatOption(format)
                  : selectStyleOption(format);
              }}
            >
              <h1>{format}</h1>
            </div>
          ) : null,
        )}
      </div>
    </div>
  );
}

function StepPreview() {
  return (
    <div>
      <p>01 Introduction</p>
      <p>02 Core Concepts</p>
      <p>03 Examples</p>
      <p>04 Summary</p>
    </div>
  );
}

function BulletPreview() {
  return (
    <div>
      <p>• Main idea</p>
      <p>• Supporting detail</p>
      <p>• Key takeaway</p>
    </div>
  );
}

function TablePreview() {
  return (
    <table>
      <tbody>
        <tr>
          <td>Feature</td>
          <td>Value</td>
        </tr>

        <tr>
          <td>Example</td>
          <td>Result</td>
        </tr>
      </tbody>
    </table>
  );
}

export default function StructureFormatTab({
  activeTab = "",
  onTabChange = () => {},
  analysis,
  setAnalysis,
}: {
  activeTab?: string;
  onTabChange?: (tab: string) => void;
  analysis?: AnalysisState;
  setAnalysis: Dispatch<SetStateAction<AnalysisState>>;
}) {
  const selectedFormat = analysis?.structure?.selectedFormat ?? "";
  let preview;
  if (isFormatType(selectedFormat)) {
    preview = formatPresets[selectedFormat];
  }

  const [activeFormatTab, setActiveFormatTab] = useState<string>("formats");

  const ALL_FORMATS = [
    "Paragraph",
    "Bullet Points",
    "Checklist",
    "Table",
    "Timeline",
    "Step-by-Step",
    "Markdown",
    "JSON",
    "Essay",
    "Report",
    "Presentation",
    "Dialogue",
    "Email",
    "FAQ",
    "Script",
    "Study Guide",
    "Flashcards",
    "Case Study",
    "Pros & Cons",
    "Comparison Table",
    "Action Plan",
    "Roadmap",
    "Interview",
    "Tutorial",
    "Research Summary",
    "Flowchart",
    "Decision Tree",
    "Whitepaper",
  ];

  const ALL_STYLES = [
    "Concise",
    "Detailed",
    "Professional",
    "Casual",
    "Friendly",
    "Formal",
    "Academic",
    "Technical",
    "Persuasive",
    "Analytical",
    "Creative",
    "Storytelling",
    "Educational",
    "Conversational",
    "Direct",
    "Step-by-Step",
    "Beginner-Friendly",
    "Expert-Level",
    "Data-Driven",
    "Evidence-Based",
    "Critical",
    "Balanced",
    "Simplified",
    "Structured",
    "Engaging",
    "Executive",
    "Practical",
    "Reflective",
  ];

  const [formatSearch, setFormatSearch] = useState<string>();
  const [styleSearch, setStyleSearch] = useState<string>();

  let formatRows;
  let styleRows;
  let filteredFormats: string[];
  let filteredStyles: string[];
  if (formatSearch) {
    filteredFormats = ALL_FORMATS.filter((format) =>
      format.toLowerCase().includes(formatSearch.toLowerCase()),
    );
    formatRows = Math.ceil(filteredFormats.length / 4);
  } else {
    filteredFormats = ALL_FORMATS;
    formatRows = Math.ceil(filteredFormats.length / 4);
  }
  if (styleSearch) {
    filteredStyles = ALL_STYLES.filter((format) =>
      format.toLowerCase().includes(styleSearch.toLowerCase()),
    );
    styleRows = Math.ceil(filteredStyles.length / 4);
  } else {
    filteredStyles = ALL_STYLES;
    styleRows = Math.ceil(filteredStyles.length / 4);
  }

  function displayFiltered({
    rows = 1,
    analysis,
    database,
    colour = "purple",
  }: {
    rows?: number;
    analysis?: AnalysisState;
    database?: string[];
    colour?: string;
  }) {
    const elements = [];

    let start = 0;
    let end = 4;

    for (let i = 1; i <= rows; i++) {
      elements.push(
        <div className="structure-options-block" key={i}>
          {database?.slice(start, end).map((format) => (
            <div
              key={format}
              style={{
                width: "160px",
                marginRight: "-1rem",
                marginBottom: "0.5rem",
                marginLeft: "-1rem",
              }}
              className={`structure-option-card${
                analysis?.structure?.selectedFormat === format ||
                analysis?.structure?.selectedStyle === format
                  ? "-active"
                  : ""
              }-${colour}`}
              onClick={() => {
                colour === "purple"
                  ? selectFormatOption(format)
                  : selectStyleOption(format);
              }}
            >
              <p>{format}</p>
            </div>
          ))}
        </div>,
      );

      start += 4;
      end += 4;
    }

    return elements;
  }

  function setFormatValue(value: string) {
    selectFormatOption(value);
    setFormatSearch(value);
  }

  function setStyleValue(value: string) {
    selectStyleOption(value);
    setStyleSearch(value);
  }
  function selectFormatOption(option: string) {
    setAnalysis((prev) => ({
      ...prev,
      structure: {
        ...prev.structure,
        selectedFormat: option,
      },
    }));
  }
  function selectStyleOption(option: string) {
    setAnalysis((prev) => ({
      ...prev,
      structure: {
        ...prev.structure,
        selectedStyle: option,
      },
    }));
  }
  return (
    <div className="workbench-content">
      <div className="workbench-content-header">
        <img src={Images.openstructure} />
        <div className="workbench-content-header-title-block">
          <p className="workbench-content-header-main-title">
            Structure & Format
          </p>
          <p className="workbench-content-header-sub-title">Shape the output</p>
        </div>
      </div>
      <div className="workbench-content-main-body">
        <div
          className={`structure-tint-${activeFormatTab === "formats" ? "purple" : "blue"}`}
        >
          <div className="Dashboard-tabswitch-structure">
            <div
              className={`Dashboard-tabswitch-formats${activeFormatTab === "formats" ? "-active" : ""}`}
              onClick={() => setActiveFormatTab("formats")}
            >
              <p className="Dashboard-center-align">Formats</p>
            </div>
            <div
              className={`Dashboard-tabswitch-styles${activeFormatTab === "styles" ? "-active" : ""}`}
              onClick={() => setActiveFormatTab("styles")}
            >
              <p className="Dashboard-center-align">Styles</p>
            </div>
          </div>
          {activeFormatTab === "formats" ? (
            <>
              {analysis?.structure.recommendedFormats.map((format) =>
                format === analysis?.structure.selectedFormat ? (
                  <div className="direction-option-expanded-view">
                    <div
                      className={`direction-option-card${analysis.structure.selectedFormat === format ? "-active" : ""}-purple`}
                      style={{ width: "40%", height: "100%" }}
                    >
                      <p className="direction-option-expanded-title">
                        {format}
                      </p>
                    </div>
                    <div className="expanded-view-breakdown">
                      <p className="expanded-view-breakdown-title">Produces:</p>
                    </div>
                    <div className="expanded-view-breakdown">
                      <p className="expanded-view-breakdown-title">
                        Trade-offs:
                      </p>
                    </div>
                  </div>
                ) : null,
              )}
              <StructureSection
                analysis={analysis}
                mode="formats"
                selectFormatOption={selectFormatOption}
                selectStyleOption={selectStyleOption}
                colour="purple"
              />
              <div className="format-filter-search-container">
                <input
                  className="format-filter-search"
                  placeholder="Search for other formats"
                  onChange={(e) => setFormatValue(e.target.value)}
                />
                <img src={Images.filtersearch} className="filter-search-icon" />
              </div>
              {displayFiltered({
                rows: formatRows,
                analysis,
                database: filteredFormats,
                colour: "purple",
              })}
            </>
          ) : (
            <>
              <StructureSection
                analysis={analysis}
                mode="styles"
                selectFormatOption={selectFormatOption}
                selectStyleOption={selectStyleOption}
                colour="blue"
              />
              <div className="format-filter-search-container">
                <input
                  className="format-filter-search"
                  placeholder="Search for other styles"
                  onChange={(e) => setStyleValue(e.target.value)}
                />
                <img src={Images.filtersearch} className="filter-search-icon" />
              </div>
              {displayFiltered({
                rows: styleRows,
                analysis,
                database: filteredStyles,
                colour: "blue",
              })}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
