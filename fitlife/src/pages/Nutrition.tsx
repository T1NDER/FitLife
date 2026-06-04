import { useApp } from '../hooks/useApp';
import type { Meal } from '../types';

export const Nutrition = () => {
  const { meals } = useApp();
  const totalCalories = meals.reduce((acc: number, curr: Meal) => 
    acc + curr.calories, 0
  );
  const goalCalories = 2000;

  return (
    <div>
      <div className="page-header">
        <h2>Дневник питания</h2>
        <p>Расчёт КБЖУ</p>
      </div>
      
      <div className="card" style={{ 
        marginBottom: '24px', 
        background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)', 
        color: 'white' 
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div style={{ fontSize: '14px', opacity: 0.9 }}>Съедено сегодня</div>
            <div style={{ fontSize: '36px', fontWeight: 800 }}>
              {totalCalories} / {goalCalories} ккал
            </div>
          </div>
          <button className="btn" style={{ background: 'white', color: '#059669' }}>
            + Добавить
          </button>
        </div>
      </div>

      <div className="card">
        <h3>Приёмы пищи</h3>
        {meals.map((meal: Meal) => (
          <div key={meal.id} className="list-item">
            <div>
              <strong>{meal.name}</strong>
              <div style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
                Б: {meal.protein}г | Ж: {meal.fats}г | У: {meal.carbs}г
              </div>
            </div>
            <div style={{ fontWeight: 600 }}>{meal.calories} ккал</div>
          </div>
        ))}
      </div>
    </div>
  );
};