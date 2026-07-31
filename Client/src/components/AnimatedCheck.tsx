import "./AnimatedCheck.css";

type AnimatedCheckProps = {
  animate: boolean;
};

function AnimatedCheck({ animate }: AnimatedCheckProps) {
  return (
    <svg className="animated-check" width="28" height="28" viewBox="0 0 24 24">
      <path
        className={
          animate ? "animated-check-path animate" : "animated-check-path"
        }
        d="M5 13 L10 18 L20 7"
        fill="none"
        stroke="#ff6ad5"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default AnimatedCheck;
