export interface Store {
  id: string;
  name: string;
  category: StoreCategory;
  description: string;
  location: string;
  image: string;
  hours: string;
  tags: string[];
}

export enum StoreCategory {
  FASHION = 'Fashion',
  TECH = 'Electronics',
  FOOD = 'Dining',
  HOME = 'Home & Living',
  BEAUTY = 'Beauty & Health',
  ENTERTAINMENT = 'Entertainment'
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
  isError?: boolean;
}
