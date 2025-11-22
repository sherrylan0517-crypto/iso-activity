export interface ISOStandard {
  id: string;
  number: string;
  title: string;
  description: string;
  highlights: string[];
  category: 'sustainability' | 'social';
}

export interface Activity {
  id: string;
  title: string;
  description: string;
  icon: string;
}

