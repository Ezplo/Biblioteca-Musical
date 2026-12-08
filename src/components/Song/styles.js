import { createGlobalStyle } from 'styled-components';

const SongStyles = createGlobalStyle`
.song-row { display:grid; grid-template-columns:24px 48px minmax(150px,1fr) minmax(110px,.65fr) 48px 175px; align-items:center; gap:12px; min-height:75px; padding:10px 9px; border-bottom:1px solid rgba(255,255,255,.065); transition:background 170ms ease; }
.song-row:last-child { border-bottom:0; }
.song-row:hover { border-radius:6px; background:rgba(255,255,255,.055); }
.song-number { color:#859188; font-size:11px; text-align:center; }
.song-cover { width:48px; height:48px; }
.cover-art { width:48px; height:48px; position:relative; display:flex; align-items:center; justify-content:center; overflow:hidden; border-radius:5px; box-shadow:0 5px 14px rgba(0,0,0,.24); }
.cover-symbol { position:absolute; top:-8px; right:4px; color:rgba(255,255,255,.42); font-size:38px; }
.cover-title { position:relative; z-index:1; color:rgba(255,255,255,.92); font-size:7px; font-weight:900; letter-spacing:.7px; text-align:center; text-shadow:0 2px 5px rgba(0,0,0,.3); }
.art-one { background:linear-gradient(145deg,#ef9d58,#b53e2c 55%,#3b2028); }
.art-two { background:linear-gradient(145deg,#f5c66b,#71b875 55%,#21675a); }
.art-three { background:linear-gradient(145deg,#53d5b1,#247d85 55%,#283c68); }
.art-four { background:linear-gradient(145deg,#8b8be8,#4d4f9b 55%,#29284c); }
.art-five { background:linear-gradient(145deg,#ed9cc3,#b54f88 55%,#5a2d58); }
.art-six { background:linear-gradient(145deg,#f1d36e,#bd8737 55%,#604d2a); }
.song-info h3 { margin:0 0 5px; color:#f4f7f4; font-size:13px; font-weight:700; }
.song-info p { margin:0; color:#9ba79f; font-size:11px; }
.song-album { overflow:hidden; color:#9ba79f; font-size:11px; text-overflow:ellipsis; white-space:nowrap; }
.song-duration { color:#aab5ad; font-size:11px; text-align:right; }
.song-add-button { justify-self:end; border:1px solid rgba(30,215,96,.45); border-radius:18px; padding:7px 10px; background:transparent; color:#1ed760; font-size:10px; cursor:pointer; transition:background .18s ease; white-space:nowrap; }
.song-add-button:hover:not(:disabled) { background:rgba(30,215,96,.12); }
.song-add-button:disabled { color:#8da996; border-color:rgba(141,169,150,.25); cursor:default; }
.song-add-button span { margin-left:5px; }
.song-play { color:#1ed760; font-size:11px; text-align:right; }
@media(max-width:1050px) { .song-row { grid-template-columns:20px 44px minmax(130px,1fr) 48px 140px; } .song-album { display:none; } }
@media(max-width:650px) { .song-row { grid-template-columns:16px 38px minmax(0,1fr) 40px 55px; min-height:67px; padding:8px 4px; } .song-cover,.cover-art { width:38px; height:38px; } .cover-symbol { font-size:30px; } .song-info h3 { font-size:11px; } .song-info p,.song-duration { font-size:10px; } .song-number { font-size:10px; } .song-add-button { padding:6px 7px; font-size:9px; } .song-add-button span { display:none; } }
.cover-image { display:block; object-fit:cover; object-position:center; }

`;

export default SongStyles;
