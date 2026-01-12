import { MdPeople, MdWork, MdRemoveRedEye, MdBarChart } from 'react-icons/md';
import { useCountUp } from '../../../hooks/useCountUp';

interface StatCardProps {
  icon: 'users' | 'briefcase' | 'eye' | 'chart';
  value: string;
  label: string;
  trend?: string;
  subtitle?: string;
  color: string;
}

const iconMap = {
  users: <MdPeople />,
  briefcase: <MdWork />,
  eye: <MdRemoveRedEye />,
  chart: <MdBarChart />
};

const StatCard = ({ icon, value, label, trend, subtitle, color }: StatCardProps) => {
  const finalValue = parseInt(value.replace(/,/g, ''));
  const displayValue = useCountUp(finalValue, 2000);

  const formatNumber = (num: number) => {
    return num.toLocaleString();
  };

  return (
    <div className="stat-card">
      <div className="stat-card__icon" style={{ backgroundColor: `${color}15`, color }}>
        {iconMap[icon]}
      </div>
      <div className="stat-card__content">
        <div className="stat-card__value">
          {formatNumber(displayValue)}
          {trend && <span className="stat-card__trend">{trend}</span>}
        </div>
        <div className="stat-card__label">{label}</div>
        {subtitle && <div className="stat-card__subtitle">{subtitle}</div>}
      </div>
    </div>
  );
};

export default StatCard;