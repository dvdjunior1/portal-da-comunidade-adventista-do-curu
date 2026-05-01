export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
}
export interface Member {
  id: string;
  name: string;
  birthDate: string; // ISO string
  allowPublicBirthday: boolean;
  baptized: boolean;
  phone?: string;
  email?: string;
}
export interface Ministry {
  id: string;
  name: string;
  leaderId: string;
  description: string;
  icon?: string;
}
export interface ChurchEvent {
  id: string;
  title: string;
  description: string;
  date: string; // ISO string
  location: string;
  isPublic: boolean;
  type: 'culto' | 'social' | 'reuniao' | 'outro';
}
export interface PrayerRequest {
  id: string;
  requesterName: string;
  request: string;
  createdAt: number;
  isPrayedFor: boolean;
}
export interface FinancialTransaction {
  id: string;
  description: string;
  amount: number;
  type: 'income' | 'expense';
  date: string; // ISO string
  category: string;
}
export interface DashboardStats {
  totalMembers: number;
  pendingPrayers: number;
  upcomingEvents: number;
  monthlyBalance: number;
}