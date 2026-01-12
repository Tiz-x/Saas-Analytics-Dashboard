// Type definition included in same file
export interface ScheduleEvent {
  id: string;
  title: string;
  date: string;
  time: string;
  type: string;
}

export const schedule: ScheduleEvent[] = [
  {
    id: "EVT-501",
    title: "Team Sync Meeting",
    date: "2025-02-15",
    time: "10:00 AM",
    type: "Meeting"
  },
  {
    id: "EVT-502",
    title: "Server Maintenance",
    date: "2025-02-18",
    time: "01:00 AM",
    type: "Maintenance"
  },
  {
    id: "EVT-503",
    title: "Product Roadmap Review",
    date: "2025-02-21",
    time: "03:00 PM",
    type: "Review"
  },
  {
    id: "EVT-504",
    title: "Security Audit",
    date: "2025-02-25",
    time: "11:00 AM",
    type: "Audit"
  }
];