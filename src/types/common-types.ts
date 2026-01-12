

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