import React, { useMemo, useRef } from "react";
import { cn } from "../lib/utils";
import { useDimensions } from "./hooks/use-debounced-dimensions";

interface AnimatedGradientProps {
  colors: string[];
  speed?: number;
  blur?: "light" | "medium" | "heavy";
}

const AnimatedGradient: React.FC<AnimatedGradientProps> = ({
  colors,
  speed = 5,
  blur = "light",
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const dimensions = useDimensions(containerRef);

  const circleSize = useMemo(
    () => Math.min(Math.max(dimensions.width, dimensions.height, 300), 500),
    [dimensions.width, dimensions.height]
  );

  const blurClass =
    blur === "light"
      ? "blur-2xl"
      : blur === "medium"
      ? "blur-3xl"
      : "blur-[100px]";

  return (
    <div ref={containerRef} className="absolute inset-0 overflow-hidden pointer-events-none">
      <div className={cn("absolute inset-0", blurClass)}>
        {colors.map((color, index) => {
          // Pre-calculate deterministic offsets based on index to prevent mismatch between hydration and render
          const topPercent = 10 + (index * 25) % 70;
          const leftPercent = 15 + (index * 20) % 70;
          const speedFactor = 15 + (index * 5) % 20;
          
          return (
            <svg
              key={index}
              className="absolute animate-background-gradient"
              style={
                {
                  top: `${topPercent}%`,
                  left: `${leftPercent}%`,
                  "--background-gradient-speed": `${speedFactor / speed}s`,
                  "--tx-1": ((index * 3) % 7) / 7 - 0.5,
                  "--ty-1": ((index * 2) % 5) / 5 - 0.5,
                  "--tx-2": ((index * 4) % 9) / 9 - 0.5,
                  "--ty-2": ((index * 1) % 6) / 6 - 0.5,
                  "--tx-3": ((index * 5) % 8) / 8 - 0.5,
                  "--ty-3": ((index * 3) % 9) / 9 - 0.5,
                  "--tx-4": ((index * 2) % 7) / 7 - 0.5,
                  "--ty-4": ((index * 4) % 5) / 5 - 0.5,
                } as React.CSSProperties
              }
              width={circleSize * 0.7}
              height={circleSize * 0.7}
              viewBox="0 0 100 100"
            >
              <circle
                cx="50"
                cy="50"
                r="50"
                fill={color}
                className="opacity-15"
              />
            </svg>
          );
        })}
      </div>
    </div>
  );
};

export { AnimatedGradient };
export default AnimatedGradient;
