import { createGlobalStyle } from 'styled-components';

const LibraryStyles = createGlobalStyle`
.user-library { margin-top:35px; }
.library-songs-list .song-row { display:grid; grid-template-columns:24px 48px minmax(150px,1fr) minmax(110px,.65fr) 48px 112px; align-items:center; gap:12px; }
.library-empty { min-height:155px; display:flex; flex-direction:column; align-items:center; justify-content:center; padding:25px 15px; text-align:center; }
.empty-note { display:grid; place-items:center; width:42px; height:42px; margin-bottom:12px; border-radius:50%; background:rgba(30,215,96,.12); color:#1ed760; font-size:22px; }
.library-empty strong { color:#eaf1ec; font-size:13px; }
.library-empty p { margin:7px 0 0; color:#89958d; font-size:11px; }
@media(max-width:1050px) { .library-songs-list .song-row { grid-template-columns:20px 44px minmax(130px,1fr) 48px 104px; } }
@media(max-width:650px) { .library-songs-list .song-row { grid-template-columns:16px 38px minmax(0,1fr) 40px 76px; gap:7px; } }

`;

export default LibraryStyles;
