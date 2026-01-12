// Type definition included in same file
export interface Report {
  id: string;
  title: string;
  generatedBy: string;
  date: string;
  status: string;
}

export const reports: Report[] = [
  {
    id: "REP-301",
    title: "Monthly Revenue Summary",
    generatedBy: "System",
    date: "2025-01-31",
    status: "Completed"
  },
  {
    id: "REP-302",
    title: "User Retention Analysis",
    generatedBy: "Analytics Engine",
    date: "2025-02-05",
    status: "Completed"
  },
  {
    id: "REP-303",
    title: "Churn Prediction Report",
    generatedBy: "AI Module",
    date: "2025-02-09",
    status: "Pending"
  },
  {
    id: "REP-304",
    title: "Regional Performance Report",
    generatedBy: "System",
    date: "2025-02-12",
    status: "Completed"
  }
];