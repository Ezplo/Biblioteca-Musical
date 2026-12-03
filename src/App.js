import React, { Component } from 'react';
import Header from './components/Header';
import Song from './components/Song';
import './App.css';

class App extends Component {
  componentDidMount() {
    console.log('¡La Biblioteca Musical se ha cargado correctamente!');
  }

  render() {
    return (
      <div className="app">
        <Header />

        <div className="app-layout">
          <aside className="sidebar">
            <div className="side-panel">
              <nav className="main-nav">
                <a className="nav-link active" href="#inicio">
                  <span className="nav-icon">⌂</span>Inicio
                </a>
                <a className="nav-link" href="#explorar">
                  <span className="nav-icon">⌕</span>Explorar
                </a>
              </nav>
            </div>

            <div className="side-panel library-panel">
              <div className="library-heading">
                <span className="library-icon">▤</span>
                <span>Tu biblioteca</span>
                <span className="library-plus">＋</span>
              </div>
              <div className="library-filter">Playlists</div>

              <a className="side-playlist" href="#sabino">
                <div className="mini-playlist-art mini-sabino">S</div>
                <div><strong>Sabino</strong><span>Playlist · 6 canciones</span></div>
              </a>
              <a className="side-playlist" href="#favoritas">
                <div className="mini-playlist-art mini-favorites">♥</div>
                <div><strong>Favoritas</strong><span>Playlist · 8 canciones</span></div>
              </a>
              <a className="side-playlist" href="#mood">
                <div className="mini-playlist-art mini-mood">☼</div>
                <div><strong>Para el mood</strong><span>Playlist · 12 canciones</span></div>
              </a>

              <div className="sidebar-note">
                <span className="note-dot"></span>
                Tu música, tu espacio.
              </div>
            </div>
          </aside>

          <main className="main-area" id="inicio">
            <section className="playlist-hero" id="sabino">
              <div className="hero-cover">
                <span className="hero-letter">S</span>
                <span className="hero-star">✳</span>
                <span className="hero-caption">SABINO / PLAYLIST</span>
              </div>
              <div className="hero-info">
                <span className="eyebrow">PLAYLIST PERSONAL</span>
                <h2>Sabino</h2>
                <p>Una selección de canciones para disfrutar, cantar y desconectarse un rato.</p>
                <div className="playlist-meta">
                  <span className="creator-avatar">E</span>
                  <strong>Ezplo</strong><span>·</span><span>6 canciones</span><span>·</span><span>21 min aprox.</span>
                </div>
              </div>
              <div className="hero-decoration">♫</div>
            </section>

            <section className="playlist-actions">
              <div className="play-button">▶</div>
              <span className="action-heart">♡</span>
              <span className="action-more">•••</span>
              <span className="list-view-label">LISTA DE CANCIONES</span>
            </section>

            <section className="songs-section" id="explorar">
              <div className="section-heading">
                <div><span className="eyebrow">TU COLECCIÓN</span><h2>Escucha tu playlist</h2></div>
                <span className="track-count">06 TRACKS</span>
              </div>

              <div className="songs-list">
                <div className="songs-labels">
                  <span>#</span><span>TÍTULO</span><span className="album-label">ÁLBUM</span><span className="duration-label">◷</span><span></span>
                </div>

                <Song number="1" title="Me Puse Pedo" artist="Sabino" album="Me Puse Pedo" duration="3:10" coverClass="art-one" coverTitle="PEDO" symbol="✳" />
                <Song number="2" title="Guapa!" artist="Sabino" album="Guapa!" duration="5:14" coverClass="art-two" coverTitle="GUAPA!" symbol="✿" />
                <Song number="3" title="Date Cuenta" artist="Sabino" album="Date Cuenta" duration="3:27" coverClass="art-three" coverTitle="DATE CUENTA" symbol="☼" />
                <Song number="4" title="Tú" artist="Sabino" album="Yin" duration="3:31" coverClass="art-four" coverTitle="TÚ" symbol="✦" />
                <Song number="5" title="Conmigo Siempre" artist="Sabino" album="Conmigo Siempre" duration="3:03" coverClass="art-five" coverTitle="SIEMPRE" symbol="♡" />
                <Song number="6" title="La Magia" artist="Sabino" album="Yin" duration="2:49" coverClass="art-six" coverTitle="MAGIA" symbol="✧" />
              </div>
            </section>

            <section className="more-playlists">
              <div className="section-heading">
                <div><span className="eyebrow">DESCUBRE MÁS</span><h2>Tus playlists</h2></div>
                <span className="track-count">3 PLAYLISTS</span>
              </div>

              <div className="playlist-cards">
                <a className="playlist-card" href="#sabino">
                  <div className="card-art card-sabino"><span>S</span></div>
                  <strong>Sabino</strong>
                  <p>Lo mejor del Sab-hop</p>
                </a>
                <a className="playlist-card" id="favoritas" href="#favoritas">
                  <div className="card-art card-favorites"><span>♥</span></div>
                  <strong>Favoritas</strong>
                  <p>Las que nunca fallan</p>
                </a>
                <a className="playlist-card" id="mood" href="#mood">
                  <div className="card-art card-mood"><span>☼</span></div>
                  <strong>Para el mood</strong>
                  <p>Para cada momento</p>
                </a>
              </div>
            </section>

            <footer className="footer">
              <span className="footer-mark">♫</span>
              <strong>Mi Biblioteca Musical</strong>
              <span>Hecho con React</span>
            </footer>
          </main>
        </div>
      </div>
    );
  }
}

export default App;