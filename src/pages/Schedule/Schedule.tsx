import { useState } from "react";
import "./schedule.css";

interface Event {
  id: string;
  title: string;
  time: string;
  duration: string;
  type: "meeting" | "task" | "reminder" | "deadline";
  color: string;
  attendees?: number;
  date?: string;
}

interface Task {
  id: string;
  title: string;
  priority: "high" | "medium" | "low";
  completed: boolean;
  dueDate: string;
}

const Schedule = () => {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [viewMode, setViewMode] = useState<"day" | "week">("day");
  const [showEventModal, setShowEventModal] = useState(false);
  const [showTaskModal, setShowTaskModal] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  // Sample events data - expanded for week view with dates
  const [weekEvents, setWeekEvents] = useState<{ [key: string]: Event[] }>({
    Mon: [
      {
        id: "1",
        title: "Team Standup",
        time: "09:00",
        duration: "30 min",
        type: "meeting",
        color: "#4A90E2",
        attendees: 5,
      },
      {
        id: "2",
        title: "Design Review",
        time: "14:00",
        duration: "1 hour",
        type: "meeting",
        color: "#50C878",
        attendees: 3,
      },
    ],
    Tue: [
      {
        id: "3",
        title: "Client Call",
        time: "10:00",
        duration: "45 min",
        type: "meeting",
        color: "#9B59B6",
        attendees: 2,
      },
      {
        id: "4",
        title: "Code Review",
        time: "15:00",
        duration: "1 hour",
        type: "task",
        color: "#FFB84D",
      },
    ],
    Wed: [
      {
        id: "5",
        title: "Sprint Planning",
        time: "09:00",
        duration: "2 hours",
        type: "meeting",
        color: "#4A90E2",
        attendees: 8,
      },
      {
        id: "6",
        title: "Lunch & Learn",
        time: "12:00",
        duration: "1 hour",
        type: "meeting",
        color: "#50C878",
        attendees: 12,
      },
    ],
    Thu: [
      {
        id: "7",
        title: "Project Deadline",
        time: "17:00",
        duration: "EOD",
        type: "deadline",
        color: "#FF6B6B",
      },
    ],
    Fri: [
      {
        id: "8",
        title: "1-on-1 Meeting",
        time: "11:00",
        duration: "30 min",
        type: "meeting",
        color: "#9B59B6",
        attendees: 1,
      },
      {
        id: "9",
        title: "Team Retro",
        time: "16:00",
        duration: "1 hour",
        type: "meeting",
        color: "#4A90E2",
        attendees: 6,
      },
    ],
    Sat: [],
    Sun: [],
  });

  const [upcomingTasks, setUpcomingTasks] = useState<Task[]>([
    {
      id: "1",
      title: "Review Q4 Analytics Report",
      priority: "high",
      completed: false,
      dueDate: "Today",
    },
    {
      id: "2",
      title: "Update Documentation",
      priority: "medium",
      completed: false,
      dueDate: "Tomorrow",
    },
    {
      id: "3",
      title: "Send Client Proposal",
      priority: "high",
      completed: false,
      dueDate: "Today",
    },
    {
      id: "4",
      title: "Team 1-on-1 Prep",
      priority: "low",
      completed: true,
      dueDate: "Yesterday",
    },
    {
      id: "5",
      title: "Code Review PR #234",
      priority: "medium",
      completed: false,
      dueDate: "Tomorrow",
    },
  ]);

  // New event form state
  const [newEvent, setNewEvent] = useState({
    title: "",
    time: "09:00",
    duration: "30 min",
    type: "meeting" as Event["type"],
    attendees: 0,
  });

  // Task form state
  const [taskForm, setTaskForm] = useState({
    title: "",
    priority: "medium" as Task["priority"],
    dueDate: "Today",
  });

  // Handle calendar day click
  const handleDayClick = (day: number) => {
    const newDate = new Date(
      selectedDate.getFullYear(),
      selectedDate.getMonth(),
      day
    );
    setSelectedDate(newDate);
    setViewMode("day");
  };

  // Get events for selected date
  const getEventsForDate = (date: Date): Event[] => {
    const dayName = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][
      date.getDay()
    ];
    return weekEvents[dayName] || [];
  };

  const currentDayEvents = getEventsForDate(selectedDate);
  const todayEvents: Event[] = currentDayEvents;

  // Toggle task completion
  const toggleTaskCompletion = (taskId: string) => {
    setUpcomingTasks((tasks) =>
      tasks.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task
      )
    );
  };

  // Edit task
  const startEditTask = (task: Task) => {
    setEditingTask(task);
    setTaskForm({
      title: task.title,
      priority: task.priority,
      dueDate: task.dueDate,
    });
    setShowTaskModal(true);
  };

  // Save task
  const saveTask = () => {
    if (!taskForm.title.trim()) return;

    if (editingTask) {
      // Update existing task
      setUpcomingTasks((tasks) =>
        tasks.map((task) =>
          task.id === editingTask.id ? { ...task, ...taskForm } : task
        )
      );
    } else {
      // Add new task
      const newTask: Task = {
        id: Date.now().toString(),
        ...taskForm,
        completed: false,
      };
      setUpcomingTasks((tasks) => [...tasks, newTask]);
    }

    closeTaskModal();
  };

  // Delete task
  const deleteTask = (taskId: string) => {
    setUpcomingTasks((tasks) => tasks.filter((task) => task.id !== taskId));
  };

  // Add new event
  const addEvent = () => {
    if (!newEvent.title.trim()) return;

    const dayName = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][
      selectedDate.getDay()
    ];
    const eventColor = getColorForType(newEvent.type);

    const event: Event = {
      id: Date.now().toString(),
      ...newEvent,
      color: eventColor,
      attendees: newEvent.attendees > 0 ? newEvent.attendees : undefined,
    };

    setWeekEvents((events) => ({
      ...events,
      [dayName]: [...(events[dayName] || []), event].sort((a, b) =>
        a.time.localeCompare(b.time)
      ),
    }));

    closeEventModal();
  };

  const getColorForType = (type: Event["type"]) => {
    switch (type) {
      case "meeting":
        return "#4A90E2";
      case "task":
        return "#FFB84D";
      case "deadline":
        return "#FF6B6B";
      case "reminder":
        return "#9B59B6";
      default:
        return "#4A90E2";
    }
  };

  const closeEventModal = () => {
    setShowEventModal(false);
    setNewEvent({
      title: "",
      time: "09:00",
      duration: "30 min",
      type: "meeting",
      attendees: 0,
    });
  };

  const closeTaskModal = () => {
    setShowTaskModal(false);
    setEditingTask(null);
    setTaskForm({
      title: "",
      priority: "medium",
      dueDate: "Today",
    });
  };

  // Get current week days
  const getWeekDays = () => {
    const curr = new Date(selectedDate);
    const first = curr.getDate() - curr.getDay() + 1;

    return Array.from({ length: 7 }, (_, i) => {
      const date = new Date(curr.setDate(first + i));
      const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
      return {
        name: dayNames[date.getDay()],
        date: date.getDate(),
        fullDate: new Date(date),
        isToday: date.toDateString() === new Date().toDateString(),
      };
    });
  };

  const weekDays = getWeekDays();

  // Calendar generation
  const generateCalendar = () => {
    const year = selectedDate.getFullYear();
    const month = selectedDate.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const today = new Date();

    const calendar = [];
    let day = 1;

    for (let i = 0; i < 6; i++) {
      const week = [];
      for (let j = 0; j < 7; j++) {
        if (i === 0 && j < firstDay) {
          week.push(null);
        } else if (day > daysInMonth) {
          week.push(null);
        } else {
          const isToday =
            day === today.getDate() &&
            month === today.getMonth() &&
            year === today.getFullYear();
          const isSelected =
            day === selectedDate.getDate() &&
            month === selectedDate.getMonth() &&
            year === selectedDate.getFullYear();
          week.push({ day, isToday, isSelected });
          day++;
        }
      }
      calendar.push(week);
      if (day > daysInMonth) break;
    }
    return calendar;
  };

  const calendar = generateCalendar();
  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];
  const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  const getEventIcon = (type: Event["type"]) => {
    switch (type) {
      case "meeting":
        return (
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path
              d="M5.5 7.5C6.88071 7.5 8 6.38071 8 5C8 3.61929 6.88071 2.5 5.5 2.5C4.11929 2.5 3 3.61929 3 5C3 6.38071 4.11929 7.5 5.5 7.5Z"
              fill="currentColor"
            />
            <path
              d="M10.5 7.5C11.8807 7.5 13 6.38071 13 5C13 3.61929 11.8807 2.5 10.5 2.5C9.11929 2.5 8 3.61929 8 5C8 6.38071 9.11929 7.5 10.5 7.5Z"
              fill="currentColor"
            />
            <path
              d="M1 13C1 11 3 9.5 5.5 9.5C8 9.5 10 11 10 13H1Z"
              fill="currentColor"
            />
            <path
              d="M10 13C10 11 12 9.5 14.5 9.5H15V13H10Z"
              fill="currentColor"
            />
          </svg>
        );
      case "task":
        return (
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path
              d="M13 3H3V13H13V3Z"
              stroke="currentColor"
              strokeWidth="1.5"
              fill="none"
            />
            <path
              d="M5 8L7 10L11 6"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        );
      case "deadline":
        return (
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <circle
              cx="8"
              cy="8"
              r="6"
              stroke="currentColor"
              strokeWidth="1.5"
              fill="none"
            />
            <path
              d="M8 5V8L10 10"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        );
      default:
        return null;
    }
  };

  const getPriorityColor = (priority: Task["priority"]) => {
    switch (priority) {
      case "high":
        return "#FF6B6B";
      case "medium":
        return "#FFB84D";
      case "low":
        return "#50C878";
    }
  };

  return (
    <div className="page-container schedule-page">
      <div className="page-header">
        <div className="schedule-header">
          <div>
            <h1>Schedule</h1>
            <p className="page-description">Manage your events and tasks</p>
          </div>
          <div className="schedule-actions">
            <div className="view-toggle">
              <button
                className={`view-toggle-btn ${
                  viewMode === "day" ? "active" : ""
                }`}
                onClick={() => setViewMode("day")}
              >
                Day
              </button>
              <button
                className={`view-toggle-btn ${
                  viewMode === "week" ? "active" : ""
                }`}
                onClick={() => setViewMode("week")}
              >
                Week
              </button>
            </div>
            <button
              className="btn-primary"
              onClick={() => setShowEventModal(true)}
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path
                  d="M8 3V13M3 8H13"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
              <span>New Event</span>
            </button>
          </div>
        </div>
      </div>

      <div className="page-content">
        <div className="schedule-layout">
          {/* Calendar Section */}
          <div className="schedule-calendar">
            <div className="calendar-card">
              <div className="calendar-header">
                <button
                  className="calendar-nav"
                  onClick={() =>
                    setSelectedDate(
                      new Date(
                        selectedDate.getFullYear(),
                        selectedDate.getMonth() - 1
                      )
                    )
                  }
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path
                      d="M10 12L6 8L10 4"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
                <div className="calendar-header-center">
                  <h3 className="calendar-title">
                    {monthNames[selectedDate.getMonth()]}{" "}
                    {selectedDate.getFullYear()}
                  </h3>
                  <button
                    className="today-btn"
                    onClick={() => setSelectedDate(new Date())}
                  >
                    Today
                  </button>
                </div>
                <button
                  className="calendar-nav"
                  onClick={() =>
                    setSelectedDate(
                      new Date(
                        selectedDate.getFullYear(),
                        selectedDate.getMonth() + 1
                      )
                    )
                  }
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path
                      d="M6 4L10 8L6 12"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </div>

              <div className="calendar-grid">
                {dayNames.map((day) => (
                  <div key={day} className="calendar-day-name">
                    {day}
                  </div>
                ))}
                {calendar.map((week, weekIdx) =>
                  week.map((dayObj, dayIdx) => (
                    <div
                      key={`${weekIdx}-${dayIdx}`}
                      className={`calendar-day ${
                        dayObj?.isToday ? "today" : ""
                      } ${dayObj?.isSelected ? "selected" : ""} ${
                        !dayObj ? "empty" : ""
                      }`}
                      onClick={() => dayObj && handleDayClick(dayObj.day)}
                    >
                      {dayObj && (
                        <>
                          <span className="day-number">{dayObj.day}</span>
                          {dayObj.day % 7 === 3 && (
                            <span className="event-dot"></span>
                          )}
                        </>
                      )}
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Upcoming Tasks */}
            <div className="tasks-card">
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: "var(--space-lg)",
                }}
              >
                <h3 className="tasks-title" style={{ margin: 0 }}>
                  Upcoming Tasks
                </h3>
                <button
                  className="btn-primary"
                  style={{
                    padding: "var(--space-xs) var(--space-sm)",
                    fontSize: "var(--font-xs)",
                  }}
                  onClick={() => setShowTaskModal(true)}
                >
                  <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                    <path
                      d="M8 3V13M3 8H13"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                </button>
              </div>
              <div className="tasks-list">
                {upcomingTasks.map((task) => (
                  <div
                    key={task.id}
                    className={`task-item ${task.completed ? "completed" : ""}`}
                  >
                    <input
                      type="checkbox"
                      checked={task.completed}
                      onChange={() => toggleTaskCompletion(task.id)}
                      className="task-checkbox"
                    />
                    <div className="task-content">
                      <span className="task-title">{task.title}</span>
                      <span className="task-due">{task.dueDate}</span>
                    </div>
                    <span
                      className="task-priority"
                      style={{
                        backgroundColor: getPriorityColor(task.priority),
                      }}
                    ></span>
                    <button
                      onClick={() => startEditTask(task)}
                      style={{
                        background: "none",
                        border: "none",
                        cursor: "pointer",
                        color: "var(--text-tertiary)",
                        padding: "4px",
                        marginLeft: "4px",
                      }}
                    >
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 16 16"
                        fill="none"
                      >
                        <path
                          d="M11.333 2.00004C11.5081 1.82494 11.716 1.68605 11.9447 1.59129C12.1735 1.49653 12.4187 1.44775 12.6663 1.44775C12.914 1.44775 13.1592 1.49653 13.3879 1.59129C13.6167 1.68605 13.8246 1.82494 13.9997 2.00004C14.1748 2.17513 14.3137 2.383 14.4084 2.61178C14.5032 2.84055 14.552 3.08575 14.552 3.33337C14.552 3.58099 14.5032 3.82619 14.4084 4.05497C14.3137 4.28374 14.1748 4.49161 13.9997 4.66671L5.33301 13.3334L1.33301 14.6667L2.66634 10.6667L11.333 2.00004Z"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Events Timeline */}
          <div className="schedule-timeline">
            {viewMode === "day" ? (
              /* Day View */
              <div className="timeline-card">
                <div className="timeline-header">
                  <h3>
                    {selectedDate.toLocaleDateString("en-US", {
                      weekday: "long",
                      month: "short",
                      day: "numeric",
                    })}
                  </h3>
                  <span className="event-count">
                    {todayEvents.length} events
                  </span>
                </div>

                <div className="timeline-content">
                  {/* Time slots */}
                  <div className="time-slots">
                    {Array.from({ length: 12 }, (_, i) => i + 8).map((hour) => (
                      <div key={hour} className="time-slot">
                        <span className="time-label">{hour}:00</span>
                        <div className="time-line"></div>
                      </div>
                    ))}
                  </div>

                  {/* Events */}
                  <div className="events-container">
                    {todayEvents.map((event) => (
                      <div
                        key={event.id}
                        className="event-item"
                        style={{
                          backgroundColor: `${event.color}15`,
                          borderLeft: `3px solid ${event.color}`,
                          top: `${
                            (parseInt(event.time.split(":")[0]) - 8) * 80 + 10
                          }px`,
                        }}
                      >
                        <div
                          className="event-time"
                          style={{ color: event.color }}
                        >
                          {event.time}
                        </div>
                        <div className="event-details">
                          <div className="event-header">
                            <span
                              className="event-icon"
                              style={{ color: event.color }}
                            >
                              {getEventIcon(event.type)}
                            </span>
                            <h4 className="event-title">{event.title}</h4>
                          </div>
                          <div className="event-meta">
                            <span className="event-duration">
                              {event.duration}
                            </span>
                            {event.attendees && (
                              <span className="event-attendees">
                                <svg
                                  width="12"
                                  height="12"
                                  viewBox="0 0 16 16"
                                  fill="none"
                                >
                                  <path
                                    d="M8 8C10.21 8 12 6.21 12 4C12 1.79 10.21 0 8 0C5.79 0 4 1.79 4 4C4 6.21 5.79 8 8 8Z"
                                    fill="currentColor"
                                  />
                                  <path
                                    d="M8 10C4.69 10 2 11.79 2 14V16H14V14C14 11.79 11.31 10 8 10Z"
                                    fill="currentColor"
                                  />
                                </svg>
                                {event.attendees}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              /* Week View */
              <div className="timeline-card week-view">
                <div className="timeline-header">
                  <h3>Week Overview</h3>
                  <div className="week-navigation">
                    <button
                      className="week-nav-btn"
                      onClick={() => {
                        const newDate = new Date(selectedDate);
                        newDate.setDate(newDate.getDate() - 7);
                        setSelectedDate(newDate);
                      }}
                    >
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 16 16"
                        fill="none"
                      >
                        <path
                          d="M10 12L6 8L10 4"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </button>
                    <span className="week-range">
                      {weekDays[0].fullDate.toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                      })}{" "}
                      -{" "}
                      {weekDays[6].fullDate.toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                      })}
                    </span>
                    <button
                      className="week-nav-btn"
                      onClick={() => {
                        const newDate = new Date(selectedDate);
                        newDate.setDate(newDate.getDate() + 7);
                        setSelectedDate(newDate);
                      }}
                    >
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 16 16"
                        fill="none"
                      >
                        <path
                          d="M6 4L10 8L6 12"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </button>
                  </div>
                </div>

                <div className="week-grid">
                  {/* Time column */}
                  <div className="week-time-column">
                    <div className="week-day-header"></div>
                    {Array.from({ length: 12 }, (_, i) => i + 8).map((hour) => (
                      <div key={hour} className="week-time-slot">
                        <span className="week-time-label">{hour}:00</span>
                      </div>
                    ))}
                  </div>

                  {/* Days columns */}
                  {weekDays.map((day, dayIdx) => (
                    <div key={dayIdx} className="week-day-column">
                      <div
                        className={`week-day-header ${
                          day.isToday ? "today" : ""
                        }`}
                      >
                        <span className="week-day-name">{day.name}</span>
                        <span className="week-day-date">{day.date}</span>
                      </div>

                      <div className="week-day-events">
                        {/* Hour slots */}
                        {Array.from({ length: 12 }, (_, i) => (
                          <div key={i} className="week-hour-slot"></div>
                        ))}

                        {/* Events for this day */}
                        <div className="week-events-container">
                          {weekEvents[day.name]?.map((event) => {
                            const hour = parseInt(event.time.split(":")[0]);
                            const minute = parseInt(event.time.split(":")[1]);
                            const topPosition =
                              ((hour - 8) * 60 + minute) * (60 / 60);

                            return (
                              <div
                                key={event.id}
                                className="week-event-item"
                                style={{
                                  backgroundColor: `${event.color}20`,
                                  borderLeft: `3px solid ${event.color}`,
                                  top: `${topPosition}px`,
                                  minHeight:
                                    event.duration.includes("hour") ||
                                    event.duration.includes("hours")
                                      ? "60px"
                                      : "40px",
                                }}
                                title={`${event.title} - ${event.time}`}
                              >
                                <div
                                  className="week-event-time"
                                  style={{ color: event.color }}
                                >
                                  {event.time}
                                </div>
                                <div className="week-event-title">
                                  {event.title}
                                </div>
                                {event.attendees && (
                                  <div className="week-event-attendees">
                                    <svg
                                      width="10"
                                      height="10"
                                      viewBox="0 0 16 16"
                                      fill="none"
                                    >
                                      <path
                                        d="M8 8C10.21 8 12 6.21 12 4C12 1.79 10.21 0 8 0C5.79 0 4 1.79 4 4C4 6.21 5.79 8 8 8Z"
                                        fill="currentColor"
                                      />
                                      <path
                                        d="M8 10C4.69 10 2 11.79 2 14V16H14V14C14 11.79 11.31 10 8 10Z"
                                        fill="currentColor"
                                      />
                                    </svg>
                                    {event.attendees}
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Add Event Modal */}
      {showEventModal && (
        <div
          className="modal-overlay"
          onClick={closeEventModal}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(0, 0, 0, 0.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1000,
          }}
        >
          <div
            className="modal-content"
            onClick={(e) => e.stopPropagation()}
            style={{
              backgroundColor: "var(--bg-secondary)",
              borderRadius: "var(--radius-xl)",
              padding: "var(--space-xl)",
              width: "90%",
              maxWidth: "500px",
              boxShadow: "var(--shadow-lg)",
              border: "1px solid var(--border-color)",
            }}
          >
            <h3
              style={{
                marginBottom: "var(--space-lg)",
                fontSize: "var(--font-xl)",
                color: "var(--text-primary)",
              }}
            >
              Add New Event
            </h3>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "var(--space-md)",
              }}
            >
              <div>
                <label
                  style={{
                    display: "block",
                    marginBottom: "var(--space-xs)",
                    fontSize: "var(--font-sm)",
                    fontWeight: "var(--font-weight-medium)",
                    color: "var(--text-primary)",
                  }}
                >
                  Event Title
                </label>
                <input
                  type="text"
                  value={newEvent.title}
                  onChange={(e) =>
                    setNewEvent({ ...newEvent, title: e.target.value })
                  }
                  placeholder="Enter event title"
                  style={{
                    width: "100%",
                    padding: "var(--space-sm)",
                    border: "1px solid var(--border-color)",
                    borderRadius: "var(--radius-md)",
                    fontSize: "var(--font-sm)",
                    backgroundColor: "var(--bg-tertiary)",
                    color: "var(--text-primary)",
                  }}
                />
              </div>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "var(--space-md)",
                }}
              >
                <div>
                  <label
                    style={{
                      display: "block",
                      marginBottom: "var(--space-xs)",
                      fontSize: "var(--font-sm)",
                      fontWeight: "var(--font-weight-medium)",
                      color: "var(--text-primary)",
                    }}
                  >
                    Time
                  </label>
                  <input
                    type="time"
                    value={newEvent.time}
                    onChange={(e) =>
                      setNewEvent({ ...newEvent, time: e.target.value })
                    }
                    style={{
                      width: "100%",
                      padding: "var(--space-sm)",
                      border: "1px solid var(--border-color)",
                      borderRadius: "var(--radius-md)",
                      fontSize: "var(--font-sm)",
                      backgroundColor: "var(--bg-tertiary)",
                      color: "var(--text-primary)",
                      colorScheme: "light dark",
                    }}
                  />
                </div>

                <div>
                  <label
                    style={{
                      display: "block",
                      marginBottom: "var(--space-xs)",
                      fontSize: "var(--font-sm)",
                      fontWeight: "var(--font-weight-medium)",
                      color: "var(--text-primary)",
                    }}
                  >
                    Duration
                  </label>
                  <input
                    type="text"
                    value={newEvent.duration}
                    onChange={(e) =>
                      setNewEvent({ ...newEvent, duration: e.target.value })
                    }
                    placeholder="e.g., 30 min, 1 hour"
                    style={{
                      width: "100%",
                      padding: "var(--space-sm)",
                      border: "1px solid var(--border-color)",
                      borderRadius: "var(--radius-md)",
                      fontSize: "var(--font-sm)",
                      backgroundColor: "var(--bg-tertiary)",
                      color: "var(--text-primary)",
                    }}
                  />
                </div>
              </div>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "var(--space-md)",
                }}
              >
                <div>
                  <label
                    style={{
                      display: "block",
                      marginBottom: "var(--space-xs)",
                      fontSize: "var(--font-sm)",
                      fontWeight: "var(--font-weight-medium)",
                      color: "var(--text-primary)",
                    }}
                  >
                    Type
                  </label>
                  <select
                    value={newEvent.type}
                    onChange={(e) =>
                      setNewEvent({
                        ...newEvent,
                        type: e.target.value as Event["type"],
                      })
                    }
                    style={{
                      width: "100%",
                      padding: "var(--space-sm)",
                      border: "1px solid var(--border-color)",
                      borderRadius: "var(--radius-md)",
                      fontSize: "var(--font-sm)",
                      backgroundColor: "var(--bg-tertiary)",
                      color: "var(--text-primary)",
                    }}
                  >
                    <option value="meeting">Meeting</option>
                    <option value="task">Task</option>
                    <option value="deadline">Deadline</option>
                    <option value="reminder">Reminder</option>
                  </select>
                </div>

                <div>
                  <label
                    style={{
                      display: "block",
                      marginBottom: "var(--space-xs)",
                      fontSize: "var(--font-sm)",
                      fontWeight: "var(--font-weight-medium)",
                      color: "var(--text-primary)",
                    }}
                  >
                    Attendees (optional)
                  </label>
                  <input
                    type="number"
                    value={newEvent.attendees || ""}
                    onChange={(e) =>
                      setNewEvent({
                        ...newEvent,
                        attendees: parseInt(e.target.value) || 0,
                      })
                    }
                    placeholder="0"
                    min="0"
                    style={{
                      width: "100%",
                      padding: "var(--space-sm)",
                      border: "1px solid var(--border-color)",
                      borderRadius: "var(--radius-md)",
                      fontSize: "var(--font-sm)",
                      backgroundColor: "var(--bg-tertiary)",
                      color: "var(--text-primary)",
                    }}
                  />
                </div>
              </div>

              <div
                style={{
                  display: "flex",
                  gap: "var(--space-sm)",
                  marginTop: "var(--space-md)",
                }}
              >
                <button
                  onClick={addEvent}
                  className="btn-primary"
                  style={{ flex: 1 }}
                >
                  Add Event
                </button>
                <button
                  onClick={closeEventModal}
                  style={{
                    flex: 1,
                    padding: "var(--space-sm) var(--space-lg)",
                    border: "1px solid var(--border-color)",
                    borderRadius: "var(--radius-md)",
                    fontSize: "var(--font-sm)",
                    fontWeight: "var(--font-weight-semibold)",
                    cursor: "pointer",
                    backgroundColor: "var(--bg-tertiary)",
                    color: "var(--text-primary)",
                  }}
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Task Modal */}
      {showTaskModal && (
        <div
          className="modal-overlay"
          onClick={closeTaskModal}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(0, 0, 0, 0.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1000,
          }}
        >
          <div
            className="modal-content"
            onClick={(e) => e.stopPropagation()}
            style={{
              backgroundColor: "var(--bg-secondary)",
              borderRadius: "var(--radius-xl)",
              padding: "var(--space-xl)",
              width: "90%",
              maxWidth: "500px",
              boxShadow: "var(--shadow-lg)",
              border: "1px solid var(--border-color)",
            }}
          >
            <h3
              style={{
                marginBottom: "var(--space-lg)",
                fontSize: "var(--font-xl)",
                color: "var(--text-primary)",
              }}
            >
              {editingTask ? "Edit Task" : "Add New Task"}
            </h3>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "var(--space-md)",
              }}
            >
              <div>
                <label
                  style={{
                    display: "block",
                    marginBottom: "var(--space-xs)",
                    fontSize: "var(--font-sm)",
                    fontWeight: "var(--font-weight-medium)",
                    color: "var(--text-primary)",
                  }}
                >
                  Task Title
                </label>
                <input
                  type="text"
                  value={taskForm.title}
                  onChange={(e) =>
                    setTaskForm({ ...taskForm, title: e.target.value })
                  }
                  placeholder="Enter task title"
                  style={{
                    width: "100%",
                    padding: "var(--space-sm)",
                    border: "1px solid var(--border-color)",
                    borderRadius: "var(--radius-md)",
                    fontSize: "var(--font-sm)",
                    backgroundColor: "var(--bg-tertiary)",
                    color: "var(--text-primary)",
                  }}
                />
              </div>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "var(--space-md)",
                }}
              >
                <div>
                  <label
                    style={{
                      display: "block",
                      marginBottom: "var(--space-xs)",
                      fontSize: "var(--font-sm)",
                      fontWeight: "var(--font-weight-medium)",
                      color: "var(--text-primary)",
                    }}
                  >
                    Priority
                  </label>
                  <select
                    value={taskForm.priority}
                    onChange={(e) =>
                      setTaskForm({
                        ...taskForm,
                        priority: e.target.value as Task["priority"],
                      })
                    }
                    style={{
                      width: "100%",
                      padding: "var(--space-sm)",
                      border: "1px solid var(--border-color)",
                      borderRadius: "var(--radius-md)",
                      fontSize: "var(--font-sm)",
                      backgroundColor: "var(--bg-tertiary)",
                      color: "var(--text-primary)",
                    }}
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                </div>

                <div>
                  <label
                    style={{
                      display: "block",
                      marginBottom: "var(--space-xs)",
                      fontSize: "var(--font-sm)",
                      fontWeight: "var(--font-weight-medium)",
                      color: "var(--text-primary)",
                    }}
                  >
                    Due Date
                  </label>
                  <input
                    type="text"
                    value={taskForm.dueDate}
                    onChange={(e) =>
                      setTaskForm({ ...taskForm, dueDate: e.target.value })
                    }
                    placeholder="e.g., Today, Tomorrow"
                    style={{
                      width: "100%",
                      padding: "var(--space-sm)",
                      border: "1px solid var(--border-color)",
                      borderRadius: "var(--radius-md)",
                      fontSize: "var(--font-sm)",
                      backgroundColor: "var(--bg-tertiary)",
                      color: "var(--text-primary)",
                    }}
                  />
                </div>
              </div>

              <div
                style={{
                  display: "flex",
                  gap: "var(--space-sm)",
                  marginTop: "var(--space-md)",
                }}
              >
                <button
                  onClick={saveTask}
                  className="btn-primary"
                  style={{ flex: 1 }}
                >
                  {editingTask ? "Update Task" : "Add Task"}
                </button>
                {editingTask && (
                  <button
                    onClick={() => {
                      deleteTask(editingTask.id);
                      closeTaskModal();
                    }}
                    style={{
                      padding: "var(--space-sm) var(--space-lg)",
                      border: "1px solid #FF6B6B",
                      borderRadius: "var(--radius-md)",
                      fontSize: "var(--font-sm)",
                      fontWeight: "var(--font-weight-semibold)",
                      cursor: "pointer",
                      backgroundColor: "#FF6B6B15",
                      color: "#FF6B6B",
                    }}
                  >
                    Delete
                  </button>
                )}
                <button
                  onClick={closeTaskModal}
                  style={{
                    flex: 1,
                    padding: "var(--space-sm) var(--space-lg)",
                    border: "1px solid var(--border-color)",
                    borderRadius: "var(--radius-md)",
                    fontSize: "var(--font-sm)",
                    fontWeight: "var(--font-weight-semibold)",
                    cursor: "pointer",
                    backgroundColor: "var(--bg-tertiary)",
                    color: "var(--text-primary)",
                  }}
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Schedule;
