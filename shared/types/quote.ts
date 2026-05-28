export interface Quote {
  id: string;
  text: string;
  author: string;
  theme: string;
  image_url: string;
}

export interface DeliveryRecord {
  delivery_id: string;
  user_id: string;
  date: string; // YYYY-MM-DD format
  quote_id: string;
  delivered_timestamp: number;
}

export interface UserFavorite {
  favorite_id: string;
  user_id: string;
  target_type: 'QUOTE';
  target_id: string;
  saved_at: number;
}
