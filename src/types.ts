export type User = {
  id: string;
  name: string;
  avatar?: string;
  interests: string[];
};

export type Message = {
  id: string;
  room: string;
  text: string;
  user: User;
  timestamp: number;
};

export type Event = {
  id: string;
  title: string;
  date: string;
  location: string;
  description: string;
  image: string;
  category: 'social' | 'nightlife' | 'arts' | 'health';
};

export type FeedItem = {
  id: string;
  user: User;
  content: string;
  likes: number;
  timestamp: number;
  image?: string;
};
