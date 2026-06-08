import { create } from 'zustand';

export interface Session {
  id: string;
  startTime: string;
  status: 'active' | 'completed' | 'abandoned';
  emotion: string;
  serviceType?: string;
  confidenceScore: number;
}

interface SessionStore {
  sessions: Session[];
  activeSessionId: string | null;
  addSession: (session: Session) => void;
  updateSession: (id: string, updates: Partial<Session>) => void;
}

export const useSessionStore = create<SessionStore>((set) => ({
  sessions: [
    { id: '1', startTime: '10:00 AM', status: 'completed', emotion: 'Happy', serviceType: 'Khai sinh', confidenceScore: 0.95 },
    { id: '2', startTime: '10:15 AM', status: 'active', emotion: 'Neutral', serviceType: 'Thường trú', confidenceScore: 0.88 },
  ],
  activeSessionId: '2',
  addSession: (session) => set((state) => ({ sessions: [...state.sessions, session] })),
  updateSession: (id, updates) => set((state) => ({
    sessions: state.sessions.map(s => s.id === id ? { ...s, ...updates } : s)
  })),
}));
