import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  MdDashboard,
  MdSchedule,
  MdAssessment,
  MdMessage,
  MdHelp,
  MdSettings,
  MdMenu,
  MdMenuOpen,
} from "react-icons/md";
import "./layout.css";

interface MenuItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  path: string;
  badge?: number;
}

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [activeItem, setActiveItem] = useState("dashboard");
  const [isCollapsed, setIsCollapsed] = useState(false);

  // Update active item based on current route
  useEffect(() => {
    const path = location.pathname.substring(1) || "dashboard";
    setActiveItem(path);
  }, [location.pathname]);

  const menuItems: MenuItem[] = [
    {
      id: "dashboard",
      label: "Dashboard",
      icon: <MdDashboard />,
      path: "/dashboard",
    },
    {
      id: "schedule",
      label: "Schedule",
      icon: <MdSchedule />,
      path: "/schedule",
    },
    {
      id: "reports",
      label: "Reports",
      icon: <MdAssessment />,
      path: "/reports",
    },
    {
      id: "messages",
      label: "Messages",
      icon: <MdMessage />,
      path: "/messages",
      badge: 2,
    },
    { id: "faq", label: "FAQ", icon: <MdHelp />, path: "/faq" },
    {
      id: "settings",
      label: "Settings",
      icon: <MdSettings />,
      path: "/settings",
    },
  ];

  const handleNavigation = (path: string, id: string) => {
    setActiveItem(id);
    navigate(path);
  };

  const handleToggle = () => {
    setIsCollapsed(!isCollapsed);
  };

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className={`sidebar ${isCollapsed ? "sidebar--collapsed" : ""}`}>
        {/* Toggle Button at Top */}
        <button
          className="sidebar__toggle"
          onClick={handleToggle}
          title="Toggle sidebar"
        >
          {isCollapsed ? <MdMenu /> : <MdMenuOpen />}
        </button>

        {/* Logo Section */}
        <div className="sidebar__logo">
          <div className="sidebar__logo-icon">TX</div>
          <span className="sidebar__logo-text">Tiz X.</span>
        </div>

        {/* Navigation Menu */}
        <nav className="sidebar__nav">
          {menuItems.map((item) => (
            <button
              key={item.id}
              className={`sidebar__item ${
                activeItem === item.id ? "sidebar__item--active" : ""
              }`}
              onClick={() => handleNavigation(item.path, item.id)}
              title={isCollapsed ? item.label : ""}
            >
              <span className="sidebar__item-icon">{item.icon}</span>
              <span className="sidebar__item-label">{item.label}</span>
              {item.badge && (
                <span className="sidebar__item-badge">{item.badge}</span>
              )}
            </button>
          ))}
        </nav>

        {/* Floating Rocket Illustration at Bottom */}
        <div className="sidebar__rocket-illustration">
          <svg
            viewBox="0 0 200 200"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Rocket */}
            <g className="rocket">
              {/* Rocket body */}
              <path
                d="M100 50 L120 100 L115 130 L85 130 L80 100 Z"
                fill="#667eea"
              />
              {/* Rocket window */}
              <circle cx="100" cy="75" r="12" fill="#e6f2ff" />
              {/* Rocket fins */}
              <path d="M80 100 L70 120 L80 115 Z" fill="#4c51bf" />
              <path d="M120 100 L130 120 L120 115 Z" fill="#4c51bf" />
              {/* Fire/exhaust */}
              <path
                d="M90 130 L95 145 L100 135 L105 145 L110 130"
                fill="#fbbf24"
                className="fire"
              />
              <path
                d="M92 145 L97 155 L100 148 L103 155 L108 145"
                fill="#f97316"
                className="fire"
              />
            </g>

            {/* Stars */}
            <g className="stars">
              <circle
                cx="40"
                cy="60"
                r="2"
                fill="#fbbf24"
                className="star star-1"
              />
              <circle
                cx="160"
                cy="80"
                r="2"
                fill="#fbbf24"
                className="star star-2"
              />
              <circle
                cx="50"
                cy="120"
                r="2"
                fill="#fbbf24"
                className="star star-3"
              />
              <circle
                cx="150"
                cy="50"
                r="2"
                fill="#fbbf24"
                className="star star-4"
              />
            </g>

            {/* Clouds */}
            <g className="clouds" opacity="0.3">
              <ellipse cx="60" cy="150" rx="30" ry="8" fill="#cbd5e0" />
              <ellipse cx="140" cy="160" rx="25" ry="7" fill="#cbd5e0" />
            </g>
          </svg>
        </div>
      </aside>

      {/* Mobile Bottom Navigation */}
      <nav className="mobile-nav">
        {menuItems.map((item) => (
          <button
            key={item.id}
            className={`mobile-nav__item ${
              activeItem === item.id ? "mobile-nav__item--active" : ""
            }`}
            onClick={() => handleNavigation(item.path, item.id)}
          >
            <span className="mobile-nav__icon">
              {item.icon}
              {item.badge && (
                <span className="mobile-nav__badge">{item.badge}</span>
              )}
            </span>
            <span className="mobile-nav__label">{item.label}</span>
          </button>
        ))}
      </nav>
    </>
  );
};

export default Sidebar;