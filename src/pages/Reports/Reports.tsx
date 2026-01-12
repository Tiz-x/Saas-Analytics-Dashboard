import { useState, useEffect } from "react";
import {
  MdDownload,
  MdFilterList,
  MdDateRange,
  MdAssessment,
  MdTrendingUp,
  MdPeople,
  MdAttachMoney,
  MdVisibility,
  MdClose,
  MdEdit,
  MdDelete,
  MdPause,
  MdPlayArrow,
} from "react-icons/md";
import "./reports.css";

const useCountUp = (targetValue: number, duration: number = 2000) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTimestamp: number | null = null;
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);

      // Easing function for smooth animation (easeOutExpo)
      const easeOutExpo = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);

      setCount(Math.floor(easeOutExpo * targetValue));

      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };

    window.requestAnimationFrame(step);
  }, [targetValue, duration]);

  return count;
};

const Reports = () => {
  const [selectedFilter, setSelectedFilter] = useState("all");
  const [selectedPeriod, setSelectedPeriod] = useState("month");
  const [showScheduleModal, setShowScheduleModal] = useState(false);
  const [editingSchedule, setEditingSchedule] = useState<number | null>(null);
  const [scheduleForm, setScheduleForm] = useState({
    reportType: "user-analytics",
    frequency: "daily",
    time: "09:00",
    recipients: "",
  });

  // State for scheduled reports
  const [scheduledReports, setScheduledReports] = useState([
    {
      id: 1,
      reportType: "user-analytics",
      reportName: "User Analytics Report",
      frequency: "daily",
      time: "09:00",
      recipients: "team@example.com",
      status: "active",
      nextRun: "2025-01-12 09:00",
      lastRun: "2025-01-11 09:00",
    },
    {
      id: 2,
      reportType: "revenue",
      reportName: "Revenue Analytics",
      frequency: "weekly",
      time: "08:00",
      recipients: "finance@example.com",
      status: "active",
      nextRun: "2025-01-13 08:00",
      lastRun: "2025-01-06 08:00",
    },
    {
      id: 3,
      reportType: "engagement",
      reportName: "Engagement Metrics",
      frequency: "monthly",
      time: "10:00",
      recipients: "analytics@example.com",
      status: "paused",
      nextRun: "2025-02-01 10:00",
      lastRun: "2025-01-01 10:00",
    },
  ]);

  const reportTypes = [
    {
      id: 1,
      title: "User Analytics Report",
      description: "Comprehensive user behavior and demographics analysis",
      icon: <MdPeople />,
      lastGenerated: "2 hours ago",
      frequency: "Daily",
      status: "ready",
      color: "#4299e1",
    },
    {
      id: 2,
      title: "Revenue Analytics",
      description: "Financial performance and revenue trends",
      icon: <MdAttachMoney />,
      lastGenerated: "5 hours ago",
      frequency: "Weekly",
      status: "ready",
      color: "#48bb78",
    },
    {
      id: 3,
      title: "Engagement Metrics",
      description: "User engagement, retention, and activity patterns",
      icon: <MdTrendingUp />,
      lastGenerated: "1 day ago",
      frequency: "Daily",
      status: "ready",
      color: "#ed8936",
    },
    {
      id: 4,
      title: "Traffic Overview",
      description: "Website traffic, page views, and visitor statistics",
      icon: <MdVisibility />,
      lastGenerated: "3 hours ago",
      frequency: "Daily",
      status: "ready",
      color: "#667eea",
    },
    {
      id: 5,
      title: "Performance Report",
      description: "System performance, load times, and technical metrics",
      icon: <MdAssessment />,
      lastGenerated: "Generating...",
      frequency: "Monthly",
      status: "generating",
      color: "#f56565",
    },
    {
      id: 6,
      title: "Custom Analysis",
      description: "Create custom reports based on specific parameters",
      icon: <MdFilterList />,
      lastGenerated: "Not generated",
      frequency: "On-demand",
      status: "pending",
      color: "#9f7aea",
    },
  ];

  // Recent reports filtered by period
  const allRecentReports = [
    {
      name: "Q4_User_Analytics_2024.pdf",
      date: "2025-01-10",
      size: "2.4 MB",
      type: "User Analytics",
      daysAgo: 1,
    },
    {
      name: "Revenue_Report_December.pdf",
      date: "2025-01-08",
      size: "1.8 MB",
      type: "Revenue",
      daysAgo: 3,
    },
    {
      name: "Weekly_Engagement_W01.pdf",
      date: "2025-01-06",
      size: "3.1 MB",
      type: "Engagement",
      daysAgo: 5,
    },
    {
      name: "Traffic_Overview_Jan.pdf",
      date: "2025-01-05",
      size: "2.7 MB",
      type: "Traffic",
      daysAgo: 6,
    },
    {
      name: "Performance_Dec_2024.pdf",
      date: "2024-12-28",
      size: "1.9 MB",
      type: "Performance",
      daysAgo: 14,
    },
    {
      name: "User_Analytics_Dec_W4.pdf",
      date: "2024-12-20",
      size: "2.2 MB",
      type: "User Analytics",
      daysAgo: 22,
    },
  ];

  const recentReports = allRecentReports.filter((report) => {
    if (selectedPeriod === "week") {
      return report.daysAgo <= 7;
    } else {
      // month
      return report.daysAgo <= 30;
    }
  });

  // Stats based on period
  const getStatsForPeriod = (period: string) => {
    if (period === "week") {
      return {
        totalReports: 42,
        generatedToday: 8,
        scheduled: scheduledReports.filter((s) => s.status === "active").length,
        customReports: 12,
      };
    } else {
      // month
      return {
        totalReports: 248,
        generatedToday: 8,
        scheduled: scheduledReports.filter((s) => s.status === "active").length,
        customReports: 42,
      };
    }
  };

  const currentStats = getStatsForPeriod(selectedPeriod);

  const quickStats = [
    {
      label: "Total Reports",
      value: currentStats.totalReports,
      trend: "+12%",
      color: "#4299e1",
    },
    {
      label: "Generated Today",
      value: currentStats.generatedToday,
      trend: "+3",
      color: "#48bb78",
    },
    {
      label: "Scheduled",
      value: currentStats.scheduled,
      trend: "stable",
      color: "#ed8936",
    },
    {
      label: "Custom Reports",
      value: currentStats.customReports,
      trend: "+5%",
      color: "#667eea",
    },
  ];

  const filteredReports = reportTypes.filter((report) => {
    if (selectedFilter === "all") return true;
    return report.status === selectedFilter;
  });

  const handleScheduleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const reportNames: Record<string, string> = {
      "user-analytics": "User Analytics Report",
      revenue: "Revenue Analytics",
      engagement: "Engagement Metrics",
      traffic: "Traffic Overview",
      performance: "Performance Report",
    };

    if (editingSchedule !== null) {
      // Update existing schedule
      setScheduledReports(
        scheduledReports.map((report) =>
          report.id === editingSchedule
            ? {
                ...report,
                reportType: scheduleForm.reportType,
                reportName: reportNames[scheduleForm.reportType],
                frequency: scheduleForm.frequency,
                time: scheduleForm.time,
                recipients: scheduleForm.recipients,
                nextRun: calculateNextRun(
                  scheduleForm.frequency,
                  scheduleForm.time
                ),
              }
            : report
        )
      );
    } else {
      // Add new schedule
      const newSchedule = {
        id:
          scheduledReports.length > 0
            ? Math.max(...scheduledReports.map((r) => r.id)) + 1
            : 1,
        reportType: scheduleForm.reportType,
        reportName: reportNames[scheduleForm.reportType],
        frequency: scheduleForm.frequency,
        time: scheduleForm.time,
        recipients: scheduleForm.recipients,
        status: "active",
        nextRun: calculateNextRun(scheduleForm.frequency, scheduleForm.time),
        lastRun: "Not yet run",
      };
      setScheduledReports([...scheduledReports, newSchedule]);
    }

    // Close modal and reset form
    setShowScheduleModal(false);
    setEditingSchedule(null);
    setScheduleForm({
      reportType: "user-analytics",
      frequency: "daily",
      time: "09:00",
      recipients: "",
    });
  };

  const calculateNextRun = (frequency: string, time: string) => {
    const now = new Date();
    const [hours, minutes] = time.split(":");
    const nextRun = new Date(now);
    nextRun.setHours(parseInt(hours), parseInt(minutes), 0, 0);

    if (frequency === "daily") {
      if (nextRun <= now) {
        nextRun.setDate(nextRun.getDate() + 1);
      }
    } else if (frequency === "weekly") {
      nextRun.setDate(nextRun.getDate() + 7);
    } else if (frequency === "monthly") {
      nextRun.setMonth(nextRun.getMonth() + 1);
    }

    return nextRun
      .toLocaleString("en-US", {
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      })
      .replace(",", "");
  };

  const handleEditSchedule = (schedule: any) => {
    setEditingSchedule(schedule.id);
    setScheduleForm({
      reportType: schedule.reportType,
      frequency: schedule.frequency,
      time: schedule.time,
      recipients: schedule.recipients,
    });
    setShowScheduleModal(true);
  };

  const handleDeleteSchedule = (id: number) => {
    if (confirm("Are you sure you want to delete this scheduled report?")) {
      setScheduledReports(
        scheduledReports.filter((report) => report.id !== id)
      );
    }
  };

  const handleToggleStatus = (id: number) => {
    setScheduledReports(
      scheduledReports.map((report) =>
        report.id === id
          ? {
              ...report,
              status: report.status === "active" ? "paused" : "active",
            }
          : report
      )
    );
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <div className="reports-header-top">
          <div>
            <h1>Reports</h1>
            <p className="page-description">
              Generate, view, and download comprehensive reports
            </p>
          </div>
          <button
            className="btn-primary"
            onClick={() => setShowScheduleModal(true)}
          >
            <MdDateRange />
            <span>Schedule Report</span>
          </button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="reports-stats">
        {quickStats.map((stat, index) => (
          <StatCard
            key={index}
            label={stat.label}
            value={stat.value}
            trend={stat.trend}
            color={stat.color}
          />
        ))}
      </div>

      {/* Scheduled Reports Section */}
      {scheduledReports.length > 0 && (
        <div className="scheduled-reports-section">
          <div className="scheduled-reports-header">
            <h2>Scheduled Reports</h2>
            <span className="scheduled-count">
              {scheduledReports.filter((s) => s.status === "active").length}{" "}
              active
            </span>
          </div>

          <div className="scheduled-reports-grid">
            {scheduledReports.map((schedule) => (
              <div
                key={schedule.id}
                className={`scheduled-report-card ${
                  schedule.status === "paused" ? "paused" : ""
                }`}
              >
                <div className="scheduled-report-header">
                  <div className="scheduled-report-info">
                    <h4>{schedule.reportName}</h4>
                    <div className="scheduled-report-meta">
                      <span
                        className={`schedule-status status-${schedule.status}`}
                      >
                        {schedule.status === "active" ? "● Active" : "● Paused"}
                      </span>
                      <span className="schedule-frequency">
                        {schedule.frequency}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="scheduled-report-details">
                  <div className="schedule-detail">
                    <span className="detail-label">Next Run</span>
                    <span className="detail-value">{schedule.nextRun}</span>
                  </div>
                  <div className="schedule-detail">
                    <span className="detail-label">Time</span>
                    <span className="detail-value">{schedule.time}</span>
                  </div>
                  <div className="schedule-detail">
                    <span className="detail-label">Recipients</span>
                    <span className="detail-value">
                      {schedule.recipients || "None"}
                    </span>
                  </div>
                </div>

                <div className="scheduled-report-actions">
                  <button
                    className="action-btn"
                    onClick={() => handleToggleStatus(schedule.id)}
                    title={schedule.status === "active" ? "Pause" : "Resume"}
                  >
                    {schedule.status === "active" ? (
                      <MdPause />
                    ) : (
                      <MdPlayArrow />
                    )}
                  </button>
                  <button
                    className="action-btn"
                    onClick={() => handleEditSchedule(schedule)}
                    title="Edit"
                  >
                    <MdEdit />
                  </button>
                  <button
                    className="action-btn action-btn-danger"
                    onClick={() => handleDeleteSchedule(schedule.id)}
                    title="Delete"
                  >
                    <MdDelete />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Filters */}
      <div className="reports-filters">
        <div className="reports-filter-group">
          <button
            className={`reports-filter-btn ${
              selectedFilter === "all" ? "active" : ""
            }`}
            onClick={() => setSelectedFilter("all")}
          >
            All Reports
          </button>
          <button
            className={`reports-filter-btn ${
              selectedFilter === "ready" ? "active" : ""
            }`}
            onClick={() => setSelectedFilter("ready")}
          >
            Ready
          </button>
          <button
            className={`reports-filter-btn ${
              selectedFilter === "generating" ? "active" : ""
            }`}
            onClick={() => setSelectedFilter("generating")}
          >
            Generating
          </button>
          <button
            className={`reports-filter-btn ${
              selectedFilter === "pending" ? "active" : ""
            }`}
            onClick={() => setSelectedFilter("pending")}
          >
            Pending
          </button>
        </div>

        <div className="reports-period-selector">
          <select
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value)}
            className="reports-select"
          >
            <option value="week">This Week</option>
            <option value="month">This Month</option>
          </select>
        </div>
      </div>

      {/* Report Types Grid */}
      <div className="reports-grid">
        {filteredReports.map((report) => (
          <div key={report.id} className="reports-card">
            <div className="reports-card-header">
              <div
                className="reports-card-icon"
                style={{
                  backgroundColor: `${report.color}15`,
                  color: report.color,
                }}
              >
                {report.icon}
              </div>
              <span className={`reports-card-status status-${report.status}`}>
                {report.status === "ready" && "● Ready"}
                {report.status === "generating" && "● Generating"}
                {report.status === "pending" && "● Pending"}
              </span>
            </div>

            <h3 className="reports-card-title">{report.title}</h3>
            <p className="reports-card-description">{report.description}</p>

            <div className="reports-card-meta">
              <div className="reports-card-meta-item">
                <span className="meta-label">Last Generated</span>
                <span className="meta-value">{report.lastGenerated}</span>
              </div>
              <div className="reports-card-meta-item">
                <span className="meta-label">Frequency</span>
                <span className="meta-value">{report.frequency}</span>
              </div>
            </div>

            <div className="reports-card-actions">
              <button
                className="btn-secondary"
                disabled={report.status !== "ready"}
              >
                <MdDownload />
                <span>Download</span>
              </button>
              <button className="btn-outline">Generate Now</button>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Reports Section */}
      <div className="reports-recent-section">
        <div className="reports-recent-header">
          <h2>Recent Downloads</h2>
          <span className="reports-count">
            {recentReports.length} report{recentReports.length !== 1 ? "s" : ""}
          </span>
        </div>

        {recentReports.length > 0 ? (
          <div className="reports-table-wrapper">
            <table className="reports-table">
              <thead>
                <tr>
                  <th className="col-report-name">Report Name</th>
                  <th className="col-type">Type</th>
                  <th className="col-date">Date Generated</th>
                  <th className="col-size">File Size</th>
                  <th className="col-action">Action</th>
                </tr>
              </thead>
              <tbody>
                {recentReports.map((report, index) => (
                  <tr key={index}>
                    <td className="col-report-name">
                      <div className="report-name">
                        <MdAssessment className="report-file-icon" />
                        <span className="report-filename">{report.name}</span>
                      </div>
                    </td>
                    <td className="col-type">{report.type}</td>
                    <td className="col-date">{report.date}</td>
                    <td className="col-size">{report.size}</td>
                    <td className="col-action">
                      <button
                        className="btn-icon"
                        title="Download"
                        onClick={() => alert(`Downloading ${report.name}`)}
                      >
                        <MdDownload />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="reports-empty-state">
            <MdAssessment className="empty-icon" />
            <p>No reports generated in this period</p>
          </div>
        )}
      </div>

      {/* Schedule Modal */}
      {showScheduleModal && (
        <div
          className="modal-overlay"
          onClick={() => setShowScheduleModal(false)}
        >
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{editingSchedule ? "Edit Schedule" : "Schedule Report"}</h2>
              <button
                className="modal-close"
                onClick={() => {
                  setShowScheduleModal(false);
                  setEditingSchedule(null);
                  setScheduleForm({
                    reportType: "user-analytics",
                    frequency: "daily",
                    time: "09:00",
                    recipients: "",
                  });
                }}
              >
                <MdClose />
              </button>
            </div>

            <form onSubmit={handleScheduleSubmit}>
              <div className="modal-body">
                <div className="form-group">
                  <label htmlFor="reportType">Report Type</label>
                  <select
                    id="reportType"
                    value={scheduleForm.reportType}
                    onChange={(e) =>
                      setScheduleForm({
                        ...scheduleForm,
                        reportType: e.target.value,
                      })
                    }
                    className="form-input"
                  >
                    <option value="user-analytics">
                      User Analytics Report
                    </option>
                    <option value="revenue">Revenue Analytics</option>
                    <option value="engagement">Engagement Metrics</option>
                    <option value="traffic">Traffic Overview</option>
                    <option value="performance">Performance Report</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="frequency">Frequency</label>
                  <select
                    id="frequency"
                    value={scheduleForm.frequency}
                    onChange={(e) =>
                      setScheduleForm({
                        ...scheduleForm,
                        frequency: e.target.value,
                      })
                    }
                    className="form-input"
                  >
                    <option value="daily">Daily</option>
                    <option value="weekly">Weekly</option>
                    <option value="monthly">Monthly</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="time">Time</label>
                  <input
                    type="time"
                    id="time"
                    value={scheduleForm.time}
                    onChange={(e) =>
                      setScheduleForm({ ...scheduleForm, time: e.target.value })
                    }
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="recipients">
                    Email Recipients (optional)
                  </label>
                  <input
                    type="email"
                    id="recipients"
                    placeholder="email@example.com"
                    value={scheduleForm.recipients}
                    onChange={(e) =>
                      setScheduleForm({
                        ...scheduleForm,
                        recipients: e.target.value,
                      })
                    }
                    className="form-input"
                  />
                </div>
              </div>

              <div className="modal-footer">
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => {
                    setShowScheduleModal(false);
                    setEditingSchedule(null);
                    setScheduleForm({
                      reportType: "user-analytics",
                      frequency: "daily",
                      time: "09:00",
                      recipients: "",
                    });
                  }}
                >
                  Cancel
                </button>
                <button type="submit" className="btn-primary">
                  {editingSchedule ? "Update Schedule" : "Schedule Report"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

// Stat Card Component with Count Up Animation
const StatCard = ({
  label,
  value,
  trend,
  color,
}: {
  label: string;
  value: number;
  trend: string;
  color: string;
}) => {
  const animatedValue = useCountUp(value, 2000);

  return (
    <div className="reports-stat-card" style={{ borderLeftColor: color }}>
      <div className="reports-stat-label">{label}</div>
      <div className="reports-stat-value">{animatedValue}</div>
      <div className="reports-stat-trend">{trend}</div>
    </div>
  );
};

export default Reports;
