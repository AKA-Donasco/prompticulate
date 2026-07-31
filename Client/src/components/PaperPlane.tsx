import "./PaperPlane.css";
import { useState } from "react";

type PaperPlaneProps = {
  animate: boolean;
  onAnimationEnd: () => void;
};

function PaperPlane({ animate, onAnimationEnd }: PaperPlaneProps) {
  return (
    <svg
      className={`paper-plane ${animate ? "paper-plane-fly" : ""}`}
      viewBox="0 0 24 24"
      onAnimationEnd={onAnimationEnd}
    >
      <path d="M2 12L21 3L16 21L11 13L2 12Z" fill="#38cfff" />
    </svg>
  );
}

export default PaperPlane;
