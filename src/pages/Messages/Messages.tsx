import { useState } from "react";
import {
  MdInbox,
  MdSend,
  MdStar,
  MdStarBorder,
  MdAttachFile,
  MdSearch,
  MdMoreVert,
  MdArchive,
  MdDelete,
  MdReply,
  MdForward,
  MdEdit,
  MdClose,
  MdAccessTime,
  MdLabel,
  MdRefresh,
  MdCheckBox,
  MdCheckBoxOutlineBlank,
  MdIndeterminateCheckBox,
  MdMarkEmailRead,
  MdMarkEmailUnread,
  MdDrafts,
  MdFlag,
  MdUnfoldMore,
  MdUnfoldLess,
  MdSort,
} from "react-icons/md";
import "./messages.css";

interface Message {
  id: number;
  sender: string;
  senderAvatar: string;
  subject: string;
  preview: string;
  content: string;
  timestamp: string;
  isRead: boolean;
  isStarred: boolean;
  category: "inbox" | "sent" | "important" | "archived";
  hasAttachment: boolean;
  labels: string[];
  threadId?: number;
  threadCount?: number;
  priority?: "high" | "medium" | "low";
  isFlagged?: boolean;
}

const Messages = () => {
  const [selectedMessage, setSelectedMessage] = useState<Message | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>("inbox");
  const [searchQuery, setSearchQuery] = useState("");
  const [showCompose, setShowCompose] = useState(false);
  const [composeData, setComposeData] = useState({
    to: "",
    subject: "",
    message: "",
  });

  // Bulk selection state
  const [selectedMessages, setSelectedMessages] = useState<Set<number>>(
    new Set()
  );
  const [bulkSelectionMode, setBulkSelectionMode] = useState(false);

  // Advanced filters
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    hasAttachment: false,
    dateRange: "all",
    priority: "all",
    sender: "",
  });

  // Sorting
  const [sortBy, setSortBy] = useState<"date" | "sender" | "subject">("date");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");

  // Threading
  const [expandedThreads, setExpandedThreads] = useState<Set<number>>(
    new Set()
  );

  // Quick actions menu
  const [quickActionMessageId, setQuickActionMessageId] = useState<
    number | null
  >(null);

  // Sample messages data with threading
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      sender: "Sarah Johnson",
      senderAvatar: "SJ",
      subject: "Q4 Revenue Report Review",
      preview:
        "Hi team, I've reviewed the Q4 revenue report and have some feedback on the analytics section...",
      content:
        "Hi team,\n\nI've reviewed the Q4 revenue report and have some feedback on the analytics section. Overall, the data looks great, but I think we should dive deeper into the conversion metrics.\n\nCan we schedule a meeting to discuss this further?\n\nBest regards,\nSarah",
      timestamp: "10:30 AM",
      isRead: false,
      isStarred: true,
      category: "inbox",
      hasAttachment: true,
      labels: ["work", "urgent"],
      threadId: 1,
      threadCount: 3,
      priority: "high",
      isFlagged: true,
    },
    {
      id: 11,
      sender: "You",
      senderAvatar: "ME",
      subject: "Re: Q4 Revenue Report Review",
      preview:
        "Thanks Sarah! I agree, let me schedule a meeting for tomorrow...",
      content:
        "Thanks Sarah! I agree, let me schedule a meeting for tomorrow at 2 PM to discuss the conversion metrics in detail.\n\nI'll send a calendar invite shortly.\n\nBest,\nMe",
      timestamp: "11:15 AM",
      isRead: true,
      isStarred: false,
      category: "sent",
      hasAttachment: false,
      labels: ["work"],
      threadId: 1,
      priority: "high",
    },
    {
      id: 12,
      sender: "Sarah Johnson",
      senderAvatar: "SJ",
      subject: "Re: Q4 Revenue Report Review",
      preview: "Perfect! See you tomorrow at 2 PM...",
      content:
        "Perfect! See you tomorrow at 2 PM. I'll prepare some additional charts to illustrate the points.\n\nThanks!",
      timestamp: "11:45 AM",
      isRead: true,
      isStarred: true,
      category: "inbox",
      hasAttachment: false,
      labels: ["work"],
      threadId: 1,
      priority: "high",
    },
    {
      id: 2,
      sender: "Michael Chen",
      senderAvatar: "MC",
      subject: "Team Meeting Notes - Jan 11",
      preview:
        "Here are the notes from today's team meeting. Action items are highlighted in the document...",
      content:
        "Here are the notes from today's team meeting. Action items are highlighted in the document.\n\nKey Points:\n- Project timeline updated\n- New resource allocation\n- Sprint planning for next week\n\nPlease review and add any missing items.\n\nThanks,\nMichael",
      timestamp: "9:15 AM",
      isRead: false,
      isStarred: false,
      category: "inbox",
      hasAttachment: false,
      labels: ["work", "meeting"],
      threadId: 2,
      threadCount: 1,
      priority: "medium",
    },
    {
      id: 3,
      sender: "Emily Rodriguez",
      senderAvatar: "ER",
      subject: "Design System Updates",
      preview:
        "The new design system components are ready for review. I've updated the color palette and typography...",
      content:
        "The new design system components are ready for review. I've updated the color palette and typography guidelines.\n\nChanges include:\n- New primary color scheme\n- Updated button styles\n- Improved spacing system\n- New icon set\n\nPlease test and provide feedback by EOD.\n\nEmily",
      timestamp: "Yesterday",
      isRead: true,
      isStarred: true,
      category: "inbox",
      hasAttachment: true,
      labels: ["design", "review"],
      threadId: 3,
      threadCount: 2,
      priority: "medium",
    },
    {
      id: 13,
      sender: "You",
      senderAvatar: "ME",
      subject: "Re: Design System Updates",
      preview: "Emily, this looks fantastic! I tested the new components...",
      content:
        "Emily, this looks fantastic! I tested the new components and everything works smoothly. Love the new color scheme.\n\nJust one minor note: can we adjust the button padding slightly?\n\nGreat work!",
      timestamp: "Yesterday",
      isRead: true,
      isStarred: false,
      category: "sent",
      hasAttachment: false,
      labels: ["design"],
      threadId: 3,
      priority: "medium",
    },
    {
      id: 4,
      sender: "David Park",
      senderAvatar: "DP",
      subject: "Welcome to the Analytics Team!",
      preview:
        "We're excited to have you on board! Here's everything you need to know to get started...",
      content:
        "We're excited to have you on board! Here's everything you need to know to get started with our analytics platform.\n\nGetting Started:\n1. Access your dashboard\n2. Review the documentation\n3. Schedule onboarding session\n4. Join our Slack channels\n\nLet me know if you have any questions!\n\nDavid",
      timestamp: "2 days ago",
      isRead: true,
      isStarred: true,
      category: "inbox",
      hasAttachment: false,
      labels: ["onboarding"],
      threadId: 4,
      threadCount: 1,
      priority: "low",
    },
    {
      id: 5,
      sender: "Jessica Thompson",
      senderAvatar: "JT",
      subject: "Re: Budget Approval Request",
      preview:
        "Your budget request has been approved. Please proceed with the planned initiatives...",
      content:
        "Your budget request has been approved. Please proceed with the planned initiatives.\n\nApproved Amount: $50,000\nDuration: Q1 2025\nProject Code: PROJ-2025-001\n\nPlease submit monthly reports on spending and progress.\n\nBest,\nJessica",
      timestamp: "3 days ago",
      isRead: true,
      isStarred: false,
      category: "inbox",
      hasAttachment: true,
      labels: ["finance", "approved"],
      threadId: 5,
      threadCount: 1,
      priority: "high",
      isFlagged: true,
    },
    {
      id: 6,
      sender: "Alex Martinez",
      senderAvatar: "AM",
      subject: "Server Maintenance Scheduled",
      preview:
        "Scheduled maintenance window: January 15, 2025, 2:00 AM - 4:00 AM EST...",
      content:
        "Scheduled maintenance window: January 15, 2025, 2:00 AM - 4:00 AM EST.\n\nDuring this time:\n- All services will be temporarily unavailable\n- Data backups will be performed\n- System upgrades will be applied\n\nPlease plan accordingly and save your work before the maintenance window.\n\nAlex\nIT Operations",
      timestamp: "4 days ago",
      isRead: true,
      isStarred: false,
      category: "inbox",
      hasAttachment: false,
      labels: ["it", "maintenance"],
      threadId: 6,
      threadCount: 1,
      priority: "medium",
    },
    {
      id: 7,
      sender: "Lisa Wang",
      senderAvatar: "LW",
      subject: "Project Milestone Achieved! 🎉",
      preview:
        "Great news! We've successfully completed Phase 1 of the project...",
      content:
        "Great news! We've successfully completed Phase 1 of the project ahead of schedule!\n\nKey Achievements:\n- All features delivered\n- Performance targets exceeded\n- Zero critical bugs\n\nTeam celebration on Friday at 4 PM!\n\nLisa",
      timestamp: "5 days ago",
      isRead: true,
      isStarred: true,
      category: "inbox",
      hasAttachment: false,
      labels: ["work", "celebration"],
      threadId: 7,
      threadCount: 1,
      priority: "low",
    },
  ]);

  // Group messages by thread
  const getThreadedMessages = () => {
    const threads = new Map<number, Message[]>();

    messages.forEach((msg) => {
      const threadId = msg.threadId || msg.id;
      if (!threads.has(threadId)) {
        threads.set(threadId, []);
      }
      threads.get(threadId)!.push(msg);
    });

    return threads;
  };

  const filteredMessages = messages
    .filter((msg) => {
      // Filter by category - FIXED: Starred section now shows only starred messages
      if (activeCategory === "important") {
        // Show only starred messages regardless of other categories
        if (!msg.isStarred) return false;
      } else if (activeCategory !== "all") {
        // For other categories, filter by category
        if (msg.category !== activeCategory) return false;
      }

      // Advanced filters
      if (filters.hasAttachment && !msg.hasAttachment) return false;
      if (filters.priority !== "all" && msg.priority !== filters.priority)
        return false;
      if (
        filters.sender &&
        !msg.sender.toLowerCase().includes(filters.sender.toLowerCase())
      )
        return false;

      // Date range filter
      if (filters.dateRange !== "all") {
        const msgTime = msg.timestamp.toLowerCase();
        if (
          filters.dateRange === "today" &&
          !msgTime.includes("am") &&
          !msgTime.includes("pm")
        )
          return false;
        if (filters.dateRange === "week" && msgTime.includes("days ago")) {
          const days = parseInt(msgTime);
          if (days > 7) return false;
        }
      }

      // Search query
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        return (
          msg.sender.toLowerCase().includes(query) ||
          msg.subject.toLowerCase().includes(query) ||
          msg.preview.toLowerCase().includes(query)
        );
      }

      return true;
    })
    .sort((a, b) => {
      let comparison = 0;

      switch (sortBy) {
        case "sender":
          comparison = a.sender.localeCompare(b.sender);
          break;
        case "subject":
          comparison = a.subject.localeCompare(b.subject);
          break;
        case "date":
        default:
          // Simple date sorting based on timestamp
          const timeA = a.timestamp;
          const timeB = b.timestamp;
          if (timeA.includes("AM") || timeA.includes("PM")) {
            if (timeB.includes("AM") || timeB.includes("PM")) {
              comparison = timeA.localeCompare(timeB);
            } else {
              comparison = -1; // Today is more recent
            }
          } else if (timeB.includes("AM") || timeB.includes("PM")) {
            comparison = 1;
          } else {
            comparison = timeA.localeCompare(timeB);
          }
          break;
      }

      return sortOrder === "asc" ? comparison : -comparison;
    });

  // Get only the latest message from each thread for display
  const threadsMap = getThreadedMessages();
  const displayMessages: Message[] = [];
  const processedThreads = new Set<number>();

  filteredMessages.forEach((msg) => {
    const threadId = msg.threadId || msg.id;
    if (!processedThreads.has(threadId)) {
      const threadMessages = threadsMap.get(threadId) || [msg];
      // Show the most recent message in the thread
      const latestMessage = threadMessages.sort((a, b) => {
        // Simple sorting - latest first
        return b.id - a.id;
      })[0];
      displayMessages.push(latestMessage);
      processedThreads.add(threadId);
    }
  });

  const handleStarToggle = (messageId: number) => {
    setMessages(
      messages.map((msg) =>
        msg.id === messageId ? { ...msg, isStarred: !msg.isStarred } : msg
      )
    );
  };

  const handleMessageClick = (message: Message) => {
    setSelectedMessage(message);
    // Mark as read
    setMessages(
      messages.map((msg) =>
        msg.id === message.id ? { ...msg, isRead: true } : msg
      )
    );
  };

  const handleSendMessage = () => {
    if (composeData.to && composeData.subject && composeData.message) {
      alert(
        `Message sent to ${composeData.to}\nSubject: ${composeData.subject}`
      );
      setShowCompose(false);
      setComposeData({ to: "", subject: "", message: "" });
    }
  };

  // Bulk selection handlers
  const handleSelectMessage = (messageId: number) => {
    const newSelected = new Set(selectedMessages);
    if (newSelected.has(messageId)) {
      newSelected.delete(messageId);
    } else {
      newSelected.add(messageId);
    }
    setSelectedMessages(newSelected);
  };

  const handleSelectAll = () => {
    if (selectedMessages.size === displayMessages.length) {
      setSelectedMessages(new Set());
    } else {
      setSelectedMessages(new Set(displayMessages.map((m) => m.id)));
    }
  };

  const handleBulkAction = (action: string) => {
    const messageIds = Array.from(selectedMessages);

    switch (action) {
      case "markRead":
        setMessages(
          messages.map((msg) =>
            messageIds.includes(msg.id) ? { ...msg, isRead: true } : msg
          )
        );
        break;
      case "markUnread":
        setMessages(
          messages.map((msg) =>
            messageIds.includes(msg.id) ? { ...msg, isRead: false } : msg
          )
        );
        break;
      case "archive":
        setMessages(
          messages.map((msg) =>
            messageIds.includes(msg.id) ? { ...msg, category: "archived" } : msg
          )
        );
        break;
      case "delete":
        if (confirm(`Delete ${messageIds.length} messages?`)) {
          setMessages(messages.filter((msg) => !messageIds.includes(msg.id)));
        }
        break;
      case "star":
        setMessages(
          messages.map((msg) =>
            messageIds.includes(msg.id) ? { ...msg, isStarred: true } : msg
          )
        );
        break;
    }

    setSelectedMessages(new Set());
    setBulkSelectionMode(false);
  };

  // Thread expansion
  const toggleThread = (threadId: number) => {
    const newExpanded = new Set(expandedThreads);
    if (newExpanded.has(threadId)) {
      newExpanded.delete(threadId);
    } else {
      newExpanded.add(threadId);
    }
    setExpandedThreads(newExpanded);
  };

  const getThreadMessages = (threadId: number): Message[] => {
    return messages
      .filter((msg) => (msg.threadId || msg.id) === threadId)
      .sort((a, b) => a.id - b.id);
  };

  const unreadCount = messages.filter(
    (msg) => !msg.isRead && msg.category === "inbox"
  ).length;
  const starredCount = messages.filter((msg) => msg.isStarred).length;

  return (
    <div className="page-container">
      <div className="page-header">
        <div className="messages-header-top">
          <div>
            <h1>Messages</h1>
            <p className="page-description">
              View and manage your conversations
            </p>
          </div>
          <div className="header-actions">
            <button
              className="btn-icon-header"
              onClick={() => alert("Refreshing messages...")}
              title="Refresh"
            >
              <MdRefresh />
            </button>
            <button
              className="btn-primary"
              onClick={() => setShowCompose(true)}
            >
              <MdEdit />
              <span>Compose</span>
            </button>
          </div>
        </div>
      </div>

      <div className="messages-layout">
        {/* Sidebar */}
        <aside className="messages-sidebar">
          <div className="messages-search">
            <MdSearch className="search-icon" />
            <input
              type="text"
              placeholder="Search messages..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
          </div>

          <nav className="messages-nav">
            <button
              className={`nav-item ${
                activeCategory === "inbox" ? "active" : ""
              }`}
              onClick={() => setActiveCategory("inbox")}
            >
              <MdInbox />
              <span>Inbox</span>
              {unreadCount > 0 && (
                <span className="nav-badge">{unreadCount}</span>
              )}
            </button>

            <button
              className={`nav-item ${
                activeCategory === "important" ? "active" : ""
              }`}
              onClick={() => setActiveCategory("important")}
            >
              <MdStar />
              <span>Starred</span>
              {starredCount > 0 && (
                <span className="nav-badge secondary">{starredCount}</span>
              )}
            </button>

            <button
              className={`nav-item ${
                activeCategory === "sent" ? "active" : ""
              }`}
              onClick={() => setActiveCategory("sent")}
            >
              <MdSend />
              <span>Sent</span>
            </button>

            <button
              className={`nav-item ${
                activeCategory === "archived" ? "active" : ""
              }`}
              onClick={() => setActiveCategory("archived")}
            >
              <MdArchive />
              <span>Archived</span>
            </button>

            <button
              className={`nav-item ${
                activeCategory === "drafts" ? "active" : ""
              }`}
              onClick={() => setActiveCategory("drafts")}
            >
              <MdDrafts />
              <span>Drafts</span>
            </button>
          </nav>

          <div className="messages-labels">
            <div className="labels-header">
              <MdLabel />
              <span>Labels</span>
            </div>
            <div className="label-item">
              <span className="label-dot work"></span>
              <span>Work</span>
            </div>
            <div className="label-item">
              <span className="label-dot personal"></span>
              <span>Personal</span>
            </div>
            <div className="label-item">
              <span className="label-dot urgent"></span>
              <span>Urgent</span>
            </div>
          </div>
        </aside>

        {/* Message List */}
        <div className="messages-list-container">
          <div className="messages-list-header">
            <div className="list-header-left">
              {bulkSelectionMode ? (
                <div className="bulk-selection-header">
                  <button
                    className="btn-icon-small"
                    onClick={handleSelectAll}
                    title={
                      selectedMessages.size === displayMessages.length
                        ? "Deselect all"
                        : "Select all"
                    }
                  >
                    {selectedMessages.size === displayMessages.length ? (
                      <MdCheckBox />
                    ) : selectedMessages.size > 0 ? (
                      <MdIndeterminateCheckBox />
                    ) : (
                      <MdCheckBoxOutlineBlank />
                    )}
                  </button>
                  <span className="selected-count">
                    {selectedMessages.size} selected
                  </span>
                  {selectedMessages.size > 0 && (
                    <div className="bulk-actions">
                      <button
                        className="bulk-action-btn"
                        onClick={() => handleBulkAction("markRead")}
                        title="Mark as read"
                      >
                        <MdMarkEmailRead />
                      </button>
                      <button
                        className="bulk-action-btn"
                        onClick={() => handleBulkAction("markUnread")}
                        title="Mark as unread"
                      >
                        <MdMarkEmailUnread />
                      </button>
                      <button
                        className="bulk-action-btn"
                        onClick={() => handleBulkAction("star")}
                        title="Star"
                      >
                        <MdStar />
                      </button>
                      <button
                        className="bulk-action-btn"
                        onClick={() => handleBulkAction("archive")}
                        title="Archive"
                      >
                        <MdArchive />
                      </button>
                      <button
                        className="bulk-action-btn danger"
                        onClick={() => handleBulkAction("delete")}
                        title="Delete"
                      >
                        <MdDelete />
                      </button>
                    </div>
                  )}
                  <button
                    className="btn-text-small"
                    onClick={() => {
                      setBulkSelectionMode(false);
                      setSelectedMessages(new Set());
                    }}
                  >
                    Cancel
                  </button>
                </div>
              ) : (
                <>
                  <h2>
                    {activeCategory === "important"
                      ? "Starred"
                      : activeCategory.charAt(0).toUpperCase() +
                        activeCategory.slice(1)}
                  </h2>
                  <span className="message-count">
                    {displayMessages.length} message
                    {displayMessages.length !== 1 ? "s" : ""}
                  </span>
                </>
              )}
            </div>

            {!bulkSelectionMode && (
              <div className="list-header-actions">
                <button
                  className="btn-icon"
                  onClick={() => setBulkSelectionMode(true)}
                  title="Select messages"
                >
                  <MdCheckBoxOutlineBlank />
                </button>
                <div className="sort-dropdown">
                  <button
                    className="btn-icon"
                    onClick={() => setShowFilters(!showFilters)}
                    title="Sort & Filter"
                  >
                    <MdSort />
                  </button>
                  {showFilters && (
                    <div className="sort-menu">
                      <div className="sort-section">
                        <div className="sort-label">Sort by</div>
                        <button
                          className={`sort-option ${
                            sortBy === "date" ? "active" : ""
                          }`}
                          onClick={() => setSortBy("date")}
                        >
                          Date
                        </button>
                        <button
                          className={`sort-option ${
                            sortBy === "sender" ? "active" : ""
                          }`}
                          onClick={() => setSortBy("sender")}
                        >
                          Sender
                        </button>
                        <button
                          className={`sort-option ${
                            sortBy === "subject" ? "active" : ""
                          }`}
                          onClick={() => setSortBy("subject")}
                        >
                          Subject
                        </button>
                      </div>
                      <div className="sort-section">
                        <div className="sort-label">Order</div>
                        <button
                          className={`sort-option ${
                            sortOrder === "desc" ? "active" : ""
                          }`}
                          onClick={() => setSortOrder("desc")}
                        >
                          Newest first
                        </button>
                        <button
                          className={`sort-option ${
                            sortOrder === "asc" ? "active" : ""
                          }`}
                          onClick={() => setSortOrder("asc")}
                        >
                          Oldest first
                        </button>
                      </div>
                      <div className="sort-section">
                        <div className="sort-label">Filter</div>
                        <label className="filter-checkbox">
                          <input
                            type="checkbox"
                            checked={filters.hasAttachment}
                            onChange={(e) =>
                              setFilters({
                                ...filters,
                                hasAttachment: e.target.checked,
                              })
                            }
                          />
                          <span>Has attachments</span>
                        </label>
                        <select
                          className="filter-select"
                          value={filters.priority}
                          onChange={(e) =>
                            setFilters({ ...filters, priority: e.target.value })
                          }
                        >
                          <option value="all">All priorities</option>
                          <option value="high">High priority</option>
                          <option value="medium">Medium priority</option>
                          <option value="low">Low priority</option>
                        </select>
                        <select
                          className="filter-select"
                          value={filters.dateRange}
                          onChange={(e) =>
                            setFilters({
                              ...filters,
                              dateRange: e.target.value,
                            })
                          }
                        >
                          <option value="all">All time</option>
                          <option value="today">Today</option>
                          <option value="week">This week</option>
                          <option value="month">This month</option>
                        </select>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          <div className="messages-list">
            {displayMessages.length > 0 ? (
              displayMessages.map((message) => {
                const threadId = message.threadId || message.id;
                const threadMessages = getThreadMessages(threadId);
                const isExpanded = expandedThreads.has(threadId);
                const isSelected = selectedMessages.has(message.id);

                return (
                  <div key={message.id} className="thread-container">
                    <div
                      className={`message-item ${
                        !message.isRead ? "unread" : ""
                      } ${
                        selectedMessage?.id === message.id ? "selected" : ""
                      } ${isSelected ? "bulk-selected" : ""}`}
                      onClick={() => {
                        if (bulkSelectionMode) {
                          handleSelectMessage(message.id);
                        } else {
                          handleMessageClick(message);
                        }
                      }}
                    >
                      {bulkSelectionMode && (
                        <div
                          className="message-checkbox"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleSelectMessage(message.id);
                          }}
                        >
                          {isSelected ? (
                            <MdCheckBox className="checkbox-checked" />
                          ) : (
                            <MdCheckBoxOutlineBlank />
                          )}
                        </div>
                      )}

                      <div className="message-avatar">
                        {message.senderAvatar}
                      </div>

                      <div className="message-content">
                        <div className="message-header">
                          <div className="message-sender-line">
                            <span className="message-sender">
                              {message.sender}
                            </span>
                            {message.priority === "high" && (
                              <span className="priority-badge high">
                                High Priority
                              </span>
                            )}
                            {message.isFlagged && (
                              <MdFlag className="flag-icon" />
                            )}
                          </div>
                          <div className="message-meta">
                            {message.hasAttachment && (
                              <MdAttachFile className="attachment-icon" />
                            )}
                            <span className="message-time">
                              {message.timestamp}
                            </span>
                          </div>
                        </div>

                        <div className="message-subject">
                          {message.subject}
                          {threadMessages.length > 1 && (
                            <span className="thread-count">
                              ({threadMessages.length})
                            </span>
                          )}
                        </div>
                        <div className="message-preview">{message.preview}</div>

                        {message.labels.length > 0 && (
                          <div className="message-labels">
                            {message.labels.map((label) => (
                              <span key={label} className={`label ${label}`}>
                                {label}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>

                      <div className="message-actions">
                        {threadMessages.length > 1 && !bulkSelectionMode && (
                          <button
                            className="btn-icon-mini"
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleThread(threadId);
                            }}
                            title={
                              isExpanded ? "Collapse thread" : "Expand thread"
                            }
                          >
                            {isExpanded ? <MdUnfoldLess /> : <MdUnfoldMore />}
                          </button>
                        )}
                        {!bulkSelectionMode && (
                          <>
                            <button
                              className="btn-icon-mini"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleStarToggle(message.id);
                              }}
                              title={message.isStarred ? "Unstar" : "Star"}
                            >
                              {message.isStarred ? (
                                <MdStar className="star-active" />
                              ) : (
                                <MdStarBorder />
                              )}
                            </button>
                            <button
                              className="btn-icon-mini"
                              onClick={(e) => {
                                e.stopPropagation();
                                setQuickActionMessageId(
                                  quickActionMessageId === message.id
                                    ? null
                                    : message.id
                                );
                              }}
                              title="More actions"
                            >
                              <MdMoreVert />
                            </button>
                          </>
                        )}
                      </div>

                      {/* Quick Actions Menu */}
                      {quickActionMessageId === message.id && (
                        <div
                          className="quick-actions-menu"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <button className="quick-action-item">
                            <MdReply />
                            <span>Reply</span>
                          </button>
                          <button className="quick-action-item">
                            <MdForward />
                            <span>Forward</span>
                          </button>
                          <button
                            className="quick-action-item"
                            onClick={() => {
                              setMessages(
                                messages.map((msg) =>
                                  msg.id === message.id
                                    ? { ...msg, isRead: !msg.isRead }
                                    : msg
                                )
                              );
                              setQuickActionMessageId(null);
                            }}
                          >
                            {message.isRead ? (
                              <>
                                <MdMarkEmailUnread />
                                <span>Mark unread</span>
                              </>
                            ) : (
                              <>
                                <MdMarkEmailRead />
                                <span>Mark read</span>
                              </>
                            )}
                          </button>
                          <button
                            className="quick-action-item"
                            onClick={() => {
                              setMessages(
                                messages.map((msg) =>
                                  msg.id === message.id
                                    ? { ...msg, category: "archived" }
                                    : msg
                                )
                              );
                              setQuickActionMessageId(null);
                            }}
                          >
                            <MdArchive />
                            <span>Archive</span>
                          </button>
                          <button
                            className="quick-action-item danger"
                            onClick={() => {
                              if (confirm("Delete this message?")) {
                                setMessages(
                                  messages.filter(
                                    (msg) => msg.id !== message.id
                                  )
                                );
                                setQuickActionMessageId(null);
                              }
                            }}
                          >
                            <MdDelete />
                            <span>Delete</span>
                          </button>
                        </div>
                      )}
                    </div>

                    {/* Expanded Thread Messages */}
                    {isExpanded && threadMessages.length > 1 && (
                      <div className="thread-messages">
                        {threadMessages.slice(0, -1).map((threadMsg) => (
                          <div
                            key={threadMsg.id}
                            className="thread-message"
                            onClick={() => handleMessageClick(threadMsg)}
                          >
                            <div className="thread-message-avatar">
                              {threadMsg.senderAvatar}
                            </div>
                            <div className="thread-message-content">
                              <div className="thread-message-header">
                                <span className="thread-message-sender">
                                  {threadMsg.sender}
                                </span>
                                <span className="thread-message-time">
                                  {threadMsg.timestamp}
                                </span>
                              </div>
                              <div className="thread-message-preview">
                                {threadMsg.preview}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })
            ) : (
              <div className="empty-state">
                <MdInbox className="empty-icon" />
                <h3>No messages found</h3>
                <p>
                  {searchQuery
                    ? "Try adjusting your search or filters"
                    : activeCategory === "important"
                    ? "Star messages to see them here"
                    : "Your inbox is empty"}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Message Detail View */}
        {selectedMessage ? (
          <div className="message-detail">
            <div className="message-detail-header">
              <div className="detail-header-left">
                <button
                  className="btn-back"
                  onClick={() => setSelectedMessage(null)}
                >
                  ←
                </button>
                <div>
                  <h3>{selectedMessage.subject}</h3>
                  <span className="detail-category">
                    {selectedMessage.category}
                  </span>
                </div>
              </div>

              <div className="detail-actions">
                <button className="btn-icon" title="Reply">
                  <MdReply />
                </button>
                <button className="btn-icon" title="Forward">
                  <MdForward />
                </button>
                <button className="btn-icon" title="Archive">
                  <MdArchive />
                </button>
                <button className="btn-icon" title="Delete">
                  <MdDelete />
                </button>
                <button className="btn-icon" title="More">
                  <MdMoreVert />
                </button>
              </div>
            </div>

            <div className="message-detail-body">
              <div className="message-sender-info">
                <div className="sender-avatar-large">
                  {selectedMessage.senderAvatar}
                </div>
                <div className="sender-details">
                  <div className="sender-name">{selectedMessage.sender}</div>
                  <div className="sender-email">
                    {selectedMessage.sender.toLowerCase().replace(" ", ".")}
                    @company.com
                  </div>
                  <div className="message-timestamp">
                    <MdAccessTime />
                    <span>{selectedMessage.timestamp}</span>
                  </div>
                </div>

                <div className="sender-actions">
                  <button
                    className="btn-icon-mini"
                    onClick={() => handleStarToggle(selectedMessage.id)}
                    title={selectedMessage.isStarred ? "Unstar" : "Star"}
                  >
                    {selectedMessage.isStarred ? (
                      <MdStar className="star-active" />
                    ) : (
                      <MdStarBorder />
                    )}
                  </button>
                  {selectedMessage.priority === "high" && (
                    <span className="priority-badge-large high">
                      High Priority
                    </span>
                  )}
                  {selectedMessage.isFlagged && (
                    <MdFlag className="flag-icon-large" />
                  )}
                </div>
              </div>

              <div className="message-body-content">
                {selectedMessage.content.split("\n").map((line, index) => (
                  <p key={index}>{line}</p>
                ))}
              </div>

              {selectedMessage.hasAttachment && (
                <div className="message-attachments">
                  <div className="attachment-header">
                    <MdAttachFile />
                    <span>Attachments (2)</span>
                  </div>
                  <div className="attachment-list">
                    <div className="attachment-item">
                      <div className="attachment-icon">📄</div>
                      <div className="attachment-info">
                        <div className="attachment-name">
                          Q4_Revenue_Report.pdf
                        </div>
                        <div className="attachment-size">2.4 MB</div>
                      </div>
                    </div>
                    <div className="attachment-item">
                      <div className="attachment-icon">📊</div>
                      <div className="attachment-info">
                        <div className="attachment-name">
                          Analytics_Data.xlsx
                        </div>
                        <div className="attachment-size">1.8 MB</div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <div className="message-reply-section">
                <button className="btn-reply">
                  <MdReply />
                  <span>Reply</span>
                </button>
                <button className="btn-reply-outline">
                  <MdForward />
                  <span>Forward</span>
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="message-detail-empty">
            <div className="empty-detail-state">
              <MdInbox className="empty-detail-icon" />
              <h3>Select a message</h3>
              <p>Choose a message from the list to view its contents</p>
            </div>
          </div>
        )}
      </div>

      {/* Compose Modal */}
      {showCompose && (
        <div className="modal-overlay" onClick={() => setShowCompose(false)}>
          <div className="compose-modal" onClick={(e) => e.stopPropagation()}>
            <div className="compose-header">
              <h3>New Message</h3>
              <button
                className="btn-close"
                onClick={() => setShowCompose(false)}
              >
                <MdClose />
              </button>
            </div>

            <div className="compose-body">
              <div className="compose-field">
                <label>To</label>
                <input
                  type="email"
                  placeholder="recipient@example.com"
                  value={composeData.to}
                  onChange={(e) =>
                    setComposeData({ ...composeData, to: e.target.value })
                  }
                />
              </div>

              <div className="compose-field">
                <label>Subject</label>
                <input
                  type="text"
                  placeholder="Message subject"
                  value={composeData.subject}
                  onChange={(e) =>
                    setComposeData({ ...composeData, subject: e.target.value })
                  }
                />
              </div>

              <div className="compose-field">
                <label>Message</label>
                <textarea
                  placeholder="Write your message..."
                  rows={12}
                  value={composeData.message}
                  onChange={(e) =>
                    setComposeData({ ...composeData, message: e.target.value })
                  }
                />
              </div>
            </div>

            <div className="compose-footer">
              <div className="compose-tools">
                <button className="btn-icon" title="Attach file">
                  <MdAttachFile />
                </button>
              </div>

              <div className="compose-actions">
                <button
                  className="btn-secondary"
                  onClick={() => setShowCompose(false)}
                >
                  Cancel
                </button>
                <button className="btn-primary" onClick={handleSendMessage}>
                  <MdSend />
                  <span>Send</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Messages;
