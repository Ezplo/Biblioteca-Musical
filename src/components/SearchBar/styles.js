import { createGlobalStyle } from 'styled-components';

const SearchBarStyles = createGlobalStyle`
.music-search{margin:22px 0 30px;padding:22px;background:#181818;border:1px solid #292929;border-radius:14px}.music-search label{display:block;color:#fff;font-weight:700;margin-bottom:12px}.music-search-control{display:flex;align-items:center;gap:12px;background:#101010;border:1px solid #353535;border-radius:30px;padding:6px 7px 6px 16px}.music-search-control>span{font-size:24px;color:#1ed760}.music-search-control input{flex:1;min-width:0;background:transparent;border:0;outline:0;color:#fff;font:inherit;padding:10px 0}.music-search-control button{border:0;border-radius:24px;background:#1ed760;color:#101010;font-weight:700;padding:12px 22px;cursor:pointer}.music-search-control button:disabled{opacity:.45;cursor:not-allowed}.music-search small{display:block;color:#999;margin-top:10px}@media(max-width:560px){.music-search-control{gap:8px}.music-search-control button{padding:10px 14px}}
`;

export default SearchBarStyles;
