export interface UserPreferences {
  active_themes: string[];
  delivery_time_target: string;
}

export interface User {
  id: string;
  username: string;
  password_hash: string;
  created_at: number;
  preferences: UserPreferences;
}
