import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Нед 1', weight: 84 },
  { name: 'Нед 2', weight: 83.5 },
  { name: 'Нед 3', weight: 83.0 },
  { name: 'Нед 4', weight: 82.5 },
  { name: 'Нед 5', weight: 82.0 },
  { name: 'Нед 6', weight: 81.2 },
];

export const Analytics = () => {
  return (
    <div>
      <div className="page-header">
        <h2>Аналитика прогресса</h2>
        <p>Отслеживайте динамику</p>
      </div>

      <div className="card" style={{ gridColumn: 'span 2' }}>
        <h3>Динамика веса (кг)</h3>
        <div style={{ height: '300px', marginTop: '20px' }}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="name" stroke="#64748b" />
              <YAxis domain={['dataMin - 1', 'dataMax + 1']} stroke="#64748b" />
              <Tooltip 
                contentStyle={{ 
                  borderRadius: '8px', 
                  border: 'none', 
                  boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' 
                }} 
              />
              <Line 
                type="monotone" 
                dataKey="weight" 
                stroke="#10b981" 
                strokeWidth={3} 
                dot={{ r: 4, fill: '#10b981' }} 
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="card" style={{ marginTop: '24px' }}>
        <h3>💡 Рекомендации</h3>
        <ul style={{ marginTop: '16px', paddingLeft: '20px', lineHeight: '1.8', color: 'var(--text-muted)' }}>
          <li>Вес стабильно снижается. Отличный темп!</li>
          <li>Увеличьте потребление белка до 120г в дни тренировок</li>
          <li>Добавьте 1 сессию растяжки для восстановления</li>
        </ul>
      </div>
    </div>
  );
};