import { createGlobalStyle } from 'styled-components';

const HeaderStyles = createGlobalStyle`
.topbar { height:68px; display:flex; align-items:center; justify-content:space-between; padding:0 34px; border-bottom:1px solid rgba(255,255,255,.07); background:#080b09; }
.topbar-brand { display:flex; align-items:center; gap:11px; }
.brand-icon { width:37px; height:37px; display:grid; place-items:center; border-radius:50%; background:#1ed760; color:#062713; font-size:25px; font-weight:900; }
.topbar-brand h1 { margin:0; font-size:18px; letter-spacing:-.4px; }
.topbar-message { margin-left:auto; margin-right:22px; color:#9ba59e; font-size:12px; }
.profile-avatar,.creator-avatar { display:grid; place-items:center; border-radius:50%; background:#dff7e7; color:#13552e; font-weight:800; }
.profile-avatar { width:32px; height:32px; }
@media(max-width:650px) { .topbar { height:60px; padding:0 17px; } .topbar-message,.profile-avatar { display:none; } }

`;

export default HeaderStyles;
