import type { Actor } from '@/types/actor';

// BasicForm props — 어느 배우에게 보내는 메세지인지 (actor_id, 문구, 이미지에 사용)
export interface BasicFormProps {
  actor: Actor;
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
