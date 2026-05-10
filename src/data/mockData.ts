export type AlertStatus = 'active' | 'responded' | 'resolved' | 'false';
export type AlertSeverity = 'low' | 'medium' | 'high' | 'critical';

export interface Alert {
  id: string;
  userId: string;
  userName: string;
  latitude: number;
  longitude: number;
  address: string;
  status: AlertStatus;
  severity: AlertSeverity;
  responders: string[];
  message?: string;
  createdAt: string;
  category: string;
}

export interface EmergencyContact {
  id: string;
  name: string;
  phone: string;
  relationship: string;
}

export interface IncidentLog {
  id: string;
  alertId: string;
  timeline: { time: string; event: string }[];
  notes: string;
  summary?: string;
}

export const mockAlerts: Alert[] = [
  {
    id: 'alert-1', userId: 'user-1', userName: 'Aisha Patel',
    latitude: 28.6139, longitude: 77.2090, address: 'Connaught Place, New Delhi',
    status: 'active', severity: 'critical', responders: ['Ravi Kumar'],
    message: 'Help! I feel unsafe near the metro station', createdAt: '2026-05-10T14:30:00Z', category: 'Safety',
  },
  {
    id: 'alert-2', userId: 'user-2', userName: 'Neha Singh',
    latitude: 28.6280, longitude: 77.2180, address: 'India Gate, New Delhi',
    status: 'responded', severity: 'high', responders: ['Ravi Kumar', 'Amit Verma'],
    message: 'Medical emergency - someone collapsed', createdAt: '2026-05-10T12:15:00Z', category: 'Medical',
  },
  {
    id: 'alert-3', userId: 'user-3', userName: 'Priya Sharma',
    latitude: 28.6350, longitude: 77.2250, address: 'Khan Market, New Delhi',
    status: 'resolved', severity: 'medium', responders: ['Amit Verma'],
    createdAt: '2026-05-09T20:45:00Z', category: 'Road Accident',
  },
  {
    id: 'alert-4', userId: 'user-4', userName: 'Vikram Mehta',
    latitude: 28.6050, longitude: 77.1980, address: 'Jhandewalan, New Delhi',
    status: 'resolved', severity: 'low', responders: [],
    createdAt: '2026-05-09T09:10:00Z', category: 'False Alarm',
  },
  {
    id: 'alert-5', userId: 'user-5', userName: 'Sana Ali',
    latitude: 28.6200, longitude: 77.2100, address: 'Barakhamba Road, New Delhi',
    status: 'active', severity: 'high', responders: ['Ravi Kumar'],
    message: 'Being followed by unknown person', createdAt: '2026-05-10T15:00:00Z', category: 'Safety',
  },
];

export const mockContacts: EmergencyContact[] = [
  { id: 'c1', name: 'Rajesh Patel', phone: '+919876543211', relationship: 'Father' },
  { id: 'c2', name: 'Meena Patel', phone: '+919876543212', relationship: 'Mother' },
  { id: 'c3', name: 'Rohit Patel', phone: '+919876543213', relationship: 'Brother' },
];

export const mockIncidents: IncidentLog[] = [
  {
    id: 'inc-1', alertId: 'alert-1',
    timeline: [
      { time: '14:30:00', event: 'SOS triggered by Aisha Patel' },
      { time: '14:30:05', event: 'Location shared: Connaught Place, New Delhi' },
      { time: '14:30:10', event: '3 nearby helpers notified' },
      { time: '14:31:20', event: 'Ravi Kumar accepted and is en route' },
      { time: '14:35:00', event: 'Emergency contacts notified via SMS' },
    ],
    notes: 'User reported feeling unsafe near metro station. Helper arrived within 5 minutes.',
  },
  {
    id: 'inc-2', alertId: 'alert-2',
    timeline: [
      { time: '12:15:00', event: 'SOS triggered by Neha Singh' },
      { time: '12:15:05', event: 'Location shared: India Gate, New Delhi' },
      { time: '12:15:10', event: '5 nearby helpers notified' },
      { time: '12:16:00', event: 'Ravi Kumar accepted' },
      { time: '12:16:30', event: 'Amit Verma accepted' },
      { time: '12:20:00', event: 'Ambulance called by helper' },
      { time: '12:45:00', event: 'Alert resolved - person stabilized' },
    ],
    notes: 'Medical emergency near India Gate. Two helpers responded. Ambulance dispatched.',
  },
  {
    id: 'inc-3', alertId: 'alert-3',
    timeline: [
      { time: '20:45:00', event: 'SOS triggered by Priya Sharma' },
      { time: '20:45:05', event: 'Location shared: Khan Market, New Delhi' },
      { time: '20:45:10', event: '2 nearby helpers notified' },
      { time: '20:46:00', event: 'Amit Verma accepted' },
      { time: '21:00:00', event: 'Alert resolved - minor road incident' },
    ],
    notes: 'Minor road accident. Helper assisted with first aid and traffic management.',
  },
];

export const adminStats = {
  totalUsers: 2847,
  activeHelpers: 342,
  alertsToday: 23,
  avgResponseTime: '4.2 min',
  falseAlertRate: '3.2%',
  highRiskZones: 5,
  weeklyAlerts: [18, 22, 15, 28, 23, 19, 23],
  categoryBreakdown: { Safety: 45, Medical: 25, 'Road Accident': 18, Other: 12 },
};
