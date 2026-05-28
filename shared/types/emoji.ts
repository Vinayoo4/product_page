export interface EmojiMappingRule {
  keyword: string;
  emojis: string[];
  fallback_strategy: 'append' | 'replace';
}

export interface TransformationHistory {
  id: string;
  user_id: string;
  original_text: string;
  emojified_output: string;
  timestamp: number;
  is_synced: boolean;
}
