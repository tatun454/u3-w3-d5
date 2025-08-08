import { useEffect, useState } from "react";
import CardMusic from "./components/CardMusic";
import Section from "./components/Section";
import "./App.css";
import type { Release } from "./types";

function App() {
  const [newReleases, setNewReleases] = useState<Release[]>([]);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    // Fetch "Nuove uscite"
    fetch("https://striveschool-api.herokuapp.com/api/deezer/search?q=pop")
      .then((res) => res.json())
      .then((data) => {
        setNewReleases(data.data);
      })
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="container-fluid bg-dark text-light min-vh-100 p-0">
      {/* Header */}
      <header className="border-bottom border-secondary bg-dark">
        <div className="d-flex d-md-none justify-content-between align-items-center px-3 py-2">
          <i
            className="bi bi-list"
            style={{ fontSize: "1.7rem", color: "#fa233b", cursor: "pointer" }}
            onClick={() => setSidebarOpen(true)}
          />
          <div className="d-flex align-items-center">
            <img
              src="/assets/logos/apple.svg"
              alt="Apple"
              style={{ height: 22, marginRight: 8 }}
            />
            <span
              style={{
                fontWeight: 600,
                fontSize: 20,
                color: "#fff",
              }}
            >
              Music
            </span>
          </div>
          <button
            className="btn btn-link text-danger fw-semibold p-0"
            style={{ fontSize: "1rem" }}
          >
            Accedi
          </button>
        </div>
        <div className="d-none d-md-flex justify-content-between align-items-center border-bottom border-secondary bg-dark">
          <div className="col-12 col-md-2 p-3 d-flex align-items-center"></div>
          <div className="col-12 col-md-8 d-flex justify-content-center align-items-center">
            <div
              className="player-bar w-100 d-flex align-items-center justify-content-between px-3"
              style={{
                background: "#232323",
                borderRadius: 8,
                height: 48,
              }}
            >
              <div className="player-controls d-flex align-items-center gap-3">
                <i className="bi bi-shuffle text-secondary mx-1" />
                <i className="bi bi-skip-backward-fill text-secondary mx-1" />
                <i
                  className="bi bi-play-fill text-light mx-1"
                  style={{ fontSize: "1.7rem" }}
                />
                <i className="bi bi-skip-forward-fill text-secondary mx-1" />
                <i className="bi bi-arrow-repeat text-secondary mx-1" />
              </div>
              <div
                style={{
                  flex: 1,
                  display: "flex",
                  justifyContent: "center",
                }}
              >
                <div
                  style={{
                    background: "#444",
                    borderRadius: 4,
                    width: 340,
                    height: 36,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <img
                    src="/assets/logos/apple.svg"
                    alt="Apple"
                    style={{ height: 22 }}
                  />
                </div>
              </div>
              <div
                className="player-volume d-flex align-items-center gap-2"
                style={{
                  minWidth: 120,
                  justifyContent: "flex-end",
                }}
              >
                <i className="bi bi-volume-down text-secondary" />
                <input
                  type="range"
                  min="0"
                  max="100"
                  style={{ width: 80, accentColor: "#fff" }}
                />
              </div>
            </div>
          </div>
          <div className="col-12 col-md-2 d-flex justify-content-end align-items-center p-3">
            <button className="btn btn-danger rounded-pill px-3 fw-semibold">
              <i className="bi bi-person-fill me-2"></i>Accedi
            </button>
          </div>
        </div>
      </header>

      <div className="row g-0">
        {/* Sidebar */}
        <aside className="sidebar d-none d-md-flex flex-column align-items-start px-0">
          <div
            className="sidebar-logo px-4 py-3 w-100"
            style={{ fontSize: "1.6rem", fontWeight: 700 }}
          >
            <img
              src="/assets/logos/apple.svg"
              alt="Apple"
              style={{ height: 22, marginRight: 8 }}
            />
            Music
          </div>
          <div className="sidebar-search px-4 w-100 mb-3">
            <i className="bi bi-search text-danger me-2" />
            <input
              type="search"
              className="form-control form-control-dark border border-secondary"
              placeholder="Cerca"
              aria-label="Search"
              style={{
                background: "transparent",
                color: "#fff",
                border: "1px solid #444",
                borderRadius: "6px",
                fontSize: "1rem",
                boxShadow: "none",
              }}
            />
          </div>
          <ul className="nav flex-column w-100 px-2">
            <li className="nav-item mb-2">
              <a
                href="#"
                className="nav-link text-light d-flex align-items-center sidebar-link"
              >
                <i
                  className="bi bi-house-door-fill me-2"
                  style={{ color: "#fa233b", fontSize: "1.3rem" }}
                ></i>
                Home
              </a>
            </li>
            <li className="nav-item mb-2">
              <a
                href="#"
                className="nav-link text-light d-flex align-items-center sidebar-link active"
              >
                <i
                  className="bi bi-grid-3x3-gap-fill me-2"
                  style={{ color: "#fa233b", fontSize: "1.3rem" }}
                ></i>
                Novità
              </a>
            </li>
            <li className="nav-item mb-2">
              <a
                href="#"
                className="nav-link text-light d-flex align-items-center sidebar-link"
              >
                <i
                  className="bi bi-broadcast-pin me-2"
                  style={{ color: "#fa233b", fontSize: "1.3rem" }}
                ></i>
                Radio
              </a>
            </li>
          </ul>
        </aside>
        {/* Main content */}
        <main className="main-content-with-sidebar col-12 col-md-10 p-3 offset-md-2">
          <h2 className="mb-4">Novità</h2>

          {/* Nuovi episodi radio */}
          <Section title="Nuovi episodi radio" ariaLabel="Nuovi episodi radio">
            <div className="row row-cols-2 row-cols-sm-3 row-cols-md-5 g-3">
              <div className="col">
                <CardMusic
                  imageSrc="/assets/images/1a.png"
                  title="Prólogo con Abuelo"
                  isRadio
                  className="card-hover"
                  track={{
                    id: 1,
                    title: "Prólogo con Abuelo",
                    artist: { name: "Artista Radio" },
                    album: { cover_medium: "/assets/images/1a.png" },
                  }}
                />
              </div>
              <div className="col">
                <CardMusic
                  imageSrc="/assets/images/1b.png"
                  title="The Wanderer"
                  isRadio
                  className="card-hover"
                  track={{
                    id: 2,
                    title: "The Wanderer",
                    artist: { name: "Artista Radio" },
                    album: { cover_medium: "/assets/images/1b.png" },
                  }}
                />
              </div>
              <div className="col">
                <CardMusic
                  imageSrc="/assets/images/1c.png"
                  title="Michael Bublé & Carly Pearce"
                  isRadio
                  className="card-hover"
                  track={{
                    id: 3,
                    title: "Michael Bublé & Carly Pearce",
                    artist: { name: "Michael Bublé & Carly Pearce" },
                    album: { cover_medium: "/assets/images/1c.png" },
                  }}
                />
              </div>
              <div className="col">
                <CardMusic
                  imageSrc="/assets/images/2a.png"
                  title="Stephan Moccio & Zane Lowe"
                  isRadio
                  className="card-hover"
                  track={{
                    id: 4,
                    title: "Stephan Moccio & Zane Lowe",
                    artist: { name: "Stephan Moccio & Zane Lowe" },
                    album: { cover_medium: "/assets/images/2a.png" },
                  }}
                />
              </div>
              <div className="col">
                <CardMusic
                  imageSrc="/assets/images/2b.png"
                  title="Chart Spotlight: Julia Michaels"
                  isRadio
                  className="card-hover"
                  track={{
                    id: 5,
                    title: "Chart Spotlight: Julia Michaels",
                    artist: { name: "Julia Michaels" },
                    album: { cover_medium: "/assets/images/2b.png" },
                  }}
                />
              </div>
            </div>
          </Section>

          {/* Nuove uscite section */}
          <Section title="Nuove uscite" ariaLabel="Nuove uscite">
            <div className="row row-cols-2 row-cols-sm-3 row-cols-md-4 row-cols-lg-6 g-3">
              {newReleases.length === 0 && <p>Loading...</p>}
              {[...Array(6)]
                .flatMap(() => newReleases.slice(0, 2))
                .map((release, index) => (
                  <div key={index} className="col">
                    <CardMusic
                      imageSrc={release.album.cover_medium}
                      title={release.title}
                      subtitle={release.artist.name}
                      className="card-hover"
                      track={release}
                    />
                  </div>
                ))}
            </div>
          </Section>

          {/* Altro da esplorare */}
          <Section title="Altro da esplorare" ariaLabel="Altro da esplorare">
            <div className="row row-cols-1 row-cols-md-3 g-3">
              {[
                "Esplora per genere",
                "Decenni",
                "Attività e stati d’animo",
                "Worldwide",
                "Classifiche",
                "Audio spaziale",
                "Video musicali",
                "Nuovi artisti",
                "Hit del passato",
              ].map((item) => (
                <div key={item} className="col">
                  <div className="p-3 bg-secondary rounded d-flex justify-content-between align-items-center altro-hover">
                    <span className="text-danger">{item}</span>
                    <span className="text-danger">{">"}</span>
                  </div>
                </div>
              ))}
            </div>
          </Section>
        </main>
      </div>

      {/* Player mobile */}
      <div className="player-mobile d-md-none">
        <div
          className="d-flex align-items-center justify-content-between px-3"
          style={{ height: 48 }}
        >
          <div
            style={{
              background: "#292929",
              borderRadius: 8,
              width: 40,
              height: 40,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <i
              className="bi bi-music-note text-secondary"
              style={{ fontSize: "1.5rem" }}
            />
          </div>
          <div
            className="flex-grow-1 mx-2"
            style={{ color: "#b3b3b3", fontSize: "0.95rem" }}
          >
            <span>Placeholder</span>
          </div>
          <button
            className="btn btn-dark rounded-circle d-flex align-items-center justify-content-center"
            style={{ width: 36, height: 36, padding: 0 }}
          >
            <i
              className="bi bi-play-fill text-light"
              style={{ fontSize: "1.7rem" }}
            />
          </button>
        </div>
      </div>

      {/* Footer */}
      <footer className="footer-apple">
        <div className="main-content-with-sidebar px-4 py-3">
          <div className="d-flex flex-wrap justify-content-between align-items-center mb-2 small">
            <div>
              Italia <span className="mx-2">|</span> English (UK)
            </div>
            <div className="text-end">
              Copyright © 2024 <span className="fw-semibold">Apple Inc.</span>{" "}
              Tutti i diritti riservati.
            </div>
          </div>
          <div className="d-flex flex-wrap gap-3 small text-muted mb-2">
            <a href="#" className="footer-link">
              Condizioni dei servizi internet
            </a>
            <a href="#" className="footer-link">
              Apple Music e privacy
            </a>
            <a href="#" className="footer-link">
              Avviso sui cookie
            </a>
            <a href="#" className="footer-link">
              Supporto
            </a>
            <a href="#" className="footer-link">
              Feedback
            </a>
          </div>
        </div>
      </footer>

      {/* Sidebar mobile */}
      {sidebarOpen && (
        <>
          <div
            className="sidebar-mobile"
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              width: 220,
              height: "100vh",
              background: "#181818",
              color: "#fff",
              zIndex: 2000,
              boxShadow: "2px 0 12px rgba(0,0,0,0.4)",
              transition: "transform 0.3s",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <div
              className="sidebar-logo px-4 py-3 w-100"
              style={{ fontSize: "1.6rem", fontWeight: 700 }}
            >
              <img
                src="/assets/logos/apple.svg"
                alt="Apple"
                style={{ height: 22, marginRight: 8 }}
              />
              Music
            </div>
            <div className="sidebar-search px-4 w-100 mb-3">
              <i className="bi bi-search text-danger me-2" />
              <input
                type="search"
                className="form-control form-control-dark border border-secondary"
                placeholder="Cerca"
                aria-label="Search"
                style={{
                  background: "transparent",
                  color: "#fff",
                  border: "1px solid #444",
                  borderRadius: "6px",
                  fontSize: "1rem",
                  boxShadow: "none",
                }}
              />
            </div>
            <ul className="nav flex-column w-100 px-2">
              <li className="nav-item mb-2">
                <a
                  href="#"
                  className="nav-link text-light d-flex align-items-center sidebar-link"
                >
                  <i
                    className="bi bi-house-door-fill me-2"
                    style={{ color: "#fa233b", fontSize: "1.3rem" }}
                  ></i>
                  Home
                </a>
              </li>
              <li className="nav-item mb-2">
                <a
                  href="#"
                  className="nav-link text-light d-flex align-items-center sidebar-link active"
                >
                  <i
                    className="bi bi-grid-3x3-gap-fill me-2"
                    style={{ color: "#fa233b", fontSize: "1.3rem" }}
                  ></i>
                  Novità
                </a>
              </li>
              <li className="nav-item mb-2">
                <a
                  href="#"
                  className="nav-link text-light d-flex align-items-center sidebar-link"
                >
                  <i
                    className="bi bi-broadcast-pin me-2"
                    style={{ color: "#fa233b", fontSize: "1.3rem" }}
                  ></i>
                  Radio
                </a>
              </li>
            </ul>
            <button
              className="btn btn-link text-danger fw-semibold p-0 mt-auto mb-4 ms-4"
              style={{ fontSize: "1rem" }}
              onClick={() => setSidebarOpen(false)}
            >
              Chiudi
            </button>
          </div>
          <div
            className="sidebar-overlay"
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              width: "100vw",
              height: "100vh",
              background: "rgba(0,0,0,0.4)",
              zIndex: 1500,
            }}
            onClick={() => setSidebarOpen(false)}
          />
        </>
      )}
    </div>
  );
}

export default App;
