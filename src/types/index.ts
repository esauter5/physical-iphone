export interface AppConfig {
  id: string;
  name: string;
  icon: string | React.ReactNode;
  component?: React.ComponentType;
}

export interface AppIconProps {
  app: AppConfig;
  onClick: () => void;
}

export interface Note {
  id: string;
  title: string;
  content: string;
  createdAt: number;
  updatedAt: number;
}

export interface Message {
  id: string;
  text: string;
  timestamp: number;
  isSent: boolean;
}

export interface Conversation {
  id: string;
  contactName: string;
  messages: Message[];
  lastMessageTime: number;
}

