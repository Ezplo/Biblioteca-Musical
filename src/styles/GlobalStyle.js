import { createGlobalStyle } from 'styled-components';

const GlobalStyle = createGlobalStyle`
* { box-sizing: border-box; }
html { scroll-behavior: smooth; }
body { margin: 0; background: #080b09; color: #f5f7f5; font-family: Arial, Helvetica, sans-serif; -webkit-font-smoothing: antialiased; }
a { color: inherit; text-decoration: none; }
button { font: inherit; }

.app { min-height:100vh; background:radial-gradient(ellipse at 72% 0%,rgba(20,112,65,.13),transparent 35%),#080b09; }
.app-layout { width:100%; max-width:1600px; min-height:calc(100vh - 68px); display:grid; grid-template-columns:248px minmax(0,1fr); gap:9px; margin:0 auto; padding:9px; }
.sidebar { display:flex; flex-direction:column; gap:9px; }
.side-panel { border-radius:11px; background:#111613; padding:19px 16px; }
.main-nav { display:flex; flex-direction:column; gap:7px; }
.nav-link { display:flex; align-items:center; gap:14px; padding:10px 8px; color:#9da8a0; font-size:14px; font-weight:700; transition:color 160ms ease; }
.nav-link:hover,.nav-link.active { color:#fff; }
.nav-link.active .nav-icon { color:#1ed760; }
.nav-icon { width:22px; color:#89958d; font-size:23px; line-height:1; text-align:center; }
.library-panel { flex:1; min-height:390px; }
.library-heading { display:flex; align-items:center; gap:11px; color:#c4cdc7; font-size:14px; font-weight:700; }
.library-icon { color:#9ca89f; font-size:20px; }
.library-plus { margin-left:auto; color:#9ca89f; font-size:22px; font-weight:400; }
.library-filter { display:inline-block; margin:22px 0 16px; padding:7px 12px; border-radius:20px; background:#252d28; color:#e5ebe7; font-size:11px; }
.side-playlist { display:flex; align-items:center; gap:11px; padding:8px 5px; border-radius:7px; transition:background 160ms ease; }
.side-playlist:hover { background:rgba(255,255,255,.05); }
.mini-playlist-art { width:45px; height:45px; display:grid; place-items:center; border-radius:5px; color:#fff; font-size:23px; font-weight:900; }
.mini-sabino { background:linear-gradient(145deg,#37e57b,#08733d); color:#07351d; font-size:29px; }
.mini-favorites { background:linear-gradient(145deg,#ee7b8e,#9b285d); }
.mini-mood { background:linear-gradient(145deg,#f1c66b,#b36b2f); }
.side-playlist strong,.side-playlist span { display:block; }
.side-playlist strong { margin-bottom:5px; color:#f3f6f3; font-size:12px; }
.side-playlist span { color:#89958d; font-size:10px; }
.sidebar-note { display:flex; align-items:center; gap:8px; margin-top:35px; padding:12px 5px 0; color:#7e8a82; font-size:11px; }
.note-dot { width:7px; height:7px; border-radius:50%; background:#1ed760; box-shadow:0 0 10px rgba(30,215,96,.6); }
.main-area { min-width:0; overflow:hidden; padding:28px clamp(22px,4vw,56px) 0; border-radius:11px; background:linear-gradient(180deg,#173d2b 0,#14251c 300px,#101512 510px,#101512 100%); }
.playlist-hero { min-height:245px; position:relative; display:flex; align-items:center; gap:28px; overflow:hidden; padding:12px 0 22px; }
.hero-cover { width:190px; height:190px; flex:0 0 190px; position:relative; display:flex; align-items:center; justify-content:center; overflow:hidden; border-radius:8px; background:radial-gradient(circle at 72% 22%,rgba(173,255,194,.5),transparent 23%),linear-gradient(145deg,#3bed83,#08733d 75%); box-shadow:0 17px 40px rgba(0,0,0,.3); }
.hero-letter { color:#07351d; font-size:118px; font-weight:900; line-height:1; }
.hero-star { position:absolute; right:12px; bottom:20px; color:rgba(5,50,26,.45); font-size:47px; }
.hero-caption { position:absolute; left:13px; bottom:12px; color:rgba(4,43,22,.75); font-size:7px; font-weight:900; letter-spacing:1.8px; }
.hero-info { max-width:560px; position:relative; z-index:1; }
.eyebrow { color:#a8e9bd; font-size:10px; font-weight:800; letter-spacing:1.7px; }
.hero-info h2 { margin:9px 0 11px; color:#fff; font-size:clamp(44px,5.6vw,68px); line-height:1; letter-spacing:-3px; }
.hero-info>p { max-width:520px; margin:0; color:#d3e3d8; font-size:13px; line-height:1.6; }
.playlist-meta { display:flex; align-items:center; flex-wrap:wrap; gap:8px; margin-top:20px; color:#d2e2d7; font-size:11px; }
.playlist-meta strong { color:#fff; }
.creator-avatar { width:22px; height:22px; font-size:11px; }
.hero-decoration { position:absolute; right:-10px; bottom:-85px; color:rgba(255,255,255,.055); font-size:260px; transform:rotate(-12deg); }
.playlist-actions { display:flex; align-items:center; gap:22px; padding:15px 0 22px; }
.play-button { width:49px; height:49px; display:grid; place-items:center; border-radius:50%; background:#1ed760; color:#082914; font-size:17px; padding-left:3px; box-shadow:0 5px 20px rgba(30,215,96,.2); }
.action-heart,.action-more { color:#9ba89f; font-size:28px; line-height:1; }
.action-more { font-size:18px; letter-spacing:2px; }
.list-view-label { margin-left:auto; color:#a1aea5; font-size:10px; font-weight:700; letter-spacing:1.4px; }
.more-playlists { margin-top:35px; }
.playlist-cards { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:14px; }
.playlist-card { min-width:0; padding:14px; border:1px solid rgba(255,255,255,.055); border-radius:9px; background:rgba(255,255,255,.035); transition:background 180ms ease,transform 180ms ease; }
.playlist-card:hover { background:rgba(255,255,255,.08); transform:translateY(-3px); }
.card-art { width:100%; aspect-ratio:1/1; display:grid; place-items:center; overflow:hidden; margin-bottom:13px; border-radius:6px; font-size:clamp(48px,6vw,82px); font-weight:900; }
.card-sabino { background:linear-gradient(145deg,#37e57b,#08733d); color:#07351d; }
.card-favorites { background:linear-gradient(145deg,#ee7b8e,#9b285d); color:#fff0f4; }
.card-mood { background:linear-gradient(145deg,#f1c66b,#b36b2f); color:#fff3d8; }
.playlist-card strong { display:block; overflow:hidden; color:#f4f7f4; font-size:13px; text-overflow:ellipsis; white-space:nowrap; }
.playlist-card p { margin:6px 0 0; color:#8f9b93; font-size:11px; }
.footer { display:flex; align-items:center; justify-content:center; gap:8px; margin:55px 0 22px; color:#68766d; font-size:10px; }
.footer strong { color:#a2ada5; }
.footer-mark { color:#1ed760; font-size:17px; }
@media(max-width:1050px) { .app-layout { grid-template-columns:210px minmax(0,1fr); } .main-area { padding-right:25px; padding-left:25px; } }
@media(max-width:650px) { .app-layout { display:block; padding:7px; } .sidebar { display:block; } .side-panel { padding:9px 12px; } .main-nav { flex-direction:row; justify-content:space-around; } .nav-link { justify-content:center; padding:8px; } .library-panel { display:block; min-height:0; margin-top:7px; } .main-area { margin-top:8px; padding:18px 12px 0; } .playlist-hero { align-items:flex-start; flex-direction:column; gap:17px; padding-top:5px; } .hero-cover { width:118px; height:118px; flex-basis:118px; } .hero-letter { font-size:74px; } .hero-info h2 { font-size:47px; } .hero-info>p { font-size:12px; } .playlist-meta { margin-top:14px; } .hero-decoration { right:-35px; bottom:-45px; font-size:170px; } .playlist-actions { gap:17px; padding:5px 0 22px; } .play-button { width:43px; height:43px; } .list-view-label { font-size:8px; } .playlist-cards { grid-template-columns:repeat(2,minmax(0,1fr)); gap:9px; } .playlist-card { padding:9px; } .playlist-card strong { font-size:12px; } .playlist-card p { font-size:10px; } .footer { margin-top:42px; } }

/* Navegación interactiva y playlists adicionales */
.nav-link, .side-playlist, .playlist-card { border:0; width:100%; font-family:inherit; text-align:left; cursor:pointer; }
.nav-link { background:transparent; }
.nav-link:focus-visible, .side-playlist:focus-visible, .playlist-card:focus-visible, .explore-song:focus-visible { outline:2px solid #1ed760; outline-offset:3px; }
.dropdown-arrow { margin-left:auto; color:#89958d; font-size:17px; transition:transform .18s ease; }
.dropdown-arrow.open { transform:rotate(180deg); }
.explore-dropdown { margin:7px 0 2px 34px; padding:10px 8px 6px; border-left:1px solid rgba(255,255,255,.1); }
.dropdown-heading { display:block; margin:0 0 8px 4px; color:#75857a; font-size:8px; font-weight:800; letter-spacing:1px; }
.explore-song { display:flex; align-items:center; gap:9px; width:100%; padding:6px 4px; border:0; border-radius:5px; background:transparent; color:#e9eee9; text-align:left; cursor:pointer; }
.explore-song:hover { background:rgba(255,255,255,.06); }
.explore-song-art { width:27px; height:27px; display:grid; place-items:center; flex:0 0 27px; border-radius:4px; color:white; font-size:13px; }
.explore-song strong,.explore-song small { display:block; }
.explore-song strong { overflow:hidden; max-width:130px; font-size:10px; text-overflow:ellipsis; white-space:nowrap; }
.explore-song small { margin-top:3px; color:#89958d; font-size:9px; }
.side-playlist.selected { background:rgba(255,255,255,.07); }
.side-playlist.selected strong { color:#1ed760; }
.mini-wrapped { background:linear-gradient(145deg,#8a75d8,#392b73); }
.card-wrapped { background:linear-gradient(145deg,#8a75d8,#392b73); color:#f0eaff; }
.playlist-card { display:block; color:inherit; font-family:inherit; }
.playlist-card:hover { color:inherit; }
.hero-summer .hero-cover { background:radial-gradient(circle at 72% 22%,rgba(255,255,220,.55),transparent 23%),linear-gradient(145deg,#f1c66b,#b36b2f 75%); }
.hero-summer .hero-letter { color:#613b16; }
.hero-wrapped .hero-cover { background:radial-gradient(circle at 72% 22%,rgba(230,220,255,.5),transparent 23%),linear-gradient(145deg,#a99ae9,#493783 75%); }
.hero-wrapped .hero-letter { color:#251a50; }
.explore-page { padding-top:12px; }
.explore-intro { margin:-4px 0 22px; color:#a4b0a7; font-size:12px; }
.explore-page .songs-section { margin-top:0; }
@media(max-width:650px) {
  .explore-dropdown { margin-left:8px; }
  .explore-song strong { max-width:110px; }
  .playlist-card { text-align:left; }
}


/* Estado visual de las playlists: gris por defecto y verde al seleccionar */
.side-playlist { background:transparent; }
.side-playlist strong,
.side-playlist span { color:#89958d; }
.side-playlist.selected { background:transparent; }
.side-playlist.selected strong,
.side-playlist.selected span { color:#1ed760; }

.api-status{color:#bdbdbd;padding:14px 0}.api-error{padding:16px;border:1px solid #7a3434;border-radius:10px;color:#f0b8b8;margin:16px 0}.api-error button{background:#1ed760;border:0;border-radius:20px;padding:9px 16px;font-weight:700;cursor:pointer}.song-detail-link{color:inherit;text-decoration:none}.song-detail-link:hover h3{color:#1ed760}

/* Inicio general inspirado en una pantalla de descubrimiento musical */
.home-page { padding:18px 0 30px; }
.home-welcome { margin-bottom:28px; }
.home-welcome h1 { margin:9px 0 6px; color:#fff; font-size:clamp(34px,4.5vw,52px); letter-spacing:-2px; }
.home-welcome p { margin:0; color:#aab8ae; font-size:14px; }
.home-shortcuts { display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:12px; margin-bottom:42px; }
.home-shortcut { display:flex; align-items:center; gap:12px; min-width:0; padding:9px; border:1px solid rgba(255,255,255,.06); border-radius:8px; background:rgba(255,255,255,.07); color:#f5f7f5; text-align:left; cursor:pointer; transition:background .18s ease,transform .18s ease; }
.home-shortcut:hover { background:rgba(255,255,255,.13); transform:translateY(-2px); }
.shortcut-art { width:54px; height:54px; display:grid; place-items:center; flex:0 0 54px; border-radius:5px; color:white; font-size:27px; font-weight:900; }
.shortcut-library { background:linear-gradient(145deg,#37e57b,#08733d); color:#07351d; }
.shortcut-sabino { background:linear-gradient(145deg,#ee7b8e,#9b285d); }
.shortcut-summer { background:linear-gradient(145deg,#f1c66b,#b36b2f); }
.shortcut-wrapped { background:linear-gradient(145deg,#8a75d8,#392b73); }
.home-shortcut strong { overflow:hidden; font-size:12px; text-overflow:ellipsis; white-space:nowrap; }
.home-section-heading { display:flex; align-items:end; justify-content:space-between; gap:12px; margin-bottom:12px; }
.home-section-heading h2 { margin:7px 0 0; color:#fff; font-size:23px; }
.text-link { border:0; background:transparent; color:#aebbb2; font-size:11px; font-weight:700; cursor:pointer; }
.text-link:hover { color:#1ed760; }
.home-description { max-width:620px; margin:0 0 17px; color:#a0ada4; font-size:13px; line-height:1.6; }
.home-explore-card { display:flex; align-items:center; gap:16px; width:100%; max-width:650px; padding:16px; border:1px solid rgba(255,255,255,.07); border-radius:9px; background:rgba(255,255,255,.045); color:#f5f7f5; text-align:left; cursor:pointer; }
.home-explore-card:hover { background:rgba(255,255,255,.085); }
.explore-card-icon { width:43px; height:43px; display:grid; place-items:center; border-radius:50%; background:rgba(30,215,96,.13); color:#1ed760; font-size:27px; }
.home-explore-card strong,.home-explore-card small { display:block; }
.home-explore-card strong { font-size:13px; }
.home-explore-card small { margin-top:5px; color:#9ba79f; font-size:11px; }
.explore-card-arrow { margin-left:auto; color:#1ed760; font-size:22px; }
@media(max-width:800px) { .home-shortcuts { grid-template-columns:repeat(2,minmax(0,1fr)); } }
@media(max-width:650px) { .home-page { padding-top:7px; } .home-shortcuts { gap:8px; margin-bottom:32px; } .home-shortcut { gap:8px; padding:7px; } .shortcut-art { width:42px; height:42px; flex-basis:42px; } .home-section-heading h2 { font-size:19px; } .home-explore-card { padding:12px; } }


/* Buscador global: siempre visible al inicio del contenido */
.global-search-area { position:relative; z-index:1; margin:0 0 26px; }
.global-search-area .music-search { width:100%; }
.global-search-area .api-status { margin:10px 2px; }
.global-search-area .api-error { margin:14px 0 0; }

`;

export default GlobalStyle;
