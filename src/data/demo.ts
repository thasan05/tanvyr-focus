import { Assignment, DeviceActivity, FocusSession, NavItem } from '@/types';

export const navItems: NavItem[] = [
  { title: 'Dashboard', href: '/dashboard', icon: 'LayoutDashboard' },
  { title: 'Pomodoro', href: '/pomodoro', icon: 'Timer' },
  { title: 'Network', href: '/network', icon: 'Network' },
  { title: 'Workspace', href: '/workspace', icon: 'GraduationCap' },
  { title: 'Files', href: '/files', icon: 'FolderOpen' },
  { title: 'Settings', href: '/settings', icon: 'Settings' },
];

export const focusSessions: FocusSession[] = [
  { id: '1', date: 'Mon', minutes: 120, type: 'focus' },
  { id: '2', date: 'Tue', minutes: 95, type: 'focus' },
  { id: '3', date: 'Wed', minutes: 150, type: 'focus' },
  { id: '4', date: 'Thu', minutes: 80, type: 'focus' },
  { id: '5', date: 'Fri', minutes: 170, type: 'focus' },
];

export const assignments: Assignment[] = [
  { id: '1', title: 'Subnetting Lab', course: 'Network Fundamentals', dueDate: '2026-05-14', status: 'in_progress' },
  { id: '2', title: 'AI Notes Summary', course: 'AI Systems', dueDate: '2026-05-15', status: 'todo' },
  { id: '3', title: 'Database ERD', course: 'Data Management', dueDate: '2026-05-18', status: 'done' },
];

export const deviceActivity: DeviceActivity[] = [
  { id: '1', device: 'MacBook Pro', action: 'Uploaded packet-capture.pcap', time: '2m ago' },
  { id: '2', device: 'iPhone 17', action: 'Viewed topology-map.png', time: '19m ago' },
  { id: '3', device: 'iPad Air', action: 'Downloaded semester-plan.pdf', time: '1h ago' },
];
