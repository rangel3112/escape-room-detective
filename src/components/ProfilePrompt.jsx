import { useState } from 'react';

function ProfilePrompt({ onCreate }) {
  const [name, setName] = useState('');

  const handleStart = () => {
    const trimmed = (name || '').trim();
    if (!trimmed) return;
    onCreate(trimmed);
  };

  return (
    <section className="section" style={{ textAlign: 'center' }}>
      <div className="header" style={{ marginBottom: 24 }}>
        <h1>Bienvenido, detective</h1>
        <p>Antes de comenzar, dinos tu nombre para crear tu perfil.</p>
      </div>

      <div style={{ maxWidth: 480, margin: '0 auto' }}>
        <input
          type="text"
          placeholder="¿Cuál es tu nombre, detective?"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ width: '100%', padding: 12, borderRadius: 8, border: '1px solid #e5e7eb', marginBottom: 12 }}
        />
        <button
          type="button"
          onClick={handleStart}
          className="btn btn-primary btn-lg"
        >
          Comenzar misión
        </button>
      </div>
    </section>
  );
}

export default ProfilePrompt;
