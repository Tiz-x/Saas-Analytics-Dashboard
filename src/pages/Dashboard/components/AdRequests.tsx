import { useState } from 'react';
import { useCountUp } from '../../../hooks/useCountUp';

interface AdRequestsProps {
  dateRange: { start: Date; end: Date };
  userCount: number;
}

const AdRequests = ({ dateRange, userCount }: AdRequestsProps) => {
  const [hoveredPoint, setHoveredPoint] = useState<number | null>(null);
  
  // Calculate revenue based on date range and user count
  const daysDiff = Math.ceil((dateRange.end.getTime() - dateRange.start.getTime()) / (1000 * 60 * 60 * 24)) + 1;
  const revenuePerUser = 125; // $125 per user average
  const finalValue = Math.round(userCount * revenuePerUser);
  
  const displayValue = useCountUp(finalValue, 2000);
  
  // Generate realistic data with values
  const data = [
    { date: '22/4', value: 1250000, x: 0, y: 70 },
    { date: '23/4', value: 1380000, x: 42, y: 55 },
    { date: '24/4', value: 1320000, x: 84, y: 60 },
    { date: '25/4', value: 1450000, x: 126, y: 45 },
    { date: '26/4', value: 1410000, x: 168, y: 50 },
    { date: '27/4', value: 1520000, x: 210, y: 40 },
    { date: '28/4', value: 1580000, x: 252, y: 35 },
    { date: '29/4', value: 1510000, x: 294, y: 42 },
    { date: '30/4', value: finalValue, x: 336, y: 30 }
  ];

  const formatCurrency = (num: number) => {
    return `$${num.toLocaleString()}`;
  };

  const formatCompactCurrency = (num: number) => {
    if (num >= 1000000) {
      return `$${(num / 1000000).toFixed(1)}M`;
    }
    return formatCurrency(num);
  };

  // Calculate percentage change
  const percentageChange = ((data[data.length - 1].value - data[0].value) / data[0].value * 100).toFixed(1);
  const isPositive = parseFloat(percentageChange) >= 0;

  // Generate path for line
  const linePath = data.map((point, idx) => {
    return `${idx === 0 ? 'M' : 'L'} ${point.x} ${point.y}`;
  }).join(' ');

  // Generate path for area fill
  const areaPath = `M 0 90 ${data.map(point => `L ${point.x} ${point.y}`).join(' ')} L ${data[data.length - 1].x} 90 Z`;

  return (
    <div className="card ad-requests">
      <div className="ad-requests__header">
        <div>
          <h3 className="card__title">Ad Requests Revenue</h3>
          <span className="ad-requests__subtitle">
            {daysDiff === 1 ? 'Daily' : daysDiff <= 31 ? 'Monthly' : 'Total'} Performance
          </span>
        </div>
        <div className={`ad-requests__trend ${isPositive ? 'ad-requests__trend--positive' : 'ad-requests__trend--negative'}`}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            {isPositive ? (
              <path d="M8 4L12 8L10.5 9.5L9 8V12H7V8L5.5 9.5L4 8L8 4Z" fill="currentColor"/>
            ) : (
              <path d="M8 12L4 8L5.5 6.5L7 8V4H9V8L10.5 6.5L12 8L8 12Z" fill="currentColor"/>
            )}
          </svg>
          <span>{isPositive ? '+' : ''}{percentageChange}%</span>
        </div>
      </div>
      
      <div className="ad-requests__value">
        <h2 className="ad-requests__amount">{formatCurrency(displayValue)}</h2>
      </div>

      <div className="ad-requests__chart">
        <svg viewBox="0 0 360 120" className="line-chart" preserveAspectRatio="none">
          {/* Grid lines with subtle style */}
          <line x1="0" y1="30" x2="360" y2="30" stroke="#E8ECF1" strokeWidth="0.5" opacity="0.5"/>
          <line x1="0" y1="60" x2="360" y2="60" stroke="#E8ECF1" strokeWidth="0.5" opacity="0.5"/>
          <line x1="0" y1="90" x2="360" y2="90" stroke="#E8ECF1" strokeWidth="0.5" opacity="0.5"/>
          
          {/* Area fill with gradient */}
          <path
            d={areaPath}
            fill="url(#gradient)"
            opacity="0.2"
          />
          
          {/* Main line with smooth curve */}
          <path
            d={linePath}
            stroke="url(#lineGradient)"
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="chart-line"
          />
          
          {/* Data points */}
          {data.map((point, idx) => (
            <g key={idx}>
              {/* Outer glow circle on hover */}
              {hoveredPoint === idx && (
                <circle
                  cx={point.x}
                  cy={point.y}
                  r="8"
                  fill="#4A90E2"
                  opacity="0.2"
                  className="point-glow"
                />
              )}
              
              {/* Main data point */}
              <circle
                cx={point.x}
                cy={point.y}
                r={hoveredPoint === idx ? "5" : "4"}
                fill="#FFFFFF"
                stroke="#4A90E2"
                strokeWidth="2"
                className="data-point"
                style={{ cursor: 'pointer', transition: 'all 0.2s ease' }}
                onMouseEnter={() => setHoveredPoint(idx)}
                onMouseLeave={() => setHoveredPoint(null)}
              />
              
              {/* Tooltip on hover */}
              {hoveredPoint === idx && (
                <g>
                  <rect
                    x={point.x - 40}
                    y={point.y - 40}
                    width="80"
                    height="32"
                    rx="6"
                    fill="#1A1F36"
                    opacity="0.95"
                  />
                  <text
                    x={point.x}
                    y={point.y - 28}
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="11"
                    fontWeight="600"
                  >
                    {formatCompactCurrency(point.value)}
                  </text>
                  <text
                    x={point.x}
                    y={point.y - 16}
                    textAnchor="middle"
                    fill="#A0AEC0"
                    fontSize="9"
                  >
                    {point.date}
                  </text>
                </g>
              )}
            </g>
          ))}
          
          {/* Gradient definitions */}
          <defs>
            <linearGradient id="gradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#4A90E2" stopOpacity="0.4"/>
              <stop offset="100%" stopColor="#4A90E2" stopOpacity="0"/>
            </linearGradient>
            
            <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#4A90E2"/>
              <stop offset="50%" stopColor="#5B8DEE"/>
              <stop offset="100%" stopColor="#6B7FEE"/>
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="ad-requests__timeline">
        {data.map((point, idx) => (
          <span 
            key={point.date} 
            className={`timeline-label ${hoveredPoint === idx ? 'timeline-label--active' : ''}`}
            onMouseEnter={() => setHoveredPoint(idx)}
            onMouseLeave={() => setHoveredPoint(null)}
            style={{ cursor: 'pointer' }}
          >
            {point.date}
          </span>
        ))}
      </div>
    </div>
  );
};

export default AdRequests;