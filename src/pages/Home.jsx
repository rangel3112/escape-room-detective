function Home({ books, onBookSelect, onContinue, progress }) {
  const profile = progress?.getProfile ? progress.getProfile() : null;
  const totalPages = books.reduce((acc, book) => acc + book.levels.length, 0);
  const pagesRecovered = profile?.recoveredPages || 0;
  const remainingPages = Math.max(totalPages - pagesRecovered, 0);
  const progressPercent = totalPages > 0 ? Math.round((pagesRecovered / totalPages) * 100) : 0;
  const completedBooks = progress.getCompletedBooksCount();

  const missionMessages = [
    'Cada pista recuperada fortalece tu investigación.',
    'Las historias dependen de ti.',
    'El Manuscrito del Conocimiento está cada vez más cerca.',
    'Tu intuición construye el siguiente capítulo.',
    'Cada página es una evidencia más para resolver el caso.',
  ];

  const getMissionMessage = () => missionMessages[Math.floor(Math.random() * missionMessages.length)];

  const getLastMission = () => {
    const progressData = progress.getProgress();
    const completedEntries = [];

    books.forEach((book) => {
      book.levels.forEach((level) => {
        const levelProgress = progressData[book.id]?.[level.id];
        if (levelProgress?.completedAt) {
          completedEntries.push({
            bookTitle: book.title,
            levelName: level.name,
            completedAt: new Date(levelProgress.completedAt),
          });
        }
      });
    });

    if (!completedEntries.length) return null;

    completedEntries.sort((a, b) => b.completedAt - a.completedAt);
    const last = completedEntries[0];

    return {
      title: `${last.bookTitle}`,
      subtitle: `Nivel ${last.levelName}`,
      date: last.completedAt.toLocaleDateString('es-ES', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    };
  };

  const lastMission = getLastMission();

  const isBookCompleted = (bookId) => progress.isBookCompleted(bookId);

  const getCompletedLevelsInBook = (bookId) => {
    const book = books.find((b) => b.id === bookId);
    if (!book) return 0;
    return book.levels.filter((level) => progress.isLevelCompleted(bookId, level.id)).length;
  };

  return (
    <section className="section home-dashboard">
      <header className="home-hero">
        <div className="home-hero-copy">
          <p className="home-hero-label">🔍 Bienvenida de nuevo, Detective {profile?.detectiveName || 'Investigador'}</p>
          <h1 className="home-hero-title">La Academia de Lectura sigue necesitando tu ayuda.</h1>
          <p className="home-hero-description">
            Has recuperado <strong>{pagesRecovered}</strong> de <strong>{totalPages}</strong> páginas perdidas. Te faltan <strong>{remainingPages}</strong> páginas para resolver el próximo caso.
          </p>
          <p className="home-hero-message">{getMissionMessage()}</p>

          <div className="home-hero-progress">
            <span className="home-hero-progress-label">📜 Recuperación del Manuscrito</span>
            <div className="home-progress-bar">
              <div className="home-progress-fill" style={{ width: `${progressPercent}%` }} />
            </div>
            <span className="home-hero-progress-detail">{pagesRecovered} de {totalPages} páginas recuperadas</span>
          </div>

          <button type="button" onClick={onContinue} className="btn btn-primary btn-hero-action">
            🚀 Continuar aventura
          </button>
        </div>
      </header>

      <div className="home-stats-grid">
        <div className="stat-card stat-card-primary">
          <p className="stat-card-label">🏅 Rango</p>
          <p className="stat-card-value">{profile?.detectiveRank || 'Novato'}</p>
          <p className="stat-card-small">{profile?.detectiveXP || 0} XP</p>
          <p className="stat-card-note">{Math.max(0, 1500 - (profile?.detectiveXP || 0))} XP para Detective Legendario</p>
        </div>

        <div className="stat-card stat-card-secondary">
          <p className="stat-card-label">⭐ XP</p>
          <p className="stat-card-value">{profile?.detectiveXP || 0}</p>
          <p className="stat-card-small">XP acumulada</p>
        </div>

        <div className="stat-card stat-card-tertiary">
          <p className="stat-card-label">🏆 Casos resueltos</p>
          <p className="stat-card-value">{completedBooks}</p>
          <p className="stat-card-small">Libros completados</p>
        </div>

        <div className="stat-card stat-card-quaternary">
          <p className="stat-card-label">🎖 Insignias</p>
          <div className="badge-list">
            {(profile?.badges || []).length ? (
              profile.badges.map((badge) => (
                <span key={badge} className="badge badge-pill">{badge}</span>
              ))
            ) : (
              <span className="badge badge-empty">Aún no tienes insignias</span>
            )}
          </div>
        </div>
      </div>

      <section className="home-cases-section">
        <div className="section-header">
          <h2>📚 Casos disponibles</h2>
          <p>Observa cada libro como un caso en investigación.</p>
        </div>

        <div className="cases-grid">
          {books.map((book) => {
            const completed = isBookCompleted(book.id);
            const completedLevels = getCompletedLevelsInBook(book.id);
            const totalLevels = book.levels.length;
            const casesProgress = Math.round((completedLevels / totalLevels) * 100);

            return (
              <article key={book.id} className={`case-card ${completed ? 'case-card-completed' : ''}`}>
                {book.coverImage && (
                  <img
                    src={book.coverImage}
                    alt={`Portada de ${book.title}`}
                    className="case-cover"
                  />
                )}
                <div className="case-card-top">
                  <div>
                    <p className="case-card-label">📖 {book.title}</p>
                    <p className="case-card-subtitle">Por {book.author}</p>
                  </div>
                  {completed ? (
                    <span className="case-pill case-pill-success">🏆 COMPLETADO</span>
                  ) : (
                    <span className="case-pill">En investigación</span>
                  )}
                </div>

                <div className="case-card-body">
                  <p className="case-body-status">{completed ? 'Historia recuperada' : '🔍 En investigación'}</p>
                  <p className="case-body-pages">{completedLevels} de {totalLevels} páginas recuperadas</p>
                  <div className="home-progress-bar case-progress-bar">
                    <div className="home-progress-fill" style={{ width: `${casesProgress}%` }} />
                  </div>
                  <p className="case-progress-percent">{casesProgress}%</p>
                </div>

                <div className="case-card-footer">
                  {completed ? (
                    <p className="case-completed-text">Has recuperado completamente esta historia.</p>
                  ) : (
                    <span className="case-footer-pill">Investigación en curso</span>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="home-last-mission">
        <div className="section-header">
          <h2>📍 Última investigación</h2>
          <p>El último caso que completaste en tu base de operaciones.</p>
        </div>

        <div className="last-mission-card">
          {lastMission ? (
            <>
              <p className="mission-title">{lastMission.title}</p>
              <p className="mission-subtitle">{lastMission.subtitle}</p>
              <p className="mission-date">{lastMission.date}</p>
            </>
          ) : (
            <p className="mission-empty">Aún no has completado ninguna investigación.</p>
          )}
        </div>
      </section>
    </section>
  );
}

export default Home;
