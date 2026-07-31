import type { ConstraintNode as TypeConstraintNode } from "../App";
import "./ConstraintNode.css";

export default function ConstraintNode({
  node,
}: {
  node?: TypeConstraintNode;
}) {
  const icons = [
    { id: "High", icon: "⛔" },
    { id: "Medium", icon: "⚠️" },
    { id: "Low", icon: "🟢" },
  ];
  let iconSelected = "";
  for (let icon of icons) {
    if (icon.id === node?.impact) {
      iconSelected = icon.icon;
    }
  }
  return (
    <div className="constraint-node-container">
      <h1 className="constraint-node-title">{node?.title}</h1>
      <h2 className="constraint-node-impact">
        {iconSelected} {node?.impact}
      </h2>
    </div>
  );
}
