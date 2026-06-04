import { createContext } from 'react';
import type { User, Activity, Meal, Post } from '../types';

export interface AppContextType {
  user: User;
  activities: Activity[];
  meals: Meal[];
  posts: Post[];
  addActivity: (activity: Activity) => void;
  addMeal: (meal: Meal) => void;
}

export const AppContext = createContext<AppContextType | undefined>(undefined);