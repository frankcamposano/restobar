export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'Appetizer' | 'Main Course' | 'Dessert' | 'Beverage';
  imageUrl: string;
  isAvailable: boolean;
  ingredients: string[];
}

export interface OrderItem extends MenuItem {
  quantity: number;
}

export interface Order {
  id: string;
  tableNumber: number;
  items: OrderItem[];
  status: 'new' | 'in-progress' | 'completed' | 'paid';
  total: number;
  timestamp: Date;
}

export interface CustomerFeedback {
  id: string;
  serviceSpeed: number;
  foodQuality: number;
  overallSatisfaction: number;
  comments: string;
  timestamp: Date;
}
