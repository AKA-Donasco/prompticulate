import { Images } from "../images/images";
import {
  createEmptyDiagnostics,
  DashboardCard,
  type DiagnosticsState,
} from "../../App";
import DashboardQualityMetrics from "./DashboardQualityMetrics";
import "./DashboardMainPanel.css";

function DashboardQualityRing({ score }: { score: number }) {
  const radius = 78;
  const circumference = 2 * Math.PI * radius;

  const progress = circumference - (score / 100) * circumference;

  return (
    <div className="Dashboard-quality-ring-section">
      <svg
        className="Dashboard-quality-ring"
        width="220"
        height="220"
        viewBox="0 0 220 220"
      >
        <defs>
          <linearGradient
            id="qualityGradient"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#7C3AED" />
            <stop offset="55%" stopColor="#5B8CFF" />
            <stop offset="100%" stopColor="#33D6FF" />
          </linearGradient>

          <filter id="ringGlow">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* background ring */}

        <circle
          cx="110"
          cy="110"
          r={radius}
          className="Dashboard-ring-background"
        />

        {/* coloured ring */}

        <circle
          cx="110"
          cy="110"
          r={radius}
          className="Dashboard-ring-progress"
          strokeDasharray={circumference}
          strokeDashoffset={progress}
          filter="url(#ringGlow)"
        />

        {/* score */}

        <text
          x="110"
          y="111"
          className="Dashboard-ring-score"
          textAnchor="middle"
        >
          {score}
        </text>

        <text
          x="110"
          y="139"
          className="Dashboard-ring-score-small"
          textAnchor="middle"
        >
          /100
        </text>
      </svg>
    </div>
  );
}

export default function DashboardMainPanelSection({
  diagnostics = createEmptyDiagnostics(),
  prompt,
}: {
  prompt?: string;
  diagnostics?: DiagnosticsState;
}) {
  return (
    <div className="Dashboard-main-panel-wrap">
      <DashboardCard
        width="100%"
        height="30%"
        bodyClass="Dashboard-main-panel-card-type"
      >
        <div className="Dashboard-prompt-card-wrap">
          <div className="Dashboard-prompt-card-top">
            <div className="Dashboard-prompt-card-top-left">
              <p className="Dashboard-center-align">Current Prompt</p>
              <img
                src={Images.iconcurrentprompt}
                className="Dashboard-prompt-card-icon-pencil"
              />
            </div>
          </div>
          <div className="Dashboard-prompt-card-bottom">
            <p className="Dashboard-prompt-card-text">{prompt}</p>
          </div>
        </div>
      </DashboardCard>
      <DashboardCard
        width="100%"
        height="40%"
        bodyClass="Dashboard-main-panel-card-type"
      >
        <div className="Dashboard-main-card-top">
          <p>Prompt Quality Score</p>
        </div>
        <div className="Dashboard-clarity-card-bottom">
          <DashboardQualityRing score={diagnostics.health.overallScore} />
          <div className="Dashboard-quality-summary-wrap">
            <div className="Dashboard-quality-summary">
              <p className="Dashboard-quality-label">
                {diagnostics.health.label}
              </p>
              <p className="Dashboard-quality-trend">
                +{diagnostics.health.trend} improvement potential
              </p>
            </div>
          </div>
          <DashboardQualityMetrics
            metrics={[
              {
                name: "Clarity",
                value: diagnostics.quality.clarity,
                status: undefined,
              },

              {
                name: "Specificity",
                value: diagnostics.quality.specificity,
                status: undefined,
              },

              {
                name: "Completeness",
                value: diagnostics.quality.completeness,
                status: undefined,
              },

              {
                name: "Structure",
                value: diagnostics.quality.structure,
                status: undefined,
              },

              {
                name: "Reliability",
                value: diagnostics.quality.reliability,
                status: undefined,
              },

              {
                name: "Ambiguity",
                value: diagnostics.quality.ambiguity,
                status: undefined,
              },
            ]}
          />
        </div>
      </DashboardCard>
      <DashboardCard
        width="100%"
        height="26%"
        bodyClass="Dashboard-main-panel-card-type"
      >
        <div className="Dashboard-main-card-top">
          <p>Current Engineering</p>
        </div>
      </DashboardCard>
    </div>
  );
}
