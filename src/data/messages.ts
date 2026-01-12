import type { Message } from '../types/message';

export const messages: Message[] = [
  {
    id: "MSG-401",
    sender: "Support Team",
    subject: "Welcome to CloudSync",
    preview: "We're excited to have you onboard...",
    time: "2h ago",
    unread: true
  },
  {
    id: "MSG-402",
    sender: "Billing Department",
    subject: "January Invoice Available",
    preview: "Your invoice for January is ready...",
    time: "1d ago",
    unread: false
  },
  {
    id: "MSG-403",
    sender: "Product Updates",
    subject: "New Analytics Features Released",
    preview: "We've added new reporting tools...",
    time: "3d ago",
    unread: true
  },
  {
    id: "MSG-404",
    sender: "Security Team",
    subject: "Password Change Recommended",
    preview: "We detected a login from a new device...",
    time: "5d ago",
    unread: false
  }
];