

/**
 * User Type
 * Used for user data and profiles
 */
export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  status: string;
  country: string;
  joinedAt: string;
}

/**
 * Message Type
 * Used for messages and notifications
 */
export interface Message {
  id: string;
  sender: string;
  subject: string;
  preview: string;
  time: string;
  unread: boolean;
}

/**
 * Report Type
 * Used for generated reports
 */
export interface Report {
  id: string;
  title: string;
  generatedBy: string;
  date: string;
  status: string;
}

/**
 * Schedule Event Type
 * Used for calendar events and scheduled tasks
 */
export interface ScheduleEvent {
  id: string;
  title: string;
  date: string;
  time: string;
  type: string;
}

/**
 * FAQ Type
 * Used for frequently asked questions
 */
export interface FAQ {
  id: string;
  question: string;
  answer: string;
}

/**
 * Stats Type
 * Used for dashboard statistics
 */
export interface Stats {
  totalUsers: number;
  activeUsers: number;
  monthlyRevenue: number;
  churnRate: number;
  newSignups: number;
  supportTickets: number;
}