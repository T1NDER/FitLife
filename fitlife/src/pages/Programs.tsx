import { PlayCircle } from 'lucide-react';

const programs = [
  { title: 'Сила и Масса', type: 'Силовые тренировки', level: 'Средний', duration: '45 мин' },
  { title: 'Сжигание жира', type: 'Кардио', level: 'Начальный', duration: '30 мин' },
  { title: 'Гибкое тело', type: 'Йога', level: 'Любой', duration: '60 мин' },
  { title: 'Функционал Pro', type: 'Функциональная', level: 'Продвинутый', duration: '40 мин' },
  { title: 'Активное восстановление', type: 'Плавание', level: 'Начальный', duration: '45 мин' },
];

export const Programs = () => {
  return (
    <div>
      <div className="page-header">
        <h2>Программы тренировок</h2>
        <p>Адаптированные под твои цели программы</p>
      </div>
      
      <div className="grid">
        {programs.map((prog, idx) => (
          <div key={idx} className="card">
            <span className="badge">{prog.type}</span>
            <h3 style={{ margin: '12px 0' }}>{prog.title}</h3>
            <div style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              color: 'var(--text-muted)', 
              fontSize: '14px', 
              marginBottom: '20px' 
            }}>
              <span>⏱ {prog.duration}</span>
              <span>📊 {prog.level}</span>
            </div>
            <button className="btn btn-full">
              <PlayCircle size={18} />
              Начать тренировку
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};