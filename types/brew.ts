export type GrinderType = "TIMEMORE_C2S" | "GUERRERO_GR02" | "OTHER";

export interface BrewLog {
  id: string;
  created_at: string;
  bean_name: string;
  roast_date?: string;
  grinder_used: GrinderType;
  grind_size_clicks: number;
  water_temp_celsius: number;
  coffee_gram: number;
  water_gram: number;
  brew_time_seconds: number;

  // User Evaluation
  bitterness: number;
  acidity: number;
  sweetness: number;
  body: number;
  user_review: string;
  ai_recommendation?: string;

  // Community Flag
  is_public: boolean;
  title?: string;
}

export interface CommunityReview {
  id: string;
  brew_log_id: string;
  user_id: string;
  user_name: string;
  rating: number;
  comment: string;
  grinder_used_by_reviewer: GrinderType;
  created_at: string;
}
