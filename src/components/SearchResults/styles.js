import { createGlobalStyle } from 'styled-components';

const SearchResultsStyles = createGlobalStyle`
.songs-section { margin-top:4px; }
.section-heading { display:flex; align-items:end; justify-content:space-between; margin-bottom:15px; }
.section-heading .eyebrow { color:#84958a; }
.section-heading h2 { margin:7px 0 0; color:#f5f7f5; font-size:21px; letter-spacing:-.5px; }
.track-count { color:#849188; font-size:10px; font-weight:700; letter-spacing:1.4px; }
.songs-list { padding:0 13px; border:1px solid rgba(255,255,255,.055); border-radius:10px; background:rgba(8,13,10,.36); }
.songs-labels { display:grid; grid-template-columns:24px 48px minmax(150px,1fr) minmax(110px,.65fr) 48px 175px; align-items:center; gap:12px; padding:13px 9px; border-bottom:1px solid rgba(255,255,255,.1); color:#819087; font-size:9px; font-weight:700; letter-spacing:1.3px; }
.duration-label { text-align:right; }
@media(max-width:1050px) { .songs-labels { grid-template-columns:20px 44px minmax(130px,1fr) 48px 140px; } .album-label { display:none; } }
@media(max-width:650px) { .songs-list { padding:0 5px; } .songs-labels { grid-template-columns:16px 38px minmax(0,1fr) 40px 55px; gap:7px; padding:12px 4px; font-size:8px; } .section-heading h2 { font-size:18px; } }

`;

export default SearchResultsStyles;
