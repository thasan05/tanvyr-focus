export type NavItem = { title: string; href: string; icon: string };

export type FocusSession = {
  id: string;
  date: string;
  minutes: number;
  type: 'focus' | 'break';
};

export type Assignment = {
  id: string;
  title: string;
  course: string;
  dueDate: string;
  status: 'todo' | 'in_progress' | 'done';
};

export type DeviceActivity = {
  id: string;
  device: string;
  action: string;
  time: string;
};
