import type { DirectionNode as DirectionNodeType } from "../App";
import "./DirectionNode.css";
import AnimatedCheck from "./AnimatedCheck";

function DirectionNode({
  node,
  onSelect,
}: {
  node?: DirectionNodeType;
  onSelect: (nodeId: string, optionIndex: number) => void;
}) {
  if (!node) return null;

  return (
    <div
      className={
        typeof node.selectedOption === "number"
          ? "direction-node-checked"
          : "direction-node"
      }
    >
      <div className="direction-title">
        <h2>{node.title}</h2>

        {node.selectedOption !== null && (
          <AnimatedCheck key={node.selectedOption} animate={true} />
        )}
      </div>

      <div className="direction-options">
        {node.options.map((option, index) => (
          <button
            className={
              node.selectedOption === index
                ? "direction-options-button-active"
                : "direction-options-button"
            }
            key={index}
            onClick={() => {
              onSelect(node.id, index);
            }}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
}

export default DirectionNode;
