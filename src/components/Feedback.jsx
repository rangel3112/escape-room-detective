function Feedback({ correct, explanation, message, onNext, currentQuestion, totalQuestions }) {
  const feedbackClass = correct ? 'feedback success' : 'feedback error';
  const fragmentsFound = currentQuestion + 1;

  const narrativeMessagesCorrect = [
    '🔍 Excelente trabajo Detective.',
    '📜 Enhorabuena. Tu investigación está dando resultados.',
    '🧩 Has encontrado una nueva evidencia del manuscrito.',
    '✨ Cada respuesta correcta te acerca más a resolver el misterio.',
    '🏆 Muy bien Detective. Continúa con tu investigación.',
    '🔑 Has descubierto una pista valiosa.',
    '🏛️ Excelente observación Detective. El misterio se va desvelando.',
    '💎 Una pieza más del rompecabezas recuperado.',
  ];

  const narrativeMessagesIncorrect = [
    '🔍 Casi lo tienes Detective.',
    '📖 Observa nuevamente las pistas del texto.',
    '🧩 Estás muy cerca de descubrir la respuesta.',
    '✨ Revisa cuidadosamente la evidencia encontrada.',
    '🔎 Inténtalo una vez más.',
    '📚 Relee la pista con atención.',
    '🔍 El misterio requiere más análisis.',
    '📖 La evidencia está frente a ti, obsérvala bien.',
  ];

  const getRandomNarrativeMessage = () => {
    const messages = correct ? narrativeMessagesCorrect : narrativeMessagesIncorrect;
    return messages[Math.floor(Math.random() * messages.length)];
  };

  const narrativeMessage = getRandomNarrativeMessage();

  return (
    <section className={`${feedbackClass} narrative-card`} style={{ marginTop: 24 }}>
      {/* Tarjeta narrativa mejorada */}
      <div className="narrative-panel" style={{
        background: correct 
          ? 'linear-gradient(135deg, #d1fae5 0%, #a7f3d0 100%)' 
          : 'linear-gradient(135deg, #fecaca 0%, #fca5a5 100%)',
        border: `3px solid ${correct ? '#10b981' : '#ef4444'}`,
        borderRadius: 16,
        padding: 24,
        marginBottom: 20,
      }}>
        <div style={{
          textAlign: 'center',
          marginBottom: 16,
        }}>
          <p style={{
            fontSize: '1.25rem',
            fontWeight: 700,
            margin: '0 0 8px',
            color: correct ? '#047857' : '#7c2d12',
          }}>
            {narrativeMessage}
          </p>
        </div>

        {correct && (
          <div style={{
            fontSize: '0.95rem',
            color: correct ? '#065f46' : '#7c2d12',
            textAlign: 'center',
            marginTop: 12,
            padding: '8px 12px',
            background: 'rgba(255, 255, 255, 0.4)',
            borderRadius: 8,
          }}>
            📜 Fragmento recuperado: {fragmentsFound} de {totalQuestions}
          </div>
        )}
      </div>

      {/* Progreso visual - Solo para respuestas correctas */}
      {correct && (
        <div className="progress-container" style={{
          background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%)',
          borderRadius: 12,
          padding: 16,
          marginBottom: 20,
          border: '2px solid rgba(102, 126, 234, 0.3)',
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 10,
          }}>
            <span style={{ fontSize: '0.9rem', fontWeight: 600, color: '#4b5563' }}>🔍 Investigación en progreso</span>
            <span style={{ fontSize: '0.95rem', fontWeight: 700, color: '#667eea' }}>{fragmentsFound}/{totalQuestions}</span>
          </div>
          <div style={{
            background: 'rgba(255, 255, 255, 0.8)',
            borderRadius: 8,
            height: 8,
            overflow: 'hidden',
          }}>
            <div style={{
              background: 'linear-gradient(90deg, #667eea 0%, #764ba2 100%)',
              height: '100%',
              width: `${(fragmentsFound / totalQuestions) * 100}%`,
              transition: 'width 0.5s ease',
            }} />
          </div>
        </div>
      )}

      {/* Explicación educativa */}
      <div style={{
        background: 'rgba(255, 255, 255, 0.7)',
        borderRadius: 12,
        padding: 16,
        marginBottom: 20,
        borderLeft: '4px solid #667eea',
      }}>
        <p style={{
          margin: 0,
          fontSize: '0.95rem',
          color: '#1f2937',
          lineHeight: 1.6,
          fontWeight: 500,
        }}>
          💡 <strong>¿Por qué?</strong><br />
          {explanation}
        </p>
      </div>

      {/* XP ganado - Solo para respuestas correctas */}
      {correct && (
        <div style={{
          textAlign: 'center',
          fontSize: '1rem',
          fontWeight: 700,
          color: '#047857',
          marginBottom: 20,
          padding: '12px',
          background: 'rgba(16, 185, 129, 0.1)',
          borderRadius: 8,
        }}>
          ⭐ +10 XP ganados por esta evidencia
        </div>
      )}

      {/* Botones de acción */}
      {correct ? (
        <button
          type="button"
          onClick={onNext}
          className="btn btn-primary"
          style={{
            width: '100%',
            padding: '14px 24px',
            fontSize: '1rem',
            fontWeight: 600,
          }}
        >
          🔍 Continuar investigación
        </button>
      ) : (
        <button
          type="button"
          onClick={onNext}
          className="btn btn-primary"
          style={{
            width: '100%',
            padding: '14px 24px',
            fontSize: '1rem',
            fontWeight: 600,
          }}
        >
          📖 Intentar nuevamente
        </button>
      )}
    </section>
  );
}

export default Feedback;
