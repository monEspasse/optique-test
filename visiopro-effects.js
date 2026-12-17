/* ============================================================
   VisioPro — Effets unifiés v3.0
   Fusion de : animation-code, animation-connexion,
               glass-sidebar-dashboard, inactivite, veille-connexion
   Un seul fichier, une seule IIFE, un seul jeu de styles.
   ============================================================ */
(() => {
  'use strict';

  // ─────────────────────────────────────────────
  // 0. GARDE-FOU & UTILITAIRES
  // ─────────────────────────────────────────────
  if (window.__vpFx) return;
  window.__vpFx = true;

  const $  = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const on = (el, ev, fn, opt) => el?.addEventListener(ev, fn, opt);
  const raf = requestAnimationFrame;
  const idle = (fn, ms) => setTimeout(fn, ms);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const isDark = () =>
    document.documentElement.dataset.theme === 'dark' ||
    (matchMedia('(prefers-color-scheme: dark)').matches &&
     document.documentElement.dataset.theme !== 'light');

  // ─────────────────────────────────────────────
  // 1. STYLES UNIFIÉS (une seule injection)
  // ─────────────────────────────────────────────
  const CSS = `
  /* ═══════════════ VARIABLES PARTAGÉES ═══════════════ */
  :root{
    --vp-ease: cubic-bezier(.22,1,.36,1);
    --vp-spring: cubic-bezier(.34,1.56,.64,1);
    --vp-glass: rgba(255,255,255,.48);
    --vp-edge: rgba(255,255,255,.85);
    --vp-pill: rgba(139,92,246,.16);
    --vp-shadow: 0 14px 32px rgba(49,46,129,.12);
  }
  html[data-theme="dark"]{
    --vp-glass: rgba(30,41,59,.45);
    --vp-edge: rgba(255,255,255,.12);
    --vp-pill: rgba(139,92,246,.30);
    --vp-shadow: 0 14px 32px rgba(0,0,0,.35);
  }

  /* ═══════════════ 1. CODE À 6 CHIFFRES ═══════════════ */
  .vc{
    --c: var(--brand-500);
    --c-glow: color-mix(in srgb, var(--c) 45%, transparent);
    --c-soft: color-mix(in srgb, var(--c) 14%, transparent);
    --c-line: color-mix(in srgb, var(--c) 55%, transparent);
    position: relative;
    height: 188px;
    display: grid;
    place-items: center;
    perspective: 900px;
  }
  .vc.ok{ --c: var(--success); }
  .vc.ko{ --c: var(--danger); animation: vcShake .45s cubic-bezier(.36,.07,.19,.97); }
  @keyframes vcShake{
    0%,100%{ transform: translateX(0); }
    15%,45%,75%{ transform: translateX(-8px); }
    30%,60%,90%{ transform: translateX(8px); }
  }

  .vc::before{
    content:'';
    position:absolute; left:50%; top:50%;
    width:340px; height:220px;
    transform:translate(-50%,-50%);
    background:radial-gradient(ellipse, var(--c-soft) 0%, transparent 65%);
    opacity:.5; filter:blur(20px);
    transition:opacity .4s var(--vp-ease), background .4s var(--vp-ease);
    animation:vcHaloBreath 3.4s ease-in-out infinite;
    pointer-events:none;
  }
  @keyframes vcHaloBreath{
    0%,100%{ opacity:.35; transform:translate(-50%,-50%) scale(.95); }
    50%    { opacity:.65; transform:translate(-50%,-50%) scale(1.08); }
  }

  .vc input{
    position:absolute; inset:0;
    width:100%; height:100%;
    opacity:0; z-index:10; cursor:text;
    font-size:16px; letter-spacing:2px;
  }

  .vc-box{
    position:absolute;
    left:50%; top:50%;
    width:46px; height:56px;
    margin:-28px 0 0 -23px;
    display:grid; place-items:center;
    border-radius:14px;
    border:2px solid var(--border);
    background:color-mix(in srgb, var(--surface) 96%, transparent);
    color:var(--text);
    font-size:1.5rem; font-weight:800;
    font-variant-numeric:tabular-nums;
    transform:translate(var(--x,0), var(--y,0));
    transition:
      transform .4s var(--vp-spring),
      border-color .3s var(--vp-ease),
      box-shadow .3s var(--vp-ease),
      background .3s var(--vp-ease),
      color .3s var(--vp-ease);
    will-change:transform;
    z-index:2;
  }
  .vc-box:empty::before{
    content:'';
    width:8px; height:8px;
    border-radius:50%;
    background:var(--border-strong);
    opacity:.55;
    transition:opacity .3s var(--vp-ease);
  }
  .vc:focus-within .vc-box.next{
    border-color:var(--c);
    box-shadow:
      0 0 0 3px color-mix(in srgb, var(--c) 18%, transparent),
      0 0 18px var(--c-glow);
    animation:vcCaret 1.1s ease-in-out infinite;
  }
  @keyframes vcCaret{
    0%,100%{ box-shadow:0 0 0 3px color-mix(in srgb,var(--c) 18%,transparent),0 0 18px var(--c-glow); }
    50%    { box-shadow:0 0 0 5px color-mix(in srgb,var(--c) 10%,transparent),0 0 26px var(--c-glow); }
  }
  .vc-box.full{
    border-color:var(--c);
    background:color-mix(in srgb, var(--c) 8%, var(--surface));
    color:var(--c);
    box-shadow:
      0 0 0 2px color-mix(in srgb, var(--c) 22%, transparent),
      0 6px 18px color-mix(in srgb, var(--c) 25%, transparent);
  }
  .vc-box.pop{ animation:vcPop .3s var(--vp-spring); }
  @keyframes vcPop{
    0%  { transform:translate(var(--x,0),var(--y,0)) scale(1); }
    45% { transform:translate(var(--x,0),var(--y,0)) scale(1.12); }
    100%{ transform:translate(var(--x,0),var(--y,0)) scale(1); }
  }

  .vc svg.vc-wire{
    position:absolute; left:50%; top:50%;
    width:340px; height:340px;
    transform:translate(-50%,-50%);
    pointer-events:none; overflow:visible; z-index:1;
  }
  .vc-wire .vc-line{
    stroke:var(--c-line); stroke-width:1.5; fill:none;
    stroke-dasharray:3 5; opacity:0;
    transition:opacity .35s var(--vp-ease), stroke .35s var(--vp-ease);
  }
  .vc.run .vc-line,
  .vc.done .vc-line{ opacity:.8; }

  .vc.run .vc-box{
    transform:translate(var(--rx), var(--ry)) scale(.92);
    border-color:var(--c);
    box-shadow:
      0 0 0 2px color-mix(in srgb, var(--c) 22%, transparent),
      0 8px 22px color-mix(in srgb, var(--c) 35%, transparent);
    animation:vcOrbit 2.4s linear infinite;
  }
  .vc.run .vc-box:nth-of-type(1){ animation-delay:0s; }
  .vc.run .vc-box:nth-of-type(2){ animation-delay:-.4s; }
  .vc.run .vc-box:nth-of-type(3){ animation-delay:-.8s; }
  .vc.run .vc-box:nth-of-type(4){ animation-delay:-1.2s; }
  .vc.run .vc-box:nth-of-type(5){ animation-delay:-1.6s; }
  .vc.run .vc-box:nth-of-type(6){ animation-delay:-2s; }
  @keyframes vcOrbit{
    0%,100%{ filter:brightness(1); }
    50%    { filter:brightness(1.25); }
  }

  .vc.done .vc-box{
    transform:translate(0,0) scale(.2);
    opacity:0; animation:none;
    transition:transform .55s var(--vp-spring), opacity .4s var(--vp-ease);
  }
  .vc.done .vc-line{ opacity:0; }

  .vc-end{
    position:absolute; left:50%; top:50%;
    width:96px; height:96px;
    transform:translate(-50%,-50%) scale(.3);
    display:grid; place-items:center;
    border-radius:50%;
    background:linear-gradient(135deg, var(--success), color-mix(in srgb, var(--success) 65%, #000));
    color:#fff; font-size:2.4rem;
    box-shadow:
      0 0 0 6px color-mix(in srgb, var(--success) 22%, transparent),
      0 16px 40px color-mix(in srgb, var(--success) 45%, transparent);
    opacity:0; z-index:3;
    transition:opacity .35s var(--vp-ease), transform .6s var(--vp-spring), box-shadow .4s var(--vp-ease);
  }
  .vc.done .vc-end{
    opacity:1;
    transform:translate(-50%,-50%) scale(1);
  }
  .vc-end i{ filter:drop-shadow(0 2px 4px rgba(0,0,0,.3)); }

  .vc.done::after{
    content:'';
    position:absolute; left:50%; top:50%;
    width:96px; height:96px; border-radius:50%;
    border:3px solid var(--success);
    transform:translate(-50%,-50%) scale(1);
    animation:vcShock .9s .15s var(--vp-ease) forwards;
    opacity:0; pointer-events:none;
  }
  @keyframes vcShock{
    0%  { opacity:.9; transform:translate(-50%,-50%) scale(1); }
    100%{ opacity:0;  transform:translate(-50%,-50%) scale(3.4); }
  }

  .vc.ko .vc-box{
    border-color:var(--danger);
    background:color-mix(in srgb, var(--danger) 8%, var(--surface));
    color:var(--danger);
    box-shadow:
      0 0 0 2px color-mix(in srgb, var(--danger) 22%, transparent),
      0 6px 18px color-mix(in srgb, var(--danger) 30%, transparent);
  }

  .vc-label{
    position:absolute; top:4px; left:50%;
    transform:translateX(-50%);
    font-size:.72rem; font-weight:700;
    letter-spacing:.08em; text-transform:uppercase;
    color:var(--text-muted); opacity:.8;
    pointer-events:none;
  }

  .vc-ok-overlay{
    position:fixed; inset:0; z-index:9500;
    background:radial-gradient(circle at 50% 50%,
      color-mix(in srgb, var(--success) 22%, transparent) 0%,
      transparent 65%);
    pointer-events:none;
    animation:vcOkFlash .95s var(--vp-ease) forwards;
  }
  @keyframes vcOkFlash{
    0%  { opacity:0; }
    25% { opacity:1; }
    100%{ opacity:0; }
  }

  @media (prefers-color-scheme: dark){
    .vc-box{ background:color-mix(in srgb, var(--n-900) 80%, transparent); }
  }
  html[data-theme="dark"] .vc-box{
    background:color-mix(in srgb, var(--surface) 92%, transparent);
  }

  /* ═══════════════ 2. CONNEXION VÉRIFICATION ═══════════════ */
  .vf{
    --c: var(--brand-500);
    --c-glow: color-mix(in srgb, var(--c) 45%, transparent);
    --c-soft: color-mix(in srgb, var(--c) 14%, transparent);
    position:absolute; inset:0; z-index:20;
    background:
      radial-gradient(circle at 50% 40%, var(--c-soft) 0%, transparent 65%),
      color-mix(in srgb, var(--surface) 96%, transparent);
    backdrop-filter:blur(10px) saturate(140%);
    -webkit-backdrop-filter:blur(10px) saturate(140%);
    display:flex; flex-direction:column;
    align-items:center; justify-content:center;
    gap:22px; padding:26px; text-align:center;
    opacity:0; visibility:hidden;
    transition:opacity .3s var(--vp-ease), visibility .3s var(--vp-ease), background .4s var(--vp-ease);
    pointer-events:none;
  }
  .vf.on{ opacity:1; visibility:visible; pointer-events:auto; }
  .vf.ok{ --c: var(--success); }
  .vf.ko{ --c: var(--danger); }

  .vf-stage{
    position:relative; width:184px; height:184px;
    perspective:800px;
  }
  .vf-halo{
    position:absolute; inset:-18px; border-radius:50%;
    background:radial-gradient(circle, var(--c-glow) 0%, transparent 70%);
    opacity:.55; filter:blur(8px);
    animation:vfHalo 2.2s ease-in-out infinite;
    transition:background .4s var(--vp-ease);
    pointer-events:none;
  }
  @keyframes vfHalo{
    0%,100%{ transform:scale(.92); opacity:.45; }
    50%    { transform:scale(1.08); opacity:.75; }
  }

  .vf-frame{ position:absolute; inset:0; overflow:visible; }
  .vf-frame .vf-box{
    fill:none; stroke:var(--c); stroke-width:2.2;
    stroke-dasharray:100; stroke-dashoffset:100;
    transition:stroke .35s var(--vp-ease);
    filter:drop-shadow(0 0 6px var(--c-glow));
  }
  .vf.on .vf-box{ animation:vfDraw 1s .2s var(--vp-ease) forwards; }
  @keyframes vfDraw{ to{ stroke-dashoffset:0; } }

  .vf-scan{
    position:absolute; left:26px; right:26px; height:2px; top:26px;
    background:linear-gradient(90deg, transparent, var(--c), transparent);
    box-shadow:0 0 12px var(--c);
    opacity:0; transition:opacity .3s var(--vp-ease);
  }
  .vf.on:not(.ok):not(.ko) .vf-scan{
    opacity:.9;
    animation:vfScan 1.6s var(--vp-ease) infinite;
  }
  @keyframes vfScan{
    0%   { top:26px;  opacity:0; }
    15%  { opacity:.9; }
    85%  { opacity:.9; }
    100% { top:150px; opacity:0; }
  }

  .vf-node{
    position:absolute;
    width:54px; height:54px; border-radius:16px;
    display:grid; place-items:center;
    font-size:1.15rem; font-weight:600;
    color:var(--c);
    background:color-mix(in srgb, var(--surface) 92%, transparent);
    border:2px solid var(--c);
    box-shadow:0 0 0 0 var(--c-glow), 0 6px 18px color-mix(in srgb, var(--c) 25%, transparent);
    transition:
      left .45s var(--vp-spring), top .45s var(--vp-spring),
      opacity .3s var(--vp-ease), transform .45s var(--vp-spring),
      color .35s var(--vp-ease), border-color .35s var(--vp-ease);
    left:var(--x); top:var(--y);
    will-change:left, top, transform;
  }
  .vf.on:not(.ok):not(.ko) .vf-node{
    animation:vfPulse 1.25s var(--d) ease-in-out infinite;
  }
  @keyframes vfPulse{
    0%,100%{ transform:scale(1); box-shadow:0 0 0 0 var(--c-glow), 0 6px 18px color-mix(in srgb,var(--c) 25%,transparent); }
    50%    { transform:scale(1.08); box-shadow:0 0 0 6px transparent, 0 8px 24px color-mix(in srgb,var(--c) 40%,transparent); }
  }
  .vf.merge .vf-node{
    left:65px; top:65px; opacity:0; transform:scale(.4); animation:none;
  }
  .vf.merge .vf-frame,
  .vf.merge .vf-scan,
  .vf.merge .vf-halo{ opacity:0; }

  .vf-end{
    position:absolute; left:50%; top:50%;
    width:92px; height:92px; border-radius:28px;
    transform:translate(-50%,-50%) scale(.35);
    display:grid; place-items:center;
    font-size:2.2rem; color:#fff;
    background:linear-gradient(135deg, var(--c), color-mix(in srgb, var(--c) 70%, #000));
    box-shadow:0 0 0 6px color-mix(in srgb, var(--c) 20%, transparent), 0 12px 32px var(--c-glow);
    overflow:hidden; opacity:0;
    transition:opacity .3s var(--vp-ease), transform .55s var(--vp-spring), box-shadow .4s var(--vp-ease);
  }
  .vf.merge .vf-end{
    opacity:1;
    transform:translate(-50%,-50%) scale(1);
  }
  .vf-end img{ width:100%; height:100%; object-fit:cover; display:block; }
  .vf-end i{ color:#fff; -webkit-text-fill-color:#fff; filter:drop-shadow(0 2px 4px rgba(0,0,0,.25)); }

  .vf.ko .vf-stage{ animation:vfShake .5s cubic-bezier(.36,.07,.19,.97) both; }
  @keyframes vfShake{
    0%,100%{ transform:translateX(0); }
    15%,45%,75%{ transform:translateX(-7px); }
    30%,60%,90%{ transform:translateX(7px); }
  }

  .vf-text{ position:relative; z-index:2; max-width:90%; }
  .vf-title{
    font-size:1.15rem; font-weight:800; letter-spacing:-.01em;
    color:var(--text);
    transition:color .35s var(--vp-ease);
  }
  .vf.ok .vf-title{ color:var(--success); }
  .vf.ko .vf-title{ color:var(--danger); }
  .vf-sub{
    font-size:.85rem; color:var(--text-muted);
    margin-top:6px; line-height:1.4;
    overflow-wrap:anywhere;
    animation:vfFadeUp .5s .15s var(--vp-ease) both;
  }
  @keyframes vfFadeUp{
    from{ opacity:0; transform:translateY(6px); }
    to  { opacity:1; transform:translateY(0); }
  }

  .vf-progress{
    position:absolute; left:0; right:0; bottom:0; height:3px;
    background:color-mix(in srgb, var(--c) 12%, transparent);
    overflow:hidden; opacity:0;
    transition:opacity .3s var(--vp-ease);
  }
  .vf.on .vf-progress{ opacity:1; }
  .vf-progress::after{
    content:''; position:absolute; inset:0;
    background:linear-gradient(90deg, transparent, var(--c), transparent);
    transform:translateX(-100%);
    animation:vfBar 1.4s var(--vp-ease) infinite;
  }
  @keyframes vfBar{ to{ transform:translateX(100%); } }
  .vf.ok .vf-progress::after{ animation-duration:2.5s; background:linear-gradient(90deg, transparent, var(--success), transparent); }
  .vf.ko .vf-progress::after{ animation-duration:1s;   background:linear-gradient(90deg, transparent, var(--danger), transparent); }

  @media (prefers-color-scheme: dark){
    .vf-node{ background:color-mix(in srgb, var(--n-900) 85%, transparent); }
  }
  html[data-theme="dark"] .vf-node{
    background:color-mix(in srgb, var(--surface) 92%, transparent);
  }

  /* ═══════════════ 3. SIDEBAR VERRE ═══════════════ */
body::before{
    content:'';
    position:fixed; inset:0; z-index:-1; pointer-events:none;
    background:
      radial-gradient(circle at 0% 15%, rgba(139,92,246,.30), transparent 34%),
      radial-gradient(circle at 8% 90%, rgba(236,72,153,.20), transparent 32%),
      radial-gradient(circle at 25% 55%, rgba(6,182,212,.16), transparent 30%);
}
  .sidebar{
    background:var(--vp-glass);
    border:1px solid var(--vp-edge);
    border-radius:26px;
    overflow:visible;
    -webkit-backdrop-filter:blur(24px) saturate(180%);
    backdrop-filter:blur(24px) saturate(180%);
    box-shadow:0 20px 45px rgba(49,46,129,.16), inset 0 1px 0 var(--vp-edge);
  }
  .sidebar-brand, .sidebar-footer{ border-color:var(--vp-edge); }
  .sidebar-nav{ position:relative; min-height:0; }
  .sidebar .nav-item{
    z-index:1; flex-shrink:0;
    transition:color .2s;
  }
  .sidebar .nav-item:hover{ background:transparent; transform:none; color:var(--text); }
  .sidebar .nav-item.active{ background:transparent; box-shadow:none; color:var(--brand-600); }
  html[data-theme="dark"] .sidebar .nav-item.active{ color:var(--brand-300); }
  .sidebar .nav-item.active::before{ display:none; }
  .sidebar .nav-sub{ flex-shrink:0; }

  .gs-pill, .gs-orb{
    position:absolute; top:0; left:0;
    pointer-events:none; border:1px solid var(--vp-edge);
  }
  .gs-pill{
    border-radius:14px; background:var(--vp-pill);
    transition:transform .55s var(--vp-spring) .05s, width .3s, height .3s;
  }
  .gs-orb{
    z-index:2; width:38px; height:38px; border-radius:50%;
    background:radial-gradient(circle at 30% 25%, rgba(255,255,255,.7), rgba(255,255,255,.05) 45%, rgba(139,92,246,.25));
    box-shadow:0 6px 16px rgba(79,70,229,.30), inset 0 -3px 8px rgba(236,72,153,.25);
    transition:transform .35s var(--vp-spring);
  }
  .gs-toggle{
    position:absolute; right:-13px; top:50%;
    width:26px; height:26px; border-radius:50%;
    display:grid; place-items:center;
    color:#fff; font-size:.65rem;
    background:linear-gradient(135deg, var(--brand-500), var(--violet));
    box-shadow:var(--sh-brand);
  }
  .sidebar-collapsed .gs-toggle i{ transform:rotate(180deg); }
  .gs-tip{
    position:fixed; z-index:200; transform:translateY(-50%);
    padding:7px 12px; border-radius:10px;
    pointer-events:none;
    background:rgba(15,23,42,.88); color:#fff;
    font-size:.78rem; font-weight:600; white-space:nowrap;
  }

  @media (min-width:769px){
    .app{ --sidebar-w:288px; --sidebar-w-collapsed:96px; }
    .sidebar{
      margin:12px;
      height:calc(100vh - 24px);
      height:calc(100dvh - 24px);
      position:sticky; top:12px; align-self:start; min-width:0;
    }
    .app.sidebar-collapsed .sidebar-brand{ padding-inline:17px; }
    .app.sidebar-collapsed .brand-text,
    .app.sidebar-collapsed .user-meta{ display:none; }
    .app.sidebar-collapsed .nav-section-label{
      height:1px; padding:0; margin:8px 12px;
      overflow:hidden; opacity:1; color:transparent;
      background:var(--border-strong); flex-shrink:0;
    }
    .app.sidebar-collapsed .nav-item{ justify-content:center; gap:0; }
    .app.sidebar-collapsed .nav-label{ flex:0; width:0; overflow:hidden; }
    .app.sidebar-collapsed .nav-item>i{ display:none; }
    .app.sidebar-collapsed .sidebar-footer{ flex-direction:column; padding-inline:8px; }
    .app.sidebar-collapsed .user-chip{ flex:none; }
  }
  @media (min-width:769px) and (max-width:1024px){
    .app:not(.sidebar-collapsed){ grid-template-columns:var(--sidebar-w) 1fr; }
    .app:not(.sidebar-collapsed) .brand-text,
    .app:not(.sidebar-collapsed) .nav-label,
    .app:not(.sidebar-collapsed) .nav-section-label,
    .app:not(.sidebar-collapsed) .user-meta,
    .app:not(.sidebar-collapsed) .nav-badge{ opacity:1; pointer-events:auto; }
    .app:not(.sidebar-collapsed) .nav-sub{ display:grid; }
  }
  @media (max-width:768px){
    .sidebar{ border-radius:0 26px 26px 0; height:100dvh; }
    .gs-toggle{ display:none; }
  }

  /* ═══════════════ 4. GLASS RESTE DE LA PAGE ═══════════════ */
  .card, .chart-card, .quick-card, .header, .mobile-nav,
  .summary-item, .modal, .palette{
    background:var(--vp-glass);
    border-color:var(--vp-edge);
    -webkit-backdrop-filter:blur(22px) saturate(180%);
    backdrop-filter:blur(22px) saturate(180%);
  }
  .modal, .palette, .modal-head:not(.gradient){
    background-color:color-mix(in srgb, var(--surface) 85%, transparent);
  }
  .card, .chart-card, .quick-card{
    box-shadow:var(--vp-shadow), inset 0 1px 0 var(--vp-edge);
  }
  .pagination, .table thead{ background:var(--vp-glass); }
  .quick-card:hover, .page-btn:hover:not(:disabled), .summary-item:hover{ transform:none; }
  .table tbody tr:hover, .palette-item:hover, .btn-header:hover,
  .btn-menu:hover, .nav-sub a:hover{ background:transparent; }

  .gs-glide, .gs-lens{
    position:fixed; top:0; left:0; z-index:10001;
    pointer-events:none; opacity:0;
    border:1px solid var(--vp-edge);
    transition:transform .5s var(--vp-spring), width .3s, height .3s, opacity .2s;
  }
  .gs-glide{ background:var(--vp-pill); }
  .gs-lens{
    border-radius:50%;
    background:radial-gradient(circle at 30% 25%, rgba(255,255,255,.6), rgba(255,255,255,.04) 45%, rgba(139,92,246,.22));
    box-shadow:0 6px 16px rgba(79,70,229,.28);
  }

  /* ═══════════════ 5. VEILLE ═══════════════ */
  .veille{
    --vc: var(--brand-500);
    --vc-glow: color-mix(in srgb, var(--vc) 55%, transparent);
    --vc-soft: color-mix(in srgb, var(--vc) 12%, transparent);
    position:fixed; inset:0; z-index:9000;
    display:grid; place-items:center;
    background:
      radial-gradient(circle at 50% 50%, var(--vc-soft) 0%, transparent 60%),
      radial-gradient(circle at 50% 50%, #050914 0%, #02040a 70%);
    opacity:0; visibility:hidden;
    transition:opacity .6s var(--vp-ease), visibility .6s var(--vp-ease);
    cursor:pointer; user-select:none;
    -webkit-tap-highlight-color:transparent;
    overflow:hidden;
  }
  .veille.on{ opacity:1; visibility:visible; }

  .veille::before{
    content:''; position:absolute; inset:-10%;
    background-image:
      linear-gradient(color-mix(in srgb, var(--vc) 18%, transparent) 1px, transparent 1px),
      linear-gradient(90deg, color-mix(in srgb, var(--vc) 18%, transparent) 1px, transparent 1px);
    background-size:56px 56px;
    mask-image:radial-gradient(ellipse at center, black 20%, transparent 70%);
    -webkit-mask-image:radial-gradient(ellipse at center, black 20%, transparent 70%);
    animation:veilleGrid 40s linear infinite;
    opacity:.55;
  }
  @keyframes veilleGrid{
    from{ transform:translate(0,0); }
    to  { transform:translate(56px,56px); }
  }
  .veille::after{
    content:''; position:absolute; inset:0;
    background:radial-gradient(circle at 50% 50%, var(--vc-glow) 0%, transparent 55%);
    animation:veilleBreath 4s ease-in-out infinite;
    pointer-events:none;
  }
  @keyframes veilleBreath{
    0%,100%{ opacity:.35; transform:scale(.96); }
    50%    { opacity:.65; transform:scale(1.04); }
  }

  .veille-scene{
    position:relative;
    width:min(520px, 86vw); aspect-ratio:1;
    display:grid; place-items:center; z-index:2;
  }
  .veille-scene > *{ grid-area:1 / 1; }

  .veille-info{
    position:absolute; left:50%; bottom:6%;
    transform:translateX(-50%);
    text-align:center; z-index:3;
    color:#e6ecff;
    animation:veilleFadeUp 1s .3s var(--vp-ease) both;
    pointer-events:none;
  }
  .veille-clock{
    font-size:clamp(2rem, 6vw, 3.2rem);
    font-weight:800; letter-spacing:-.03em;
    background:linear-gradient(135deg, #fff, var(--vc));
    -webkit-background-clip:text; background-clip:text;
    -webkit-text-fill-color:transparent;
    filter:drop-shadow(0 0 18px var(--vc-glow));
    font-variant-numeric:tabular-nums;
  }
  .veille-date{
    font-size:.8rem; font-weight:500;
    color:#9fb0d6; margin-top:4px;
    text-transform:capitalize; letter-spacing:.04em;
  }
  .veille-hint{
    margin-top:14px;
    font-size:.78rem; font-weight:600;
    color:#c8d4f0;
    display:inline-flex; align-items:center; gap:8px;
    padding:6px 14px; border-radius:999px;
    background:rgba(255,255,255,.06);
    border:1px solid rgba(255,255,255,.12);
    backdrop-filter:blur(6px);
    animation:veilleHintPulse 2.4s ease-in-out infinite;
  }
  .veille-hint i{ color:var(--vc); }
  @keyframes veilleHintPulse{
    0%,100%{ opacity:.65; transform:translateY(0); }
    50%    { opacity:1;   transform:translateY(-2px); }
  }
  @keyframes veilleFadeUp{
    from{ opacity:0; transform:translate(-50%, 12px); }
    to  { opacity:1; transform:translate(-50%, 0); }
  }

  .veille-progress{
    position:absolute; left:0; right:0; bottom:0; height:2px;
    background:rgba(255,255,255,.06); overflow:hidden;
  }
  .veille-progress::after{
    content:''; position:absolute; inset:0;
    background:linear-gradient(90deg, transparent, var(--vc), transparent);
    transform:translateX(-100%);
    animation:veilleProg 3s linear infinite;
  }
  @keyframes veilleProg{ to{ transform:translateX(100%); } }

  /* ── 25 scènes optiques (versions compactes) ── */
  .sc-halo{ width:60%; aspect-ratio:1; border-radius:50%;
    background:radial-gradient(circle, #fff 0%, var(--vc) 35%, transparent 70%);
    filter:blur(2px);
    animation:scHalo 3s ease-in-out infinite; }
  @keyframes scHalo{ 0%,100%{ transform:scale(.85); opacity:.55; } 50%{ transform:scale(1.15); opacity:1; } }

  .sc-rings{ position:relative; width:100%; aspect-ratio:1; }
  .sc-rings i{ position:absolute; inset:0; border-radius:50%;
    border:2px solid transparent;
    background:conic-gradient(from 0deg, transparent, var(--vc), transparent 90deg) border-box;
    -webkit-mask:linear-gradient(#000 0 0) padding-box, linear-gradient(#000 0 0);
    -webkit-mask-composite:xor; mask-composite:exclude;
    animation:scSpin 8s linear infinite; }
  .sc-rings i:nth-child(2){ inset:14%; animation-duration:11s; animation-direction:reverse; opacity:.7; }
  .sc-rings i:nth-child(3){ inset:28%; animation-duration:15s; opacity:.5; }
  @keyframes scSpin{ to{ transform:rotate(360deg); } }

  .sc-radar{ position:relative; width:100%; aspect-ratio:1; border-radius:50%;
    background:radial-gradient(circle, transparent 0%, color-mix(in srgb, var(--vc) 15%, transparent) 55%, transparent 75%);
    overflow:hidden; }
  .sc-radar::before{ content:''; position:absolute; inset:0; border-radius:50%;
    background:conic-gradient(from 0deg, transparent 0deg, var(--vc) 60deg, transparent 90deg);
    animation:scSpin 2.5s linear infinite; filter:blur(4px); }
  .sc-radar::after{ content:''; position:absolute; inset:0; border-radius:50%;
    border:1px solid color-mix(in srgb, var(--vc) 30%, transparent); }

  .sc-dots{ display:grid; grid-template-columns:repeat(7,1fr); gap:8%;
    width:82%; aspect-ratio:1; }
  .sc-dots i{ border-radius:50%; background:#fff;
    box-shadow:0 0 12px var(--vc);
    animation:scDotPulse 1.6s ease-in-out infinite; }
  @keyframes scDotPulse{ 0%,100%{ transform:scale(.4); opacity:.35; } 50%{ transform:scale(1); opacity:1; } }

  .sc-scan{ position:relative; width:80%; aspect-ratio:1; overflow:hidden;
    border:1.5px solid color-mix(in srgb, var(--vc) 40%, transparent);
    border-radius:12px; }
  .sc-scan::before{ content:''; position:absolute; left:0; right:0; height:2px;
    background:linear-gradient(90deg, transparent, var(--vc), transparent);
    box-shadow:0 0 14px var(--vc);
    animation:scScan 2s var(--vp-ease) infinite; }
  @keyframes scScan{ 0%{ top:0; opacity:0; } 15%{ opacity:1; } 85%{ opacity:1; } 100%{ top:100%; opacity:0; } }

  .sc-orbit{ position:relative; width:80%; aspect-ratio:1; }
  .sc-orbit i{ position:absolute; inset:0; animation:scSpin 10s linear infinite; }
  .sc-orbit i::before{ content:''; position:absolute; left:50%; top:0;
    width:14px; height:14px; margin-left:-7px; border-radius:50%;
    background:#fff; box-shadow:0 0 18px var(--vc), 0 0 40px var(--vc-glow); }
  .sc-orbit i:nth-child(2){ inset:14%; animation-duration:14s; animation-direction:reverse; }
  .sc-orbit i:nth-child(3){ inset:28%; animation-duration:18s; }
  .sc-orbit i:nth-child(2)::before{ background:var(--vc); }
  .sc-orbit i:nth-child(3)::before{ background:#fff; opacity:.7; }

  .sc-star{ position:relative; width:86%; aspect-ratio:1; overflow:hidden; border-radius:50%; }
  .sc-star i{ position:absolute; width:2px; height:2px; border-radius:50%;
    background:#fff; box-shadow:0 0 12px var(--vc);
    animation:scStar 2.4s linear infinite; }
  .sc-star i::after{ content:''; position:absolute; right:0; top:50%; transform:translateY(-50%);
    width:80px; height:2px;
    background:linear-gradient(90deg, transparent, var(--vc));
    filter:blur(1px); }
  .sc-star i:nth-child(1){ top:15%; left:10%; animation-delay:0s; }
  .sc-star i:nth-child(2){ top:35%; left:55%; animation-delay:1.2s; }
  .sc-star i:nth-child(3){ top:65%; left:25%; animation-delay:2s; }
  @keyframes scStar{ 0%{ transform:translate(-30px,0); opacity:0; } 20%{ opacity:1; } 100%{ transform:translate(400px,120px); opacity:0; } }

  .sc-waves{ position:relative; width:100%; aspect-ratio:1; display:grid; place-items:center; }
  .sc-waves i{ position:absolute; width:100%; aspect-ratio:1; border-radius:50%;
    border:2px solid var(--vc); opacity:0;
    animation:scWave 3s var(--vp-ease) infinite; }
  .sc-waves i:nth-child(2){ animation-delay:1s; }
  .sc-waves i:nth-child(3){ animation-delay:2s; }
  @keyframes scWave{ 0%{ transform:scale(.1); opacity:.9; } 100%{ transform:scale(1); opacity:0; } }

  .sc-spiral{ width:70%; aspect-ratio:1; border-radius:50%;
    background:conic-gradient(from 0deg, var(--vc), transparent, var(--vc), transparent, var(--vc));
    filter:blur(1px);
    animation:scSpin 6s linear infinite;
    -webkit-mask:radial-gradient(circle, #000 30%, transparent 70%);
            mask:radial-gradient(circle, #000 30%, transparent 70%); }

  .sc-rain{ position:relative; width:86%; aspect-ratio:1; overflow:hidden; border-radius:50%; }
  .sc-rain i{ position:absolute; top:-20px; width:2px; height:40px;
    background:linear-gradient(180deg, transparent, var(--vc));
    animation:scRain 2.6s linear infinite; }
  .sc-rain i:nth-child(1){ left:15%; animation-delay:0s; }
  .sc-rain i:nth-child(2){ left:35%; animation-delay:.4s; }
  .sc-rain i:nth-child(3){ left:55%; animation-delay:.8s; }
  .sc-rain i:nth-child(4){ left:75%; animation-delay:1.2s; }
  .sc-rain i:nth-child(5){ left:90%; animation-delay:1.6s; }
  @keyframes scRain{ to{ transform:translateY(600px); } }

  .sc-heart{ width:55%; aspect-ratio:1; border-radius:50%;
    background:radial-gradient(circle at 35% 30%, #fff, var(--vc) 60%);
    box-shadow:0 0 60px var(--vc-glow), 0 0 140px color-mix(in srgb,var(--vc) 40%,transparent);
    animation:scHeart 1.2s ease-in-out infinite; }
  @keyframes scHeart{ 0%,100%{ transform:scale(1); } 15%{ transform:scale(1.12); } 30%{ transform:scale(1); } 45%{ transform:scale(1.08); } 60%{ transform:scale(1); } }

  .sc-prism{ width:60%; aspect-ratio:1;
    background:conic-gradient(from 0deg, #fff, var(--vc), #fff, var(--vc), #fff, var(--vc), #fff);
    clip-path:polygon(50% 0, 100% 100%, 0 100%);
    filter:drop-shadow(0 0 30px var(--vc));
    animation:scPrism 6s linear infinite; }
  @keyframes scPrism{ from{ transform:rotate(0); } to{ transform:rotate(360deg); } }

  .sc-cube{ width:50%; aspect-ratio:1;
    border:2px solid var(--vc); border-radius:12px;
    box-shadow:0 0 40px var(--vc-glow), inset 0 0 40px color-mix(in srgb,var(--vc) 30%,transparent);
    animation:scCube 4s var(--vp-ease) infinite; }
  @keyframes scCube{ 0%,100%{ transform:rotate(0) scale(1); } 50%{ transform:rotate(180deg) scale(1.15); } }

  .sc-rays{ width:80%; aspect-ratio:1; position:relative; }
  .sc-rays i{ position:absolute; left:50%; top:50%; width:2px; height:50%;
    background:linear-gradient(180deg, var(--vc), transparent);
    transform-origin:0 0; filter:blur(.5px);
    animation:scRay 3s ease-in-out infinite; }
  .sc-rays i:nth-child(1){ transform:rotate(0deg) translateY(-50%); animation-delay:0s; }
  .sc-rays i:nth-child(2){ transform:rotate(45deg) translateY(-50%); animation-delay:.15s; }
  .sc-rays i:nth-child(3){ transform:rotate(90deg) translateY(-50%); animation-delay:.3s; }
  .sc-rays i:nth-child(4){ transform:rotate(135deg) translateY(-50%); animation-delay:.45s; }
  .sc-rays i:nth-child(5){ transform:rotate(180deg) translateY(-50%); animation-delay:.6s; }
  .sc-rays i:nth-child(6){ transform:rotate(225deg) translateY(-50%); animation-delay:.75s; }
  .sc-rays i:nth-child(7){ transform:rotate(270deg) translateY(-50%); animation-delay:.9s; }
  .sc-rays i:nth-child(8){ transform:rotate(315deg) translateY(-50%); animation-delay:1.05s; }
  @keyframes scRay{ 0%,100%{ opacity:.25; height:30%; } 50%{ opacity:1; height:55%; } }

  .sc-wire{ width:70%; aspect-ratio:1; border-radius:50%;
    background:
      repeating-radial-gradient(circle at 50% 50%, transparent 0, transparent 12px, color-mix(in srgb,var(--vc) 45%,transparent) 13px, transparent 14px),
      conic-gradient(from 0deg, transparent, var(--vc), transparent);
    animation:scSpin 8s linear infinite;
    -webkit-mask:radial-gradient(circle, #000 60%, transparent 71%);
            mask:radial-gradient(circle, #000 60%, transparent 71%); }

  .sc-pendule{ position:relative; width:80%; aspect-ratio:1; display:grid; place-items:center; }
  .sc-pendule i{ position:absolute; top:0; left:50%; width:2px; height:50%;
    background:linear-gradient(180deg, var(--vc), transparent);
    transform-origin:50% 0; animation:scPend 2s ease-in-out infinite; }
  .sc-pendule i::after{ content:''; position:absolute; bottom:-12px; left:50%; transform:translateX(-50%);
    width:20px; height:20px; border-radius:50%; background:#fff;
    box-shadow:0 0 20px var(--vc), 0 0 40px var(--vc-glow); }
  .sc-pendule i:nth-child(2){ animation-delay:.4s; opacity:.6; }
  .sc-pendule i:nth-child(3){ animation-delay:.8s; opacity:.35; }
  @keyframes scPend{ 0%,100%{ transform:rotate(-25deg); } 50%{ transform:rotate(25deg); } }

  .sc-galaxy{ width:80%; aspect-ratio:1; border-radius:50%;
    background:
      radial-gradient(circle, #fff 0%, transparent 12%),
      conic-gradient(from 0deg, transparent, var(--vc), transparent 120deg, var(--vc), transparent 260deg);
    filter:blur(1px);
    animation:scSpin 12s linear infinite;
    -webkit-mask:radial-gradient(circle, #000 55%, transparent 72%);
            mask:radial-gradient(circle, #000 55%, transparent 72%); }

  .sc-comet{ position:relative; width:86%; aspect-ratio:1; overflow:hidden; border-radius:50%; }
  .sc-comet i{ position:absolute; top:30%; left:-20px; width:8px; height:8px; border-radius:50%;
    background:#fff; box-shadow:0 0 20px var(--vc), 0 0 40px var(--vc-glow);
    animation:scComet 3s linear infinite; }
  .sc-comet i::after{ content:''; position:absolute; right:0; top:50%; transform:translateY(-50%);
    width:60px; height:4px;
    background:linear-gradient(90deg, transparent, var(--vc));
    filter:blur(2px); }
  .sc-comet i:nth-child(2){ top:55%; animation-delay:1.5s; }
  @keyframes scComet{ 0%{ transform:translate(-40px,0); opacity:0; } 20%{ opacity:1; } 100%{ transform:translate(600px,-40px); opacity:0; } }

  .sc-poly{ position:relative; width:70%; aspect-ratio:1; }
  .sc-poly i{ position:absolute; inset:0; border:2px solid var(--vc);
    clip-path:polygon(50% 0, 100% 100%, 0 100%);
    animation:scSpin 6s linear infinite; }
  .sc-poly i:nth-child(2){ inset:12%; animation-duration:9s; animation-direction:reverse; opacity:.7; }
  .sc-poly i:nth-child(3){ inset:24%; animation-duration:12s; opacity:.5; }

  .sc-field{ position:relative; width:86%; aspect-ratio:1; border-radius:50%; overflow:hidden; }
  .sc-field i{ position:absolute; width:3px; height:3px; border-radius:50%;
    background:#fff; box-shadow:0 0 8px var(--vc);
    animation:scTwinkle 2s ease-in-out infinite; }
  .sc-field i:nth-child(1){ top:20%; left:30%; animation-delay:0s; }
  .sc-field i:nth-child(2){ top:40%; left:70%; animation-delay:.3s; }
  .sc-field i:nth-child(3){ top:65%; left:25%; animation-delay:.6s; }
  .sc-field i:nth-child(4){ top:80%; left:55%; animation-delay:.9s; }
  .sc-field i:nth-child(5){ top:15%; left:80%; animation-delay:1.2s; }
  .sc-field i:nth-child(6){ top:55%; left:15%; animation-delay:1.5s; }
  .sc-field i:nth-child(7){ top:75%; left:85%; animation-delay:1.8s; }
  .sc-field i:nth-child(8){ top:30%; left:50%; animation-delay:.2s; }
  @keyframes scTwinkle{ 0%,100%{ transform:scale(.5); opacity:.2; } 50%{ transform:scale(1.4); opacity:1; } }

  .sc-hourglass{ width:60%; aspect-ratio:1;
    background:
      radial-gradient(circle at 50% 20%, var(--vc), transparent 30%),
      radial-gradient(circle at 50% 80%, var(--vc), transparent 30%);
    animation:scHour 4s ease-in-out infinite; }
  @keyframes scHour{ 0%,100%{ transform:rotate(0) scale(1); } 50%{ transform:rotate(180deg) scale(1.1); } }

  .sc-sin{ width:86%; aspect-ratio:1; position:relative; }
  .sc-sin i{ position:absolute; left:0; right:0; height:2px; top:50%;
    background:linear-gradient(90deg, transparent, var(--vc), transparent);
    transform-origin:center; filter:blur(1px);
    animation:scSin 2s ease-in-out infinite; }
  .sc-sin i:nth-child(2){ animation-delay:.3s; opacity:.7; }
  .sc-sin i:nth-child(3){ animation-delay:.6s; opacity:.5; }
  .sc-sin i:nth-child(4){ animation-delay:.9s; opacity:.35; }
  @keyframes scSin{ 0%,100%{ transform:translateY(-40px) rotate(-8deg); } 50%{ transform:translateY(40px) rotate(8deg); } }

  .sc-spectrum{ width:80%; aspect-ratio:1; border-radius:50%;
    background:conic-gradient(from 0deg, #ff5f6d, #ffc371, #4facfe, #8e2de2, #ff5f6d);
    filter:blur(2px);
    animation:scSpin 6s linear infinite;
    -webkit-mask:radial-gradient(circle, transparent 35%, #000 40%, #000 60%, transparent 65%);
            mask:radial-gradient(circle, transparent 35%, #000 40%, #000 60%, transparent 65%); }

  .sc-helix{ position:relative; width:80%; aspect-ratio:1; }
  .sc-helix i{ position:absolute; inset:0; animation:scSpin 4s linear infinite; }
  .sc-helix i::before{ content:''; position:absolute; left:50%; top:50%; width:10px; height:10px;
    margin:-5px; border-radius:50%; background:#fff; box-shadow:0 0 16px var(--vc);
    transform:rotate(0) translateY(-40%); }
  .sc-helix i:nth-child(2)::before{ transform:rotate(90deg) translateY(-40%); opacity:.8; }
  .sc-helix i:nth-child(3)::before{ transform:rotate(180deg) translateY(-40%); opacity:.6; }
  .sc-helix i:nth-child(4)::before{ transform:rotate(270deg) translateY(-40%); opacity:.4; }

  .sc-portal{ position:relative; width:80%; aspect-ratio:1; border-radius:50%;
    background:conic-gradient(from 0deg, transparent, var(--vc), transparent);
    animation:scSpin 3s linear infinite;
    -webkit-mask:radial-gradient(circle, transparent 55%, #000 58%, #000 78%, transparent 82%);
            mask:radial-gradient(circle, transparent 55%, #000 58%, #000 78%, transparent 82%); }

  /* ═══════════════ REDUCED MOTION GLOBAL ═══════════════ */
  @media (prefers-reduced-motion: reduce){
    *, *::before, *::after{
      animation-duration: .01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: .01ms !important;
    }
    .vc.done::after, .vf-progress::after, .veille-progress::after{ display:none; }
    .vc-box, .vf-node, .gs-pill, .gs-orb, .gs-glide, .gs-lens{ transition:none !important; }
  }

  /* ═══════════════ RESPONSIVE VEILLE ═══════════════ */
  @media (max-width: 480px){
    .veille-scene{ width:90vw; }
    .veille-info{ bottom:8%; }
  }
  `;

  if (!document.getElementById('vp-fx-style')) {
    const style = document.createElement('style');
    style.id = 'vp-fx-style';
    style.textContent = CSS;
    document.head.appendChild(style);
  }

  // ─────────────────────────────────────────────
  // 2. CODE À 6 CHIFFRES
  // ─────────────────────────────────────────────
  const CODE_FIELDS = {
    codeInput:         { btn: 'btnVerifierCode',         msg: 'codeMessage',         label: 'Code inventaire' },
    transferCodeInput: { btn: 'btnValidateTransferCode', msg: 'transferCodeMessage', label: 'Code transfert'  },
    depenseCodeInput:  { btn: 'btnValidateDepenseCode',  msg: 'depenseCodeMessage',  label: 'Code dépense'    }
  };

  function enhanceCodeInput(input) {
    const cfg = CODE_FIELDS[input.id];
    if (!cfg) return;
    if (input.closest('.vc')) return;

    const vc = document.createElement('div');
    vc.className = 'vc';
    vc.setAttribute('role', 'group');
    vc.setAttribute('aria-label', cfg.label + ' — 6 chiffres');

    const SPACING = 52;
    const boxPositions = Array.from({ length: 6 }, (_, i) => ({
      x: (i - 2.5) * SPACING, y: 0
    }));
    const RADIUS = 62;
    const orbitPositions = Array.from({ length: 6 }, (_, i) => {
      const a = (i * 60 - 90) * Math.PI / 180;
      return { x: Math.round(RADIUS * Math.cos(a)), y: Math.round(RADIUS * Math.sin(a)) };
    });

    vc.innerHTML = `
      <div class="vc-label" aria-hidden="true">${cfg.label}</div>
      <svg class="vc-wire" viewBox="-170 -170 340 340" aria-hidden="true">
        ${boxPositions.slice(0, -1).map((p, i) => {
          const n = boxPositions[i + 1];
          return `<line class="vc-line" x1="${p.x + 20}" y1="${p.y}" x2="${n.x - 20}" y2="${n.y}" />`;
        }).join('')}
      </svg>
      ${boxPositions.map((p, i) => `
        <div class="vc-box" data-index="${i}" aria-hidden="true"
             style="--x:${p.x}px; --y:${p.y}px; --rx:${orbitPositions[i].x}px; --ry:${orbitPositions[i].y}px"></div>
      `).join('')}
      <div class="vc-end" aria-hidden="true"><i class="fas fa-check"></i></div>
    `;

    input.before(vc);
    vc.append(input);

    input.setAttribute('aria-label', cfg.label + ' — 6 chiffres');
    input.setAttribute('inputmode', 'numeric');
    input.setAttribute('pattern', '\\d*');
    input.setAttribute('maxlength', '6');
    input.setAttribute('autocomplete', 'one-time-code');
    input.setAttribute('autocapitalize', 'off');
    input.setAttribute('spellcheck', 'false');

    const boxes = $$('.vc-box', vc);
    const msgEl = document.getElementById(cfg.msg);
    const btnEl = document.getElementById(cfg.btn);
    let waiting = false;

    const paint = (animate = false) => {
      const val = input.value;
      boxes.forEach((b, i) => {
        const had = b.textContent !== '';
        const has = i < val.length;
        b.textContent = val[i] || '';
        b.classList.toggle('full', has);
        b.classList.toggle('next', i === Math.min(val.length, 5));
        if (animate && has && !had) {
          b.classList.remove('pop');
          void b.offsetWidth;
          b.classList.add('pop');
        }
      });
    };

    on(input, 'input', () => {
      const digits = input.value.replace(/\D/g, '').slice(0, 6);
      if (digits !== input.value) input.value = digits;
      vc.classList.remove('ko');
      paint(true);
    });

    on(input, 'keydown', (e) => {
      if (e.key === 'Enter') { e.preventDefault(); btnEl?.click(); }
    });

    on(btnEl, 'click', () => {
      if (input.value.length !== 6) return;
      waiting = true;
      input.readOnly = true;
      vc.classList.remove('ko', 'done');
      vc.classList.add('run');
    });

    if (msgEl) {
      new MutationObserver(() => {
        const failed = msgEl.classList.contains('alert-error');
        const passed = msgEl.classList.contains('alert-success') &&
                       /vérifié|validé/i.test(msgEl.textContent);
        if (!waiting || !(failed || passed)) return;
        waiting = false;

        if (passed) {
          vc.classList.remove('run');
          vc.classList.add('ok');
          setTimeout(() => vc.classList.add('done'), 200);
          const flash = document.createElement('div');
          flash.className = 'vc-ok-overlay';
          document.body.appendChild(flash);
          setTimeout(() => flash.remove(), 1100);
        } else {
          vc.classList.remove('run', 'done', 'ok');
          vc.classList.add('ko');
          input.readOnly = false;
          input.value = '';
          paint();
          input.focus();
        }
      }).observe(msgEl, {
        attributes: true, attributeFilter: ['class'],
        childList: true, characterData: true, subtree: true
      });
    }

    paint();
    setTimeout(() => input.focus(), 100);
  }

  // ─────────────────────────────────────────────
  // 3. CONNEXION VÉRIFICATION
  // ─────────────────────────────────────────────
  function initLoginVerification() {
    const box  = $('.login-box');
    const form = $('#login-form');
    const btn  = $('#loginBtn');
    if (!box || !form || !btn) return;

    const corners = [
      [0,   0,   'user'],
      [130, 0,   'lock'],
      [130, 130, 'server'],
      [0,   130, 'shield-halved']
    ];

    box.insertAdjacentHTML('beforeend', `
      <div class="vf" role="status" aria-live="polite" aria-atomic="true">
        <div class="vf-stage" aria-hidden="true">
          <div class="vf-halo"></div>
          <svg class="vf-frame" viewBox="0 0 184 184">
            <rect class="vf-box" x="26" y="26" width="132" height="132" rx="18" pathLength="100"/>
          </svg>
          <div class="vf-scan"></div>
          ${corners.map(([x, y, icon], i) => `
            <div class="vf-node" style="--x:${x}px; --y:${y}px; --d:${(i * 0.15).toFixed(2)}s">
              <i class="fas fa-${icon}"></i>
            </div>
          `).join('')}
          <div class="vf-end"></div>
        </div>
        <div class="vf-text">
          <div class="vf-title"></div>
          <div class="vf-sub"></div>
        </div>
        <div class="vf-progress"></div>
      </div>
    `);

    const vf = $('.vf', box);
    const end = $('.vf-end', vf);
    const titleEl = $('.vf-title', vf);
    const subEl = $('.vf-sub', vf);

    let succeeded = false;
    let failTimer = null, mergeTimer = null;

    const say = (t, s) => { titleEl.textContent = t; subEl.textContent = s; };
    const resetTimers = () => { clearTimeout(failTimer); clearTimeout(mergeTimer); failTimer = mergeTimer = null; };

    on(form, 'submit', () => {
      if (!btn.classList.contains('loading')) return;
      resetTimers();
      succeeded = false;
      end.innerHTML = '<i class="fas fa-check"></i>';
      vf.className = 'vf on';
      say('Vérification en cours', 'Contrôle de vos identifiants…');
    });

    window.showWelcomeMessage = (username) => {
      succeeded = true;
      resetTimers();
      vf.className = 'vf on ok';
      say('Identité vérifiée', 'Bonjour ' + username);
      mergeTimer = setTimeout(() => {
        vf.classList.add('merge');
        const url = sessionStorage.getItem('userPhoto');
        if (url && url.trim() !== '') {
          const img = new Image();
          img.alt = '';
          img.onload = () => end.replaceChildren(img);
          img.onerror = () => end.replaceChildren(Object.assign(
            document.createElement('i'), { className: 'fas fa-check' }
          ));
          img.src = url;
        } else {
          end.replaceChildren(Object.assign(
            document.createElement('i'), { className: 'fas fa-check' }
          ));
        }
      }, 600);
    };

    new MutationObserver(() => {
      if (btn.classList.contains('loading') || succeeded) return;
      if (!vf.classList.contains('on') || vf.classList.contains('ko')) return;
      vf.classList.add('ko');
      end.replaceChildren(Object.assign(
        document.createElement('i'), { className: 'fas fa-times' }
      ));
      const errEl = document.getElementById('message');
      const msg = (errEl && errEl.textContent.trim()) || 'Identifiants incorrects.';
      say('Connexion refusée', msg);
      failTimer = setTimeout(() => {
        vf.classList.add('merge');
        failTimer = setTimeout(() => {
          vf.className = 'vf';
          resetTimers();
        }, 900);
      }, 650);
    }).observe(btn, { attributes: true, attributeFilter: ['class'] });
  }

  // ─────────────────────────────────────────────
  // 4. SIDEBAR VERRE + CURSEUR LUMINEUX
  // ─────────────────────────────────────────────
  function initGlassSidebar() {
    const app = $('#app');
    const side = $('#sidebar');
    const btnMenu = $('#btnMenu');
    const nav = side && $('.sidebar-nav', side);
    if (!app || !nav || !btnMenu) return;

    const make = (tag, cls) => Object.assign(document.createElement(tag), { className: cls });
    const pill = make('span', 'gs-pill');
    const orb = make('span', 'gs-orb');
    nav.append(pill, orb);

    const items = $$('.nav-item', nav);
    let current = $('.nav-item.active', nav) || items[0];
    let hovered = null, tip = null;

    const collapsed = () => app.classList.contains('sidebar-collapsed') && innerWidth > 768;

    function place() {
      const el = hovered || current;
      if (!el) return;
      const icon = $('.nav-icon', el);
      if (!icon) return;
      pill.style.width = el.offsetWidth + 'px';
      pill.style.height = el.offsetHeight + 'px';
      pill.style.transform = `translate(${el.offsetLeft}px,${el.offsetTop}px)`;
      orb.style.transform = `translate(${el.offsetLeft + icon.offsetLeft + icon.offsetWidth / 2 - 19}px,${el.offsetTop + el.offsetHeight / 2 - 19}px)`;
    }

    const hideTip = () => { tip?.remove(); tip = null; };
    function enter(el) {
      hovered = el;
      place();
      hideTip();
      if (!collapsed()) return;
      const r = el.getBoundingClientRect();
      tip = make('div', 'gs-tip');
      tip.textContent = $('.nav-label', el)?.textContent || '';
      tip.style.left = r.right + 18 + 'px';
      tip.style.top = r.top + r.height / 2 + 'px';
      document.body.appendChild(tip);
    }
    const leave = () => { hovered = null; hideTip(); place(); };

    items.forEach(el => {
      el.tabIndex = 0;
      el.setAttribute('role', 'button');
      on(el, 'mouseenter', () => enter(el));
      on(el, 'focus', () => enter(el));
      on(el, 'blur', leave);
      on(el, 'keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); el.click(); }
      });
      on(el, 'click', () => {
        current = el;
        items.forEach(i => i.classList.toggle('active', i === el));
        if (collapsed() && el.nextElementSibling?.classList.contains('nav-sub')) btnMenu.click();
        hideTip();
        place();
      });
    });
    on(nav, 'mouseleave', leave);
    on(nav, 'scroll', hideTip);

    const toggle = make('button', 'gs-toggle');
    toggle.type = 'button';
    toggle.setAttribute('aria-label', 'Replier ou déplier le menu');
    toggle.innerHTML = '<i class="fas fa-chevron-left"></i>';
    on(toggle, 'click', () => { hideTip(); btnMenu.click(); });
    side.appendChild(toggle);

    const adapt = () => {
      const w = innerWidth;
      const saved = localStorage.getItem('visiopro-sidebar-collapsed');
      app.classList.toggle('sidebar-collapsed', w > 768 && (saved === 'true' || (saved === null && w <= 1024)));
      place();
    };
    on(window, 'resize', adapt);
    const watcher = new ResizeObserver(place);
    items.forEach(i => watcher.observe(i));
    $$('.nav-sub', nav).forEach(s => watcher.observe(s));
    adapt();

    // Curseur lumineux sur le reste de la page
    const [glide, lens] = ['gs-glide', 'gs-lens'].map(c => {
      const el = make('span', c);
      document.body.appendChild(el);
      return el;
    });
    const CIBLES = '.quick-card,.table tbody tr,.page-btn:not(:disabled),.btn-header,.btn-menu,.search-trigger,.palette-item,.mobile-nav-item,.summary-item,.nav-sub a,.btn-small';
    const ICONES = '.quick-icon,.mobile-nav-icon,.palette-item-icon,.nav-sub a i';
    let cible = null;

    function poser(el, r) {
      const neuf = el.style.opacity !== '1';
      if (neuf) el.style.transition = 'none';
      el.style.width = r.width + 'px';
      el.style.height = r.height + 'px';
      el.style.transform = `translate(${r.left}px,${r.top}px)`;
      if (neuf) { void el.offsetWidth; el.style.transition = ''; }
      el.style.opacity = '1';
    }
    function cacher() { cible = null; glide.style.opacity = lens.style.opacity = '0'; }

    on(document, 'mouseover', e => {
      const el = e.target.closest(CIBLES);
      if (!el) return cacher();
      if (el === cible) return;
      cible = el;
      const cs = getComputedStyle(el);
      glide.style.borderRadius = parseFloat(cs.borderRadius) ? cs.borderRadius : '12px';
      poser(glide, el.getBoundingClientRect());
      const icone = el.querySelector(ICONES);
      if (!icone) { lens.style.opacity = '0'; return; }
      const r = icone.getBoundingClientRect();
      const t = Math.max(r.width, r.height) + 8;
      poser(lens, { width: t, height: t, left: r.left + r.width / 2 - t / 2, top: r.top + r.height / 2 - t / 2 });
    });
    on(document, 'scroll', cacher, true);
    on(document, 'click', cacher);
    on(document.documentElement, 'mouseleave', cacher);
    on(window, 'resize', cacher);
  }

  // ─────────────────────────────────────────────
  // 5. INACTIVITÉ (15 min)
  // ─────────────────────────────────────────────
  function initInactivity() {
    const LIMITE = 15 * 60 * 1000;
    const ALERTE = 60 * 1000;
    const CLE = 'visiopro-activite';
    const utilisateur = sessionStorage.getItem('utilisateur') || localStorage.getItem('utilisateur');
    if (!utilisateur) return;
    const session = sessionStorage.getItem('apiToken') || utilisateur;

    let dernier = Date.now();
    let banniere = null;
    let termine = false;

    const lire = () => {
      try {
        const d = JSON.parse(localStorage.getItem(CLE));
        if (d && d.session === session) return d.temps;
      } catch (e) {}
      return dernier;
    };
    const ecrire = () => {
      dernier = Date.now();
      localStorage.setItem(CLE, JSON.stringify({ session, temps: dernier }));
    };
    const deconnecter = () => {
      if (termine) return;
      termine = true;
      sessionStorage.clear();
      ['utilisateur', 'token', 'apiToken', 'selectedClient', CLE]
        .forEach(k => localStorage.removeItem(k));
      location.replace('code.html');
    };
    const cacherAlerte = () => {
      if (banniere) { banniere.remove(); banniere = null; }
    };
    const verifier = () => {
      if (termine) return;
      const reste = LIMITE - (Date.now() - lire());
      if (reste <= 0) return deconnecter();
      if (reste > ALERTE) return cacherAlerte();
      if (!banniere) {
        banniere = document.createElement('div');
        banniere.setAttribute('role', 'alert');
        banniere.style.cssText = 'position:fixed;top:16px;left:50%;transform:translateX(-50%);' +
          'z-index:20000;background:#b45309;color:#fff;padding:12px 20px;border-radius:12px;' +
          'font-weight:600;width:max-content;max-width:90vw;box-shadow:0 8px 24px rgba(0,0,0,.3)';
        document.body.appendChild(banniere);
      }
      banniere.textContent = 'Déconnexion dans ' + Math.ceil(reste / 1000) +
        ' s. Touchez l’écran ou une touche pour rester connecté.';
    };
    const activite = () => {
      if (termine) return;
      const ecoule = Date.now() - lire();
      if (ecoule >= LIMITE) return deconnecter();
      if (ecoule > 5000) { ecrire(); cacherAlerte(); }
    };

    if (Date.now() - lire() >= LIMITE) return deconnecter();
    ecrire();

    ['pointerdown', 'pointermove', 'keydown', 'scroll', 'wheel', 'touchstart']
      .forEach(ev => document.addEventListener(ev, activite, { capture: true, passive: true }));

    on(document, 'visibilitychange', () => { if (!document.hidden) verifier(); });
    on(document, 'click', e => {
      if (e.target.closest('#logout-btn')) localStorage.removeItem(CLE);
    }, true);
    on(window, 'storage', e => {
      if (e.key === CLE && e.newValue === null) deconnecter();
    });

    setInterval(verifier, 1000);
  }

  // ─────────────────────────────────────────────
  // 6. VEILLE OPTIQUE (25 scènes)
  // ─────────────────────────────────────────────
  function initVeille() {
    const IDLE_MS   = 30_000;
    const ROTATE_MS = 8_000;

    const veil = document.createElement('div');
    veil.className = 'veille';
    veil.setAttribute('role', 'dialog');
    veil.setAttribute('aria-label', 'Écran de veille — VisioPro');
    veil.setAttribute('aria-hidden', 'true');
    veil.innerHTML = `
      <div class="veille-scene" id="veilleScene" aria-hidden="true"></div>
      <div class="veille-info">
        <div class="veille-clock" id="veilleClock">--:--</div>
        <div class="veille-date" id="veilleDate"></div>
        <div class="veille-hint"><i class="fas fa-hand-pointer"></i> VisioPro</div>
      </div>
      <div class="veille-progress"></div>
    `;
    document.body.appendChild(veil);

    const sceneEl = veil.querySelector('#veilleScene');
    const clockEl = veil.querySelector('#veilleClock');
    const dateEl  = veil.querySelector('#veilleDate');

    const SCENES = [
      { html: '<div class="sc-halo"></div>' },
      { html: '<div class="sc-rings"><i></i><i></i><i></i></div>' },
      { html: '<div class="sc-radar"></div>' },
      { html: '<div class="sc-dots">' + '<i></i>'.repeat(49) + '</div>' },
      { html: '<div class="sc-scan"></div>' },
      { html: '<div class="sc-orbit"><i></i><i></i><i></i></div>' },
      { html: '<div class="sc-star"><i></i><i></i><i></i></div>' },
      { html: '<div class="sc-waves"><i></i><i></i><i></i></div>' },
      { html: '<div class="sc-spiral"></div>' },
      { html: '<div class="sc-rain"><i></i><i></i><i></i><i></i><i></i></div>' },
      { html: '<div class="sc-heart"></div>' },
      { html: '<div class="sc-prism"></div>' },
      { html: '<div class="sc-cube"></div>' },
      { html: '<div class="sc-rays">' + '<i></i>'.repeat(8) + '</div>' },
      { html: '<div class="sc-wire"></div>' },
      { html: '<div class="sc-pendule"><i></i><i></i><i></i></div>' },
      { html: '<div class="sc-galaxy"></div>' },
      { html: '<div class="sc-comet"><i></i><i></i></div>' },
      { html: '<div class="sc-poly"><i></i><i></i><i></i></div>' },
      { html: '<div class="sc-field">' + '<i></i>'.repeat(8) + '</div>' },
      { html: '<div class="sc-hourglass"></div>' },
      { html: '<div class="sc-sin"><i></i><i></i><i></i><i></i></div>' },
      { html: '<div class="sc-spectrum"></div>' },
      { html: '<div class="sc-helix"><i></i><i></i><i></i><i></i></div>' },
      { html: '<div class="sc-portal"></div>' }
    ];

    let idleTimer = null, clockTimer = null, rotateTimer = null;
    let isVeiled = false, lastScene = -1;

    const pickScene = () => {
      if (SCENES.length === 1) return 0;
      let idx;
      do { idx = Math.floor(Math.random() * SCENES.length); } while (idx === lastScene);
      lastScene = idx;
      return idx;
    };
    const applyScene = (idx) => {
      sceneEl.style.opacity = '0';
      setTimeout(() => {
        sceneEl.innerHTML = SCENES[idx].html;
        void sceneEl.offsetWidth;
        sceneEl.style.opacity = '1';
      }, 220);
    };
    const nextScene = () => applyScene(pickScene());
    const updateClock = () => {
      const now = new Date();
      clockEl.textContent = now.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
      dateEl.textContent = now.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });
    };
    const showVeil = () => {
      const vf = $('.vf.on');
      if (vf && !vf.classList.contains('ko')) { scheduleIdle(); return; }
      if (isVeiled) return;
      isVeiled = true;
      updateClock();
      clockTimer = setInterval(updateClock, 1000);
      rotateTimer = setInterval(nextScene, ROTATE_MS);
      sceneEl.innerHTML = SCENES[pickScene()].html;
      sceneEl.style.opacity = '1';
      veil.classList.add('on');
      veil.setAttribute('aria-hidden', 'false');
    };
    const hideVeil = () => {
      if (!isVeiled) return;
      isVeiled = false;
      clearInterval(clockTimer);
      clearInterval(rotateTimer);
      clockTimer = rotateTimer = null;
      veil.classList.remove('on');
      veil.setAttribute('aria-hidden', 'true');
    };
    const scheduleIdle = () => {
      clearTimeout(idleTimer);
      idleTimer = setTimeout(showVeil, IDLE_MS);
    };
    const onActivity = () => {
      if (isVeiled) hideVeil();
      scheduleIdle();
    };

    ['mousemove', 'mousedown', 'keydown', 'touchstart', 'scroll', 'wheel', 'focus']
      .forEach(ev => on(window, ev, onActivity, { passive: true }));
    on(veil, 'click', hideVeil);
    scheduleIdle();
  }

  // ─────────────────────────────────────────────
  // 7. INITIALISATION & OBSERVATEURS
  // ─────────────────────────────────────────────
  function tryEnhanceAllCodes() {
    Object.keys(CODE_FIELDS).forEach(id => {
      const input = document.getElementById(id);
      if (input && !input.closest('.vc')) enhanceCodeInput(input);
    });
  }

  function boot() {
    // Code à 6 chiffres — observation du conteneur modal
    const root = document.getElementById('modal-container');
    if (root) {
      new MutationObserver(tryEnhanceAllCodes).observe(root, { childList: true, subtree: true });
      tryEnhanceAllCodes();
    }

    initLoginVerification();
    initGlassSidebar();
    initInactivity();
    initVeille();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }

  window.addEventListener('beforeunload', () => {
    $$('.vc-ok-overlay').forEach(el => el.remove());
  });
})();