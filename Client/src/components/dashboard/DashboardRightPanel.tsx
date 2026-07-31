import { Images } from "../images/images";
import { DashboardCard, type DiagnosticsState } from "../../App";
import "./DashboardRightPanel.css";

function DashboardRightPanelDefaultCard({
  diagnostics,
  mode,
}: {
  diagnostics?: DiagnosticsState;
  mode?: string;
}) {
  let isRisks = false;
  if (mode === "risks") {
    isRisks = true;
  }
  const getIcon = (risk?: {
    title?: string;
    severity?: string;
    reason?: string;
  }) => {
    if (risk?.severity === "High") {
      return Images.showredrisk;
    } else if (risk?.severity === "Medium") {
      return Images.showyellowrisk;
    }
    return Images.showgreenrisk;
  };
  return (
    <DashboardCard width="100%" height="27%">
      <div className="Dashboard-card-risks-top">
        <div className="Dashboard-card-risks-title-block">
          <img
            src={isRisks ? Images.showrisks : Images.showmisinterpretations}
            className="Dashboard-right-panel-img"
          />
          <p className="Dashboard-center-align">{`${isRisks ? "Potential risks" : "Possible Misinterpretations"}`}</p>
        </div>
        <div className="Dashboard-counter">
          <p className="Dashboard-counter-number">
            {isRisks
              ? diagnostics?.risks.length
              : diagnostics?.misinterpretations.length}
          </p>
        </div>
      </div>
      <div className="Dashboard-card-risks-bottom">
        {diagnostics?.risks.map((risk) => (
          <div className="Dashboard-risk-block">
            <img
              src={isRisks ? getIcon(risk) : Images.showmisinterpretationtype}
              className="Dashboard-risk-icon"
            />
            <p className="Dashboard-risk-type-title">
              {isRisks
                ? risk.title
                : diagnostics?.misinterpretations[
                    diagnostics.risks.indexOf(risk)
                  ].interpretation}
            </p>
            <div className="Dashboard-counter-info" title={risk.reason}>
              <p className="Dashboard-counter-text">?</p>
            </div>
            <span
              className={`Dashboard-quality-status Dashboard-quality-status-${risk.severity.toLowerCase()}`}
              style={{ height: "25px", marginTop: "-5px" }}
            >
              <p className="Dashboard-center-align">{risk.severity}</p>
            </span>
          </div>
        ))}
      </div>
    </DashboardCard>
  );
}

export default function DashboardRightPanelSection({
  diagnostics,
}: {
  diagnostics?: DiagnosticsState;
}) {
  const getIcon = (risk?: {
    title?: string;
    severity?: string;
    reason?: string;
  }) => {
    if (risk?.severity === "High") {
      return Images.showredrisk;
    } else if (risk?.severity === "Medium") {
      return Images.showyellowrisk;
    }
    return Images.showgreenrisk;
  };
  return (
    <div className="Dashboard-right-panel-wrap">
      <div className="Dashboard-right-panel-main-block">
        <img
          src={Images.showfindings}
          className="Dashboard-right-panel-main-img"
        />
        <p className="Dashboard-right-panel-main-title">AI Findings</p>
      </div>
      <DashboardCard
        width="100%"
        height="27%"
        bodyClass="Dashboard-right-panel-card"
      >
        <div className="Dashboard-card-risks-top">
          <div className="Dashboard-card-risks-title-block">
            <img src={Images.showrisks} className="Dashboard-right-panel-img" />
            <p className="Dashboard-center-align">Potential Risks</p>
          </div>
          <div className="Dashboard-counter">
            <p className="Dashboard-counter-number">
              {diagnostics?.risks.length}
            </p>
          </div>
        </div>
        <div className="Dashboard-card-risks-bottom">
          {diagnostics?.risks.map((risk) => (
            <div className="Dashboard-risk-block">
              <img src={getIcon(risk)} className="Dashboard-risk-icon" />
              <p className="Dashboard-risk-type-title">{risk.title}</p>
              <div className="Dashboard-counter-info" title={risk.reason}>
                <p className="Dashboard-counter-text">?</p>
              </div>
              <span
                className={`Dashboard-quality-status Dashboard-quality-status-${risk.severity.toLowerCase()}`}
                style={{ height: "25px", marginTop: "-5px" }}
              >
                <p className="Dashboard-center-align">{risk.severity}</p>
              </span>
            </div>
          ))}
        </div>
      </DashboardCard>
      <DashboardCard
        width="100%"
        height="30%"
        bodyClass="Dashboard-right-panel-card"
      >
        <div className="Dashboard-card-risks-top">
          <div className="Dashboard-card-risks-title-block">
            <img
              src={Images.showmisinterpretations}
              className="Dashboard-right-panel-img-misinterpretations"
            />
            <p className="Dashboard-center-align">Possible Interpretations</p>
          </div>
          <div className="Dashboard-counter">
            <p className="Dashboard-counter-number">
              {diagnostics?.misinterpretations.length}
            </p>
          </div>
        </div>
        <div className="Dashboard-card-risks-bottom">
          {diagnostics?.misinterpretations.map((interpretation) => (
            <div className="Dashboard-risk-block">
              <img
                src={Images.showmisinterpretationtype}
                className="Dashboard-risk-icon"
              />
              <div className="Dashboard-risk-type-title-cover">
                <p className="Dashboard-risk-type-title">
                  {interpretation.interpretation}
                </p>
              </div>
              <div
                className="Dashboard-counter-info"
                title={`There is a ${interpretation.probability}% chance of interpreting the prompt in this way`}
              >
                <p className="Dashboard-counter-text">?</p>
              </div>
              <p className="Dashboard-interpretation-probability">{`${interpretation.probability}%`}</p>
            </div>
          ))}
        </div>
      </DashboardCard>
      <DashboardCard
        width="100%"
        height="30%"
        bodyClass="Dashboard-right-panel-card"
      >
        <div className="Dashboard-card-assumptions-top">
          <div className="Dashboard-card-assumptions-title-block">
            <img
              src={Images.showassumptions}
              className="Dashboard-right-panel-img-misinterpretations"
            />
            <p className="Dashboard-center-align">AI Assumptions</p>
          </div>

          <div className="Dashboard-counter">
            <p className="Dashboard-counter-number">
              {diagnostics?.assumptions.length}
            </p>
          </div>
        </div>

        <div className="Dashboard-card-risks-bottom">
          <div className="Dashboard-card-risks-bottom Dashboard-scrollable-list">
            {diagnostics?.assumptions.map((assumption) => (
              <div className="Dashboard-risk-block">
                <img
                  src={Images.showassumptiontype}
                  className="Dashboard-assumption-icon"
                />
                <div className="Dashboard-risk-type-title-cover">
                  <p className="Dashboard-risk-type-title">
                    {assumption.assumption}
                  </p>
                </div>
                <div
                  className="Dashboard-counter-info"
                  title={
                    assumption.shouldClarify
                      ? "This assumption should be explicitly clarified to improve the prompt."
                      : "This assumption is unlikely to negatively affect the final output."
                  }
                >
                  <p className="Dashboard-counter-text">?</p>
                </div>
                <span
                  className={`Dashboard-quality-status Dashboard-quality-status-${assumption.importance.toLowerCase()}`}
                  style={{ height: "25px", marginTop: "-5px" }}
                >
                  <p className="Dashboard-center-align">
                    {assumption.importance}
                  </p>
                </span>
              </div>
            ))}
          </div>
        </div>
      </DashboardCard>
    </div>
  );
}
