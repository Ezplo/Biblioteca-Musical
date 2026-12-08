import { createGlobalStyle } from 'styled-components';

const SongDetailStyles = createGlobalStyle`
.detail-page{min-height:100vh;background:#101010;color:#f5f5f5;padding:42px clamp(20px,6vw,90px);font-family:inherit}.detail-back{display:inline-block;color:#1ed760;text-decoration:none;margin-bottom:34px}.detail-hero{display:flex;align-items:center;gap:30px;padding:30px 0 44px;border-bottom:1px solid #303030}.detail-hero img{width:220px;aspect-ratio:1;object-fit:cover;border-radius:12px;box-shadow:0 14px 38px #0008}.detail-hero h1{font-size:clamp(34px,6vw,64px);margin:10px 0}.detail-hero h2{font-size:22px;color:#c5c5c5;margin:0 0 14px}.detail-hero p,.detail-status{color:#aaa}.detail-tracks{max-width:900px;margin-top:36px}.detail-track{display:grid;grid-template-columns:42px 1fr auto;gap:16px;align-items:center;padding:14px 10px;border-bottom:1px solid #242424;color:#999}.detail-track strong,.detail-track small{display:block}.detail-track strong{color:#f5f5f5}.detail-track small{margin-top:4px;color:#999}.detail-status{padding:30px 0}.detail-page a:hover{color:#fff}@media(max-width:600px){.detail-hero{align-items:flex-start;flex-direction:column}.detail-hero img{width:160px}}
`;

export default SongDetailStyles;
