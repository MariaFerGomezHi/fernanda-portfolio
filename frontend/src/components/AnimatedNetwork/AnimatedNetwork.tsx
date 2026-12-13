
import { motion, useReducedMotion } from "framer-motion";
import "./AnimatedNetwork.css";

const rows = 7;
const columns = 9;

const nodes = Array.from({ length: rows * columns }, (_, index) => {
  const row = Math.floor(index / columns);
  const col = index % columns;

  return {
    x: 270 + col * 125 + Math.sin(row * 2 + col) * 35,
    y: row * 115 + Math.cos(col * 1.5 + row) * 28,
    r: 1.5 + ((row + col) % 3) * 0.5,
  };
});

const connections: [number, number][] = [];

for (let row = 0; row < rows; row++) {
  for (let col = 0; col < columns; col++) {
    const current = row * columns + col;

    if (col < columns - 1) {
      connections.push([current, current + 1]);
    }

    if (row < rows - 1) {
      connections.push([current, current + columns]);

      if (col < columns - 1) {
        connections.push([current, current + columns + 1]);
      }

      if (col > 0 && (row + col) % 2 === 0) {
        connections.push([current, current + columns - 1]);
      }
    }
  }
}

function AnimatedNetwork() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="network-container" aria-hidden="true">
      <motion.svg
        className="network-svg"
        viewBox="0 0 1200 720"
        preserveAspectRatio="xMidYMid slice"
        animate={
          reduceMotion
            ? {}
            : {
                x: [0, -12, 8, 0],
                y: [0, 8, -6, 0],
                scale: [1, 1.025, 1.01, 1],
              }
        }
        transition={{
          duration: 24,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <defs>
          <radialGradient id="network-light">
            <stop offset="0%" stopColor="#27D1D0" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#27D1D0" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle
          cx="850"
          cy="350"
          r="340"
          fill="url(#network-light)"
        />

        {connections.map(([start, end], index) => {
          const from = nodes[start];
          const to = nodes[end];

          return (
            <g key={`connection-${index}`}>
              <motion.line
                x1={from.x}
                y1={from.y}
                x2={to.x}
                y2={to.y}
                className="network-line"
                animate={
                  reduceMotion
                    ? { opacity: 0.35 }
                    : { opacity: [0.15, 0.6, 0.25, 0.15] }
                }
                transition={{
                  duration: 5 + (index % 6),
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: (index % 15) * 0.25,
                }}
              />

              {!reduceMotion && index % 5 === 0 && (
                <motion.circle
                  r="1.8"
                  className="network-pulse"
                  initial={{ cx: from.x, cy: from.y, opacity: 0 }}
                  animate={{
                    cx: [from.x, to.x],
                    cy: [from.y, to.y],
                    opacity: [0, 1, 0],
                  }}
                  transition={{
                    duration: 3.5 + (index % 4),
                    repeat: Infinity,
                    ease: "linear",
                    delay: index * 0.35,
                  }}
                />
              )}
            </g>
          );
        })}

        {nodes.map((node, index) => (
          <motion.g
            key={`node-${index}`}
            animate={
              reduceMotion
                ? {}
                : {
                    x: [
                      0,
                      Math.sin(index * 1.7) * 5,
                      Math.cos(index * 1.2) * 4,
                      0,
                    ],
                    y: [
                      0,
                      Math.cos(index * 1.3) * 5,
                      Math.sin(index * 1.5) * 4,
                      0,
                    ],
                  }
            }
            transition={{
              duration: 9 + (index % 5),
              repeat: Infinity,
              ease: "easeInOut",
              delay: (index % 7) * 0.4,
            }}
          >
            <circle
              cx={node.x}
              cy={node.y}
              r={node.r}
              className="network-node"
            />
          </motion.g>
        ))}
      </motion.svg>
    </div>
  );
}

export default AnimatedNetwork;
