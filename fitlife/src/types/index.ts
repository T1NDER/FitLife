// src/types/index.ts

export type ActivityType = 'Силовая' | 'Кардио' | 'Йога' | 'Функциональная' | 'Плавание';

export interface User {
  name: string;
  weight: number;
  height: number;
  goal: string;
}

export interface Activity {
  id: string;
  type: ActivityType; // Используем строгий тип вместо any
  duration: number;
  calories: number;
  date: string;
}

export interface Meal {
  id: string;
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
}

export interface Post {
  id: string;
  user: string;
  action: string;
  time: string;
}