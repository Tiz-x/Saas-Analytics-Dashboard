import { useState } from 'react';
import type { User } from '../../../types/user';
import { useCountUp } from '../../../hooks/useCountUp';

interface UsersByAgeProps {
  users: User[];
}

// Separate component for animated legend items
interface AgeGroupItemProps {
  group: {
    range: string;
    value: number;
    color: string;
    label: string;
    percentage: number;
  };
  isActive: boolean;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
}

const AgeGroupItem = ({ group, isActive, onMouseEnter, onMouseLeave }: AgeGroupItemProps) => {
  const animatedValue = useCountUp(group.value, 2000);
  
  return (
    <div 
      className={`age-legend-item ${isActive ? 'age-legend-item--active' : ''}`}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      <div className="age-legend-item__left">
        <span 
          className="age-legend-item__dot" 
          style={{ backgroundColor: group.color }}
        ></span>
        <span className="age-legend-item__range">{group.range}</span>
      </div>
      <div className="age-legend-item__right">
        <span className="age-legend-item__value">{animatedValue.toLocaleString()}</span>
        <span className="age-legend-item__percentage">{group.percentage}%</span>
      </div>
    </div>
  );
};

const UsersByAge = ({ users }: UsersByAgeProps) => {
  const [hoveredSegment, setHoveredSegment] = useState<string | null>(null);
  
  // Animate the total user count
  const animatedTotalCount = useCountUp(users.length, 2000);

  // Calculate age distribution (simulated based on user data)
  const calculateAgeGroups = () => {
    const total = users.length || 1;
    
    // Simulate age distribution based on user count
    // In a real app, you'd have age data in your User type
    const distribution = [
      { range: '< 18', value: Math.round((users.length * 0.12)), color: '#4A90E2', label: 'Under 18' },
      { range: '18-25', value: Math.round((users.length * 0.35)), color: '#50C878', label: '18 to 25' },
      { range: '26-40', value: Math.round((users.length * 0.38)), color: '#9B59B6', label: '26 to 40' },
      { range: '> 40', value: Math.round((users.length * 0.15)), color: '#FF6B6B', label: 'Over 40' }
    ];

    // Convert to percentages
    return distribution.map(group => ({
      ...group,
      percentage: Math.round((group.value / total) * 100)
    }));
  };

  const ageGroups = calculateAgeGroups();

  // Calculate SVG arc values for donut chart
  const calculateArc = (percentage: number, offset: number) => {
    const circumference = 2 * Math.PI * 70; // radius = 70
    const dashArray = (percentage / 100) * circumference;
    const dashOffset = -offset;
    return { dashArray, dashOffset, circumference };
  };

  let cumulativeOffset = 0;

  return (
    <div className="card users-by-age">
      <h3 className="card__title">Users by Age</h3>
      
      <div className="users-by-age__content">
        <div className="users-by-age__chart-wrapper">
          {/* SVG Donut Chart */}
          <svg viewBox="0 0 200 200" className="donut-chart">
            {/* Background circle for better contrast */}
            <circle
              cx="100"
              cy="100"
              r="70"
              fill="none"
              stroke="#F0F0F0"
              strokeWidth="30"
            />
            
            {ageGroups.map((group) => {
              const { dashArray, dashOffset } = calculateArc(group.percentage, cumulativeOffset);
              // const currentOffset = cumulativeOffset;
              cumulativeOffset += dashArray;
              
              const isHovered = hoveredSegment === group.range;
              
              return (
                <circle
                  key={group.range}
                  cx="100"
                  cy="100"
                  r="70"
                  fill="none"
                  stroke={group.color}
                  strokeWidth={isHovered ? "35" : "30"}
                  strokeDasharray={`${dashArray} 440`}
                  strokeDashoffset={dashOffset}
                  transform="rotate(-90 100 100)"
                  style={{
                    cursor: 'pointer',
                    transition: 'stroke-width 0.2s ease, opacity 0.2s ease',
                    opacity: hoveredSegment && !isHovered ? 0.5 : 1
                  }}
                  onMouseEnter={() => setHoveredSegment(group.range)}
                  onMouseLeave={() => setHoveredSegment(null)}
                />
              );
            })}
          </svg>
          
          {/* Center text showing total or hovered segment */}
          <div className="donut-chart__center">
            {hoveredSegment ? (
              <>
                <div className="donut-chart__center-percentage">
                  {ageGroups.find(g => g.range === hoveredSegment)?.percentage}%
                </div>
                <div className="donut-chart__center-label">
                  {ageGroups.find(g => g.range === hoveredSegment)?.label}
                </div>
              </>
            ) : (
              <>
                <div className="donut-chart__center-value">
                  {animatedTotalCount.toLocaleString()}
                </div>
                <div className="donut-chart__center-label">Total Users</div>
              </>
            )}
          </div>
        </div>

        <div className="users-by-age__legend">
          {ageGroups.map((group) => (
            <AgeGroupItem 
              key={group.range} 
              group={group}
              isActive={hoveredSegment === group.range}
              onMouseEnter={() => setHoveredSegment(group.range)}
              onMouseLeave={() => setHoveredSegment(null)}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default UsersByAge;