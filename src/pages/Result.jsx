import { useState, useEffect } from 'react';
import { useProgress } from '../hooks/useProgress.js';

function Result({ book, level, score, hasNextLevel, onNextLevel, onRepeat, onSelectAnotherBook, rewardSummary }) {
  const totalScore = level.questions.length * 10;
  const percentage = (score / totalScore) * 100;
  const progress = useProgress();
  const [profile, setProfile] = useState(progress.getProfile());

  useEffect(() => {
    setProfile(progress.getProfile());
  }, [rewardSummary]);

  const getMotivationalMessage = () => {
    if (percentage === 100) {
      return '¡Excelente! Dominaste completamente este nivel. ¡Eres un verdadero detective del texto!';
    }
    if (percentage >= 80) {
      return 'Muy bien. Casi lo tienes dominado. Intenta mejorar un poco más.';
    }
    if (percentage >= 60) {
      return 'Buen intento. Sigue practicando para mejorar tus habilidades de comprensión lectora.';
    }
    return 'Sigue intentando. La práctica hace al maestro. ¡No te desanimes!';
  };

  const formatTime = (ms) => {
    const totalSeconds = Math.floor(ms / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${minutes}m ${seconds}s`;
  };

  const bookCompleted = rewardSummary?.bookCompleted || progress.isBookCompleted(book.id);

  // Si el libro está completado, mostrar pantalla de celebración especial
  if (bookCompleted) {
    const totalPages = book.levels.length;
    const motivationalMessages = [
      'Cada historia recuperada fortalece tu conocimiento.',
      'Los grandes detectives nunca dejan de aprender.',
      'Has demostrado perseverancia y capacidad de análisis.',
      'Leer también es una aventura.',
      'Tu dedicación a la investigación ha dado sus frutos.',
      'Cada libro completado te acerca a la maestría literaria.',
      'La comprensión lectora es tu superpoder.',
      'Has resuelto exitosamente este misterio literario.',
    ];
    const randomMessage = motivationalMessages[Math.floor(Math.random() * motivationalMessages.length)];

    return (
      <section className="section" style={{ textAlign: 'center', display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', flexDirection: 'column' }}>
        {/* Celebración especial de libro completado */}
        <div style={{
          maxWidth: 600,
          background: 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)',
          borderRadius: 24,
          padding: 40,
          boxShadow: '0 20px 60px rgba(245, 158, 11, 0.3)',
          marginBottom: 32,
          animation: 'pulse 2s infinite',
        }}>
          <div style={{
            fontSize: '4rem',
            marginBottom: 20,
          }}>
            🏆
          </div>
          <h1 style={{
            fontSize: '2.5rem',
            fontWeight: 900,
            color: 'white',
            margin: '0 0 16px',
            textShadow: '0 4px 12px rgba(0, 0, 0, 0.2)',
          }}>
            ¡LIBRO COMPLETADO!
          </h1>
          <p style={{
            fontSize: '1.25rem',
            color: 'white',
            margin: '0 0 24px',
            fontWeight: 600,
          }}>
            Felicitaciones Detective {profile?.detectiveName || 'Investigador'}
          </p>
        </div>

        {/* Mensaje de logro */}
        <div style={{
          background: 'white',
          borderRadius: 16,
          padding: 28,
          marginBottom: 32,
          boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
          maxWidth: 500,
        }}>
          <p style={{
            fontSize: '1.1rem',
            lineHeight: 1.8,
            color: '#1f2937',
            margin: '0 0 24px',
          }}>
            Has recuperado todas las páginas perdidas de este libro.
          </p>

          <div style={{
            background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.1) 0%, rgba(16, 185, 129, 0.05) 100%)',
            borderRadius: 12,
            padding: 16,
            marginBottom: 24,
            borderLeft: '4px solid #10b981',
          }}>
            <p style={{
              fontSize: '0.9rem',
              textTransform: 'uppercase',
              fontWeight: 600,
              color: '#6b7280',
              margin: '0 0 8px',
            }}>
              Páginas Recuperadas
            </p>
            <p style={{
              fontSize: '1.8rem',
              fontWeight: 900,
              color: '#10b981',
              margin: 0,
            }}>
              {totalPages}/{totalPages}
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 12,
            marginBottom: 24,
          }}>
            <div style={{
              background: '#f3f4f6',
              borderRadius: 12,
              padding: 16,
              textAlign: 'center',
            }}>
              <p style={{
                fontSize: '0.85rem',
                textTransform: 'uppercase',
                fontWeight: 600,
                color: '#6b7280',
                margin: '0 0 8px',
              }}>
                XP Ganada
              </p>
              <p style={{
                fontSize: '1.5rem',
                fontWeight: 900,
                color: '#f59e0b',
                margin: 0,
              }}>
                ⭐ {rewardSummary?.xpGain || 0}
              </p>
            </div>
            <div style={{
              background: '#f3f4f6',
              borderRadius: 12,
              padding: 16,
              textAlign: 'center',
            }}>
              <p style={{
                fontSize: '0.85rem',
                textTransform: 'uppercase',
                fontWeight: 600,
                color: '#6b7280',
                margin: '0 0 8px',
              }}>
                Insignias
              </p>
              <p style={{
                fontSize: '1.5rem',
                fontWeight: 900,
                color: '#8b5cf6',
                margin: 0,
              }}>
                🏅 {(profile.badges || []).length}
              </p>
            </div>
          </div>

          {/* Mensaje inspirador */}
          <div style={{
            background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%)',
            borderRadius: 12,
            padding: 16,
            borderLeft: '4px solid #667eea',
          }}>
            <p style={{
              fontSize: '1rem',
              fontStyle: 'italic',
              fontWeight: 600,
              color: '#4b5563',
              margin: 0,
            }}>
              "{randomMessage}"
            </p>
          </div>
        </div>

        {/* Botón de retorno */}
        <button
          type="button"
          onClick={onSelectAnotherBook}
          className="btn btn-primary"
          style={{
            padding: '16px 40px',
            fontSize: '1.1rem',
            fontWeight: 600,
            marginBottom: 24,
          }}
        >
          🔍 Volver al Cuartel General
        </button>
      </section>
    );
  }

  return (
    <section className="section" style={{ textAlign: 'center' }}>
      <header className="header" style={{ marginBottom: 40 }}>
        <h1 style={{ marginBottom: 8 }}>🎉 Resultado final</h1>
        <p>
          Completaste {level.questions.length} preguntas del nivel <strong>{level.name}</strong> en <strong>{book.title}</strong>
        </p>
      </header>

      {rewardSummary && (
        <div className="special-panel" style={{ marginBottom: 24 }}>
          <h2>¡Página recuperada!</h2>
          <p>Has rescatado una página perdida del Manuscrito del Conocimiento.</p>
          <div className="progress-stat">Páginas recuperadas: {rewardSummary.recoveredPages} / {rewardSummary.totalPages}</div>
          <div className="progress-stat">XP ganada: +{rewardSummary.xpGain}</div>
        </div>
      )}

      {bookCompleted && (
        <div className="special-panel" style={{ marginBottom: 30 }}>
          <h2>¡FELICIDADES DETECTIVE!</h2>
          <p>{rewardSummary?.inspirationalMessage || 'Has recuperado por completo el contenido de este libro.'}</p>
          <div className="progress-stat">Tiempo empleado: {rewardSummary ? formatTime(rewardSummary.timeSpent) : '—'}</div>
          <div className="progress-stat">Insignias ganadas: {profile.badges?.length || 0}</div>
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 20, marginBottom: 40 }}>
        <div style={{ background: 'white', borderRadius: 16, padding: 24, boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}>
          <p style={{ margin: '0 0 12px', color: '#6b7280', fontSize: '0.9rem', textTransform: 'uppercase', fontWeight: 600 }}>Puntaje obtenido</p>
          <div style={{ fontSize: '2.5rem', fontWeight: 'bold', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', backgroundClip: 'text', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', margin: '12px 0' }}>
            {score} / {totalScore}
          </div>
          <p style={{ margin: '0', color: '#667eea', fontSize: '1.1rem', fontWeight: 700 }}>
            {percentage.toFixed(0)}%
          </p>
        </div>

        <div style={{ background: 'white', borderRadius: 16, padding: 24, boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}>
          <p style={{ margin: '0 0 12px', color: '#6b7280', fontSize: '0.9rem', textTransform: 'uppercase', fontWeight: 600 }}>Recompensa</p>
          <div style={{ fontSize: '1.25rem', fontWeight: '700', margin: '12px 0', color: '#047857' }}>
            XP actual: {profile.detectiveXP || 0}
          </div>
          <p style={{ margin: 0 }}>Rango: <strong>{profile.detectiveRank}</strong></p>
          <p style={{ margin: '6px 0 0' }}>Páginas recuperadas: <strong>{profile.recoveredPages || 0}</strong></p>
        </div>

        <div style={{ background: 'white', borderRadius: 16, padding: 24, boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}>
          <p style={{ margin: '0 0 12px', color: '#6b7280', fontSize: '0.9rem', textTransform: 'uppercase', fontWeight: 600 }}>Preguntas</p>
          <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#0f766e', margin: '12px 0' }}>
            {(score / 10)} / {level.questions.length}
          </div>
          <p style={{ margin: '0', color: '#4b5563', fontSize: '0.9rem' }}>
            correctas
          </p>
        </div>
      </div>

      <div style={{ maxWidth: 600, margin: '0 auto 24px', textAlign: 'left' }}>
        <h3 style={{ marginBottom: 8 }}>Insignias obtenidas</h3>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {(profile.badges || []).length ? (
            (profile.badges || []).map((b) => (
              <span key={b} className="badge badge-available">{b}</span>
            ))
          ) : (
            <p style={{ margin: 0, color: '#6b7280' }}>No obtuviste insignias esta vez.</p>
          )}
        </div>
      </div>

      <div className="special-panel" style={{ background: 'white', borderRadius: 16, padding: 28, boxShadow: '0 10px 30px rgba(0,0,0,0.1)', maxWidth: 600, margin: '0 auto 40px', borderLeft: '4px solid #667eea' }}>
        <p style={{ fontSize: '1.1rem', lineHeight: 1.7, color: '#1f2937', margin: 0 }}>
          {rewardSummary?.levelMessage || getMotivationalMessage()}
        </p>
      </div>

      {hasNextLevel && !bookCompleted && (
        <div style={{ background: 'white', borderRadius: 16, padding: 28, boxShadow: '0 10px 30px rgba(0,0,0,0.1)', maxWidth: 600, margin: '0 auto 40px', borderLeft: '4px solid #10b981', backgroundColor: '#f0fdf4' }}>
          <p style={{ fontSize: '1.1rem', lineHeight: 1.7, color: '#047857', margin: 0, fontWeight: 600 }}>
            ¡Felicitaciones! 🎉 Has desbloqueado el siguiente nivel. Sigue mejorando tu comprensión lectora.
          </p>
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16 }}>
        {hasNextLevel ? (
          <>
            <button
              type="button"
              onClick={onNextLevel}
              className="btn btn-primary"
            >
              ▶️ Siguiente nivel
            </button>
            <button
              type="button"
              onClick={onSelectAnotherBook}
              className="btn btn-secondary"
            >
              📚 Volver a niveles
            </button>
          </>
        ) : (
          <>
            <button
              type="button"
              onClick={onRepeat}
              className="btn btn-primary"
            >
              🔄 Repetir nivel
            </button>
            <button
              type="button"
              onClick={onSelectAnotherBook}
              className="btn btn-secondary"
            >
              📚 Volver a niveles
            </button>
          </>
        )}
      </div>
    </section>
  );
}

export default Result;
