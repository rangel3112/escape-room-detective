function Intro({ onAccept }) {
  return (
    <section className="section" style={{ maxWidth: 800, margin: '0 auto', textAlign: 'center' }}>
      <div className="header">
        <h1>Hola Detective.</h1>
        <p>
          La Academia de Lectura necesita tu ayuda. El Manuscrito del Conocimiento ha desaparecido.
          Las historias de los libros están comenzando a borrarse.
        </p>
      </div>

      <div style={{ background: 'white', borderRadius: 16, padding: 20, marginTop: 20 }}>
        <p style={{ fontSize: '1.05rem', lineHeight: 1.7 }}>
          Tu misión será encontrar las páginas perdidas antes de que desaparezcan para siempre.
          Explora escenas, recupera fragmentos y resuelve los acertijos que protegen cada página.
        </p>
      </div>

      <div style={{ marginTop: 24, display: 'flex', justifyContent: 'center', gap: 12 }}>
        <button type="button" onClick={onAccept} className="btn btn-primary btn-lg">Aceptar misión</button>
      </div>
    </section>
  );
}

export default Intro;
