// src/pages/Tracking.tsx
import { useState } from 'react';
import { useApp } from '../hooks/useApp';
import type { ActivityType } from '../types';
import { Watch } from 'lucide-react';

export const Tracking = () => {
  const { activities, addActivity } = useApp();
  const [type, setType] = useState<ActivityType>('Кардио');
  const [duration, setDuration] = useState('');
  const [calories, setCalories] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addActivity({
      id: Date.now().toString(),
      type,
      duration: Number(duration),
      calories: Number(calories),
      date: new Date().toISOString().split('T')[0]
    });
    setDuration('');
    setCalories('');
  };

  return (
    <div>
      <div className="page-header">
        <h2>Трекинг активности</h2>
        <button className="btn btn-outline" style={{ marginTop: '10px' }}>
          <Watch size={18} />
          Синхронизировать с устройством
        </button>
      </div>

      <div className="grid" style={{ gridTemplateColumns: '1fr 2fr' }}>
        <div className="card">
          <h3>Добавить активность</h3>
          <form onSubmit={handleSubmit} style={{ marginTop: '20px' }}>
            <label>Тип активности</label>
            <select 
              value={type} 
              onChange={e => setType(e.target.value as ActivityType)}
            >
              <option value="Силовая">Силовая</option>
              <option value="Кардио">Кардио</option>
              <option value="Йога">Йога</option>
              <option value="Функциональная">Функциональная</option>
              <option value="Плавание">Плавание</option>
            </select>
            
            <label>Длительность (мин)</label>
            <input 
              type="number" 
              value={duration} 
              onChange={e => setDuration(e.target.value)} 
              required 
            />
            
            <label>Калории</label>
            <input 
              type="number" 
              value={calories} 
              onChange={e => setCalories(e.target.value)} 
              required 
            />
            
            <button type="submit" className="btn btn-full">Сохранить</button>
          </form>
        </div>

        <div className="card">
          <h3>Последние активности</h3>
          {activities.map(act => (
            <div key={act.id} className="list-item">
              <div>
                <strong>{act.type}</strong>
                <div style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
                  {act.date}
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div>{act.duration} мин</div>
                <div style={{ fontSize: '13px', color: 'var(--primary)' }}>
                  {act.calories} ккал
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};