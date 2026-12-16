import { useId } from "react";

// Radii are in the original 1600 × 1120 illustration's coordinate system.
const tracks = [443, 479, 495, 516, 539, 562, 581, 601, 627, 650, 672, 691, 712, 755];

export default function Planet() {
  const mask = useId();
  return (
    <div className="planet" aria-hidden="true">
      <svg className="ring-dust" viewBox="0 0 1600 1120" fill="none">
        <defs>
          <clipPath id={mask}>
            {/* The rear half of the ring passes behind the globe. */}
            <path
              clipRule="evenodd"
              d="M-800 -560H800V560H-800Z M-371 0A371 371 0 0 1 371 0Z"
            />
          </clipPath>
        </defs>
        <g transform="translate(800 560) rotate(-23.95)">
          <g clipPath={`url(#${mask})`}>
            <g transform="scale(1 .21448)" strokeLinecap="round">
              {tracks.map((radius, index) => (
                <g
                  key={radius}
                  className="ring-track"
                  style={{ animationDuration: `${16 * (radius / 500) ** 1.5}s` }}
                >
                  <circle
                    r={radius}
                    stroke={index % 3 === 1 ? "#111" : "#fff"}
                    strokeWidth={index % 3 === 1 ? 10 : 6}
                    strokeOpacity={0.48}
                    strokeDasharray="34 88 6 51 83 160 12 218 4 76 23 190"
                    strokeDashoffset={index * 257}
                  />
                  <circle
                    r={radius + 3}
                    stroke="white"
                    strokeWidth={4}
                    strokeOpacity={0.85}
                    strokeDasharray="1 112 4 8 1 310 2 48 1 84 9 180"
                    strokeDashoffset={index * 173}
                  />
                </g>
              ))}
            </g>
          </g>
        </g>
      </svg>
    </div>
  );
}
