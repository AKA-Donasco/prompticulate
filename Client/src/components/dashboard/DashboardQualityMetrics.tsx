import "./DashboardQualityMetrics.css";

type Metric = {
  name: string;
  value: number;
  status: string | undefined;
};

function DashboardQualityMetrics({ metrics }: { metrics: Metric[] }) {
  const getStatus = (metric: Metric) => {
    if (metric.name !== "Ambiguity") {
      if (metric.value <= 60) {
        metric.status = "Needs Work";
        return "needs-work";
      } else if (metric.value <= 70) {
        metric.status = "Good";
        return "good";
      } else if (metric.value <= 90) {
        metric.status = "Strong";
        return "strong";
      }
      metric.status = "Excellent";
      return "excellent";
    } else {
      if (metric.value >= 50) {
        metric.status = "High";
        return "high";
      } else if (metric.value > 25) {
        metric.status = "Medium";
        return "medium";
      }
      metric.status = "Low";
      return "low";
    }
  };

  return (
    <div className="Dashboard-quality-metrics">
      {metrics.map((metric) => (
        <div className="Dashboard-quality-metric" key={metric.name}>
          <div className="Dashboard-quality-metric-row">
            <p className="Dashboard-quality-metric-name">{metric.name}</p>

            <div className="Dashboard-quality-progress-background">
              <div
                className={`Dashboard-quality-progress-fill-${metric.name.toLowerCase()}`}
                style={{
                  width: `${metric.value}%`,
                }}
              />
            </div>

            <p className="Dashboard-quality-metric-value">{metric.value}%</p>

            <span
              className={`Dashboard-quality-status Dashboard-quality-status-${getStatus(metric)}`}
            >
              {metric.status}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}

export default DashboardQualityMetrics;
