import TraseuCard from "./TraseuCard.jsx";

export default function TraseeList({ trasee, taskuri, onToggle, onDelete }) {
  const lista = trasee || taskuri || [];

  if (lista.length === 0) {
    return (
      <p className="empty" data-testid="empty">
        Nu există niciun traseu adăugat încă.
      </p>
    );
  }

  const planificate = lista.filter((t) => !t.parcurs && !t.gata);
  const parcurse = lista.filter((t) => t.parcurs || t.gata);

  return (
    <div className="polaroid-sections">
      {/* Secțiunea Trasee Planificate */}
      <div className="polaroid-section polaroid-section-planificate">
        <div className="section-title-bar">
          <span className="section-bullet orange-bullet" aria-hidden="true"></span>
          <h3>Trasee Planificate</h3>
          <span className="section-count mono">({planificate.length})</span>
        </div>

        <div className="polaroid-scroll-track" tabIndex={0} aria-label="Listă orizontală trasee planificate">
          <ul className="cards-container polaroid-row">
            {planificate.length === 0 ? (
              <li className="polaroid-card polaroid-empty-card">
                <div className="polaroid-empty-content">
                  <span className="empty-icon">🏔️</span>
                  <p>Toate traseele sunt parcurse!</p>
                  <span className="empty-sub">Planifică o drumeție nouă din formular.</span>
                </div>
              </li>
            ) : (
              planificate.map((traseu) => (
                <TraseuCard
                  key={traseu.id}
                  traseu={traseu}
                  onToggle={onToggle}
                  onDelete={onDelete}
                />
              ))
            )}
          </ul>
        </div>
      </div>

      {/* Secțiunea Trasee Parcurse */}
      <div className="polaroid-section polaroid-section-parcurse">
        <div className="section-title-bar">
          <span className="section-bullet emerald-bullet" aria-hidden="true"></span>
          <h3>Trasee Parcurse</h3>
          <span className="section-count mono">({parcurse.length})</span>
        </div>

        <div className="polaroid-scroll-track" tabIndex={0} aria-label="Listă orizontală trasee parcurse">
          <ul className="cards-container polaroid-row">
            {parcurse.length === 0 ? (
              <li className="polaroid-card polaroid-empty-card">
                <div className="polaroid-empty-content">
                  <span className="empty-icon">🧭</span>
                  <p>Niciun traseu parcurs încă.</p>
                  <span className="empty-sub">Bifează butonul rotund când finalizezi o drumeție!</span>
                </div>
              </li>
            ) : (
              parcurse.map((traseu) => (
                <TraseuCard
                  key={traseu.id}
                  traseu={traseu}
                  onToggle={onToggle}
                  onDelete={onDelete}
                />
              ))
            )}
          </ul>
        </div>
      </div>
    </div>
  );
}
