import { useApp } from '../hooks/useApp';

export const Profile = () => {
  const { user } = useApp();
  const bmi = (user.weight / Math.pow(user.height / 100, 2)).toFixed(1);

  return (
    <div>
      <div className="page-header">
        <h2>Привет, {user.name}! 👋</h2>
        <p>Твоя цель: {user.goal}</p>
      </div>
      
      <div className="grid">
        <div className="card">
          <div className="stat-label">Текущий вес</div>
          <div className="stat-value">{user.weight} кг</div>
        </div>
        <div className="card">
          <div className="stat-label">Рост</div>
          <div className="stat-value">{user.height} см</div>
        </div>
        <div className="card">
          <div className="stat-label">ИМТ</div>
          <div className="stat-value">{bmi}</div>
        </div>
      </div>

      <div className="card" style={{ marginTop: '24px' }}>
        <h3>История тренировок</h3>
        <p style={{ color: 'var(--text-muted)', marginTop: '10px' }}>
          Всего проведено тренировок: 42
        </p>
      </div>
    </div>
  );
};