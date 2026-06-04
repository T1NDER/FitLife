import { useApp } from '../hooks/useApp';
import { Heart, MessageCircle } from 'lucide-react';

export const Social = () => {
  const { posts } = useApp();

  return (
    <div>
      <div className="page-header">
        <h2>Сообщество</h2>
        <p>Делитесь достижениями</p>
      </div>

      <div className="card" style={{ 
        marginBottom: '24px', 
        border: '2px dashed var(--primary)', 
        background: '#f0fdf4' 
      }}>
        <h3>🔥 Челлендж: "10,000 шагов ежедневно"</h3>
        <p style={{ margin: '10px 0', color: 'var(--text-muted)' }}>
          Присоединились 1,240 человек
        </p>
        <button className="btn">Принять вызов</button>
      </div>

      <div style={{ maxWidth: '600px' }}>
        {posts.map(post => (
          <div key={post.id} className="card" style={{ marginBottom: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
              <div style={{ 
                width: '40px', 
                height: '40px', 
                borderRadius: '50%', 
                background: '#cbd5e1', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                fontWeight: 'bold' 
              }}>
                {post.user[0]}
              </div>
              <div>
                <strong>{post.user}</strong>
                <div style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
                  {post.time}
                </div>
              </div>
            </div>
            <p style={{ marginBottom: '16px' }}>{post.action}</p>
            <div style={{ display: 'flex', gap: '16px', color: 'var(--text-muted)' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Heart size={18} /> 24
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <MessageCircle size={18} /> 5
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};