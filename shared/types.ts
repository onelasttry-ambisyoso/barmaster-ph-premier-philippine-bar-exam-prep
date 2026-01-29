export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
}
export enum SubjectEnum {
  POLITICAL_LAW = 'Political Law',
  CIVIL_LAW = 'Civil Law',
  CRIMINAL_LAW = 'Criminal Law',
  REMEDIAL_LAW = 'Remedial Law',
  TAXATION_LAW = 'Taxation Law',
  LABOR_LAW = 'Labor Law',
  COMMERCIAL_LAW = 'Commercial Law',
  LEGAL_ETHICS = 'Legal Ethics'
}
export interface Codal {
  id: string;
  subject: SubjectEnum;
  code: string;
  article: string;
  text: string;
  tags: string[];
}
export interface UserProgress {
  id: string; // Map to codalId for IndexedEntity
  codalId: string;
  nextReview: string;
  lastReviewedAt?: string;
  interval: number;
  repetition: number;
  easeFactor: number;
}
export interface PracticeResult {
  codalId: string;
  accuracy: number;
  quality: number; // 0-5
}
export interface User {
  id: string;
  name: string;
}