import type {
  AnalysisState,
  StructureAnalysis as StructureAnalysisType,
} from "../App";
import "./StructureBlock.css";
import PaperPlane from "./PaperPlane";
import { useEffect, useState } from "react";

export default function StructureBlock({
  title,
  block,
  onSelect,
  selected,
  buttonClass,
  animate = false,
}: {
  title?: string;
  block?: string[];
  onSelect: (option: string) => void;
  selected?: string | null;
  buttonClass?: string | undefined;
  animate?: boolean;
}) {
  const [animatePlane, setAnimatePlane] = useState(false);

  useEffect(() => {
    if (!selected) return;

    setAnimatePlane(false);

    requestAnimationFrame(() => {
      setAnimatePlane(true);
    });
  }, [selected]);
  return (
    <div className="structure-block">
      <div className="structure-block-header">
        <h2 className="structure-block-title">{title}</h2>

        {animate ? (
          <PaperPlane
            animate={animatePlane}
            onAnimationEnd={() => setAnimatePlane(false)}
          />
        ) : null}
      </div>
      <div
        className={
          buttonClass
            ? buttonClass === "popular"
              ? "popular-block-buttons"
              : ""
            : "structure-block-buttons"
        }
      >
        {block?.map((item) => (
          <button
            className={
              buttonClass
                ? buttonClass === "popular"
                  ? selected === item
                    ? "popular-block-button-active"
                    : "popular-block-button"
                  : ""
                : selected === item
                  ? "structure-block-button-active"
                  : "structure-block-button"
            }
            onClick={() => onSelect(item)}
          >
            {item}
          </button>
        ))}
      </div>
    </div>
  );
}
