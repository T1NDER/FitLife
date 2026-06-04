import React, { useState } from 'react';
import { AppContext, type AppContextType } from './context';
import type { Activity, Meal, Post, User } from '../types';

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user] = useState<User>({ 
    name: 'Сафонов Дмитрий', 
    weight: 82, 
    height: 180, 
    goal: 'Похудение до 75 кг' 
  });
  
  const [activities, setActivities] = useState<Activity[]>([
    { id: '1', type: 'Кардио', duration: 45, calories: 400, date: '2024-01-15' },
    { id: '2', type: 'Силовая', duration: 60, calories: 350, date: '2024-01-14' },
  ]);

  const [meals, setMeals] = useState<Meal[]>([
    { id: '1', name: 'Овсянка с ягодами', calories: 350, protein: 12, carbs: 60, fats: 6 },
  ]);

  const [posts] = useState<Post[]>([
    { id: '1', user: 'Мария С.', action: 'завершила челлендж "30 дней йоги"', time: '2 ч. назад' },
    { id: '2', user: 'Дмитрий К.', action: 'побил личный рекорд в жиме лежа', time: '5 ч. назад' },
  ]);

  const addActivity = (activity: Activity) => setActivities([activity, ...activities]);
  const addMeal = (meal: Meal) => setMeals([meal, ...meals]);

  const value: AppContextType = { 
    user, 
    activities, 
    meals, 
    posts, 
    addActivity, 
    addMeal 
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};