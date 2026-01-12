import { useState, useMemo } from 'react';
import { users } from '../../data/users';
import { stats } from '../../data/stats';
import { messages } from '../../data/messages';
import { MdSearch, MdNotifications, MdClose } from 'react-icons/md';
import DateRangePicker from './components/DateRangePicker';
import StatCard from './components/StatCard';
import NationalityMap from './components/NationalityMap';
import UsersByAge from './components/UsersByAge';
import AdRequests from './components/AdRequests';
import SocialMedia from './components/SocialMedia';
import Activity from './components/Activity';
import UserList from './components/UserList';
import './dashboard.css';

const Dashboard = () => {
  const [searchExpanded, setSearchExpanded] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Calculate dates: 3 months ago to today
  const today = new Date();
  const threeMonthsAgo = new Date();
  threeMonthsAgo.setMonth(threeMonthsAgo.getMonth() - 3);
  
  // Set default dates to show all data
  const [dateRange, setDateRange] = useState<{ start: Date; end: Date }>({
    start: threeMonthsAgo,
    end: today
  });

  const handleSearchToggle = () => {
    setSearchExpanded(!searchExpanded);
    if (searchExpanded) {
      setSearchQuery('');
    }
  };

  const handleDateChange = (startDate: Date, endDate: Date) => {
    setDateRange({ start: startDate, end: endDate });
  };

  // Filter users based on date range
  const filteredUsers = useMemo(() => {
    const filtered = users.filter(user => {
      const joinDate = new Date(user.joinedAt + 'T00:00:00');
      const joinDateDay = new Date(joinDate.getFullYear(), joinDate.getMonth(), joinDate.getDate());
      const startDay = new Date(dateRange.start.getFullYear(), dateRange.start.getMonth(), dateRange.start.getDate());
      const endDay = new Date(dateRange.end.getFullYear(), dateRange.end.getMonth(), dateRange.end.getDate());
      
      return joinDateDay >= startDay && joinDateDay <= endDay;
    });
    
    return filtered;
  }, [dateRange]);

  // Calculate stats based on filtered users
  const filteredStats = useMemo(() => {
    const totalUsers = filteredUsers.length;
    const activeUsers = filteredUsers.filter(u => u.status === 'Active').length;
    const daysDiff = Math.ceil((dateRange.end.getTime() - dateRange.start.getTime()) / (1000 * 60 * 60 * 24)) + 1;
    const views = Math.floor(activeUsers * 1.2);
    const jobs = Math.floor(totalUsers * 0.8);
    const activePercentage = totalUsers > 0 ? Math.round((activeUsers / totalUsers) * 100) : 0;

    return {
      totalUsers,
      activeUsers,
      views,
      jobs,
      daysDiff,
      activePercentage
    };
  }, [filteredUsers, dateRange]);

  // Filter messages based on date range
  const filteredMessages = useMemo(() => {
    return messages.filter(msg => {
      const now = dateRange.end;
      const timeStr = msg.time.toLowerCase();
      
      if (timeStr.includes('h ago')) {
        const hours = parseInt(timeStr);
        const msgDate = new Date(now.getTime() - hours * 60 * 60 * 1000);
        return msgDate >= dateRange.start && msgDate <= dateRange.end;
      } else if (timeStr.includes('d ago')) {
        const days = parseInt(timeStr);
        const msgDate = new Date(now.getTime() - days * 24 * 60 * 60 * 1000);
        return msgDate >= dateRange.start && msgDate <= dateRange.end;
      }
      return true;
    });
  }, [dateRange]);

  return (
    <div className="dashboard">
      {/* YouTube-Inspired Header */}
      <div className="dashboard__header">
        <div className="dashboard__header-container">
          {/* Row 1: Title + Quick Actions */}
          <div className="dashboard__header-top">
            <h1 className="dashboard__title">Analytics overview</h1>
            <div className="dashboard__quick-actions">
              <button className="dashboard__icon-btn dashboard__notif-btn" aria-label="Notifications">
                <MdNotifications />
                <span className="dashboard__notif-badge">3</span>
              </button>
              <div className="dashboard__profile">
                <img 
                  src="https://i.pravatar.cc/80?img=1" 
                  alt="Jonathan Doe" 
                  className="dashboard__profile-avatar"
                />
                <div className="dashboard__profile-info">
                  <span className="dashboard__profile-name">Jonathan Doe</span>
                  <span className="dashboard__profile-role">Administrator</span>
                </div>
              </div>
            </div>
          </div>

          {/* Row 2: Search Bar (Full Width on Mobile) */}
          <div className="dashboard__header-search">
            <div className={`dashboard__search ${searchExpanded ? 'dashboard__search--expanded' : ''}`}>
              {searchExpanded && (
                <input
                  type="text"
                  className="dashboard__search-input"
                  placeholder="Search analytics..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  autoFocus
                />
              )}
              <button 
                className="dashboard__icon-btn dashboard__search-btn"
                onClick={handleSearchToggle}
                aria-label="Search"
              >
                {searchExpanded ? <MdClose /> : <MdSearch />}
              </button>
            </div>
          </div>

          {/* Row 3: Date Picker */}
          <div className="dashboard__header-date">
            <DateRangePicker onDateChange={handleDateChange} />
          </div>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="dashboard__stats">
        <StatCard
          icon="users"
          value={filteredStats.totalUsers.toString()}
          label="Users"
          trend={filteredStats.totalUsers > 0 ? `+${Math.round((filteredStats.totalUsers / stats.totalUsers) * 100)}%` : '0%'}
          color="#4A90E2"
        />
        <StatCard
          icon="briefcase"
          value={filteredStats.jobs.toString()}
          label="Jobs"
          trend="+8%"
          color="#50C878"
        />
        <StatCard
          icon="eye"
          value={filteredStats.views.toString()}
          label="Views"
          subtitle={`In ${filteredStats.daysDiff} day${filteredStats.daysDiff > 1 ? 's' : ''}`}
          color="#9B59B6"
        />
        <StatCard
          icon="chart"
          value={filteredStats.activeUsers.toString()}
          label="Active Users"
          subtitle={`${filteredStats.activePercentage}% active`}
          color="#FF6B6B"
        />
      </div>

      {/* Main Content Grid */}
      <div className="dashboard__grid">
        {/* Left Column */}
        <div className="dashboard__left">
          <NationalityMap users={filteredUsers} />
          <SocialMedia />
        </div>

        {/* Middle Column */}
        <div className="dashboard__middle">
          <UsersByAge users={filteredUsers} />
          <Activity messages={filteredMessages} />
        </div>

        {/* Right Column */}
        <div className="dashboard__right">
          <AdRequests dateRange={dateRange} userCount={filteredStats.totalUsers} />
          <UserList users={filteredUsers.slice(0, 4)} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;