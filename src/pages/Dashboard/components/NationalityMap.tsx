import { useMemo } from "react";
import type { User } from "../../../types/user";

interface NationalityMapProps {
  users: User[];
}

const NationalityMap = ({ users }: NationalityMapProps) => {
  // Map countries to regions with positions
  const regionData = useMemo(() => {
    const regionMapping: { [key: string]: string } = {
      USA: "North America",
      Canada: "North America",
      Mexico: "North America",
      UK: "Europe",
      Germany: "Europe",
      France: "Europe",
      Spain: "Europe",
      Italy: "Europe",
      Netherlands: "Europe",
      Sweden: "Europe",
      Norway: "Europe",
      Denmark: "Europe",
      Finland: "Europe",
      Belgium: "Europe",
      Switzerland: "Europe",
      Austria: "Europe",
      Portugal: "Europe",
      Greece: "Europe",
      Ireland: "Europe",
      Poland: "Europe",
      Russia: "Europe",
      Turkey: "Europe",
      India: "Asia",
      China: "Asia",
      Japan: "Asia",
      "South Korea": "Asia",
      Singapore: "Asia",
      Thailand: "Asia",
      Vietnam: "Asia",
      Philippines: "Asia",
      Indonesia: "Asia",
      Malaysia: "Asia",
      Pakistan: "Asia",
      Bangladesh: "Asia",
      UAE: "Asia",
      "Saudi Arabia": "Asia",
      Egypt: "Asia",
      Brazil: "South America",
      Argentina: "South America",
      Colombia: "South America",
      Chile: "South America",
      Peru: "South America",
      Venezuela: "South America",
      Nigeria: "Africa",
      Kenya: "Africa",
      "South Africa": "Africa",
      Australia: "Australia",
      "New Zealand": "Australia",
    };

    const regions: { [key: string]: number } = {};

    users.forEach((user) => {
      const region = regionMapping[user.country];
      if (region) {
        regions[region] = (regions[region] || 0) + 1;
      }
    });

    const total = users.length || 1;

    // Define colors and positions for each region
    const regionDetails: {
      [key: string]: { color: string; x: number; y: number };
    } = {
      "North America": { color: "#FF9066", x: 170, y: 100 },
      Europe: { color: "#4DD4AC", x: 350, y: 85 },
      Asia: { color: "#5B8DEE", x: 480, y: 100 },
      "South America": { color: "#FFD166", x: 225, y: 180 },
      Africa: { color: "#B57BEC", x: 355, y: 155 },
      Australia: { color: "#297FFF", x: 535, y: 195 },
    };

    return Object.entries(regions)
      .map(([region, count]) => ({
        region,
        count,
        percentage: Math.round((count / total) * 100),
        color: regionDetails[region]?.color || "#CBD5E0",
        x: regionDetails[region]?.x || 250,
        y: regionDetails[region]?.y || 150,
      }))
      .sort((a, b) => b.percentage - a.percentage);
  }, [users]);

  return (
    <div className="nationality-map-clean">
      <h3 className="nationality-map-clean__title">Nationality of users</h3>

      <div className="nationality-map-clean__container">
        {/* Minimal World Map SVG */}
        <div className="nationality-map-clean__map">
          <svg viewBox="0 0 600 250" xmlns="http://www.w3.org/2000/svg">
            {/* Very minimal continent outlines - stroke color now controlled by CSS */}
            <g
              className="world-outlines"
              strokeWidth="1.5"
              fill="none"
            >
              {/* North America */}
              <path d="M 100 60 Q 140 50 180 65 L 195 100 Q 180 120 150 125 L 110 110 Q 90 85 100 60 Z" />

              {/* South America */}
              <path d="M 200 145 Q 215 140 235 150 L 250 190 Q 235 210 220 205 L 205 175 Q 190 155 200 145 Z" />

              {/* Europe */}
              <path d="M 310 65 Q 345 60 375 70 L 390 95 Q 375 105 350 100 L 320 85 Q 300 75 310 65 Z" />

              {/* Africa */}
              <path d="M 325 110 Q 350 105 375 115 L 390 165 Q 375 190 355 185 L 335 150 Q 315 130 325 110 Z" />

              {/* Asia */}
              <path d="M 410 70 Q 480 60 540 75 L 560 120 Q 540 135 505 130 L 445 115 Q 420 95 410 70 Z" />

              {/* Australia */}
              <ellipse cx="535" cy="195" rx="40" ry="22" />
            </g>

            {/* Animated Dots for Regions */}
            {regionData.map((region, idx) => (
              <g key={region.region}>
                {/* Outer glow */}
                <circle
                  cx={region.x}
                  cy={region.y}
                  r="20"
                  fill={region.color}
                  opacity="0.15"
                  className="region-glow-pulse"
                  style={{ animationDelay: `${idx * 0.2}s` }}
                />

                {/* Middle ring */}
                <circle
                  cx={region.x}
                  cy={region.y}
                  r="12"
                  fill={region.color}
                  opacity="0.3"
                  className="region-ring-fade"
                  style={{ animationDelay: `${idx * 0.2}s` }}
                />

                {/* Inner solid dot */}
                <circle
                  cx={region.x}
                  cy={region.y}
                  r="7"
                  fill={region.color}
                  className="region-dot-solid"
                  style={{ animationDelay: `${idx * 0.2}s` }}
                />
              </g>
            ))}
          </svg>
        </div>

        {/* Region List */}
        <div className="nationality-map-clean__list">
          {regionData.map((region, idx) => (
            <div
              key={region.region}
              className="region-item"
              style={{ animationDelay: `${idx * 0.1}s` }}
            >
              <div className="region-item__info">
                <span
                  className="region-item__dot"
                  style={{ backgroundColor: region.color }}
                ></span>
                <span className="region-item__name">{region.region}</span>
              </div>
              <span className="region-item__percentage">
                {region.percentage}%
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="nationality-map-clean__footer">
        <small>Last update: 2 hours ago</small>
      </div>
    </div>
  );
};

export default NationalityMap;