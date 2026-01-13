
export interface Message {
  role: 'user' | 'agent' | 'system';
  content: string;
  timestamp: Date;
  isThinking?: boolean;
}

export interface TimeData {
  location: string;
  time: string;
  timezone: string;
}
