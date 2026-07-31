import "./GiveDirectionTab.css";
import type { Dispatch, SetStateAction } from "react";
import type { AnalysisState } from "../../App";
import { Images } from "../images/images";

export default function GiveDirectionTab({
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
  function selectDirectionOption(nodeTitle: string, selectedTitle: string) {
    setAnalysis((prev) => ({
      ...prev,
      direction: prev.direction.map((node) =>
        node.title === nodeTitle
          ? {
              ...node,
              selectedOption: selectedTitle,
            }
          : node,
      ),
    }));
  }

  if (analysis) {
    const colourCycle = ["purple", "blue", "green", "orange"] as const;

    analysis.direction = analysis.direction.map((node, index) => ({
      ...node,
      colour: colourCycle[index % colourCycle.length],
    }));
  }

  return (
    <div className="workbench-content">
      <div className="workbench-content-header">
        <img src={Images.opendirection} />
        <div className="workbench-content-header-title-block">
          <p className="workbench-content-header-main-title">Give Direction</p>
          <p className="workbench-content-header-sub-title">
            Define intent and audience
          </p>
        </div>
      </div>
      <div className="workbench-content-main-body">
        {analysis?.direction.map((node, index) => (
          <div key={index}>
            <div className={`direction-section-card`}>
              <div className={`direction-section-card-tint-${node.colour}`}>
                <h1>{node.title}</h1>
                <h2>{node.description}</h2>
                <div className="direction-options-block">
                  {node.options.map((option) => (
                    <div
                      className={`direction-option-card${node.selectedOption === option.title ? "-active" : ""}-${node.colour}`}
                      onClick={() =>
                        selectDirectionOption(node.title, option.title)
                      }
                    >
                      <h1>{option.title}</h1>
                      <h2>{option.subtitle}</h2>
                    </div>
                  ))}
                </div>
                {node.options.map((option) =>
                  option.title === node.selectedOption ? (
                    <div className="direction-option-expanded-view">
                      <div
                        className={`direction-option-card${node.selectedOption === option.title ? "-active" : ""}-${node.colour}`}
                        style={{ width: "40%", height: "100%" }}
                      >
                        <p className="direction-option-expanded-title">
                          {option.title}
                        </p>
                        <p className="direction-option-expanded-subtitle">
                          {option.subtitle}
                        </p>
                      </div>
                      <div className="expanded-view-breakdown">
                        <p className="expanded-view-breakdown-title">
                          Produces:
                        </p>
                        {option.expectedCharacteristics.map((char) => (
                          <p className="expanded-view-breakdown-value">
                            {char}
                          </p>
                        ))}
                      </div>
                      <div className="expanded-view-breakdown">
                        <p className="expanded-view-breakdown-title">
                          Trade-offs:
                        </p>
                        {option.tradeOff.map((char) => (
                          <p className="expanded-view-breakdown-value">
                            {char}
                          </p>
                        ))}
                      </div>
                    </div>
                  ) : null,
                )}
              </div>
            </div>
            {index !== analysis.direction.length - 1 && (
              <div className="direction-divider" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
