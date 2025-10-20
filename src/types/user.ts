export interface User {
  id: string;
  wallet_address?: string;
  email?: string;
  created_at: string;
  updated_at: string;
}

export interface Profile extends User {
  username?: string;
  avatar_url?: string;
}