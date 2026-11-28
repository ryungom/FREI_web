export interface BasicForm {
  colorWhite: boolean;
}

export interface IFormInput {
  id?: number;
  created_at?: string;
  actor_id: string;
  production_code: string;
  user_name?: string;
  user_title?: string;
  user_context?: string;
  user_sns_twitter?: boolean;
  user_sns_insta?: boolean;
  user_sns_twitter_id?: string;
  user_sns_insta_id?: string;
}
