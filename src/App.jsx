import { useState, useEffect } from "react";

// ─── STYLE INJECTION ────────────────────────────────────────────────────────
const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Mono:wght@300;400;500&family=Outfit:wght@300;400;500;600;700&display=swap');
    
    :root {
      --ink: #0a0f1e;
      --ink-soft: #141929;
      --ink-mid: #1e2840;
      --border: rgba(255,255,255,0.07);
      --border-bright: rgba(255,255,255,0.15);
      --gold: #c9a84c;
      --gold-light: #e8c97a;
      --gold-dim: rgba(201,168,76,0.15);
      --emerald: #2dd4a0;
      --emerald-dim: rgba(45,212,160,0.12);
      --crimson: #f05a5a;
      --crimson-dim: rgba(240,90,90,0.12);
      --amber: #f4a435;
      --amber-dim: rgba(244,164,53,0.12);
      --sky: #5b9cf6;
      --sky-dim: rgba(91,156,246,0.12);
      --text: #e8ecf4;
      --text-muted: #7a8499;
      --text-dim: #4a526a;
    }

    * { box-sizing: border-box; margin: 0; padding: 0; }

    html {
      scroll-behavior: smooth;
      -webkit-text-size-adjust: 100%;
    }

    body, #root {
      background: var(--ink);
      color: var(--text);
      font-family: 'Outfit', sans-serif;
      min-height: 100vh;
    }

    .app-shell {
      display: flex;
      min-height: 100vh;
      min-height: 100dvh;
      background: var(--ink);
      position: relative;
      overflow-x: hidden;
    }

    .bg-grid {
      position: fixed; inset: 0; pointer-events: none; z-index: 0;
      background-image: 
        linear-gradient(rgba(201,168,76,0.03) 1px, transparent 1px),
        linear-gradient(90deg, rgba(201,168,76,0.03) 1px, transparent 1px);
      background-size: 40px 40px;
    }

    .bg-glow {
      position: fixed; pointer-events: none; z-index: 0;
      border-radius: 50%; filter: blur(120px); opacity: 0.12;
    }

    /* SIDEBAR */
    .sidebar {
      width: 240px; min-height: 100vh;
      background: linear-gradient(180deg, var(--ink-soft) 0%, var(--ink) 100%);
      border-right: 1px solid var(--border);
      display: flex; flex-direction: column;
      position: fixed; left: 0; top: 0; bottom: 0;
      z-index: 100;
    }

    .sidebar-logo {
      padding: 24px 20px;
      border-bottom: 1px solid var(--border);
    }

    .logo-mark {
      font-family: 'DM Serif Display', serif;
      font-size: 20px;
      color: var(--gold);
      letter-spacing: 0.05em;
    }

    .logo-sub {
      font-size: 10px; letter-spacing: 0.2em; text-transform: uppercase;
      color: var(--text-dim); margin-top: 2px; font-weight: 500;
    }

    .nav-section { padding: 16px 12px 8px; }

    .nav-label {
      font-size: 9px; letter-spacing: 0.25em; text-transform: uppercase;
      color: var(--text-dim); padding: 0 8px; margin-bottom: 4px;
    }

    .nav-item {
      display: flex; align-items: center; gap: 10px;
      padding: 9px 12px; border-radius: 8px; cursor: pointer;
      font-size: 13px; font-weight: 500; color: var(--text-muted);
      transition: all 0.2s; border: 1px solid transparent;
      margin-bottom: 2px;
    }

    .nav-item:hover { background: var(--ink-mid); color: var(--text); }

    .nav-item.active {
      background: var(--gold-dim); color: var(--gold);
      border-color: rgba(201,168,76,0.2);
    }

    .nav-icon { font-size: 15px; width: 20px; text-align: center; }

    .sidebar-footer {
      margin-top: auto; padding: 16px;
      border-top: 1px solid var(--border);
    }

    .hotel-selector {
      background: var(--ink-mid); border: 1px solid var(--border);
      border-radius: 10px; padding: 10px 12px;
      cursor: pointer; transition: border-color 0.2s;
    }

    .hotel-selector:hover { border-color: var(--border-bright); }

    .hotel-name { font-size: 12px; font-weight: 600; color: var(--text); }

    .hotel-meta { font-size: 10px; color: var(--text-muted); margin-top: 1px; }

    /* MAIN */
    .main {
      margin-left: 240px;
      padding: 32px;
      flex: 1;
      position: relative; z-index: 1;
      min-height: 100vh;
      min-height: 100dvh;
      overflow-x: hidden;
    }

    .page-header {
      display: flex; align-items: flex-start; justify-content: space-between;
      margin-bottom: 28px;
    }

    .page-title {
      font-family: 'DM Serif Display', serif;
      font-size: 28px; color: var(--text);
      line-height: 1.2;
    }

    .page-subtitle { font-size: 13px; color: var(--text-muted); margin-top: 4px; }

    .badge {
      display: inline-flex; align-items: center; gap: 5px;
      padding: 4px 10px; border-radius: 20px; font-size: 11px;
      font-weight: 600; font-family: 'DM Mono', monospace;
    }

    .badge-gold { background: var(--gold-dim); color: var(--gold); border: 1px solid rgba(201,168,76,0.25); }
    .badge-emerald { background: var(--emerald-dim); color: var(--emerald); border: 1px solid rgba(45,212,160,0.25); }
    .badge-crimson { background: var(--crimson-dim); color: var(--crimson); border: 1px solid rgba(240,90,90,0.25); }
    .badge-amber { background: var(--amber-dim); color: var(--amber); border: 1px solid rgba(244,164,53,0.25); }
    .badge-sky { background: var(--sky-dim); color: var(--sky); border: 1px solid rgba(91,156,246,0.25); }

    /* CARDS */
    .card {
      background: var(--ink-soft);
      border: 1px solid var(--border);
      border-radius: 14px;
      padding: 20px;
      transition: border-color 0.2s;
    }

    .card:hover { border-color: var(--border-bright); }

    .card-title {
      font-size: 11px; letter-spacing: 0.15em; text-transform: uppercase;
      color: var(--text-dim); font-weight: 600; margin-bottom: 12px;
    }

    /* GRID */
    .grid-4 { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; }
    .grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
    .grid-2 { display: grid; grid-template-columns: repeat(2, 1fr); gap: 16px; }
    .col-span-2 { grid-column: span 2; }
    .col-span-3 { grid-column: span 3; }

    /* KPI CARD */
    .kpi-value {
      font-family: 'DM Serif Display', serif;
      font-size: 36px; line-height: 1;
      margin: 8px 0 4px;
    }

    .kpi-unit { font-size: 13px; color: var(--text-muted); }

    .kpi-delta {
      font-size: 11px; font-weight: 600;
      font-family: 'DM Mono', monospace;
      margin-top: 6px;
    }

    /* SCORE RING */
    .score-ring-wrap { display: flex; align-items: center; gap: 24px; }

    .ring-container { position: relative; width: 120px; height: 120px; flex-shrink: 0; }

    .ring-label {
      position: absolute; inset: 0;
      display: flex; flex-direction: column;
      align-items: center; justify-content: center;
    }

    .ring-rating {
      font-family: 'DM Serif Display', serif;
      font-size: 28px; color: var(--gold);
    }

    .ring-score { font-size: 11px; color: var(--text-muted); }

    /* AUDIT TABLE */
    .audit-table { width: 100%; border-collapse: collapse; }

    .audit-table th {
      text-align: left; font-size: 10px; letter-spacing: 0.15em;
      text-transform: uppercase; color: var(--text-dim);
      padding: 8px 12px; border-bottom: 1px solid var(--border);
    }

    .audit-table td {
      padding: 12px; font-size: 13px;
      border-bottom: 1px solid var(--border);
      vertical-align: middle;
    }

    .audit-table tr:last-child td { border-bottom: none; }

    .audit-table tr:hover td { background: rgba(255,255,255,0.02); }

    /* PROGRESS BAR */
    .progress-track {
      height: 6px; background: var(--ink-mid);
      border-radius: 3px; overflow: hidden;
    }

    .progress-fill {
      height: 100%; border-radius: 3px;
      transition: width 0.8s cubic-bezier(0.34, 1.56, 0.64, 1);
    }

    /* SCORE INPUT */
    .score-slider {
      width: 100%; accent-color: var(--gold);
      cursor: pointer;
      height: 6px;
      touch-action: pan-x;
    }
    @media (max-width: 768px) {
      .score-slider { height: 20px; }
    }

    /* TABS */
    .tabs { display: flex; gap: 4px; margin-bottom: 20px; }

    .tab {
      padding: 7px 16px; border-radius: 8px; cursor: pointer;
      font-size: 12px; font-weight: 600; color: var(--text-muted);
      background: transparent; border: 1px solid transparent;
      transition: all 0.2s;
    }

    .tab:hover { background: var(--ink-mid); color: var(--text); }

    .tab.active {
      background: var(--ink-mid); color: var(--text);
      border-color: var(--border-bright);
    }

    /* HEATMAP */
    .heatmap-cell {
      border-radius: 6px; padding: 8px;
      display: flex; flex-direction: column;
      align-items: center; justify-content: center;
      min-height: 60px; font-size: 11px; font-weight: 600;
      cursor: pointer; transition: transform 0.15s, opacity 0.15s;
    }

    .heatmap-cell:hover { transform: scale(1.05); opacity: 0.9; }

    /* FINANCIAL */
    .scenario-card {
      background: var(--ink-mid); border: 1px solid var(--border);
      border-radius: 12px; padding: 16px;
    }

    .slider-row {
      display: flex; align-items: center; gap: 12px;
      margin-bottom: 12px;
    }

    .slider-label { font-size: 12px; color: var(--text-muted); width: 160px; flex-shrink: 0; }

    .slider-val {
      font-family: 'DM Mono', monospace; font-size: 12px;
      color: var(--gold); width: 60px; text-align: right; flex-shrink: 0;
    }

    /* BUTTONS */
    .btn {
      padding: 9px 18px; border-radius: 8px; cursor: pointer;
      font-size: 13px; font-weight: 600; border: none;
      transition: all 0.2s; font-family: 'Outfit', sans-serif;
    }

    .btn-primary {
      background: var(--gold); color: var(--ink);
    }

    .btn-primary:hover { background: var(--gold-light); transform: translateY(-1px); }

    .btn-ghost {
      background: var(--ink-mid); color: var(--text);
      border: 1px solid var(--border);
    }

    .btn-ghost:hover { border-color: var(--border-bright); }

    .mono { font-family: 'DM Mono', monospace; }

    /* ANIMATE */
    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(16px); }
      to { opacity: 1; transform: translateY(0); }
    }

    .fade-up { animation: fadeUp 0.5s ease forwards; }

    @keyframes pulse-dot {
      0%, 100% { opacity: 1; } 50% { opacity: 0.4; }
    }

    .pulse { animation: pulse-dot 2s infinite; }

    /* TOOLTIP */
    .tooltip-wrap { position: relative; display: inline-flex; }
    .tooltip {
      position: absolute; bottom: calc(100% + 6px); left: 50%;
      transform: translateX(-50%); background: var(--ink-mid);
      border: 1px solid var(--border); border-radius: 6px;
      padding: 5px 8px; font-size: 11px; white-space: nowrap;
      pointer-events: none; opacity: 0; transition: opacity 0.15s;
      z-index: 1000;
    }
    .tooltip-wrap:hover .tooltip { opacity: 1; }

    /* GRI DISCLOSURES */
    .disclosure-row {
      background: var(--ink-mid); border-radius: 10px;
      padding: 14px; margin-bottom: 8px;
      border: 1px solid var(--border); cursor: pointer;
      transition: border-color 0.2s;
    }

    .disclosure-row:hover { border-color: var(--border-bright); }

    .disclosure-row.expanded { border-color: rgba(201,168,76,0.3); }

    .disclosure-header { display: flex; align-items: center; gap: 12px; }

    .gri-code {
      font-family: 'DM Mono', monospace; font-size: 11px;
      color: var(--gold); background: var(--gold-dim);
      padding: 3px 8px; border-radius: 4px;
    }

    .disclosure-title { font-size: 13px; font-weight: 600; flex: 1; }

    .disclosure-detail {
      margin-top: 12px; padding-top: 12px;
      border-top: 1px solid var(--border);
    }

    .detail-grid {
      display: grid; grid-template-columns: repeat(2, 1fr);
      gap: 10px; margin-top: 10px;
    }

    .detail-item {
      background: var(--ink-soft); border-radius: 8px;
      padding: 10px 12px;
    }

    .detail-label { font-size: 10px; text-transform: uppercase; letter-spacing: 0.1em; color: var(--text-dim); }
    .detail-val { font-size: 12px; color: var(--text); margin-top: 3px; }

    /* ROADMAP */
    .roadmap-year {
      border-left: 2px solid var(--border);
      padding-left: 20px; margin-left: 10px;
      margin-bottom: 24px; position: relative;
    }

    .roadmap-dot {
      width: 10px; height: 10px; border-radius: 50%;
      background: var(--gold); position: absolute;
      left: -6px; top: 4px;
    }

    .roadmap-year-label {
      font-family: 'DM Serif Display', serif;
      font-size: 18px; color: var(--gold); margin-bottom: 10px;
    }

    .roadmap-item {
      background: var(--ink-mid); border-radius: 8px;
      padding: 10px 12px; margin-bottom: 6px;
      font-size: 12px; display: flex; align-items: center; gap: 10px;
    }

    .scrollable { overflow-y: auto; max-height: 480px; padding-right: 4px; }
    .scrollable::-webkit-scrollbar { width: 4px; }
    .scrollable::-webkit-scrollbar-track { background: transparent; }
    .scrollable::-webkit-scrollbar-thumb { background: var(--border-bright); border-radius: 2px; }

    .section-gap { margin-bottom: 24px; }

    .text-emerald { color: var(--emerald); }
    .text-crimson { color: var(--crimson); }
    .text-amber { color: var(--amber); }
    .text-gold { color: var(--gold); }
    .text-sky { color: var(--sky); }
    .text-muted { color: var(--text-muted); }

    /* FILE UPLOAD */
    .upload-zone {
      border: 1.5px dashed rgba(201,168,76,0.3); border-radius: 8px;
      padding: 14px 12px; text-align: center; cursor: pointer;
      transition: border-color 0.2s, background 0.2s;
      background: rgba(201,168,76,0.03); margin-top: 10px;
    }
    .upload-zone:hover, .upload-zone.drag-over { border-color: var(--gold); background: rgba(201,168,76,0.07); }
    .file-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(90px, 1fr)); gap: 8px; margin-top: 10px; }
    .file-thumb {
      background: var(--ink-soft); border: 1px solid var(--border);
      border-radius: 7px; padding: 8px 6px;
      display: flex; flex-direction: column; align-items: center; gap: 5px;
      position: relative; cursor: pointer; transition: border-color 0.15s;
    }
    .file-thumb:hover { border-color: var(--border-bright); }
    .file-thumb-img { width: 60px; height: 50px; object-fit: cover; border-radius: 4px; }
    .file-thumb-icon { font-size: 28px; line-height: 1; }
    .file-thumb-name { font-size: 9px; color: var(--text-muted); text-align: center; word-break: break-all; max-width: 80px; overflow: hidden; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; }
    .file-thumb-del { position: absolute; top: -5px; right: -5px; width: 16px; height: 16px; border-radius: 50%; background: var(--crimson); color: #fff; font-size: 10px; display: flex; align-items: center; justify-content: center; cursor: pointer; opacity: 0; transition: opacity 0.15s; border: none; padding: 0; }
    .file-thumb:hover .file-thumb-del { opacity: 1; }
    .preview-backdrop { position: fixed; inset: 0; background: rgba(0,0,0,0.85); z-index: 9999; display: flex; align-items: center; justify-content: center; padding: 12px; }
    .preview-modal { background: var(--ink-soft); border: 1px solid var(--border-bright); border-radius: 12px; max-width: 820px; width: 100%; max-height: 90dvh; overflow: auto; padding: 16px; position: relative; }
    .preview-modal img { max-width: 100%; border-radius: 6px; }
    .preview-close { position: absolute; top: 12px; right: 12px; background: var(--ink-mid); border: 1px solid var(--border); color: var(--text); border-radius: 6px; padding: 4px 10px; cursor: pointer; font-size: 13px; }
    .sub-slider-row { display: flex; align-items: center; gap: 10px; margin-top: 10px; padding: 8px 10px; background: rgba(255,255,255,0.03); border-radius: 6px; }
    .sub-quick-btn { font-size: 10px; padding: 2px 8px; border-radius: 4px; background: transparent; border: 1px solid var(--border-bright); color: var(--text-muted); cursor: pointer; transition: all 0.15s; }
    .sub-quick-btn:hover { border-color: var(--gold); color: var(--gold); }
    .notes-area { width: 100%; background: var(--ink-soft); border: 1px solid var(--border); border-radius: 6px; padding: 8px 10px; color: var(--text); font-family: Outfit, sans-serif; font-size: 11px; line-height: 1.6; resize: vertical; min-height: 56px; margin-top: 8px; transition: border-color 0.15s; outline: none; }
    .notes-area:focus { border-color: rgba(201,168,76,0.4); }
    .notes-area::placeholder { color: var(--text-dim); }

    /* ── MOBILE NAV BAR ─────────────────────────────────── */
    .mobile-topbar {
      display: none;
      position: fixed; top: 0; left: 0; right: 0; z-index: 200;
      height: 56px;
      background: var(--ink-soft);
      border-bottom: 1px solid var(--border);
      align-items: center;
      padding: 0 16px;
      gap: 12px;
    }

    .hamburger {
      background: none; border: none; cursor: pointer;
      color: var(--text); font-size: 20px;
      padding: 6px; border-radius: 6px;
      display: flex; align-items: center; justify-content: center;
      flex-shrink: 0;
    }

    .topbar-logo {
      font-family: 'DM Serif Display', serif;
      font-size: 17px; color: var(--gold); flex: 1;
    }

    .topbar-rating {
      font-family: 'DM Mono', monospace;
      font-size: 13px; font-weight: 700;
    }

    .sidebar-overlay {
      display: none;
      position: fixed; inset: 0; z-index: 150;
      background: rgba(0,0,0,0.6);
    }

    .bottom-nav {
      display: none;
      position: fixed; bottom: 0; left: 0; right: 0; z-index: 200;
      background: var(--ink-soft);
      border-top: 1px solid var(--border);
      padding: 6px 4px env(safe-area-inset-bottom);
      gap: 2px;
      justify-content: space-around;
      align-items: center;
    }

    .bottom-nav-item {
      display: flex; flex-direction: column;
      align-items: center; gap: 2px;
      padding: 6px 8px; border-radius: 8px;
      cursor: pointer; color: var(--text-dim);
      font-size: 9px; font-weight: 600;
      letter-spacing: 0.05em;
      transition: color 0.2s;
      flex: 1; text-align: center;
      min-width: 0;
    }

    .bottom-nav-item .bn-icon { font-size: 18px; }
    .bottom-nav-item.active { color: var(--gold); }
    .bottom-nav-item.active .bn-icon { transform: scale(1.1); }

    /* ── RESPONSIVE BREAKPOINTS ─────────────────────────── */
    /* ── HEATMAP RESPONSIVE GRID ─── */
    .heatmap-grid {
      display: grid;
      grid-template-columns: repeat(5, 1fr);
      gap: 8px;
    }

    /* ── AUDIT LIST (no fixed height on desktop) ─── */
    .audit-list {
      overflow-y: visible;
    }

    /* ── TOUCH TARGETS ─── */
    @media (hover: none) {
      .file-thumb-del { opacity: 1 !important; width: 22px !important; height: 22px !important; font-size: 12px !important; }
      .nav-item { padding: 12px 14px; }
      .tab { padding: 10px 16px; }
      .btn { padding: 12px 20px; }
      .sub-quick-btn { padding: 6px 10px; font-size: 11px; }
      .upload-zone { padding: 20px 12px; }
    }

    @media (max-width: 900px) {
      .heatmap-grid { grid-template-columns: repeat(4, 1fr); }
    }

    @media (max-width: 900px) {
      .grid-4 { grid-template-columns: repeat(2, 1fr); }
    }

    @media (max-width: 768px) {
      /* Show mobile chrome */
      .mobile-topbar { display: flex; }
      .bottom-nav { display: flex; }
      .sidebar-overlay.open { display: block; }

      /* Sidebar becomes off-canvas drawer */
      .sidebar {
        transform: translateX(-100%);
        transition: transform 0.28s cubic-bezier(0.4,0,0.2,1);
        z-index: 160;
        width: 260px;
      }
      .sidebar.open {
        transform: translateX(0);
        box-shadow: 4px 0 32px rgba(0,0,0,0.5);
      }

      /* Main: no left margin, add top/bottom padding for bars */
      .main {
        margin-left: 0 !important;
        padding: 16px 12px;
        padding-top: calc(56px + 16px);
        padding-bottom: calc(68px + 16px);
      }

      /* Grids collapse */
      .grid-4 { grid-template-columns: 1fr 1fr; gap: 10px; }
      .grid-3 { grid-template-columns: 1fr; gap: 10px; }
      .grid-2 { grid-template-columns: 1fr; gap: 10px; }
      .col-span-2 { grid-column: span 1; }
      .col-span-3 { grid-column: span 1; }

      /* Page header stacks */
      .page-header {
        flex-direction: column; gap: 10px; margin-bottom: 16px;
      }

      /* KPI card value */
      .kpi-value { font-size: 26px; }

      /* Score ring smaller */
      .score-ring-wrap { flex-direction: column; align-items: flex-start; gap: 12px; }
      .ring-container { width: 90px; height: 90px; }
      .ring-rating { font-size: 22px; }

      /* Tabs scroll horizontally */
      .tabs {
        overflow-x: auto; -webkit-overflow-scrolling: touch;
        scrollbar-width: none; flex-wrap: nowrap;
        padding-bottom: 4px; margin-bottom: 12px;
      }
      .tabs::-webkit-scrollbar { display: none; }
      .tab { white-space: nowrap; flex-shrink: 0; }

      /* Slider rows stack */
      .slider-row { flex-wrap: wrap; }
      .slider-label { width: 100%; }
      .slider-val { order: 2; }

      /* Audit table responsive */
      .audit-table, .audit-table thead, .audit-table tbody,
      .audit-table th, .audit-table td, .audit-table tr {
        display: block;
      }
      .audit-table thead { display: none; }
      .audit-table tr {
        border: 1px solid var(--border);
        border-radius: 8px; margin-bottom: 8px;
        padding: 8px;
        background: var(--ink-mid);
      }
      .audit-table td {
        border: none; padding: 4px 8px;
        font-size: 12px;
      }
      .audit-table td:before {
        content: attr(data-label);
        display: block;
        font-size: 9px; color: var(--text-dim);
        text-transform: uppercase; letter-spacing: 0.1em;
        margin-bottom: 2px;
      }

      /* Detail grid always 1 col on mobile */
      .detail-grid { grid-template-columns: 1fr; }

      /* Disclosure header wraps */
      .disclosure-header { flex-wrap: wrap; gap: 8px; }

      /* Quick buttons smaller */
      .sub-quick-btn { font-size: 9px; padding: 3px 6px; }

      /* Sub slider row stacks */
      .sub-slider-row { flex-wrap: wrap; gap: 6px; }

      /* Page title smaller */
      .page-title { font-size: 20px; }

      /* Heatmap responsive */
      .heatmap-grid { grid-template-columns: repeat(3, 1fr); gap: 6px; }
      .heatmap-cell { min-height: 48px; padding: 6px 4px; font-size: 10px; }

      /* Scrollable max-height smaller */
      .scrollable { max-height: 360px; }

      /* Card padding smaller */
      .card { padding: 14px 12px; }

      /* Roadmap grid */
      .roadmap-year { padding-left: 14px; }
    }

    @media (max-width: 480px) {
      .grid-4 { grid-template-columns: 1fr 1fr; gap: 8px; }
      .main { padding: 12px 10px; padding-top: calc(56px + 12px); padding-bottom: calc(68px + 12px); }
      .kpi-value { font-size: 22px; }
      .page-title { font-size: 18px; }
      .card { padding: 12px 10px; }
      .gri-code { font-size: 10px; }
      .disclosure-title { font-size: 12px; }
      .tab { font-size: 11px; padding: 6px 12px; }
      .bottom-nav-item { font-size: 8px; padding: 5px 4px; }
      .heatmap-grid { grid-template-columns: repeat(2, 1fr); gap: 6px; }
      /* audit list no fixed height */
      .audit-list { max-height: none; }
      /* KPI cards 2 col on small mobile */
      .kpi-2col-mobile { grid-template-columns: 1fr 1fr !important; }
      .ring-container { width: 80px; height: 80px; }
      .ring-rating { font-size: 20px; }
    }
  `}</style>
);

// ─── DATA ────────────────────────────────────────────────────────────────────
const GRI_DISCLOSURES = [

  {
    code: "2-9", area: "U", topic: "Gobernanza", risk: "High", weight: 0.15,
    title: "Estructura y composición del órgano de gobierno",
    question: "¿Ha descrito el hotel la estructura, composición y mandato del órgano de gobierno supremo responsable de supervisar la gestión de impactos en sostenibilidad, incluyendo independencia, diversidad y conocimientos ESG?",
    metric: "% consejeros independientes · % mujeres en órgano de gobierno · nº miembros con competencias ESG",
    evidence: "Estatutos sociales, composición del Consejo/Junta, CVs de consejeros, política de diversidad, informe anual de gobierno corporativo",
    hotelKPI: "Board ESG Competency Index · Gender Diversity at Board (%)",
    benchmark: "≥33% independientes · ≥40% mujeres · ≥1 miembro con competencias ESG acreditadas",
    compliance: 52,
    details: [
      {
        id: "2-9-a", label: "Estructura del órgano de gobierno supremo",
        description: "¿Ha identificado y descrito el hotel el órgano de gobierno supremo responsable de supervisar la estrategia, los riesgos y los impactos de sostenibilidad, especificando su naturaleza, composición y mandato formal en materia de sostenibilidad?",
        guidance: "El GRI 2-9 exige que la organización identifique claramente qué órgano es el supremo responsable de la gobernanza de sostenibilidad. Para grupos hoteleros cotizados suele ser el Consejo de Administración con un Comité de Sostenibilidad delegado. Para hoteles independientes puede ser la Junta de Socios o la Dirección General. El mandato debe estar formalizado en el Reglamento del Consejo o en los estatutos, estableciendo qué decisiones ESG requieren aprobación del órgano supremo: aprobación de la política de sostenibilidad, validación de objetivos climáticos SBTi, supervisión de la Debida Diligencia en DDHH. La CSRD establece que el órgano de administración es responsable de garantizar la exactitud del informe de sostenibilidad, con la misma responsabilidad legal que para los estados financieros. El GRI 2-13 complementa este requerimiento describiendo la delegación de responsabilidad en el Director de Sostenibilidad (CSO).",
        weight: 0.25, compliance: 58,
        evidenceItems: ["Organigrama de gobernanza con identificación del órgano supremo", "Reglamento del Consejo/Junta con sección de sostenibilidad", "Acta de aprobación de la política de sostenibilidad por el órgano supremo", "Mapa de decisiones ESG y niveles de aprobación requeridos"],
        regulation: "GRI 2-9-a (2021) · ESRS G1-1 · CNMV Código Buen Gobierno · EU CSRD Art. 19a · Principios OCDE Gobierno Corporativo"
      },
      {
        id: "2-9-b", label: "Composición y diversidad del órgano de gobierno",
        description: "¿Informa el hotel sobre la composición del órgano de gobierno indicando número de miembros, categoría (ejecutivos/independientes), género, competencias ESG, antigüedad y dedicación?",
        guidance: "La diversidad del órgano de gobierno es un indicador clave ESG y un factor que evalúan calificadoras como MSCI, ISS y Sustainalytics. El GRI 2-9-b requiere: (1) número de miembros; (2) % ejecutivos vs. no ejecutivos vs. independientes; (3) distribución por género — la Directiva de Equilibrio de Género 2022/2381 establece el objetivo del 40% del género menos representado en empresas cotizadas; (4) diversidad de competencias, donde el Código de Buen Gobierno CNMV recomienda conocimientos en sostenibilidad para empresas con impactos ESG significativos; (5) nacionalidad e internacionalidad para cadenas hoteleras con operaciones en múltiples países. Para hoteles pymes, aunque el órgano sea menos formal, el principio es identificar quién toma las decisiones estratégicas de sostenibilidad y describir sus competencias.",
        weight: 0.35, compliance: 48,
        evidenceItems: ["Composición detallada del Consejo por categoría, género y antigüedad", "CVs resumidos con competencias relevantes incluyendo ESG", "Política de diversidad del órgano con objetivos cuantitativos", "Informe anual de gobierno corporativo (IAGC) con sección de composición"],
        regulation: "GRI 2-9-b (2021) · Directiva EU 2022/2381 Equilibrio Género · CNMV Código Buen Gobierno Rec. 14-18 · ESRS G1-1"
      },
      {
        id: "2-9-c", label: "Independencia, conflictos de interés y dedicación",
        description: "¿Dispone el hotel de mecanismos para garantizar la independencia de los miembros del órgano de gobierno, gestionar conflictos de interés y asegurar dedicación suficiente al desempeño de sus funciones?",
        guidance: "La independencia y la gestión de conflictos de interés son pilares del buen gobierno. Para hoteles: (1) INDEPENDENCIA: los consejeros independientes no deben tener vínculos con la dirección ejecutiva ni con accionistas de control. El Código de Buen Gobierno recomienda al menos 1/2 de independientes en empresas con capital disperso; (2) CONFLICTOS DE INTERÉS: debe existir un procedimiento documentado para declarar conflictos de interés, con registro actualizado y protocolo de abstención en votaciones afectadas (p.ej. consejero que es también proveedor del hotel); (3) DEDICACIÓN: los consejeros no deben acumular demasiados mandatos simultáneos. El límite de 4-5 mandatos es la recomendación habitual del Código de Buen Gobierno. La GRI 2-15 complementa con los detalles del proceso de gestión de conflictos.",
        weight: 0.40, compliance: 52,
        evidenceItems: ["Política de conflictos de interés del órgano de gobierno", "Registro de declaraciones de conflicto de interés por consejero", "Análisis de independencia con criterios CNMV/OCDE", "Límite de mandatos simultáneos en el Reglamento del Consejo"],
        regulation: "GRI 2-9-c / 2-15 (2021) · CNMV Código Buen Gobierno Rec. 19-23 · OCDE Principios Gobierno Corporativo VI · ESRS G1-1"
      }
    ]
  },

  {
    code: "2-22", area: "U", topic: "Estrategia", risk: "High", weight: 0.13,
    title: "Declaración sobre la estrategia de desarrollo sostenible",
    question: "¿Ha comunicado el máximo responsable del hotel una declaración de estrategia de sostenibilidad que integre el desarrollo sostenible en la estrategia central del negocio, con compromisos concretos y mensurables?",
    metric: "Existencia de declaración CEO firmada · % objetivos ESG con KPI y plazo · Score de alineación con ODS",
    evidence: "Carta del CEO en informe ESG/anual, estrategia de sostenibilidad publicada, objetivos ESG con indicadores y plazos, alineación con ODS documentada",
    hotelKPI: "ESG Strategy Integration Score · CEO Commitment Index",
    benchmark: "Declaración publicada · ≥5 ODS identificados · 100% objetivos ESG con KPI medible",
    compliance: 60,
    details: [
      {
        id: "2-22-a", label: "Declaración de estrategia del máximo directivo",
        description: "¿Incluye el informe de sostenibilidad una declaración firmada por el CEO que exprese la visión estratégica de la sostenibilidad como elemento central del modelo de negocio hotelero?",
        guidance: "El GRI 2-22 busca que el liderazgo máximo se comprometa personalmente con la sostenibilidad. Para hoteles la declaración debe incluir: (1) la visión de cómo la sostenibilidad crea valor para el hotel; (2) los principales compromisos adoptados en el período (objetivos SBTi, eliminación de plásticos, plan de inclusión laboral); (3) los principales retos y cómo se están abordando — no solo los logros; (4) referencia explícita a los temas materiales y cómo influyen en la estrategia; (5) el horizonte temporal de la transformación sostenible. La declaración debe ser auténtica y específica, no genérica. La CSRD/ESRS exige que el informe de sostenibilidad incluya el contexto empresarial y la estrategia en relación con los impactos materiales.",
        weight: 0.35, compliance: 65,
        evidenceItems: ["Carta del CEO/Director General firmada en el informe de sostenibilidad", "Estrategia de sostenibilidad aprobada con horizonte 2030/2050", "Objetivos ESG con indicadores medibles, año base y plazo", "Vinculación explícita entre estrategia ESG y modelo de negocio hotelero"],
        regulation: "GRI 2-22 (2021) · ESRS 2 SBM-1 · CSRD Art. 19a · Agenda 2030 ODS · WTTC Hotel Sustainability Basics"
      },
      {
        id: "2-22-b", label: "Alineación con los ODS y compromisos internacionales",
        description: "¿Ha identificado el hotel los ODS más relevantes para su negocio, con mapping explícito entre sus actividades/impactos y los ODS, y participa en compromisos sectoriales internacionales?",
        guidance: "Los ODS más relevantes para hoteles son: ODS 6 (Agua limpia), ODS 7 (Energía renovable), ODS 8 (Trabajo decente), ODS 12 (Producción responsable), ODS 13 (Acción climática), ODS 14 (Vida submarina — para hoteles costeros), ODS 15 (Biodiversidad). La participación en compromisos sectoriales (WTTC Sustainability Basics, Tourism Declares a Climate Emergency, Science Based Targets, Pacto Mundial ONU) refuerza la credibilidad. Es importante distinguir la contribución positiva de la negativa — no solo reportar los ODS positivos. La herramienta SDG Compass proporciona una metodología para mapear la contribución empresarial a los ODS de forma rigurosa.",
        weight: 0.35, compliance: 55,
        evidenceItems: ["Mapa de alineación ODS con justificación de relevancia por ODS", "Adhesión firmada a compromisos sectoriales (WTTC, Science Based Targets, UN Tourism)", "ODS prioritarios con indicadores de seguimiento", "Contribución positiva Y negativa a los ODS distinguida"],
        regulation: "GRI 2-22 (2021) · Agenda 2030 ODS · SDG Compass · WTTC Hotel Sustainability Basics 2023 · UN Tourism 2030"
      },
      {
        id: "2-22-c", label: "Integración de sostenibilidad en planificación estratégica y financiera",
        description: "¿Ha integrado el hotel los objetivos de sostenibilidad en el plan estratégico y en los procesos de planificación financiera (presupuestación CAPEX, adquisiciones), con recursos asignados y accountability financiero?",
        guidance: "La integración real de la sostenibilidad se manifiesta cuando los objetivos ESG compiten por recursos con las prioridades comerciales. Para hoteles los indicadores son: (1) PRESUPUESTO ESG: partida específica de inversión en sostenibilidad con seguimiento CAPEX verde vs. objetivo; (2) TAXONOMÍA UE: % de inversiones alineadas con la taxonomía de actividades sostenibles — relevante para acceso a financiación verde, bonos ESG, préstamos sostenibles (linked loans); (3) ADQUISICIONES: criterios ESG en Due Diligence de nuevas propiedades; (4) RETRIBUCIÓN: vinculación de la retribución variable del equipo directivo a KPIs ESG — el indicador más poderoso de integración real. Sin incentivos económicos ligados a ESG, la sostenibilidad permanece periférica.",
        weight: 0.30, compliance: 58,
        evidenceItems: ["Presupuesto ESG anual (CAPEX + OPEX) con desglose por área", "% CAPEX alineado con Taxonomía UE o criterios equivalentes", "Criterios ESG en Due Diligence de adquisiciones", "% retribución variable CEO/equipo directivo ligada a KPIs ESG"],
        regulation: "GRI 2-22 (2021) · ESRS 2 SBM-1 · EU Taxonomy Reg. 2020/852 · TCFD Strategy · SBTi Corporate Net-Zero"
      }
    ]
  },

  {
    code: "2-29", area: "U", topic: "Partes Interesadas", risk: "Medium", weight: 0.12,
    title: "Enfoque para la participación de grupos de interés",
    question: "¿Ha identificado el hotel todos sus stakeholders relevantes, dispone de un proceso sistemático de engagement con ellos, y tiene en cuenta sus expectativas en la toma de decisiones estratégicas?",
    metric: "Nº de grupos de interés identificados · frecuencia de engagement por grupo · % temas materiales identificados mediante consulta a stakeholders",
    evidence: "Mapa de stakeholders con metodología, registros de consultas y reuniones, resultados de encuestas de satisfacción, mecanismos de reclamación y retroalimentación",
    hotelKPI: "Stakeholder Engagement Coverage (%) · Materiality Process Quality Score",
    benchmark: "100% grupos relevantes identificados · Engagement formal anual · Resultados incorporados al proceso de materialidad",
    compliance: 55,
    details: [
      {
        id: "2-29-a", label: "Identificación y mapeo de grupos de interés",
        description: "¿Ha identificado el hotel todos los grupos afectados por sus actividades y todos los que tienen poder de influencia, con un mapa documentado y actualizado?",
        guidance: "El GRI 2-29 exige identificación sistemática de stakeholders. Para hoteles los grupos más relevantes son: (1) TRABAJADORES y representantes sindicales — directamente afectados por condiciones laborales; (2) HUÉSPEDES Y CLIENTES — afectados por calidad, seguridad y privacidad; (3) COMUNIDAD LOCAL Y RESIDENTES — afectados por ruido, tráfico, uso de recursos y gentrificación; (4) PROVEEDORES — dependientes del hotel como cliente; (5) INVERSORES Y ENTIDADES FINANCIADORAS — interesados en riesgos ESG; (6) ADMINISTRACIONES Y REGULADORES — establecen el marco normativo; (7) ORGANIZACIONES AMBIENTALES Y ONGs — especialmente en destinos naturales; (8) MEDIOS Y SOCIEDAD. Un mapa de calidad clasifica cada grupo por: nivel de impacto del hotel sobre el grupo, nivel de influencia del grupo sobre el hotel, y legitimidad de sus expectativas.",
        weight: 0.30, compliance: 60,
        evidenceItems: ["Mapa de stakeholders con metodología de identificación documentada", "Clasificación por tipo (afectados vs. con capacidad de influencia)", "Priorización de grupos con criterios transparentes", "Revisión anual del mapa de stakeholders"],
        regulation: "GRI 2-29-a (2021) · AA1000 SES Standard · ESRS 2 SBM-2 · ISO 26000 Cláusula 5.3"
      },
      {
        id: "2-29-b", label: "Procesos de engagement y canales de comunicación",
        description: "¿Dispone el hotel de procesos formales y continuos de engagement con cada grupo de interés relevante, con canales de comunicación bidireccional y mecanismos para registrar y dar respuesta a sus expectativas?",
        guidance: "El GRI 2-29-b requiere engagement genuino y bidireccional. Para hoteles los mecanismos por grupo son: (1) TRABAJADORES: encuesta de clima laboral anual (Great Place to Work), comité de empresa/delegados sindicales, canal anónimo de denuncia, reuniones periódicas dirección-trabajadores; (2) HUÉSPEDES: encuestas post-estancia (NPS, TripAdvisor), focus groups con clientes frecuentes, programa de fidelización con canal de retroalimentación; (3) COMUNIDAD: reuniones con asociaciones de vecinos, participación en foros municipales de turismo sostenible; (4) INVERSORES/FINANCIADORES: presentaciones semestrales ESG, roadshows, respuesta al CDP y agencias de rating; (5) REGULADORES: participación en consultas públicas normativas. El GRI espera describir los formatos (reuniones, encuestas, talleres, plataformas digitales), la frecuencia y la escala del engagement.",
        weight: 0.40, compliance: 52,
        evidenceItems: ["Calendario de actividades de engagement por grupo de interés", "Resultados de encuesta de clima laboral con plan de acción derivado", "Registros de reuniones con comunidad, proveedores e inversores", "Informe de gestión de reclamaciones con tiempo de respuesta medio"],
        regulation: "GRI 2-29-b (2021) · AA1000 SES Standard · ESRS 2 SBM-2 · UN Guiding Principles Pilar III"
      },
      {
        id: "2-29-c", label: "Uso de resultados del engagement en la toma de decisiones",
        description: "¿Utiliza el hotel los resultados del engagement con stakeholders para alimentar su análisis de materialidad, planificación estratégica y decisiones operativas, con trazabilidad entre expectativas identificadas y respuestas adoptadas?",
        guidance: "El engagement solo crea valor si sus resultados se incorporan efectivamente a las decisiones. Para hoteles la trazabilidad puede articularse así: las expectativas de trabajadores sobre condiciones laborales identificadas en la encuesta de clima se traducen en el plan de acción de RR.HH. y en los temas materiales de seguridad laboral; las preocupaciones de la comunidad sobre impacto turístico reflejadas en compromisos de compras locales; las preguntas de inversores sobre riesgos climáticos en el análisis de escenarios TCFD/TNFD. La documentación de este flujo (engagement → materialidad → gestión) es una de las evidencias más valoradas en las verificaciones externas del informe GRI. El AA1000 AccountAbility Standard proporciona el marco metodológico más detallado para este proceso.",
        weight: 0.30, compliance: 50,
        evidenceItems: ["Trazabilidad de expectativas stakeholders → temas materiales identificados", "Plan de respuesta por grupo con compromisos adoptados", "Informe de cierre del ciclo de engagement (feedback sobre acciones tomadas)", "Integración de resultados de engagement en planificación estratégica"],
        regulation: "GRI 2-29-c (2021) · GRI 3 Proceso de Materialidad · ESRS 2 SBM-2 · AA1000 SES Standard Paso 4"
      }
    ]
  },

  {
    code: "3-1", area: "U", topic: "Materialidad", risk: "High", weight: 0.14,
    title: "Proceso para determinar los temas materiales",
    question: "¿Ha seguido el hotel un proceso documentado y riguroso para identificar y priorizar los temas materiales, combinando el análisis de impactos con la evaluación de relevancia para sus grupos de interés?",
    metric: "Existencia de proceso documentado · nº grupos consultados · % temas materiales con evidencia cuantitativa de impacto",
    evidence: "Metodología de análisis de materialidad, actas de talleres con stakeholders, matriz de materialidad, validación por el órgano de gobierno, comparativa con estándares sectoriales",
    hotelKPI: "Materiality Process Robustness Score · Stakeholder Coverage (%)",
    benchmark: "Proceso documentado · ≥5 grupos consultados · Validación por el Consejo · Publicación de la matriz",
    compliance: 48,
    details: [
      {
        id: "3-1-a", label: "Metodología de identificación de impactos potenciales",
        description: "¿Ha utilizado el hotel una metodología estructurada para identificar el universo de posibles impactos sobre la economía, el medio ambiente y las personas, abarcando toda la cadena de valor?",
        guidance: "El GRI 3-1 parte de la base de que el análisis de materialidad debe comenzar por identificar los impactos reales y potenciales — no solo lo que es relevante para los inversores. Esta orientación al impacto es la esencia del concepto de 'doble materialidad' de la CSRD. Para hoteles la identificación debe ser exhaustiva: (1) BENCHMARKS SECTORIALES: SASB Hotels SV-HL, HCMI Materiality Guidance, GRI Sector Standard for Accommodation cuando esté disponible; (2) ANÁLISIS DE CADENA DE VALOR: desde la extracción de materias primas (alimentos, amenities, materiales de construcción) hasta el fin de vida de residuos y el impacto del turismo en el destino; (3) ANÁLISIS DE PEERS: qué temas reportan Marriott, Hilton, Meliá, NH, Accor; (4) ANÁLISIS DE RIESGO Y NORMATIVA: qué temas están siendo regulados o son objeto de atención de inversores. La identificación debe cubrir impactos actuales, pasados y futuros.",
        weight: 0.35, compliance: 45,
        evidenceItems: ["Universo de temas potenciales con fuentes de referencia (GRI, SASB, HCMI)", "Análisis de cadena de valor con impactos identificados por eslabón", "Análisis de benchmarks sectoriales con comparativa de peers", "Registros de talleres internos de identificación de impactos"],
        regulation: "GRI 3-1 (2021) · ESRS 1 Cap. 3 Doble Materialidad · CSRD Art. 19a · GRI Sector Programme Hotels"
      },
      {
        id: "3-1-b", label: "Evaluación y priorización de la severidad de los impactos",
        description: "¿Ha evaluado el hotel la severidad de los impactos identificados (escala, alcance, irreversibilidad) y ha priorizado los más significativos para determinar los temas materiales?",
        guidance: "El GRI 3-1 define la severidad del impacto como función de tres dimensiones: (1) ESCALA: cuán grave es el impacto; (2) ALCANCE: cuántas personas o qué extensión del medioambiente se ve afectada; (3) IRREVERSIBILIDAD: en qué medida es posible revertir el daño. Para impactos potenciales se evalúa también la PROBABILIDAD. Para hoteles la evaluación puede hacerse mediante una matriz bidimensional donde cada impacto se sitúa según la evidencia disponible. Por ejemplo: los impactos laborales en housekeeping (TME, accidentes) tienen alta escala (muchos trabajadores afectados) pero reversibilidad media; los impactos sobre ecosistemas costeros (posidonia) tienen escala moderada pero alta irreversibilidad. La consulta a los grupos de interés afectados es fundamental para calibrar correctamente la severidad percibida.",
        weight: 0.35, compliance: 45,
        evidenceItems: ["Matriz de evaluación de impactos con criterios de severidad (escala, alcance, irreversibilidad)", "Puntuación de severidad por impacto con metodología documentada", "Resultados de consulta a stakeholders afectados sobre severidad percibida", "Validación de la evaluación por el Comité de Sostenibilidad"],
        regulation: "GRI 3-1 (2021) · GRI 1 Requerimientos 1 y 2 · ESRS 1 Cap. 3.2-3.4 · ONU Principios Rectores Principio 14"
      },
      {
        id: "3-1-c", label: "Validación, aprobación y actualización del análisis de materialidad",
        description: "¿Ha validado el hotel los resultados del análisis de materialidad con los stakeholders clave, obtenido aprobación del órgano de gobierno y establecido una periodicidad de revisión?",
        guidance: "La validación y aprobación dan robustez y credibilidad al análisis. El GRI 3-1 espera que: (1) los temas materiales provisionales se validen con los stakeholders que los identificaron, cerrando el ciclo del engagement; (2) el Consejo o el Comité de Sostenibilidad apruebe formalmente la lista de temas materiales; (3) el análisis se revise al menos cada 3 años o cuando se produzcan cambios significativos (nuevas regulaciones, cambios de modelo de negocio, adquisiciones). La CSRD establece que el análisis de doble materialidad debe realizarse anualmente. Los informes con aseguramiento externo requieren que el proceso de materialidad esté documentado y sea auditable. La GRI 3-1 es el pilar metodológico que conecta todos los demás requerimientos del informe GRI.",
        weight: 0.30, compliance: 52,
        evidenceItems: ["Acta de aprobación de temas materiales por el Consejo/Comité de Sostenibilidad", "Documentación del proceso de validación con stakeholders", "Calendario de revisión del análisis de materialidad", "Informe de aseguramiento externo que valide el proceso"],
        regulation: "GRI 3-1 (2021) · GRI 1 Requerimiento 2 · ESRS 1 Cap. 3 · CSRD Art. 19a · AA1000 AccountAbility"
      }
    ]
  },

  {
    code: "3-2", area: "U", topic: "Materialidad", risk: "High", weight: 0.12,
    title: "Lista de temas materiales",
    question: "¿Publica el hotel su lista definitiva de temas materiales con explicación del proceso de selección y descripción del impacto, riesgo u oportunidad asociado a cada uno?",
    metric: "Nº temas materiales identificados · % temas con descripción de impacto · % temas con KPI de seguimiento",
    evidence: "Lista publicada de temas materiales, matriz de materialidad, descripción de impactos por tema, KPIs asignados, comparativa con período anterior",
    hotelKPI: "Material Topics Disclosure Completeness (%) · KPI Coverage Rate (%)",
    benchmark: "8-15 temas materiales · 100% con descripción de impacto · Matriz de materialidad publicada",
    compliance: 55,
    details: [
      {
        id: "3-2-a", label: "Lista de temas materiales con justificación",
        description: "¿Publica el hotel una lista de sus temas materiales indicando por qué es material cada uno, dónde ocurre en la cadena de valor, y si representa un impacto sobre personas, medioambiente o economía?",
        guidance: "El GRI 3-2 requiere que la lista sea transparente, no solo una enumeración de títulos. Para hoteles los temas materiales más comunes son: Cambio climático y descarbonización (GHG), Gestión del agua, Residuos y economía circular, Biodiversidad (en destinos naturales), Seguridad y salud laboral (accidentabilidad housekeeping), Derechos laborales, Formación y talento, Seguridad alimentaria y salud del cliente, Privacidad y seguridad de datos, Impacto en la comunidad, Compras responsables y cadena de suministro, Gobernanza y ética. La descripción de cada tema debe incluir: dónde en la cadena de valor ocurre el impacto, qué actores están afectados, y cuál es la naturaleza del vínculo (causa directa, contribuye, vinculada directamente). La ESRS/CSRD introduce el concepto de doble materialidad: impacto + financiera.",
        weight: 0.40, compliance: 58,
        evidenceItems: ["Lista publicada de temas materiales con descripción de impacto por tema", "Justificación de la inclusión de cada tema (nexo causal con actividades del hotel)", "Localización en la cadena de valor de cada impacto material", "Comparativa con lista del período anterior con explicación de cambios"],
        regulation: "GRI 3-2 (2021) · ESRS 1 Cap. 3.5 · CSRD Art. 19a · SASB Hotels SV-HL"
      },
      {
        id: "3-2-b", label: "Matriz de materialidad y doble materialidad",
        description: "¿Presenta el hotel una representación visual (matriz de materialidad) que muestre la priorización de los temas, y aplica el concepto de doble materialidad (impacto + financiera) de la CSRD?",
        guidance: "La matriz de materialidad es una herramienta estándar de comunicación ESG. La ESRS/CSRD ha evolucionado hacia la doble materialidad: eje X = materialidad de impacto (severidad del impacto del hotel sobre el mundo), eje Y = materialidad financiera (importancia del tema para el desempeño financiero). Los temas en el cuadrante superior derecho son doblemente materiales y deben tratarse con máxima prioridad. Para inversores y calificadoras ESG (MSCI, Sustainalytics, CDP), la matriz facilita la comprensión rápida de las prioridades ESG. En procesos M&A, una matriz de materialidad robusta puede aumentar el precio de adquisición al demostrar que la organización gestiona proactivamente sus riesgos ESG. El GRI recomienda que la matriz sea revisada por el Comité de Sostenibilidad antes de su publicación.",
        weight: 0.30, compliance: 52,
        evidenceItems: ["Matriz de materialidad publicada en el informe o web", "Descripción de los ejes y metodología de posicionamiento", "Revisión de la matriz por el Comité de Sostenibilidad", "Aplicación de la doble materialidad (impacto + financiera) si aplica CSRD"],
        regulation: "GRI 3-2 (2021) · ESRS 1 Cap. 3 Doble Materialidad · CSRD · EFRAG ESRS Guías de Implementación"
      },
      {
        id: "3-2-c", label: "Alineación con estándares sectoriales y cambios vs. período anterior",
        description: "¿Ha comparado el hotel su lista de temas materiales con estándares sectoriales (SASB Hotels, HCMI) y explica los cambios en los temas materiales respecto al período anterior?",
        guidance: "La alineación con estándares sectoriales es un benchmarking que el GRI 3-2 alienta para asegurar que no se omitan temas relevantes que el sector ya identifica como materiales. Actualmente los estándares de referencia para hoteles son: SASB Hotels and Lodging (SV-HL) — identifica los temas ESG más relevantes para el sector; HCMI (Hotel Carbon Measurement Initiative) — especialmente para temas climáticos y de agua; WTTC Sustainability Basics; e informes de sostenibilidad de Marriott, Hilton, Meliá, NH, Accor como referencia de temas emergentes. Cuando el análisis determina que un tema considerado material por el sector no es material para el hotel concreto, debe explicarse la razón. Esta transparencia sobre las omisiones es tan importante como la inclusión de los temas relevantes.",
        weight: 0.30, compliance: 55,
        evidenceItems: ["Comparativa de temas materiales con SASB Hotels, HCMI y GRI Sector Standards", "Explicación de temas del sector excluidos con justificación", "Tabla de cambios en temas materiales vs. período anterior con razones", "Cobertura de los temas materiales en el índice de contenidos GRI"],
        regulation: "GRI 3-2 (2021) · SASB Hotels SV-HL · GRI Sector Standards Programme · HCMI 2023 · WTTC Sustainability Basics"
      }
    ]
  },

  {
    code: "3-3", area: "U", topic: "Materialidad", risk: "High", weight: 0.13,
    title: "Gestión de los temas materiales",
    question: "¿Describe el hotel para cada tema material su enfoque de gestión (políticas, compromisos, acciones, recursos asignados), sus objetivos, sus métricas y los mecanismos de evaluación de la efectividad?",
    metric: "% temas materiales con enfoque de gestión documentado · % temas con objetivos SMART · % temas con métricas publicadas",
    evidence: "Enfoques de gestión por tema material (Management Approach), políticas aprobadas por tema, objetivos y KPIs por tema, evaluaciones de efectividad",
    hotelKPI: "Management Approach Completeness (%) · Material Topic KPI Coverage (%)",
    benchmark: "100% temas materiales con MA documentado · 100% con objetivo SMART · Evaluación de efectividad ≥ anual",
    compliance: 42,
    details: [
      {
        id: "3-3-a", label: "Políticas y compromisos para cada tema material",
        description: "¿Dispone el hotel de una política aprobada por el órgano de gobierno o la alta dirección para cada tema material, que establezca los principios, compromisos y expectativas de conducta de la organización?",
        guidance: "Las políticas son el primer elemento del enfoque de gestión del GRI 3-3. Para hoteles las políticas que deben existir para los temas materiales más comunes son: Política de cambio climático y energía (con objetivo de descarbonización y compromisos SBTi); Política hídrica (con objetivos de reducción y gestión en cuencas con estrés hídrico); Política de biodiversidad (especialmente si opera cerca de áreas protegidas); Política de seguridad y salud en el trabajo o SGSST documentado; Política de derechos humanos conforme a los Principios Rectores de la ONU; Política de compras responsables con criterios de sostenibilidad para proveedores; Política de privacidad y protección de datos conforme al RGPD; Política de anticorrupción y ética empresarial; Política de diversidad, equidad e inclusión. Cada política debe estar aprobada al nivel apropiado, comunicada al personal afectado y disponible públicamente.",
        weight: 0.30, compliance: 45,
        evidenceItems: ["Inventario de políticas por tema material con fecha y nivel de aprobación", "Políticas publicadas en la web o informe de sostenibilidad", "Comunicación de políticas al 100% de trabajadores afectados", "Mecanismo de revisión periódica de políticas documentado"],
        regulation: "GRI 3-3-a (2021) · ESRS 2 GOV-4 · ONU Principios Rectores Principio 16 · ISO 26000 Cláusula 4.7"
      },
      {
        id: "3-3-b", label: "Acciones, programas y recursos para gestionar los impactos",
        description: "¿Describe el hotel las acciones concretas implementadas o planificadas para prevenir, mitigar o remediar los impactos materiales negativos, con recursos humanos, técnicos y financieros asignados?",
        guidance: "Las acciones son el componente más sustantivo del enfoque de gestión del GRI 3-3. Para hoteles las acciones deben describirse con nivel de especificidad suficiente para ser evaluadas y verificadas: CLIMA/ENERGÍA: proyectos de eficiencia energética, instalación de paneles fotovoltaicos, contratación de tarifa renovable con GdOs, adhesión a SBTi; AGUA: aireadores y sistemas de doble descarga, reutilización de aguas grises, sistema de riego inteligente; SST: programa de ergonomía para housekeeping, sistema de notificación de near-miss, certificación ISO 45001; PRIVACIDAD: RAT conforme a RGPD Art. 30, nombramiento de DPO, formación RGPD al 100% de empleados; COMUNIDAD: programa de compras locales con objetivo, alianza con banco de alimentos. Para cada conjunto de acciones se debe indicar el presupuesto (€), personal dedicado (FTEs) y tecnologías utilizadas.",
        weight: 0.35, compliance: 40,
        evidenceItems: ["Plan de acción por tema material con acciones, plazos y responsables", "Presupuesto ESG asignado por área temática", "Estado de implementación de acciones programadas (% completadas)", "Indicadores de progreso de las acciones principales por tema"],
        regulation: "GRI 3-3-b (2021) · ESRS 2 MDR-A · ONU Principios Rectores Principios 17-24 · ISO 14001:2015 Cláusula 8"
      },
      {
        id: "3-3-c", label: "Objetivos, métricas y evaluación de la efectividad",
        description: "¿Ha establecido el hotel objetivos SMART para cada tema material, con métricas cuantitativas de seguimiento anual, y evalúa regularmente si sus acciones de gestión están siendo efectivas?",
        guidance: "La evaluación de la efectividad cierra el ciclo del enfoque de gestión y es el componente que más frecuentemente falta en los informes de sostenibilidad. Para hoteles la evaluación por tema material puede articularse así: CLIMA: ¿está la reducción de emisiones en la trayectoria SBTi proyectada? ¿Se ha verificado independientemente el inventario GHG?; AGUA: ¿ha reducido la intensidad hídrica conforme al objetivo? ¿Se han detectado y reparado las fugas?; SST: ¿ha bajado el LTIFR conforme al objetivo? ¿Se han implementado las medidas correctivas de todos los accidentes investigados?; FORMACIÓN: ¿ha aumentado el ratio de horas de formación por empleado? ¿Ha mejorado la satisfacción en la encuesta de clima? La evaluación debe ser periódica (al menos anual), documentada y debe conducir a ajustes en las acciones si la efectividad es insuficiente.",
        weight: 0.35, compliance: 38,
        evidenceItems: ["Cuadro de mando ESG con KPIs por tema material y evolución vs. objetivo", "Evaluación anual de efectividad del enfoque de gestión por tema", "Plan de mejora para temas donde la efectividad es insuficiente", "Informe de aseguramiento externo con alcance sobre temas materiales"],
        regulation: "GRI 3-3-c (2021) · ESRS 2 MDR-T (Targets) · ISO 14001:2015 Cláusula 9.1 · PDCA Deming · GRI 1 Requerimiento 4"
      }
    ]
  },

  {
    code: "101-1", area: "E", topic: "Biodiversidad", risk: "High", weight: 0.14,
    title: "Políticas para detener y revertir la pérdida de biodiversidad",
    question: "¿Dispone el hotel de una política formal de biodiversidad que establezca compromisos para proteger, restaurar y no deteriorar los ecosistemas en su área de influencia? ¿Incluye objetivos medibles de no pérdida neta (No Net Loss) o ganancia neta de biodiversidad (Net Positive)?",
    metric: "% superficie gestionada con criterios biodiversidad / total superficie hotel; nº especies catalogadas en terrenos propios; m² de habitat restaurado/año",
    evidence: "Política de biodiversidad firmada por dirección, inventario de especies (flora/fauna), plan de gestión de espacios verdes, contratos con jardinería ecológica, informes de monitoreo de biodiversidad, certificaciones (ISO 14001, LEED Biophilic Design)",
    hotelKPI: "Biodiversity Management Ratio (BMR)",
    benchmark: "≥80% superficie con gestión biofílica; 0 especies invasoras; ≥10% suelo permeable",
    compliance: 38,
    details: [
      {
        id: "101-1-a",
        label: "Política documentada y aprobada",
        description: "Existencia de política formal de biodiversidad integrada en la estrategia corporativa ESG, aprobada por el órgano de gobierno con alcance a todas las propiedades.",
        weight: 0.25,
        compliance: 45,
        evidenceItems: ["Política de biodiversidad firmada", "Acta de aprobación por Consejo/Dirección", "Integración en código de conducta proveedores"],
        regulation: "GRI 101 (2023) · TNFD · EU Biodiversity Strategy 2030 · CDB Kunming-Montreal"
      },
      {
        id: "101-1-b",
        label: "Evaluación de dependencias e impactos",
        description: "Identificación y evaluación de las dependencias del negocio hotelero respecto a la biodiversidad (paisaje, polinizadores, agua limpia) y los impactos directos e indirectos generados.",
        weight: 0.25,
        compliance: 30,
        evidenceItems: ["ENCORE assessment / TNFD LEAP analysis", "Mapa de ubicaciones en o near áreas sensibles (KBA, Ramsar, Natura 2000)", "Inventario de impactos: iluminación, pesticidas, impermeabilización, ruido"],
        regulation: "TNFD v1.0 · SBTN Step 1 · IPBES Nexus Report"
      },
      {
        id: "101-1-c",
        label: "Objetivos de No Pérdida Neta / Ganancia Neta",
        description: "Compromisos cuantificados de no pérdida neta de biodiversidad alineados con Science-Based Targets for Nature (SBTN), incluyendo jerarquía de mitigación (evitar → reducir → restaurar → compensar).",
        weight: 0.25,
        compliance: 20,
        evidenceItems: ["Declaración NNL/Net Positive", "Targets SBTN o equivalente", "Plan de jerarquía de mitigación por propiedad", "Proyectos de compensación verificados (voluntary biodiversity credits)"],
        regulation: "SBTN v1.1 · GBF Target 15 · CSRD ESRS E4"
      },
      {
        id: "101-1-d",
        label: "Monitoreo, reporte y mejora continua",
        description: "Sistemas de seguimiento del estado de biodiversidad en terrenos propios y área de influencia, con métricas cuantitativas reportadas anualmente y verificadas por terceros.",
        weight: 0.25,
        compliance: 55,
        evidenceItems: ["Informes anuales de biodiversidad", "Metodología de medición (BNG metric, Biodiversity Unit)", "Auditoría externa de biodiversidad", "Mapa de calor de riesgo biodiversidad por propiedad"],
        regulation: "ESRS E4 · TNFD Disclosure Requirements · ISO 14001 Annex A"
      }
    ]
  },

  {
    code: "101-2", area: "E", topic: "Biodiversidad", risk: "High", weight: 0.13,
    title: "Gestión de los impactos sobre la biodiversidad",
    question: "¿Ha implementado el hotel un sistema de gestión activa de sus impactos sobre la biodiversidad, aplicando la jerarquía de mitigación (evitar, reducir, restaurar, compensar) en todas sus operaciones y cadena de suministro?",
    metric: "Nº de medidas de mitigación implementadas/año; % proveedores con política de biodiversidad; m² habitat restaurado vs. degradado (ratio)",
    evidence: "Plan de gestión de biodiversidad, registros de medidas de mitigación, auditorías de cadena de suministro, contratos de restauración ecológica, informes de seguimiento",
    hotelKPI: "Biodiversity Mitigation Effectiveness Index (BMEI)",
    benchmark: "Ratio restauración/degradación ≥ 1.5; ≥60% proveedores clave con política biodiversidad",
    compliance: 32,
    details: [
      {
        id: "101-2-a",
        label: "Requerimiento: Descripción del enfoque de gestión",
        description: "¿Describe la organización cómo gestiona sus impactos sobre la biodiversidad, incluyendo las políticas, compromisos y objetivos específicos adoptados para cada tipo de impacto identificado?",
        guidance: "La orientación GRI indica que el enfoque de gestión debe ser específico para cada impacto material, no genérico. Para hoteles esto implica describir medidas distintas para: impermeabilización del suelo, uso de pesticidas en jardines, contaminación lumínica nocturna, ruido en zonas de descanso de fauna, y residuos sólidos que pueden afectar fauna local. Se recomienda estructurar la respuesta siguiendo la jerarquía evitar→reducir→restaurar→compensar.",
        weight: 0.20,
        compliance: 35,
        evidenceItems: ["Plan de gestión de biodiversidad por propiedad", "Descripción narrativa en informe ESG/GRI", "Objetivos SMART de biodiversidad aprobados"],
        regulation: "GRI 101-2 (2023) · ESRS E4-4 · TNFD Action & Targets"
      },
      {
        id: "101-2-b",
        label: "Requerimiento: Aplicación de la jerarquía de mitigación",
        description: "¿Aplica la organización sistemáticamente la jerarquía de mitigación (evitar → minimizar → restaurar in-situ → compensar/offset) antes de recurrir a compensaciones externas?",
        guidance: "La jerarquía de mitigación es el eje central del GRI 101. Para hoteles: EVITAR significa no construir en áreas de alto valor ecológico; MINIMIZAR implica reducir el uso de plaguicidas, instalar iluminación circadiana y gestionar el riego; RESTAURAR significa recuperar ecosistemas degradados en terrenos propios; COMPENSAR solo se aplica cuando los tres pasos anteriores son insuficientes, mediante créditos de biodiversidad verificados o proyectos de restauración externos. La documentación debe demostrar que se han agotado las opciones previas antes de compensar.",
        weight: 0.25,
        compliance: 25,
        evidenceItems: ["Documentación de análisis de alternativas (step-wise approach)", "Registro de proyectos de restauración in-situ", "Contratos de compensación con verificación independiente (BIO, VCS-BIO)", "Justificación documentada para cada medida de compensación"],
        regulation: "GRI 101-2 (2023) · IUCN Mitigation Hierarchy · BBOP Standard · ESRS E4 paras. 24-28"
      },
      {
        id: "101-2-c",
        label: "Requerimiento: Medidas en la cadena de valor",
        description: "¿Extiende la organización sus prácticas de gestión de biodiversidad a proveedores y socios de la cadena de valor, especialmente en categorías de alto riesgo (alimentación, jardinería, construcción, eventos)?",
        guidance: "El GRI 101 exige considerar los impactos a lo largo de toda la cadena de valor. En hoteles, las categorías críticas son: proveedores de alimentos y bebidas (pesca, agricultura intensiva, aceite de palma), servicios de jardinería y paisajismo (uso de biocidas, extracción de plantas silvestres), materiales de construcción y reforma (madera, áridos), y organización de eventos (decoración floral de especie protegida, fauna para entretenimiento). Se recomienda desarrollar un cuestionario de biodiversidad para proveedores estratégicos y establecer criterios en los pliegos de contratación.",
        weight: 0.25,
        compliance: 20,
        evidenceItems: ["Cuestionario de biodiversidad para proveedores", "Criterios de biodiversidad en contratos de compras", "Auditorías de proveedores de alto riesgo", "Lista de proveedores certificados (FSC, MSC, Rainforest Alliance)"],
        regulation: "GRI 101-2 (2023) · TNFD Value Chain · ESRS E4-5 · EU Nature Restoration Law"
      },
      {
        id: "101-2-d",
        label: "Requerimiento: Recursos asignados y gobernanza",
        description: "¿Ha asignado la organización recursos humanos, técnicos y financieros suficientes para implementar la gestión de biodiversidad, y ha integrado la responsabilidad en la estructura de gobernanza?",
        guidance: "La efectividad de cualquier política de biodiversidad depende de la gobernanza y los recursos. El GRI espera que se informe sobre: presupuesto dedicado a biodiversidad (inversión en restauración, formación, auditorías), responsable designado (con nombre o cargo y dependencia jerárquica), integración en comités de sostenibilidad o dirección, y mecanismos de rendición de cuentas. Para hoteles de cadena, es especialmente relevante describir cómo se coordina la gestión de biodiversidad entre propiedades y la sede corporativa.",
        weight: 0.15,
        compliance: 50,
        evidenceItems: ["Presupuesto anual de biodiversidad (€ y % sobre CAPEX/OPEX)", "Nombramiento de responsable de biodiversidad", "Actas de comité de sostenibilidad con punto de biodiversidad", "Formación del equipo de operaciones en biodiversidad"],
        regulation: "GRI 101-2 (2023) · ESRS E4-1 · TNFD Governance Pillar"
      },
      {
        id: "101-2-e",
        label: "Requerimiento: Efectividad y revisión periódica",
        description: "¿Evalúa la organización periódicamente la efectividad de sus medidas de gestión de biodiversidad y ajusta su enfoque en función de los resultados obtenidos?",
        guidance: "El GRI enfatiza el principio de mejora continua. Se espera que la organización informe sobre: métricas de efectividad de las medidas implementadas, revisiones anuales de los planes de gestión, lecciones aprendidas de proyectos de restauración, y ajustes realizados en respuesta a resultados de monitoreo. Para hoteles, esto puede incluir: comparativa de inventarios de especies entre años, evolución del porcentaje de superficie con gestión biofílica, o reducción medida del uso de pesticidas. La revisión debe estar documentada y disponible para auditoría.",
        weight: 0.15,
        compliance: 40,
        evidenceItems: ["Informe de revisión anual de efectividad", "KPIs de biodiversidad con evolución histórica", "Metodología de evaluación de efectividad documentada", "Informe de auditoría externa de biodiversidad"],
        regulation: "GRI 101-2 (2023) · ISO 14001:2015 Cláusula 9.3 · ESRS E4 paras. 30-32"
      }
    ]
  },

  {
    code: "101-3", area: "E", topic: "Biodiversidad", risk: "Medium", weight: 0.10,
    title: "Acceso y participación en los beneficios",
    question: "¿Garantiza el hotel que el acceso a los recursos genéticos y conocimientos tradicionales asociados a la biodiversidad se realiza con el consentimiento previo e informado de las comunidades locales, y que los beneficios se comparten equitativamente?",
    metric: "Nº acuerdos de acceso y participación en beneficios (ABS) formalizados; % ingredientes/recursos de origen con trazabilidad ABS verificada",
    evidence: "Acuerdos ABS firmados, documentación de consentimiento libre, previo e informado (CLPI/FPIC), registros de consulta comunitaria, auditorías de cadena de suministro con trazabilidad ABS",
    hotelKPI: "ABS Compliance Rate",
    benchmark: "100% recursos genéticos utilizados con ABS documentado; ≥1 acuerdo de beneficio compartido con comunidad local/año",
    compliance: 28,
    details: [
      {
        id: "101-3-a",
        label: "Requerimiento: Identificación de recursos genéticos utilizados",
        description: "¿Ha identificado la organización todos los recursos genéticos y conocimientos tradicionales asociados que utiliza o a los que accede en sus operaciones, incluyendo productos de spa, restauración, ajardinamiento y medicina tradicional?",
        guidance: "El Protocolo de Nagoya (2014) y el GRI 101-3 exigen que las organizaciones conozcan qué recursos genéticos utilizan. Para hoteles esto incluye: plantas medicinales y aromáticas usadas en spas y tratamientos de bienestar, variedades locales de frutas y verduras con valor genético en restauración, plantas ornamentales autóctonas en jardines, semillas y esquejes de plantas nativas utilizadas en jardinería, y conocimientos tradicionales de comunidades indígenas incorporados en servicios o experiencias turísticas. El primer paso es elaborar un inventario completo de estos recursos con su origen geográfico documentado.",
        weight: 0.25,
        compliance: 35,
        evidenceItems: ["Inventario de recursos genéticos utilizados con origen geográfico", "Mapa de proveedores de plantas, semillas y productos naturales", "Registro de conocimientos tradicionales incorporados en servicios", "Due diligence ABS en compras de productos naturales"],
        regulation: "Protocolo de Nagoya (2014) · GRI 101-3 (2023) · Reglamento UE 511/2014 · CBD Art. 15"
      },
      {
        id: "101-3-b",
        label: "Requerimiento: Consentimiento Libre, Previo e Informado (CLPI/FPIC)",
        description: "¿Obtiene la organización el consentimiento libre, previo e informado de las comunidades indígenas y locales antes de acceder a recursos genéticos o conocimientos tradicionales asociados a la biodiversidad bajo su custodia?",
        guidance: "El CLPI (o FPIC en inglés) es un principio fundamental del Convenio sobre Diversidad Biológica y el GRI. Para hoteles, es especialmente relevante cuando: se incorporan rituales, plantas medicinales o conocimientos culinarios de comunidades indígenas en la oferta de spa o experiencias turísticas, se utilizan variedades agrícolas locales de interés genético en el restaurante, o se realizan actividades turísticas en territorios de comunidades indígenas. El proceso de CLPI debe documentarse de forma exhaustiva: quién fue consultado, cuándo, qué información se proporcionó, y cuál fue el resultado de la consulta. El consentimiento debe ser libre (sin coerción), previo (antes del acceso) e informado (con toda la información relevante disponible).",
        weight: 0.30,
        compliance: 20,
        evidenceItems: ["Actas de procesos de consulta CLPI documentados", "Registro de comunidades consultadas con fechas y resultados", "Cartas de consentimiento firmadas por representantes comunitarios", "Protocolo interno de CLPI aprobado por dirección"],
        regulation: "Protocolo de Nagoya Art. 6 · GRI 101-3 (2023) · Declaración ONU Pueblos Indígenas Art. 32 · ESRS S3"
      },
      {
        id: "101-3-c",
        label: "Requerimiento: Acuerdos de Participación en los Beneficios (ABS)",
        description: "¿Ha establecido la organización acuerdos formales de participación en los beneficios con las comunidades proveedoras de recursos genéticos o conocimientos tradicionales, garantizando una distribución justa y equitativa?",
        guidance: "Los acuerdos ABS (Access and Benefit Sharing) deben establecer con claridad: la naturaleza del acceso (qué recurso o conocimiento), los beneficios monetarios (royalties, precios justos, inversión comunitaria) y no monetarios (formación, transferencia tecnológica, co-autoría en publicaciones), los mecanismos de distribución dentro de la comunidad, y los plazos y condiciones de revisión del acuerdo. Para hoteles de montaña, costa o zonas rurales con alta biodiversidad, estos acuerdos pueden tomar la forma de contratos de compra justa con agricultores locales, fondos comunitarios de conservación, o programas de empleo preferente para comunidades locales. La formalización en un contrato legal es esencial.",
        weight: 0.30,
        compliance: 15,
        evidenceItems: ["Contratos ABS formalizados y firmados", "Registro de beneficios monetarios y no monetarios distribuidos (€/año)", "Mecanismos de distribución interna en comunidades documentados", "Informe de cumplimiento del Reglamento UE 511/2014"],
        regulation: "Protocolo de Nagoya Art. 5 y 15 · GRI 101-3 (2023) · Reglamento UE 511/2014 · ESRS E4"
      },
      {
        id: "101-3-d",
        label: "Requerimiento: Divulgación y transparencia ABS",
        description: "¿Divulga la organización públicamente sus prácticas de acceso y participación en beneficios, incluyendo los acuerdos establecidos y los beneficios compartidos con comunidades locales?",
        guidance: "La transparencia es clave para la credibilidad en materia ABS. El GRI 101-3 espera que se informe sobre: el número y tipo de acuerdos ABS vigentes, los beneficios totales distribuidos (monetarios y no monetarios), las comunidades beneficiarias, y cualquier caso de no conformidad detectado y corregido. Para hoteles, esto puede integrarse en el informe de sostenibilidad anual en un capítulo específico de biodiversidad y comunidades. Se recomienda también comunicar proactivamente a los huéspedes sobre los productos de origen local certificado o los programas de conservación vinculados a la experiencia hotelera, lo que además tiene valor de marketing en segmentos de turismo sostenible.",
        weight: 0.15,
        compliance: 40,
        evidenceItems: ["Sección ABS en informe de sostenibilidad GRI", "Comunicación a huéspedes sobre productos origen local", "Verificación de declaraciones ABS por tercero independiente", "Registro en la plataforma ABSCH (ABS Clearing-House)"],
        regulation: "GRI 101-3 (2023) · Reglamento UE 511/2014 Art. 4 · ESRS E4 · CBD ABS Clearing-House"
      }
    ]
  },

  {
    code: "101-4", area: "E", topic: "Biodiversidad", risk: "High", weight: 0.13,
    title: "Identificación de los impactos sobre la biodiversidad",
    question: "¿Realiza el hotel una identificación sistemática y exhaustiva de todos sus impactos directos e indirectos sobre la biodiversidad, tanto negativos como positivos, a lo largo de su cadena de valor y en todas sus ubicaciones operativas?",
    metric: "% de propiedades con evaluación de impacto en biodiversidad completada; nº de impactos identificados por categoría (directo/indirecto, positivo/negativo, reversible/irreversible)",
    evidence: "Evaluaciones de impacto sobre biodiversidad (BIA), inventarios de impactos por propiedad, análisis ENCORE, evaluaciones TNFD LEAP, registros de seguimiento de impactos",
    hotelKPI: "Biodiversity Impact Assessment Coverage (%)",
    benchmark: "100% propiedades con BIA completada; impactos categorizados por los 5 drivers directos IPBES",
    compliance: 30,
    details: [
      {
        id: "101-4-a",
        label: "Requerimiento: Evaluación de impactos directos sobre biodiversidad",
        description: "¿Ha evaluado la organización todos los impactos directos de sus operaciones sobre la biodiversidad, incluyendo cambio de uso del suelo, sobreexplotación de recursos, contaminación, introducción de especies invasoras y perturbaciones físicas?",
        guidance: "El GRI 101-4 requiere una evaluación sistemática de impactos directos. Para hoteles, los cinco impulsores directos de pérdida de biodiversidad identificados por el IPBES se traducen en: (1) CAMBIO USO DEL SUELO: impermeabilización por aparcamientos y piscinas, eliminación de vegetación autóctona para jardines ornamentales, movimiento de tierras en construcciones y reformas; (2) SOBREEXPLOTACIÓN: extracción de agua subterránea que afecta ecosistemas acuáticos, pesca de especies vulnerables en restaurantes, uso de maderas tropicales sin certificación FSC; (3) CONTAMINACIÓN: vertidos de productos de limpieza con cloro y biocidas a sistemas de drenaje, contaminación lumínica que afecta fauna nocturna, ruido que perturba la nidificación de aves; (4) ESPECIES INVASORAS: plantas ornamentales exóticas invasoras, importación de flora exótica para eventos; (5) CAMBIO CLIMÁTICO: contribución a emisiones que alteran los ecosistemas locales. Cada impacto debe ser evaluado en términos de magnitud, duración, reversibilidad y área geográfica afectada.",
        weight: 0.30,
        compliance: 35,
        evidenceItems: ["Inventario de impactos directos por categoría IPBES", "Mapa de impermeabilización del suelo por propiedad", "Registro de productos químicos utilizados con ficha ecotoxicológica", "Evaluación de contaminación lumínica (mapa de brillo nocturno)", "Inventario de especies ornamentales y detección de invasoras"],
        regulation: "GRI 101-4 (2023) · IPBES Global Assessment 2019 · ESRS E4-6 · TNFD LEAP Phase Locate"
      },
      {
        id: "101-4-b",
        label: "Requerimiento: Evaluación de impactos indirectos y en cadena de valor",
        description: "¿Ha evaluado la organización los impactos indirectos sobre biodiversidad generados a través de su cadena de suministro, especialmente en categorías de aprovisionamiento de alto riesgo como alimentos, bebidas, productos de spa y materiales de construcción?",
        guidance: "Los impactos indirectos son frecuentemente más significativos que los directos en el sector hotelero. El GRI 101-4 espera que se evalúen: el riesgo de deforestación asociado a la cadena alimentaria (aceite de palma, soja, carne de vacuno, cacao, café), la sobreexplotación pesquera vinculada a la carta del restaurante, el uso de flora protegida en arreglos florales y decoración, los impactos de la construcción (canteras, extracción de áridos), y el impacto del transporte de huéspedes sobre corredores ecológicos. Se recomienda utilizar la herramienta ENCORE de UNEP-WCMC para mapear las dependencias y los impactos por sector económico, y el análisis LEAP del TNFD para evaluar la exposición de la cadena de valor a riesgos de biodiversidad.",
        weight: 0.25,
        compliance: 20,
        evidenceItems: ["Análisis ENCORE de dependencias e impactos por categoría de compra", "Screening de proveedores de alto riesgo (aceite de palma, pesca, madera)", "Certificaciones de cadena de suministro (FSC, MSC, Rainforest Alliance, ASC)", "Evaluación de impacto de turismo en corredores ecológicos locales"],
        regulation: "GRI 101-4 (2023) · ENCORE UNEP-WCMC · TNFD LEAP Phase Locate · ESRS E4 paras. 17-19"
      },
      {
        id: "101-4-c",
        label: "Requerimiento: Impactos positivos y contribuciones a la biodiversidad",
        description: "¿Identifica la organización también sus impactos positivos sobre la biodiversidad, incluyendo restauración de hábitats, creación de refugios para fauna, gestión de jardines con plantas autóctonas y apoyo a programas de conservación?",
        guidance: "El GRI 101-4 no solo exige identificar impactos negativos, sino también los positivos, que son igualmente relevantes para evaluar la contribución neta a la biodiversidad. Para hoteles, las contribuciones positivas pueden incluir: instalación de hoteles de insectos y cajas nido para aves, creación de jardines con plantas nativas que sirven de refugio a polinizadores, gestión de zonas ajardinadas sin pesticidas, financiación de proyectos de conservación locales, participación en programas de custodia del territorio, y apoyo a investigación científica sobre biodiversidad local. Cuantificar estos impactos positivos (en m² de hábitat favorable, nº de especies beneficiadas, etc.) permite calcular la contribución neta y comunicar de forma más completa el desempeño en biodiversidad.",
        weight: 0.20,
        compliance: 45,
        evidenceItems: ["Inventario de contribuciones positivas a biodiversidad con métricas", "Registros de programas de jardinería ecológica (polinizadores, aves)", "Informe de participación en proyectos de conservación", "Cálculo de Balance Neto de Biodiversidad (BNG) si aplicable"],
        regulation: "GRI 101-4 (2023) · ESRS E4 · Metodología BNG (DEFRA UK) · Natural Capital Protocol"
      },
      {
        id: "101-4-d",
        label: "Requerimiento: Metodología y alcance de la evaluación",
        description: "¿Describe la organización la metodología utilizada para identificar y evaluar los impactos sobre biodiversidad, incluyendo el alcance geográfico, temporal y de la cadena de valor considerado?",
        guidance: "La credibilidad de la evaluación de impactos depende de la robustez de la metodología empleada. El GRI espera que se informe sobre: qué metodología se ha utilizado (IBAT, ENCORE, TNFD LEAP, BNG, Biodiversity Footprint Calculator, o metodología propia), cuál es el alcance geográfico (solo terrenos propios, área de influencia de 1km, 5km, cuenca hidrográfica completa), qué período temporal se ha considerado, si se ha contado con expertos externos (ecólogos, biólogos), y con qué frecuencia se actualiza la evaluación. Para propiedades en o cerca de áreas protegidas o Áreas Clave de Biodiversidad (KBA), se requiere una evaluación más detallada realizada por especialistas.",
        weight: 0.15,
        compliance: 25,
        evidenceItems: ["Documento metodológico de evaluación de impactos en biodiversidad", "Alcance geográfico definido y justificado por propiedad", "CV o credenciales del equipo o consultores externos de biodiversidad", "Frecuencia y calendario de actualización de las evaluaciones"],
        regulation: "GRI 101-4 (2023) · TNFD LEAP Framework · SBTN Step 2 · ESRS E4-IRO-1"
      },
      {
        id: "101-4-e",
        label: "Requerimiento: Priorización de impactos materiales",
        description: "¿Ha priorizado la organización sus impactos sobre la biodiversidad en función de su materialidad, considerando la gravedad (escala, alcance, carácter irremediable) y la probabilidad de ocurrencia?",
        guidance: "No todos los impactos tienen la misma relevancia. El GRI 101-4 espera que la organización aplique criterios de materialidad para priorizar: impactos en áreas de alto valor de conservación (KBA, Natura 2000, Patrimonio Natural UNESCO), impactos irreversibles o de larga duración, impactos de gran escala geográfica, e impactos sobre especies amenazadas (IUCN Categorías CR, EN, VU). Para hoteles, una matriz de materialidad de biodiversidad debería posicionar cada impacto identificado según su gravedad y probabilidad, para focalizar recursos en los más críticos. Esta priorización debe ser revisada periódicamente y cuando se produzcan cambios significativos en las operaciones.",
        weight: 0.10,
        compliance: 30,
        evidenceItems: ["Matriz de materialidad de biodiversidad por propiedad", "Clasificación de impactos por gravedad e irreversibilidad", "Análisis de proximidad a KBA y áreas Natura 2000 (IBAT report)", "Lista roja IUCN de especies potencialmente afectadas"],
        regulation: "GRI 101-4 (2023) · TNFD LEAP Phase Evaluate · ESRS E4-IRO-1 · IBAT Alliance"
      }
    ]
  },

  {
    code: "101-5", area: "E", topic: "Biodiversidad", risk: "High", weight: 0.12,
    title: "Ubicaciones con impactos sobre la biodiversidad",
    question: "¿Ha identificado el hotel todas las ubicaciones operativas que se encuentran en zonas de alto valor ecológico o en su área de influencia, y evalúa y gestiona activamente los impactos específicos sobre biodiversidad en dichas localizaciones?",
    metric: "Nº propiedades en o adyacentes a áreas protegidas / KBA / Natura 2000; % propiedades con plan de gestión específico para biodiversidad sensible; distancia mínima a área protegida (km)",
    evidence: "Análisis IBAT (Integrated Biodiversity Assessment Tool), mapas de proximidad a áreas protegidas, informes TNFD por ubicación, evaluaciones de impacto ambiental con componente biodiversidad",
    hotelKPI: "Sensitive Area Exposure Index (SAEI)",
    benchmark: "100% propiedades en/near áreas sensibles con plan de gestión específico; informe IBAT actualizado anualmente",
    compliance: 42,
    details: [
      {
        id: "101-5-a",
        label: "Requerimiento: Inventario de ubicaciones en áreas sensibles",
        description: "¿Dispone la organización de un inventario completo de todas sus ubicaciones operativas que se encuentran dentro o en la zona de influencia de áreas protegidas, Áreas Clave de Biodiversidad (KBA), sitios Ramsar, Natura 2000, u otras zonas de alto valor ecológico?",
        guidance: "El GRI 101-5 requiere que la organización conozca con precisión su exposición geográfica a zonas sensibles desde el punto de vista de la biodiversidad. Para hoteles, las categorías relevantes son: áreas protegidas IUCN (categorías I-VI), Áreas Clave de Biodiversidad (KBA definidas por IUCN), sitios Ramsar de humedales, sitios Natura 2000 (ZEC y ZEPA en Europa), Reservas de la Biosfera UNESCO, Patrimonio Natural de la Humanidad, hábitats prioritarios (bosques mediterráneos, marismas, dunas costeras, riberas fluviales) y corredores ecológicos nacionales o regionales. Se recomienda utilizar la herramienta IBAT (Integrated Biodiversity Assessment Tool) para obtener informes estandarizados de proximidad a estas áreas. El umbral habitual considerado es 10 km desde el perímetro de la propiedad, aunque para impactos hídricos el alcance puede ser mayor (cuenca hidrográfica completa).",
        weight: 0.30,
        compliance: 55,
        evidenceItems: ["Informe IBAT por propiedad (actualizado <12 meses)", "Mapa GIS de proximidad a áreas protegidas y KBA", "Distancias documentadas a Natura 2000, Ramsar, Reservas Biosfera", "Análisis de corredores ecológicos en área de influencia"],
        regulation: "GRI 101-5 (2023) · IBAT Alliance · IUCN Protected Areas · Natura 2000 Network · TNFD Annex 4"
      },
      {
        id: "101-5-b",
        label: "Requerimiento: Caracterización del estado de biodiversidad por ubicación",
        description: "¿Caracteriza la organización el estado de biodiversidad de cada ubicación sensible, incluyendo las especies presentes, el estado de conservación de los hábitats y los valores ecológicos singulares del entorno?",
        guidance: "Más allá de saber si se está cerca de un área protegida, el GRI 101-5 espera que se comprenda el valor ecológico específico de cada localización. Para hoteles esto implica: inventario de flora y fauna en terrenos propios y área de influencia inmediata, estado de conservación de los hábitats presentes (según Directiva Hábitats o evaluaciones nacionales), presencia de especies en la Lista Roja de IUCN o catálogos nacionales de especies amenazadas, identificación de funciones ecológicas relevantes (zona de cría de aves, corredor de fauna, zona de freza de peces, polinización de cultivos locales). Esta caracterización puede realizarse mediante inventarios propios realizados por naturalistas, consulta de bases de datos abiertas (GBIF, iNaturalist, SINAMBIO), o contratando consultores especializados en biología de campo.",
        weight: 0.25,
        compliance: 40,
        evidenceItems: ["Inventario de flora y fauna por propiedad (con metodología)", "Lista de especies amenazadas presentes (IUCN + catálogo nacional)", "Mapa de hábitats con estado de conservación", "Registro en bases de datos abiertas (GBIF, iNaturalist)"],
        regulation: "GRI 101-5 (2023) · IUCN Red List · GBIF · Directiva Hábitats 92/43/CEE · ESRS E4-5"
      },
      {
        id: "101-5-c",
        label: "Requerimiento: Impactos específicos por ubicación sensible",
        description: "¿Evalúa la organización los impactos específicos de sus operaciones sobre los valores de biodiversidad de cada ubicación sensible identificada, considerando las características particulares del ecosistema local?",
        guidance: "Cada ubicación sensible tiene características únicas que determinan qué impactos son más relevantes. El GRI 101-5 exige una evaluación específica por ubicación, no genérica. Por ejemplo: un hotel en costa mediterránea debe evaluar el impacto sobre la posidonia oceánica (hábitat prioritario Natura 2000), la nidificación de aves marinas y la fragmentación del paisaje litoral; un hotel de montaña en el Pirineo debe evaluar el impacto sobre corredores de fauna (oso, lobo, linx), caudales ecológicos de ríos de montaña y hábitats alpinos; un hotel urbano con jardines históricos debe evaluar el impacto sobre polinizadores urbanos y la conectividad de la red verde. Esta especificidad es la que permite diseñar medidas de gestión verdaderamente efectivas.",
        weight: 0.25,
        compliance: 30,
        evidenceItems: ["Evaluación de impacto específica por ubicación sensible", "Análisis de caudales ecológicos para propiedades en ríos", "Estudio de posidonia para propiedades costeras mediterráneas", "Evaluación de conectividad ecológica para propiedades rurales"],
        regulation: "GRI 101-5 (2023) · TNFD LEAP Phase Assess · Directiva Marco Agua 2000/60/CE · ESRS E4"
      },
      {
        id: "101-5-d",
        label: "Requerimiento: Planes de gestión específicos para ubicaciones sensibles",
        description: "¿Ha desarrollado la organización planes de gestión de biodiversidad específicos para cada ubicación en área sensible, con medidas adaptadas a las características ecológicas locales y con objetivos medibles?",
        guidance: "La identificación de impactos en ubicaciones sensibles debe traducirse en planes de gestión concretos y medibles. El GRI espera que para cada propiedad en zona sensible exista un plan que incluya: descripción del valor ecológico a proteger, medidas específicas de gestión (p.ej. calendario de poda fuera de período de nidificación, zonas de exclusión de actividades turísticas, protocolos de gestión de residuos especiales), objetivos medibles y plazos, responsable de implementación, y mecanismo de seguimiento. Estos planes deben elaborarse con participación de expertos en ecología local y, cuando proceda, en consulta con las administraciones de los espacios naturales protegidos adyacentes.",
        weight: 0.20,
        compliance: 35,
        evidenceItems: ["Plan de gestión de biodiversidad por propiedad en área sensible", "Calendario de actividades con restricciones estacionales (nidificación, etc.)", "Protocolos específicos de gestión (iluminación, ruido, residuos) por hábitat", "Acuerdos de colaboración con gestores de espacios naturales adyacentes"],
        regulation: "GRI 101-5 (2023) · Planes de Gestión Natura 2000 · ESRS E4-4 · TNFD Action & Targets"
      }
    ]
  },

  {
    code: "101-6", area: "E", topic: "Biodiversidad", risk: "High", weight: 0.12,
    title: "Impulsores directos de la pérdida de biodiversidad",
    question: "¿Ha analizado el hotel la contribución de sus actividades a cada uno de los cinco impulsores directos de pérdida de biodiversidad identificados por el IPBES (cambio de uso del suelo y mar, sobreexplotación directa, cambio climático, contaminación y especies exóticas invasoras)?",
    metric: "Puntuación de contribución (alta/media/baja/nula) a cada uno de los 5 impulsores IPBES; evolución anual de los indicadores proxy de cada impulsor",
    evidence: "Análisis de impulsores IPBES por propiedad, inventario de emisiones GHG (vínculo con cambio climático), registros de uso de suelo, auditorías de especies invasoras, inventario de sustancias contaminantes utilizadas",
    hotelKPI: "Direct Driver Contribution Score (5 dimensiones IPBES)",
    benchmark: "Contribución alta: 0 impulsores; contribución media: ≤2 impulsores; plan de reducción para todos los impulsores identificados",
    compliance: 35,
    details: [
      {
        id: "101-6-a",
        label: "Requerimiento: Cambio de uso del suelo y del mar",
        description: "¿Evalúa la organización el impacto de sus actividades sobre el uso del suelo, incluyendo la conversión de hábitats naturales, la impermeabilización, la fragmentación del paisaje y, para propiedades costeras, los impactos sobre el fondo marino?",
        guidance: "El cambio de uso del suelo es el principal impulsor de pérdida de biodiversidad a nivel global según el IPBES. Para el sector hotelero, las actividades que contribuyen a este impulsor son: construcción de nuevas instalaciones sobre suelo natural (deforestación, eliminación de matorral, drenaje de humedales), ampliación de aparcamientos y superficies pavimentadas, diseño de jardines con especies exóticas que sustituyen a la vegetación autóctona, y para resorts costeros, anclaje en praderas de posidonia o construcción de espigones y diques. El GRI 101-6 exige cuantificar la superficie afectada por cada tipo de cambio de uso, expresada en m² o ha, y diferenciando entre impactos históricos (ya consolidados), actuales (en curso en operaciones) y futuros previstos (proyectos en cartera). Adicionalmente, se debe evaluar si la intensificación del uso turístico en las áreas naturales circundantes genera una presión indirecta sobre los ecosistemas.",
        weight: 0.20,
        compliance: 45,
        evidenceItems: ["Mapa de usos del suelo histórico vs. actual por propiedad (SIG)", "Superficie impermeable total y % sobre superficie total", "Inventario de hábitats convertidos con fecha y superficie (ha)", "Para resorts costeros: estudio de impacto sobre posidonia y bentos"],
        regulation: "GRI 101-6 (2023) · IPBES Driver 1 · Directiva Hábitats · ESRS E4 · EU Soil Strategy 2030"
      },
      {
        id: "101-6-b",
        label: "Requerimiento: Sobreexplotación directa de recursos naturales",
        description: "¿Evalúa la organización si sus actividades contribuyen a la sobreexplotación de recursos naturales, incluyendo la extracción de agua subterránea, la pesca de especies en riesgo en restauración, la utilización de maderas sin certificación FSC o productos naturales no sostenibles?",
        guidance: "La sobreexplotación es el segundo impulsor más importante de pérdida de biodiversidad. Para hoteles, las áreas de riesgo son: (1) AGUA: extracción de agua subterránea en exceso de la recarga natural del acuífero, especialmente relevante en destinos de sol y playa en cuencas mediterráneas con estrés hídrico; (2) PESCA Y ACUICULTURA: presencia en la carta de especies sobreexplotadas según los catálogos de FAO, MSC o WWF Seafood Guide; (3) MADERA Y PAPEL: uso de madera o mobiliario sin certificación FSC/PEFC en construcción y decoración; (4) PLANTAS ORNAMENTALES: adquisición de plantas o semillas silvestres recolectadas directamente de la naturaleza; (5) MINERALES Y ROCAS: uso de áridos, piedras ornamentales o materiales de extracción sin certificación de sostenibilidad. Se recomienda implementar una política de compras responsables que aborde específicamente estos riesgos.",
        weight: 0.20,
        compliance: 40,
        evidenceItems: ["Política de compras sostenibles con criterios de no sobreexplotación", "Lista de especies de pesca permitidas/prohibidas en el restaurante (MSC/WWF)", "Certificados FSC/PEFC para madera utilizada en construcción y mobiliario", "Evaluación de extracción de agua vs. recarga del acuífero local"],
        regulation: "GRI 101-6 (2023) · IPBES Driver 2 · MSC Standard · FSC/PEFC · ESRS E4 · FAO SOFIA Report"
      },
      {
        id: "101-6-c",
        label: "Requerimiento: Cambio climático como impulsor de pérdida de biodiversidad",
        description: "¿Reconoce la organización la contribución de sus emisiones de GEI a la pérdida de biodiversidad por cambio climático, y ha evaluado cómo el cambio climático afecta a los ecosistemas locales donde opera?",
        guidance: "El cambio climático es el tercer impulsor de pérdida de biodiversidad, aunque su importancia relativa está aumentando rápidamente según el IPBES. El GRI 101-6 espera que la organización establezca el nexo entre su huella de carbono y los impactos sobre biodiversidad, y que evalúe los riesgos físicos sobre los ecosistemas locales donde opera. Para hoteles, esto implica: cuantificar las emisiones Scope 1+2+3 y vincularlas con el objetivo de limitar el calentamiento a 1,5°C para proteger los ecosistemas más vulnerables (arrecifes de coral, ecosistemas polares, glaciares), evaluar el riesgo de cambio en la fenología local (adelanto de floraciones, cambios en migraciones de aves, alteración de la reproducción de anfibios) que puede afectar a la experiencia del huésped, y considerar el riesgo físico de blanqueamiento de arrecifes, desplazamiento de especies de interés turístico, o pérdida de paisajes nevados en destinos de montaña.",
        weight: 0.20,
        compliance: 38,
        evidenceItems: ["Huella de carbono Scope 1+2+3 y vínculo con biodiversidad", "Evaluación de riesgo físico climático sobre ecosistemas locales", "Análisis de escenarios climáticos (RCP 2.6, 4.5, 8.5) para ecosistemas de destino", "Targets SBTi alineados con protección de biodiversidad climáticamente sensible"],
        regulation: "GRI 101-6 (2023) · IPBES-IPCC Joint Report 2021 · TCFD · ESRS E1 y E4 · Paris Agreement Art. 2.1c"
      },
      {
        id: "101-6-d",
        label: "Requerimiento: Contaminación como impulsor de pérdida de biodiversidad",
        description: "¿Evalúa la organización el impacto de los distintos tipos de contaminación generados por sus actividades sobre los ecosistemas locales, incluyendo contaminación química, lumínica, acústica y plástica?",
        guidance: "La contaminación es el cuarto impulsor de pérdida de biodiversidad y tiene múltiples dimensiones relevantes para el sector hotelero: (1) CONTAMINACIÓN QUÍMICA: biocidas, herbicidas y pesticidas utilizados en jardines que se filtran al suelo y las aguas; productos de limpieza con compuestos que afectan la vida acuática; cremas solares con oxibenzona que dañan los arrecifes de coral en destinos de buceo; (2) CONTAMINACIÓN LUMÍNICA: iluminación exterior excesiva o mal dirigida que desorita a insectos nocturnos, afecta la reproducción de tortugas marinas en playas de nidificación, e interfiere en la navegación de aves migratorias; (3) CONTAMINACIÓN ACÚSTICA: música ambiental en jardines y zonas exteriores que perturba la comunicación de aves y anfibios durante períodos críticos; (4) CONTAMINACIÓN PLÁSTICA: residuos sólidos y microplásticos que afectan a fauna terrestre y marina. Para cada tipo de contaminación debe evaluarse la fuente, el receptor ecológico potencialmente afectado y la magnitud del impacto.",
        weight: 0.20,
        compliance: 30,
        evidenceItems: ["Inventario de biocidas y pesticidas utilizados (con ficha ecotoxicológica SDS)", "Política de gestión de iluminación exterior (cronograma, intensidad, dirección)", "Medición de contaminación lumínica en terrenos (SQM/arcsec²)", "Plan de eliminación de plásticos de un solo uso (alineado con Directiva SUP)", "Auditoría de productos de limpieza con criterio ecotoxicológico (Ecolabel)"],
        regulation: "GRI 101-6 (2023) · IPBES Driver 4 · Directiva SUP 2019/904 · Reglamento Biocidas · ESRS E2"
      },
      {
        id: "101-6-e",
        label: "Requerimiento: Especies exóticas invasoras",
        description: "¿Evalúa y gestiona la organización el riesgo de introducción o propagación de especies exóticas invasoras (EEI) a través de sus actividades, incluyendo jardinería, importación de flora para eventos, transporte de huéspedes y materiales?",
        guidance: "Las especies exóticas invasoras son el quinto impulsor de pérdida de biodiversidad. Para el sector hotelero, los vectores de introducción de EEI más relevantes son: uso de plantas ornamentales exóticas invasoras en jardines (cortaderia selloana o 'plumero', ailanthus altissima, robinia pseudoacacia, opuntia, etc.), importación de flores y plantas para decoración de eventos (incluyendo variedades con potencial invasor), contaminación de suelas de calzado o equipamiento de huéspedes que practican senderismo, aguas de lastre o incrustaciones en embarcaciones de resorts náuticos, y adquisición de animales exóticos para entretenimiento. El Reglamento UE 1143/2014 sobre EEI establece una lista de especies de preocupación de la Unión cuya introducción o liberación está prohibida, lista que debe ser conocida por el departamento de jardinería y compras.",
        weight: 0.20,
        compliance: 25,
        evidenceItems: ["Inventario de flora ornamental con screening de EEI (Reglamento UE 1143/2014)", "Protocolo de gestión de EEI detectadas en terrenos (erradicación)", "Formación de personal de jardinería en identificación y gestión de EEI", "Medidas de bioseguridad para turismo de naturaleza (limpieza de calzado, equipamiento)"],
        regulation: "GRI 101-6 (2023) · IPBES Driver 5 · Reglamento UE 1143/2014 sobre EEI · ESRS E4 · IUCN Invasive Species Specialist Group"
      }
    ]
  },

  {
    code: "101-7", area: "E", topic: "Biodiversidad", risk: "High", weight: 0.11,
    title: "Cambios en el estado de la biodiversidad",
    question: "¿Monitorea el hotel los cambios en el estado de la biodiversidad en sus áreas de influencia y puede atribuir mejoras o deterioros observados a sus actividades de gestión, reportando los resultados con métricas cuantitativas verificables?",
    metric: "Índice de Integridad Biótica (IBI) o equivalente; tendencia de abundancia de especies indicadoras; m² de hábitat en estado favorable vs. desfavorable; cambio neto en biodiversidad (BNG score)",
    evidence: "Informes de monitoreo plurianuales de biodiversidad, inventarios de especies con metodología estandarizada, informes de auditoría externa, reportes a administraciones de espacios naturales, datos verificados por tercero independiente",
    hotelKPI: "Biodiversity Net Change Index (BNCI)",
    benchmark: "Tendencia positiva neta; IBI ≥ estado de referencia año base; BNG score ≥ 100% (no pérdida neta)",
    compliance: 25,
    details: [
      {
        id: "101-7-a",
        label: "Requerimiento: Sistema de monitoreo de biodiversidad con métricas cuantitativas",
        description: "¿Dispone la organización de un sistema de monitoreo de biodiversidad con indicadores cuantitativos estandarizados, metodología reproducible y periodicidad definida, que permita detectar cambios en el estado de los ecosistemas a lo largo del tiempo?",
        guidance: "El GRI 101-7 es el requisito más exigente desde el punto de vista técnico, ya que requiere datos cuantitativos sobre el estado de la biodiversidad. Para hoteles, los indicadores más accesibles y relevantes son: (1) INDICADORES DE ESPECIES: abundancia y riqueza de polinizadores (abejas, mariposas) en jardines y zonas verdes, utilizando transectos estandarizados (Pollard Walk, Transecto de mariposas); presencia/ausencia de aves indicadoras de calidad ambiental (Índice SACRE/NFOA); diversidad de anfibios en estanques y zonas húmedas (método de escucha nocturna); (2) INDICADORES DE HÁBITAT: porcentaje de superficie con vegetación autóctona vs. exótica, cobertura de vegetación natural, estado de conservación de zonas riparias; (3) INDICADORES FUNCIONALES: producción de servicios ecosistémicos (polinización, calidad del agua, regulación climática local). Se recomienda establecer un año base con inventario completo y realizar seguimiento anual con la misma metodología para detectar tendencias.",
        weight: 0.25,
        compliance: 25,
        evidenceItems: ["Protocolo de monitoreo de biodiversidad con metodología estandarizada", "Base de datos de inventarios históricos (año base + seguimiento anual)", "Formación del personal en técnicas de monitoreo o contratos con biólogos", "Participación en programas de ciencia ciudadana (GBIF, iNaturalist, SEO/BirdLife)"],
        regulation: "GRI 101-7 (2023) · ESRS E4-6 · TNFD Metrics Pillar · IUCN SSC Guidelines · IPBES Indicators"
      },
      {
        id: "101-7-b",
        label: "Requerimiento: Estado y tendencia de especies y hábitats",
        description: "¿Informa la organización sobre el estado actual y la tendencia observada en el estado de conservación de las especies y hábitats presentes en sus áreas de influencia, diferenciando entre tendencias positivas, negativas y neutras?",
        guidance: "Más allá de medir, el GRI 101-7 exige interpretar y comunicar las tendencias observadas. Para hoteles, el reporte debe incluir: tendencia de la riqueza de especies (nº de especies observadas en inventarios sucesivos), cambios en la abundancia de especies de interés (p.ej. evolución de la colonia de murciélagos en el edificio, número de nidos de golondrina, abundancia de mariposas en jardines), estado de conservación de hábitats clave (mejora, estabilidad o deterioro), y comparación con el estado de referencia del año base o con indicadores regionales o nacionales disponibles. La presentación de datos en gráficos de tendencia plurianuales, con análisis estadístico cuando sea posible, refuerza la credibilidad del reporte. También deben comunicarse las limitaciones de los datos (sesgo de detección, variabilidad anual natural) para no sobrestimar ni subestimar los cambios reales.",
        weight: 0.25,
        compliance: 20,
        evidenceItems: ["Gráficos de tendencia plurianuales de indicadores de biodiversidad", "Análisis estadístico de tendencias (donde sea posible)", "Comparación con indicadores regionales/nacionales de referencia", "Informe de estado de hábitats con cartografía actualizada"],
        regulation: "GRI 101-7 (2023) · ESRS E4-6 · IUCN Red List Criteria · Habitats Directive Art. 17 · TNFD Core Metrics"
      },
      {
        id: "101-7-c",
        label: "Requerimiento: Atribución de cambios a las actividades de la organización",
        description: "¿Intenta la organización atribuir, al menos parcialmente, los cambios observados en el estado de biodiversidad a sus propias actividades de gestión, distinguiendo entre cambios debidos a sus acciones y los debidos a factores externos?",
        guidance: "La atribución de cambios en biodiversidad es metodológicamente compleja, pero el GRI 101-7 espera un esfuerzo razonado para vincular los datos de monitoreo con las acciones de gestión. Esto se puede hacer mediante: comparación antes/después de implementar una medida de gestión (p.ej. aumento de polinizadores tras eliminar el uso de pesticidas y plantar flores autóctonas), comparación dentro/fuera del área gestionada (p.ej. mayor diversidad de aves en la zona del hotel que tiene jardines naturalizados vs. zonas con césped intensivo en el entorno), análisis de correlación entre indicadores de gestión y biodiversidad (p.ej. correlación entre reducción de pesticidas y aumento de insectos), y uso de grupos de control cuando sea posible. Es importante reconocer explícitamente las limitaciones de la atribución y ser transparente sobre la incertidumbre.",
        weight: 0.20,
        compliance: 20,
        evidenceItems: ["Estudio antes/después de medidas de gestión clave con datos de biodiversidad", "Comparación de zonas con distinta intensidad de gestión (transectos pareados)", "Registro de cronología de medidas de gestión vs. datos de monitoreo", "Evaluación de factores confusores externos documentada"],
        regulation: "GRI 101-7 (2023) · TNFD Annex 5 Metrics · Natural Capital Protocol · SBTN Measurement Guidance"
      },
      {
        id: "101-7-d",
        label: "Requerimiento: Cálculo de cambio neto en biodiversidad (BNG/BNC)",
        description: "¿Calcula la organización el cambio neto en biodiversidad (Biodiversity Net Gain/Net Change) integrando los impactos negativos y las acciones positivas para determinar si su balance neto sobre la biodiversidad es positivo, neutro o negativo?",
        guidance: "El Balance Neto de Biodiversidad (BNG, Biodiversity Net Gain) es el indicador de síntesis que permite evaluar si la organización contribuye a la meta de No Pérdida Neta o de Ganancia Neta de Biodiversidad. La metodología más utilizada en Europa es la Biodiversity Net Gain Metric desarrollada por Natural England (DEFRA), que cuantifica las unidades de hábitat perdidas y ganadas en función de la superficie, el tipo de hábitat, su estado de conservación y su singularidad. Para hoteles, el cálculo integra: pérdidas por conversión de hábitats, degradación por contaminación, perturbación o fragmentación (con descuento por irreversibilidad y tiempo de recuperación), y ganancias por restauración, mejora del estado de conservación, creación de nuevos hábitats y acciones de compensación externa. Un BNG > 100% indica ganancia neta; = 100% indica no pérdida neta; < 100% indica pérdida neta no compensada. Aunque este cálculo es complejo, su realización por primera vez establece la línea base para mejoras futuras.",
        weight: 0.15,
        compliance: 15,
        evidenceItems: ["Cálculo BNG con metodología documentada (DEFRA metric o equivalente)", "Desglose de unidades de hábitat perdidas y ganadas", "Verificación del cálculo BNG por ecólogo independiente", "Evolución del BNG score en el tiempo"],
        regulation: "GRI 101-7 (2023) · DEFRA BNG Metric · ESRS E4 · SBTN Area-based Targets · EU Nature Restoration Law Art. 10"
      },
      {
        id: "101-7-e",
        label: "Requerimiento: Verificación independiente de datos de biodiversidad",
        description: "¿Son los datos de monitoreo y los indicadores de cambio en biodiversidad verificados o revisados por terceros independientes, especialmente para propiedades ubicadas en zonas sensibles o con impactos de alta materialidad?",
        guidance: "La verificación independiente aumenta significativamente la credibilidad de los datos de biodiversidad reportados. El GRI 101-7 espera que se informe sobre el nivel de aseguramiento externo aplicado. Para hoteles, esto puede materializarse en: contratación de consultoras especializadas en ecología para revisar los inventarios y los cálculos de BNG, verificación integrada en auditorías ESG de tercero (p.ej. dentro del alcance de una verificación GRI o de un informe de sostenibilidad con nivel de aseguramiento limitado o razonable), certificaciones de tercera parte con componente de biodiversidad (ISO 14001, Green Key, Biosphere Hotel, Travelife), y participación en programas científicos de monitoreo regional donde los datos son revisados por investigadores independientes (p.ej. programas del CSIC, SEO/BirdLife, WWF). Debe especificarse qué datos han sido verificados externamente y cuáles son auto-declarados.",
        weight: 0.15,
        compliance: 30,
        evidenceItems: ["Contrato de verificación/auditoría de datos de biodiversidad con firma de ecólogo", "Alcance de biodiversidad en verificación ESG de tercero", "Certificaciones con criterios de biodiversidad verificados (Green Key, Biosphere)", "Participación en programas científicos de monitoreo regional"],
        regulation: "GRI 101-7 (2023) · ISAE 3000 · GRI Assurance Standards · ESRS LSME · Travelife Biodiversity Criteria"
      }
    ]
  },

  {
    code: "101-8", area: "E", topic: "Biodiversidad", risk: "Medium", weight: 0.10,
    title: "Servicios de los ecosistemas",
    question: "¿Ha identificado y evaluado el hotel su dependencia de los servicios ecosistémicos y los impactos que sus actividades generan sobre ellos, y ha implementado medidas para mantener o restaurar los servicios de los que más depende su negocio?",
    metric: "Nº de servicios ecosistémicos de dependencia alta/media identificados; % servicios con plan de gestión; valoración económica proxy de servicios ecosistémicos utilizados (€/año)",
    evidence: "Evaluación ENCORE o TNFD de dependencias de servicios ecosistémicos, valoración de capital natural, informes de dependencia hídrica, análisis de vulnerabilidad de servicios clave para el negocio hotelero",
    hotelKPI: "Ecosystem Services Dependency Score (ESDS)",
    benchmark: "100% servicios de dependencia alta evaluados; valoración de capital natural integrada en reporting financiero; plan de salvaguarda para servicios críticos",
    compliance: 33,
    details: [
      {
        id: "101-8-a",
        label: "Requerimiento: Identificación de servicios ecosistémicos de los que depende el negocio",
        description: "¿Ha identificado la organización los servicios ecosistémicos de los que dependen sus operaciones, diferenciando entre servicios de provisión, regulación, culturales y de soporte, y ha evaluado el grado de dependencia (alta, media, baja) para cada uno?",
        guidance: "Los servicios ecosistémicos son los beneficios que los ecosistemas proporcionan a las actividades humanas, clasificados según el Marco de Evaluación de Ecosistemas del Milenio (MEA) y el sistema CICES en cuatro grandes categorías: (1) SERVICIOS DE PROVISIÓN: agua dulce (el más crítico para hoteles, con alta dependencia del ciclo hidrológico natural), alimentos frescos de origen local y de temporada en restauración (dependencia de polinizadores, suelos fértiles, pesca sostenible), madera y fibras para construcción y textiles; (2) SERVICIOS DE REGULACIÓN: regulación del clima local (arbolado urbano que reduce la demanda de climatización), control de inundaciones (humedales que amortiguan avenidas cerca de propiedades), purificación del agua (ecosistemas riparios que filtran contaminantes antes de llegar a captaciones), control biológico de plagas (fauna auxiliar que reduce la necesidad de pesticidas); (3) SERVICIOS CULTURALES: belleza paisajística y naturaleza que constituyen el principal atractivo turístico (ecoturismo, turismo de naturaleza), experiencias de contacto con la naturaleza que generan bienestar en los huéspedes, identidad cultural y sentido del lugar vinculado a paisajes naturales; (4) SERVICIOS DE SOPORTE: ciclo de nutrientes que mantiene la fertilidad de los jardines, formación de suelo, producción primaria de biomasa. La herramienta ENCORE de UNEP-WCMC permite evaluar sistemáticamente las dependencias del sector hotelero por tipo de subproceso productivo.",
        weight: 0.25,
        compliance: 40,
        evidenceItems: ["Análisis ENCORE de dependencias por proceso productivo del hotel", "Mapa de servicios ecosistémicos en área de influencia", "Evaluación de dependencia (alta/media/baja) por servicio con justificación", "Identificación de proveedores naturales de cada servicio (cuencas, bosques, humedales)"],
        regulation: "GRI 101-8 (2023) · ENCORE UNEP-WCMC · TNFD LEAP Phase Locate · ESRS E4 · MEA Framework"
      },
      {
        id: "101-8-b",
        label: "Requerimiento: Impactos de las actividades sobre los servicios ecosistémicos",
        description: "¿Evalúa la organización cómo sus actividades afectan (positiva o negativamente) al mantenimiento y la calidad de los servicios ecosistémicos de los que depende, incluyendo los impactos en la cadena de valor?",
        guidance: "Identificar la dependencia no es suficiente: el GRI 101-8 también exige evaluar los impactos sobre los servicios ecosistémicos. Para hoteles, los impactos más relevantes son: (1) Sobre el CICLO DEL AGUA: la sobreextracción de agua subterránea puede reducir los caudales de los ríos y la humedad del suelo, degradando los ecosistemas que prestan el servicio de provisión de agua limpia del que el propio hotel depende; la contaminación de acuíferos por vertidos inadecuados afecta a la calidad del agua disponible; (2) Sobre la REGULACIÓN DEL CLIMA LOCAL: la impermeabilización y eliminación de árboles aumenta el efecto isla de calor urbano, incrementando la demanda de climatización; la eliminación de vegetación riparia aumenta el riesgo de inundaciones; (3) Sobre los SERVICIOS CULTURALES: la masificación turística puede degradar el atractivo paisajístico y natural que constituye la base del propio negocio, generando un círculo vicioso; (4) Sobre el CONTROL BIOLÓGICO: el uso de pesticidas elimina la fauna auxiliar (depredadores naturales de plagas), incrementando la dependencia de pesticidas sintéticos. Esta dimensión de retroalimentación entre los impactos del hotel sobre los ecosistemas y la disponibilidad futura de servicios ecosistémicos es fundamental para la sostenibilidad del negocio a largo plazo.",
        weight: 0.25,
        compliance: 25,
        evidenceItems: ["Análisis de retroalimentación entre impactos del hotel y disponibilidad de servicios ecosistémicos", "Evaluación de la huella hídrica (consumo vs. disponibilidad en cuenca)", "Modelización del riesgo de degradación de servicios ecosistémicos clave (escenarios)", "Mapa de flujos de servicios ecosistémicos desde proveedores naturales hasta el hotel"],
        regulation: "GRI 101-8 (2023) · TNFD LEAP Phase Assess · Natural Capital Protocol · ESRS E3 y E4 · WRI Aqueduct"
      },
      {
        id: "101-8-c",
        label: "Requerimiento: Valoración económica de los servicios ecosistémicos",
        description: "¿Ha realizado la organización una valoración económica o proxy de los servicios ecosistémicos de los que depende, para integrar el capital natural en la toma de decisiones empresariales y en el reporting financiero?",
        guidance: "La valoración económica de los servicios ecosistémicos convierte los beneficios de la naturaleza en términos comprensibles para la toma de decisiones empresarial y financiera. El GRI 101-8 alienta a las organizaciones a cuantificar esta dependencia económica. Para hoteles, los métodos más accesibles son: (1) COSTE DE SUSTITUCIÓN: ¿cuánto costaría reemplazar el servicio de purificación de agua por tecnología si se degradara el acuífero local? ¿Cuánto costaría la climatización adicional si desapareciera el arbolado urbano que regula la temperatura? (2) PRECIO DE MERCADO: valor de los productos alimentarios de calidad diferenciada que dependen de polinizadores o suelos fértiles; (3) COSTE EVITADO: el valor del control de plagas prestado por fauna auxiliar equivale al coste de los pesticidas que habría que utilizar sin ella; (4) DISPOSICIÓN A PAGAR: lo que los huéspedes pagan de más por una localización con entorno natural de calidad. La valoración no tiene que ser perfecta para ser útil: incluso una valoración aproximada ayuda a comunicar la importancia del capital natural y a justificar inversiones en su conservación.",
        weight: 0.20,
        compliance: 20,
        evidenceItems: ["Valoración económica proxy de servicios ecosistémicos críticos (€/año)", "Integración del capital natural en análisis de rentabilidad de inversiones ESG", "Informe de capital natural integrado (metodología IIRC o KPMG True Value)", "Comunicación del valor de servicios ecosistémicos en informe de sostenibilidad"],
        regulation: "GRI 101-8 (2023) · TNFD v1.0 · Natural Capital Coalition (TEEB for Business) · ESRS E4 · IFRS S2 · IPBES NEA"
      },
      {
        id: "101-8-d",
        label: "Requerimiento: Medidas para mantener y restaurar servicios ecosistémicos críticos",
        description: "¿Ha implementado la organización medidas concretas para mantener, mejorar o restaurar los servicios ecosistémicos críticos para su negocio, especialmente aquellos identificados con alto riesgo de degradación?",
        guidance: "La identificación de dependencias e impactos debe traducirse en acciones concretas de salvaguarda. El GRI 101-8 espera que para los servicios ecosistémicos de alta dependencia y alto riesgo se hayan diseñado e implementado medidas específicas. Para hoteles, estas medidas pueden incluir: (1) AGUA: participar en proyectos de restauración de cuencas hidrográficas aguas arriba (reforestación, restauración de riberas), instalar sistemas de captación de agua de lluvia, implementar riego de precisión en jardines para reducir la presión sobre el acuífero; (2) REGULACIÓN CLIMÁTICA: plantar arbolado autóctono en la propiedad y en espacios públicos adyacentes para maximizar el efecto de refrigeración evaporativa, crear cubiertas y fachadas vegetales que reduzcan la isla de calor; (3) CONTROL BIOLÓGICO: eliminar el uso de pesticidas y favorecer la fauna auxiliar (instalación de hoteles de insectos, cajas nido, plantación de flores para polinizadores y refugios de crisopas y coccinélidos); (4) SERVICIOS CULTURALES: contribuir activamente al mantenimiento de los paisajes naturales y culturales que atraen turismo de calidad, colaborando con administraciones locales en la gestión de los espacios naturales del entorno.",
        weight: 0.20,
        compliance: 35,
        evidenceItems: ["Plan de acción de servicios ecosistémicos con medidas específicas por servicio", "Proyectos de restauración de cuencas o hábitats vinculados a servicios críticos", "Presupuesto asignado a mantenimiento de servicios ecosistémicos (€/año)", "KPIs de seguimiento de la efectividad de las medidas por servicio"],
        regulation: "GRI 101-8 (2023) · EU Nature Restoration Law · ESRS E4-4 · TNFD Action Pillar · SBTN Nature Targets"
      },
      {
        id: "101-8-e",
        label: "Requerimiento: Integración en estrategia y reporting financiero",
        description: "¿Ha integrado la organización la dependencia de servicios ecosistémicos en su estrategia corporativa, gestión de riesgos y reporting financiero, comunicando a inversores y grupos de interés los riesgos materiales vinculados a la degradación de dichos servicios?",
        guidance: "La integración de los servicios ecosistémicos en la estrategia y el reporte financiero representa el nivel más avanzado de madurez en la gestión del capital natural, y es hacia donde apunta la convergencia entre el GRI 101-8, el TNFD y el futuro ISSB S3 (Nature). Para hoteles, esto implica: incluir los riesgos de degradación de servicios ecosistémicos en el mapa de riesgos corporativo, con evaluación de probabilidad e impacto financiero; incorporar el capital natural en los análisis de due diligence de nuevas adquisiciones o desarrollos inmobiliarios; comunicar a inversores y analistas financieros la exposición a riesgos de biodiversidad y los planes de mitigación, siguiendo el marco TNFD; considerar la degradación de servicios ecosistémicos en los análisis de escenarios y en los test de estrés ESG; e integrar la valoración del capital natural en los informes financieros siguiendo las guías del TNFD, ISSB y EU Taxonomy. Para cadenas hoteleras cotizadas, la divulgación de riesgos de biodiversidad está siendo crecientemente exigida por inversores institucionales (PRI, UNPRI) y agencias de rating ESG (MSCI, Sustainalytics, ISS).",
        weight: 0.10,
        compliance: 20,
        evidenceItems: ["Riesgos de biodiversidad/ecosistemas en mapa de riesgos corporativo", "Divulgación TNFD de riesgos y oportunidades relacionados con naturaleza", "Análisis de escenarios de degradación de servicios ecosistémicos", "Comunicación a inversores sobre exposición a riesgos de capital natural"],
        regulation: "GRI 101-8 (2023) · TNFD v1.0 · ISSB S3 (en desarrollo) · EU Taxonomy Art. 17 DNSHbiodiversity · PRI TNFD Guidance"
      }
    ]
  },

  {
    code: "102-1", area: "E", topic: "Cambio Climático", risk: "High", weight: 0.16,
    title: "Proceso para identificar y evaluar los riesgos, oportunidades e impactos climáticos",
    question: "¿Dispone el hotel de un proceso formal, periódico y documentado para identificar y evaluar los riesgos físicos y de transición del cambio climático, las oportunidades asociadas y los impactos reales y potenciales sobre sus operaciones, activos y cadena de valor?",
    metric: "% de riesgos climáticos físicos y de transición formalmente evaluados; horizonte temporal de análisis (corto/medio/largo plazo); nº de escenarios climáticos utilizados",
    evidence: "Análisis de riesgos climáticos (TCFD-aligned), evaluación de escenarios (1.5°C y 4°C), registros del proceso de materialidad climática, informes de la dirección de riesgos ESG",
    hotelKPI: "Climate Risk Coverage Rate · Nº escenarios climáticos evaluados",
    benchmark: "Análisis de ≥2 escenarios climáticos · 100% activos materiales evaluados · Revisión anual del proceso",
    compliance: 42,
    details: [
      {
        id: "102-1-a",
        label: "Proceso de identificación de riesgos y oportunidades climáticos",
        description: "¿Ha establecido el hotel un proceso formal y periódico —integrado en su ciclo de planificación estratégica— para identificar los riesgos físicos (agudos y crónicos) y de transición del cambio climático, así como las oportunidades climáticas, que sean materiales para su modelo de negocio hotelero?",
        guidance: "El GRI 102-1 exige describir el proceso —no solo los resultados— mediante el cual la organización detecta sus exposiciones climáticas. Para un hotel, los riesgos físicos agudos incluyen huracanes, inundaciones o golpes de calor extremo que dañen instalaciones o interrumpan operaciones; los crónicos abarcan el aumento de temperaturas medias (mayor consumo de climatización), la escasez hídrica, el aumento del nivel del mar o la erosión costera. Los riesgos de transición comprenden la subida del precio del carbono (EU ETS, CBAM), la endurecimiento de requisitos de eficiencia energética en edificios (Directiva EPBD revisada), cambios en preferencias de huéspedes hacia destinos con menor huella climática o pérdida de licencias para operar en zonas de alto riesgo. Las oportunidades incluyen la diferenciación competitiva mediante certificaciones verdes, el acceso a financiación sostenible (bonos verdes, préstamos vinculados a ESG) y la reducción de costes operativos vía eficiencia energética. El proceso debe tener una cadencia documentada (mínimo anual), responsables designados, y sus resultados deben alimentar la estrategia y el presupuesto.",
        weight: 0.30,
        compliance: 38,
        evidenceItems: ["Metodología documentada del proceso de identificación de riesgos climáticos con responsables y periodicidad", "Taxonomía de riesgos climáticos físicos y de transición aplicada al hotel (con definiciones y criterios)", "Actas de las reuniones del Comité de Riesgos ESG / Sostenibilidad donde se revisan riesgos climáticos", "Registro de riesgos climáticos identificados con clasificación por tipo, probabilidad e impacto potencial"],
        regulation: "GRI 102-1 (2025) · TCFD Recommendations (2017) Sección Riesgo · ESRS E1-9 paras. 64-68 · Reglamento UE Taxonomía (2020/852) Art. 10 · CSRD Directiva 2022/2464/UE Considerando 44"
      },
      {
        id: "102-1-b",
        label: "Análisis de escenarios climáticos",
        description: "¿Utiliza el hotel análisis de escenarios climáticos cuantitativos o cualitativos —que incluyan al menos un escenario de calentamiento limitado a 1,5–2°C y un escenario de calentamiento elevado (≥3–4°C)— para evaluar la resiliencia de su estrategia y activos ante diferentes trayectorias climáticas futuras?",
        guidance: "El análisis de escenarios es la herramienta central recomendada por el TCFD y requerida por el ESRS E1 y el GRI 102. Para hoteles, un escenario de transición ordenada (1,5°C) implicaría: carbono a 100-150 €/tCO2e en 2030, estándares EPBD que exigen renovación de edificios F/G antes de 2030, demanda de huéspedes premium por hoteles con certificación Net Zero, crecimiento del turismo sostenible en destinos con biodiversidad conservada. Un escenario de calentamiento elevado (4°C) implicaría: aumento de temperaturas en destinos mediterráneos que reduce la temporada alta (pico de calor en julio-agosto), mayor frecuencia de fenómenos meteorológicos extremos (temporadas de huracanes más intensas en el Caribe), escasez de agua en destinos del sur de Europa. Los escenarios deben referenciarse en fuentes reconocidas: IPCC AR6, IEA World Energy Outlook (NZE, APS, STEPS), RCP del IPCC. El horizonte temporal debe cubrir corto (0-3 años), medio (3-10 años) y largo plazo (>10 años), alineado con el ciclo de vida de los activos inmobiliarios del hotel.",
        weight: 0.35,
        compliance: 35,
        evidenceItems: ["Análisis de escenarios climáticos documentado con ≥2 escenarios (uno de transición, uno de calentamiento elevado)", "Descripción de los escenarios utilizados con fuente (IPCC, IEA-NZE, RCP) y horizonte temporal", "Evaluación de impacto de cada escenario sobre los ingresos, costes operativos y valor de activos del hotel", "Análisis de resiliencia estratégica: qué medidas garantizan la viabilidad del modelo de negocio en cada escenario"],
        regulation: "GRI 102-1 (2025) · TCFD Recommendations — Scenario Analysis Guidance · ESRS E1-9 para. 66 · IPCC AR6 SPM · IEA NZE Scenario 2050 · ISO 14091:2021 Adaptación al Cambio Climático"
      },
      {
        id: "102-1-c",
        label: "Integración del proceso en la gestión global de riesgos y materialidad",
        description: "¿Está el proceso de identificación y evaluación de riesgos climáticos integrado en el sistema general de gestión de riesgos del hotel (ERM), en el proceso de evaluación de materialidad ESG doble, y sus resultados se reflejan en la planificación estratégica y presupuestaria?",
        guidance: "La integración es el nivel de madurez más exigente del GRI 102-1. Un proceso aislado en el departamento de sostenibilidad tiene poco valor si no alimenta las decisiones de negocio. La integración real implica: (1) Que el registro de riesgos climáticos forme parte del mapa de riesgos corporativo (ERM), con la misma metodología de evaluación (probabilidad × impacto) que otros riesgos financieros u operativos; (2) Que la evaluación de doble materialidad (impactos de la empresa sobre el clima + impactos del clima sobre la empresa) sea el punto de partida del informe GRI y del ESRS, conforme a la CSRD; (3) Que los riesgos climáticos materiales se traduzcan en supuestos cuantitativos en el presupuesto (p.ej. provisión para coste de carbono, inversión en adaptación de instalaciones a condiciones climáticas futuras, prima de seguro ajustada); (4) Que los resultados del análisis de escenarios estén en la mesa del Consejo al aprobar el Plan Estratégico. Para hoteles con propiedades en múltiples destinos, el proceso debe contemplar la heterogeneidad geográfica de los riesgos.",
        weight: 0.35,
        compliance: 30,
        evidenceItems: ["Evidencia de integración del riesgo climático en el mapa de riesgos ERM corporativo (extracto del registro de riesgos)", "Resultado de la evaluación de doble materialidad climática (impactos vs. riesgos/oportunidades)", "Reflejo de supuestos climáticos en el presupuesto o plan estratégico (p.ej. coste de carbono proyectado, capex de adaptación)", "Informe o presentación al Consejo/Dirección con resultados del análisis de riesgos climáticos"],
        regulation: "GRI 102-1 (2025) · CSRD Directiva 2022/2464/UE Art. 19a — Doble Materialidad · ESRS 1 paras. 43-58 Doble Materialidad · TCFD — Risk Management Pillar · COSO-WBCSD Enterprise Risk Management Climate Integration"
      }
    ]
  },

  {
    code: "102-2", area: "E", topic: "Cambio Climático", risk: "High", weight: 0.15,
    title: "Riesgos físicos y de transición, oportunidades e impactos del cambio climático",
    question: "¿Identifica y describe el hotel los riesgos físicos y de transición climáticos materiales, las oportunidades asociadas y los impactos actuales y potenciales sobre sus operaciones, activos, cadena de valor y relaciones financieras, con cuantificación económica cuando sea posible?",
    metric: "Valor de activos expuestos a riesgo físico elevado (€); coste de carbono proyectado sobre el EBITDA (%); nº de oportunidades climáticas identificadas con estimación de valor",
    evidence: "Informe TCFD, análisis de exposición de activos a riesgo físico (geolocalización + datos climáticos), evaluación de impacto del precio del carbono en P&L, pipeline de oportunidades de inversión verde",
    hotelKPI: "Climate VaR (Value at Risk) · Porcentaje del EBITDA en riesgo climático · Oportunidades climáticas valoradas (€M)",
    benchmark: "100% activos inmuebles con evaluación de riesgo físico · Impacto carbono cuantificado en escenario 2030 y 2050 · ≥3 oportunidades climáticas identificadas y valoradas",
    compliance: 38,
    details: [
      {
        id: "102-2-a",
        label: "Riesgos físicos materiales (agudos y crónicos) sobre activos y operaciones",
        description: "¿Ha identificado el hotel los riesgos físicos climáticos materiales —distinguiendo entre riesgos agudos (fenómenos meteorológicos extremos) y crónicos (cambios graduales de largo plazo)— que afectan a sus propiedades, operaciones e infraestructuras, con indicación de la ubicación geográfica afectada y la ventana temporal de materialización?",
        guidance: "Los riesgos físicos son quizás los más tangibles para un hotel, especialmente si opera en destinos turísticos vulnerables. Para un hotel ubicado en el Mediterráneo, los riesgos crónicos más relevantes incluyen: aumento de temperaturas medias en verano (las islas griegas, sur de España y norte de África proyectan +2-3°C en 2050 en escenario RCP4.5, lo que reduce el confort térmico y eleva el consumo de climatización hasta un 30-40%), reducción de la disponibilidad de agua dulce (especialmente crítico en islas y destinos áridos), acidificación del océano y blanqueamiento de corales en destinos de turismo de buceo. Los riesgos agudos incluyen: ciclones e inundaciones costeras (hoteles del Caribe o del Golfo de México con VNI en zonas de huracanes), incendios forestales en destinos como el sur de Europa o California. Para cuantificar el riesgo físico, existen herramientas especializadas: los Physical Climate Risk modules de MSCI, los datos de Four Twenty Seven (ahora Moody's ESG), el servicio ClimateRisk de Munich Re o el Swiss Re CatNet. La metodología TCFD exige identificar el riesgo por activo y horizonte temporal.",
        weight: 0.30,
        compliance: 35,
        evidenceItems: ["Inventario de activos inmobiliarios del hotel con evaluación de exposición a riesgo físico por tipo y ubicación geográfica", "Datos de herramienta de screening de riesgo físico (MSCI, Moody's ESG, Swiss Re) con categoría de riesgo por propiedad", "Cuantificación del valor de activos expuestos a riesgo físico alto o muy alto (€ y % del total portfolio)", "Evaluación del impacto potencial en ingresos y costes operativos de los principales riesgos físicos en horizontes 2030 y 2050"],
        regulation: "GRI 102-2 (2025) · TCFD Recommendations — Physical Risk · ESRS E1-9 para. 64 · Reglamento SFDR Annexo I Indicadores PAI — Climate Physical Risks · ISO 14091:2021"
      },
      {
        id: "102-2-b",
        label: "Riesgos de transición (regulatorio, tecnológico, mercado y reputacional)",
        description: "¿Ha evaluado el hotel los riesgos de transición hacia una economía baja en carbono que son materiales para su modelo de negocio, incluyendo los riesgos regulatorios (precio del carbono, estándares de eficiencia), tecnológicos (obsolescencia de activos), de mercado (cambio en preferencias) y reputacionales?",
        guidance: "Los riesgos de transición para hoteles son numerosos y en rápida evolución. En el ámbito regulatorio, la Directiva Europea sobre Eficiencia Energética en Edificios (EPBD, revisión 2024) establece que los edificios de peor desempeño energético (clase F y G) deben renovarse: para el sector no residencial el plazo apunta a 2030. Un hotel con múltiples propiedades en clase energética baja enfrenta un riesgo de capex significativo (renovaciones de HVAC, fachadas, sistemas de agua caliente sanitaria) o, en el peor caso, de activos 'varados' (stranded assets). El EU ETS (Sistema de Comercio de Emisiones) podría expandirse al sector edificios (ETS2 desde 2027), lo que generaría un coste de carbono directo sobre el consumo de combustibles fósiles en calderas. En cuanto al mercado, los estudios muestran que los viajeros de negocio con políticas corporativas de viaje sostenible o los turistas de lujo con alta conciencia ambiental están mostrando preferencias crecientes por hoteles con certificaciones ambientales reconocidas (Green Key, Travelife Gold, LEED). Un hotel que no transite puede perder cuota de mercado en estos segmentos de alto valor. El riesgo reputacional incluye la exposición a acusaciones de greenwashing si las comunicaciones de sostenibilidad no están respaldadas por datos verificados.",
        weight: 0.35,
        compliance: 40,
        evidenceItems: ["Evaluación de impacto de la EPBD revisada sobre el portfolio de propiedades con estimación de capex de renovación", "Análisis de sensibilidad del P&L ante diferentes precios de carbono (EU ETS2) en 2027-2035", "Estudio de preferencias de los segmentos de clientes del hotel respecto a sostenibilidad y su evolución esperada", "Mapa de riesgos de transición clasificados por tipo (regulatorio, tecnológico, mercado, reputacional) con evaluación de materialidad"],
        regulation: "GRI 102-2 (2025) · TCFD Recommendations — Transition Risk · ESRS E1-9 para. 65 · EPBD Directiva 2024/1275/UE · EU ETS2 Directiva 2023/959/UE · Reglamento UE Taxonomía Art. 10 DNSH"
      },
      {
        id: "102-2-c",
        label: "Oportunidades climáticas identificadas y valoradas",
        description: "¿Ha identificado el hotel las oportunidades de negocio que surgen de la transición climática y del cambio en las condiciones físicas —incluyendo oportunidades de eficiencia en recursos, nuevos productos y servicios sostenibles, acceso a financiación verde y diferenciación de mercado— y las ha valorado económicamente?",
        guidance: "El GRI 102-2 no se limita a los riesgos: exige también identificar las oportunidades climáticas. Para un hotel, estas son múltiples y concretas. En eficiencia de recursos: la instalación de paneles solares puede generar ahorros de 80.000-200.000€/año en un hotel de 200-400 habitaciones, con payback de 6-8 años; la sustitución de calderas de gas por bombas de calor aerotérmicas puede reducir el consumo de gas natural en un 60-70%. En nuevos productos: el segmento 'eco-travel' o 'regenerative travel' crece con doble dígito anual; un hotel con certificación reconocida puede cobrar un premium de precio del 5-15% en ciertos segmentos; los eventos corporativos 'Scope 3 neutral' son una línea de negocio emergente donde el hotel puede ofrecer servicios de compensación certificada. En financiación: los préstamos vinculados a sostenibilidad (SLL) y los bonos verdes permiten financiar renovaciones de eficiencia con diferenciales (spreads) más bajos que la financiación convencional, en un rango de 5-20 puntos básicos. En mercado: los destinos climáticamente resilientes y los hoteles con alta eficiencia hídrica ganarán competitividad relativa frente a competidores en zonas de alto riesgo a medida que avanza el cambio climático.",
        weight: 0.35,
        compliance: 32,
        evidenceItems: ["Inventario de oportunidades climáticas identificadas con categoría (eficiencia, nuevos mercados, financiación, resiliencia)", "Valoración económica de las principales oportunidades (ahorro de costes proyectado, ingresos adicionales, reducción del coste de capital)", "Pipeline de proyectos de inversión verde priorizados por ROI climático-financiero", "Estrategia de posicionamiento del hotel en el segmento de turismo sostenible con KPIs de seguimiento"],
        regulation: "GRI 102-2 (2025) · TCFD Recommendations — Opportunities · ESRS E1-9 paras. 69-71 · Reglamento UE Taxonomía — Actividades que contribuyen sustancialmente · Principios de Bonos Verdes ICMA (2021)"
      }
    ]
  },

  {
    code: "102-3", area: "G", topic: "Cambio Climático", risk: "High", weight: 0.14,
    title: "Gobernanza del cambio climático",
    question: "¿Cuenta el hotel con estructuras de gobernanza claramente definidas para la supervisión y gestión del cambio climático, con roles y responsabilidades asignados a nivel del órgano de gobierno y de la alta dirección, y mecanismos de rendición de cuentas —incluida la vinculación de incentivos a objetivos climáticos— documentados y operativos?",
    metric: "% de reuniones del Consejo/Comité con punto de agenda climático; % de remuneración variable ligada a KPIs climáticos; nº de personas con responsabilidad climática designada",
    evidence: "Actas del Consejo de Administración con punto de agenda climático, política de remuneración con métricas ESG/climáticas, organigrama de gobernanza ESG, charter del Comité de Sostenibilidad",
    hotelKPI: "Board Climate Oversight Score · % Remuneración ESG-linked",
    benchmark: "≥4 reuniones/año con punto de agenda climático · ≥15% remuneración variable ligada a objetivos climáticos · Responsable climático C-Suite designado",
    compliance: 45,
    details: [
      {
        id: "102-3-a",
        label: "Supervisión del órgano de gobierno sobre el cambio climático",
        description: "¿Supervisa el órgano de gobierno del hotel (Consejo de Administración, Junta Directiva o equivalente) los asuntos relacionados con el cambio climático, con agenda específica, periodicidad documentada y acceso a información climática de calidad suficiente para tomar decisiones informadas?",
        guidance: "La supervisión del Consejo es el primer pilar de gobernanza del TCFD y del GRI 102-3. Para un hotel, esto implica: (1) Que el Consejo reciba, al menos anualmente, un informe específico sobre riesgos climáticos, avance hacia objetivos de descarbonización y resultados del análisis de escenarios —no meramente un capítulo en el informe de sostenibilidad, sino una presentación interactiva con preguntas del Consejo; (2) Que exista un comité del Consejo con mandato explícito sobre cambio climático (puede ser el Comité de Sostenibilidad, de Auditoría/Riesgo, o de Estrategia, pero el mandato climático debe estar en su charter); (3) Que los consejeros tengan la competencia necesaria: formación en cambio climático y finanzas climáticas, o acceso a asesores externos especializados; (4) Que el Consejo apruebe formalmente los objetivos climáticos, el plan de transición y las inversiones de adaptación significativas. En grupos hoteleros cotizados, la SEC (en EEUU) y la ESMA (en Europa) están aumentando el escrutinio regulatorio sobre la competencia climática del Consejo.",
        weight: 0.35,
        compliance: 42,
        evidenceItems: ["Actas de reuniones del Consejo de los últimos 12 meses con punto de agenda climático identificado", "Charter del Comité del Consejo con mandato explícito sobre cambio climático y riesgo ESG", "Evidencia de formación en cambio climático de los consejeros (programa formativo, asistencia a seminarios)", "Informe o presentación climática formal presentada al Consejo en el último año (extracto)"],
        regulation: "GRI 102-3 (2025) · TCFD Recommendations — Governance Pillar a) · ESRS E1-GOV paras. 29-33 · SEC Climate Disclosure Rule (2024) · Código Buen Gobierno CNMV España — Recomendación 54 ESG"
      },
      {
        id: "102-3-b",
        label: "Responsabilidades de la alta dirección en la gestión climática",
        description: "¿Ha asignado el hotel responsabilidades claras en materia de cambio climático a la alta dirección —con personas concretas designadas, mandato documentado y mecanismos de reporte al Consejo— y ha integrado la gestión climática en los procesos decisionales del día a día?",
        guidance: "El segundo nivel de gobernanza climática es la gestión ejecutiva. El GRI 102-3 requiere describir con precisión quién es responsable de qué en la gestión climática del día a día. En la estructura típica de un hotel de cadena: el Chief Sustainability Officer (CSO) o Director de Sostenibilidad lidera la estrategia climática y reporta al CEO y al Consejo; el CFO es responsable de la integración del riesgo climático en las proyecciones financieras y en el proceso de inversión; el COO es responsable del desempeño operativo (consumo energético, emisiones Scope 1 y 2); el Director de Activos (Chief Asset Officer) es responsable de la resiliencia climática del portfolio inmobiliario. Para hoteles más pequeños, las responsabilidades pueden recaer en el Director de Operaciones o en un responsable de Calidad y Medioambiente. Lo importante es que el mandato esté documentado (en las descripciones de puestos, en políticas internas) y que el flujo de información climática desde las operaciones hasta la dirección sea periódico y estructurado.",
        weight: 0.35,
        compliance: 48,
        evidenceItems: ["Organigrama de gobernanza ESG/climática con nombres, cargos y mandatos climáticos documentados", "Descripción de puesto del CSO o responsable climático con alcance de sus responsabilidades climáticas", "Procedimiento de reporte de indicadores climáticos desde operaciones hasta dirección y Consejo (frecuencia, formato, responsables)", "Evidencia de integración de consideraciones climáticas en el proceso de due diligence de nuevas adquisiciones/proyectos (checklist o política)"],
        regulation: "GRI 102-3 (2025) · TCFD Recommendations — Governance Pillar b) · ESRS E1-GOV paras. 34-37 · ESRS 2 GOV-1 · ISO 14001:2015 Cláusula 5.1 Liderazgo"
      },
      {
        id: "102-3-c",
        label: "Mecanismos de rendición de cuentas e incentivos vinculados al desempeño climático",
        description: "¿Ha vinculado el hotel la remuneración variable de sus directivos y gestores clave a objetivos climáticos cuantificables —reducción de emisiones, consumo energético, certificaciones verdes— con una metodología de cálculo transparente y revisada por un órgano independiente?",
        guidance: "La vinculación de incentivos a objetivos climáticos es el mecanismo más poderoso para garantizar que la gestión climática sea genuina y no meramente cosmética. El GRI 102-3 requiere describir estos mecanismos con detalle suficiente para que sean verificables. Las mejores prácticas en el sector hotelero incluyen: (1) Incorporar KPIs climáticos (reducción de emisiones, consumo energético por habitación, % energía renovable) en los bonus anuales de los directivos, con un peso mínimo del 10-25% sobre la remuneración variable total; (2) Vincular los beneficios de largo plazo (LTIPs) al cumplimiento de hitos del plan de descarbonización a 5-10 años; (3) Ampliar los incentivos climáticos más allá del C-Suite: directores de hotel, jefes de mantenimiento y responsables de compras deberían tener KPIs climáticos vinculados a su evaluación de desempeño; (4) Garantizar que el cálculo de los KPIs climáticos sea verificado externamente o por la Comisión de Retribuciones del Consejo, para evitar el juego de objetivos. Grupos hoteleros como Marriott, IHG o Meliá ya han implementado este tipo de esquemas y lo reportan públicamente.",
        weight: 0.30,
        compliance: 40,
        evidenceItems: ["Política de remuneración con descripción explícita de los KPIs climáticos vinculados al bonus y su peso relativo (%)", "KPIs climáticos utilizados para la evaluación de desempeño de directivos (con fórmula, base y objetivo)", "Evidencia de revisión/aprobación de los KPIs climáticos de remuneración por parte del Comité de Retribuciones del Consejo", "Extensión de incentivos climáticos a mandos intermedios y personal operativo clave (directores de establecimiento, mantenimiento)"],
        regulation: "GRI 102-3 (2025) · TCFD Recommendations — Governance Pillar b) · ESRS E1-GOV para. 37 · Directiva 2022/2464/UE CSRD Art. 19a — Remuneración y Clima · Código Buen Gobierno CNMV Recomendación 58"
      }
    ]
  },

  {
    code: "102-4", area: "E", topic: "Cambio Climático", risk: "High", weight: 0.15,
    title: "Plan de transición climática",
    question: "¿Cuenta el hotel con un plan de transición climática documentado y aprobado por la dirección, que establezca la trayectoria de descarbonización hacia Net Zero, identifique las iniciativas de reducción de emisiones prioritarias con cronograma y presupuesto asignado, y describa cómo se financiará la transición?",
    metric: "Reducción de emisiones Scope 1+2 comprometida para 2030 (% vs año base); capex verde asignado (€/año); % reducción de intensidad de carbono proyectada",
    evidence: "Plan de Descarbonización / Hoja de Ruta Net Zero aprobada por dirección, presupuesto de capex verde plurianual, pipeline de proyectos de eficiencia y renovables con análisis coste-beneficio",
    hotelKPI: "Decarbonization Pathway Score · Capex Verde Ratio (capex verde / capex total) · Años restantes al objetivo Net Zero",
    benchmark: "Plan Net Zero con objetivo ≤2050 · Capex verde ≥20% capex total · Reducción ≥42% Scope 1+2 para 2030 (alineado SBTi)",
    compliance: 40,
    details: [
      {
        id: "102-4-a",
        label: "Trayectoria de descarbonización y objetivos intermedios",
        description: "¿Define el plan de transición del hotel una trayectoria de descarbonización explícita desde el año base hasta la neutralidad climática, con objetivos intermedios cuantificados (2025, 2030, 2035, 2040) para las emisiones Scope 1, 2 y 3, alineados con la ciencia climática y el Acuerdo de París?",
        guidance: "Una trayectoria de descarbonización creíble requiere varios elementos. En primer lugar, un año base claramente definido y verificado externamente (idealmente 2019, antes de la distorsión de COVID). En segundo lugar, objetivos alineados con la ciencia: la Science Based Targets initiative (SBTi) exige, para el sector hotelero, una reducción de al menos el 42% de emisiones absolutas Scope 1+2 para 2030 vs. 2019, y del 90% para 2050 como mínimo para calificar como Net Zero. Para Scope 3 (huella de los viajeros en vuelos, emisiones de la cadena de suministro alimentaria, etc.), la SBTi exige compromisos según el enfoque de sector específico. La trayectoria debe mostrarse en un gráfico de 'glide path' con hitos anuales o bienales. Las medidas de reducción deben estar explícitamente vinculadas a los hitos: p.ej., 'instalación de paneles solares en 5 propiedades en 2024-2025 contribuye a una reducción del 8% de Scope 2'; 'sustitución de calderas de gas por bombas de calor en 2026-2028 reduce Scope 1 en un 35%'. El uso de compensaciones de carbono (offsets) debe limitarse a las emisiones residuales y ser transparente sobre calidad (Gold Standard, Verified Carbon Standard).",
        weight: 0.35,
        compliance: 38,
        evidenceItems: ["Plan de descarbonización aprobado con trayectoria gráfica (glide path) desde año base hasta 2050 para Scope 1, 2 y 3", "Objetivos intermedios cuantificados (2025, 2030, 2035) con nivel de ambición explícito y referencia al marco científico (SBTi/1.5°C)", "Inventario de emisiones GHG del año base verificado externamente (Scope 1, 2, 3 con metodología GHG Protocol)", "Lista de medidas de reducción vinculadas a hitos del glide path con cuantificación de reducción esperada (tCO2e) y año de implementación"],
        regulation: "GRI 102-4 (2025) · SBTi Corporate Net-Zero Standard v1.0 · ESRS E1-6 paras. 38-44 · GHG Protocol Corporate Standard · Acuerdo de París Art. 4 — Net Zero 2050 · HCMI Carbon Measurement Methodology"
      },
      {
        id: "102-4-b",
        label: "Iniciativas de reducción de emisiones: eficiencia, renovables y electrificación",
        description: "¿Identifica el plan de transición las iniciativas concretas de reducción de emisiones priorizadas por el hotel —en eficiencia energética, energía renovable, electrificación de equipos térmicos y gestión de residuos— con cronograma, inversión estimada, reducción esperada y propietario responsable de cada iniciativa?",
        guidance: "Para un hotel, las principales palancas de reducción de emisiones Scope 1 y 2 son bien conocidas y con ROI demostrado. La electrificación de la producción de calor es la palanca más impactante: sustituir calderas de gas natural por bombas de calor aerotérmicas o geotérmicas puede reducir las emisiones Scope 1 entre un 60-80% y, si la electricidad proviene de fuentes renovables, las emisiones de calefacción y ACS se aproximan a cero. La generación solar fotovoltaica on-site reduce el Scope 2: un hotel de 200 habitaciones puede instalar 200-500 kWp, cubriendo el 15-30% de su consumo eléctrico. La sustitución de iluminación y HVAC por tecnología LED y equipos de alta eficiencia (clase A+++ o mejor) reducen el consumo eléctrico total en un 20-40%. Para Scope 3, las palancas más relevantes son: la gestión de la huella de la cadena de suministro alimentaria (reducción de carne roja, proximidad de proveedores), la política de movilidad de empleados (transporte público, vehículo eléctrico compartido) y, para grupos hoteleros, la selección de proveedores con objetivos SBTi propios. El plan debe priorizar las medidas por ROI climático-financiero (€/tCO2e reducida) y agruparlas en horizontes temporales de implementación.",
        weight: 0.35,
        compliance: 42,
        evidenceItems: ["Catálogo de iniciativas de reducción con ficha por proyecto (medida, inversión, reducción tCO2e, plazo, responsable)", "Análisis coste-beneficio o cálculo del coste marginal de abatimiento (€/tCO2e) para las principales medidas", "Hoja de ruta de transición energética con cronograma de instalación de renovables, sustitución de equipos y electrificación", "KPIs de seguimiento del plan de transición con frecuencia de reporte y sistema de control de avance (RAG status)"],
        regulation: "GRI 102-4 (2025) · ESRS E1-6 paras. 45-50 · SBTi Buildings Sector Guidance v1.0 · HCMI Decarbonization Pathway · IEA Tracking Clean Energy Progress — Buildings · Directiva EPBD 2024/1275/UE"
      },
      {
        id: "102-4-c",
        label: "Financiación del plan de transición y gestión de dependencias",
        description: "¿Describe el hotel cómo financiará su plan de transición climática —incluyendo fuentes de financiación verde (bonos verdes, préstamos SLL, fondos Next Generation EU), capex propio y posibles subvenciones— y ha identificado las principales dependencias e incertidumbres que podrían afectar la ejecución del plan?",
        guidance: "Un plan de transición sin respaldo financiero creíble no es más que una declaración de intenciones. El GRI 102-4 exige describir cómo se financiará la transformación. Para hoteles, las principales fuentes de financiación verde disponibles en Europa incluyen: (1) Préstamos vinculados a sostenibilidad (SLL, Sustainability-Linked Loans): ofrecidos por la mayoría de los grandes bancos europeos, con el tipo de interés vinculado al cumplimiento de KPIs ESG —incluyendo reducción de emisiones, certificaciones energéticas o porcentaje de energía renovable; (2) Bonos verdes bajo los Green Bond Principles de ICMA, destinados a financiar inversiones con beneficio ambiental demostrable (eficiencia energética, renovables); (3) Fondos europeos: el PERTE de Descarbonización Industrial en España, los fondos FEDER de eficiencia energética, las ayudas del IDAE (Instituto para la Diversificación y Ahorro de la Energía) para instalación de renovables y rehabilitación energética; (4) Leasing financiero verde para equipos de alta eficiencia o vehículos eléctricos. Las dependencias e incertidumbres incluyen: la disponibilidad y el precio de los equipos (p.ej., escasez de bombas de calor de gran potencia), la evolución regulatoria (permisos para autoconsumo solar), la disponibilidad de mano de obra especializada para instalación, y la evolución del precio de la energía que afecta al ROI de las inversiones de eficiencia.",
        weight: 0.30,
        compliance: 35,
        evidenceItems: ["Plan financiero del capex verde con fuentes de financiación por tipo (deuda verde, equity, subvenciones, fondos europeos) y horizonte temporal", "Documentación de préstamos SLL o bonos verdes contratados o en proceso, con KPIs vinculados y condiciones", "Solicitudes de subvenciones presentadas o en preparación para proyectos de eficiencia y renovables (IDAE, fondos europeos)", "Análisis de sensibilidad del plan de transición ante cambios en condiciones de financiación o disponibilidad de tecnologías clave"],
        regulation: "GRI 102-4 (2025) · ESRS E1-6 paras. 51-54 · Principios de Bonos Verdes ICMA (2021) · Principios de Préstamos Vinculados a Sostenibilidad LMA (2023) · Reglamento NextGenerationEU (2020) · Plan de Inversión Pacto Verde Europeo"
      }
    ]
  },

  {
    code: "102-5", area: "E", topic: "Cambio Climático", risk: "High", weight: 0.14,
    title: "Objetivos relacionados con el cambio climático",
    question: "¿Ha establecido el hotel objetivos climáticos formales, cuantificados, con base científica y aprobados por la dirección —incluyendo objetivos de reducción de emisiones absolutas (Scope 1, 2 y 3), de energía renovable y de resiliencia climática— con año base, horizonte temporal y metodología de seguimiento documentados?",
    metric: "% reducción emisiones Scope 1+2 comprometida para 2030 vs año base; % energía renovable objetivo 2025/2030; % objetivos con validación SBTi o equivalente",
    evidence: "Declaración formal de objetivos climáticos aprobada por dirección, validación SBTi (carta de compromiso o aprobación), política de energía renovable, plan de seguimiento y reporte de KPIs",
    hotelKPI: "SBTi Commitment Status · Renewable Energy Target Coverage (%) · Emissions Reduction Target (% vs base year)",
    benchmark: "Compromiso SBTi validado · 100% electricidad renovable para 2030 · Objetivo Net Zero para 2050 · Objetivo Scope 3 definido",
    compliance: 44,
    details: [
      {
        id: "102-5-a",
        label: "Objetivos de reducción de emisiones de GEI (Scope 1, 2 y 3)",
        description: "¿Ha fijado el hotel objetivos específicos, medibles y con base científica para la reducción de sus emisiones de gases de efecto invernadero en los tres alcances —Scope 1 (emisiones directas), Scope 2 (electricidad adquirida) y Scope 3 (cadena de valor)— con año base verificado, horizonte temporal hasta 2030 y 2050, y metodología de cálculo conforme al GHG Protocol?",
        guidance: "La definición correcta de objetivos de emisiones es uno de los elementos más técnicos del GRI 102-5. Los tres Scopes tienen características y palancas de reducción muy diferentes para un hotel: el Scope 1 incluye las emisiones de la combustión directa de gas natural y gasóleo en calderas y cocinas, los gases refrigerantes que escapan de los sistemas de climatización (HFCs, con alto potencial de calentamiento) y las emisiones de la flota de vehículos propios; el Scope 2 market-based depende directamente de si el hotel compra electricidad con Garantía de Origen renovable (si lo hace, su Scope 2 market-based puede ser cero) mientras que el Scope 2 location-based refleja la intensidad de carbono de la red eléctrica nacional; el Scope 3 es el más difícil de cuantificar para hoteles pero potencialmente el más grande: incluye las emisiones de los vuelos de los huéspedes para llegar al destino (que el hotel no puede controlar directamente pero puede influenciar ofreciendo opciones de compensación voluntaria), las emisiones de la cadena de suministro alimentaria (especialmente la carne roja y los lácteos), y las emisiones de los residuos. La SBTi tiene una metodología específica para el sector hotelero (SBTi Hospitality Guidance) que define los porcentajes mínimos de reducción requeridos para que los objetivos sean validados como 1.5°C-aligned.",
        weight: 0.40,
        compliance: 42,
        evidenceItems: ["Declaración formal de objetivos de reducción de emisiones GHG por Scope (1, 2 y 3) con año base, horizonte 2030 y 2050", "Inventario de emisiones GHG verificado externamente (año base + últimos 2 años) con metodología GHG Protocol Corporate Standard", "Carta de compromiso SBTi (Commitment Letter) o certificado de validación de objetivos SBTi", "Objetivo de reducción de Scope 3 con identificación de las categorías de Scope 3 materiales para el hotel (viajes de huéspedes, cadena alimentaria, residuos)"],
        regulation: "GRI 102-5 (2025) · GHG Protocol Corporate Standard (2004) · SBTi Corporate Net-Zero Standard v1.0 · SBTi Hospitality Sector Guidance · ESRS E1-4 paras. 34-37 · HCMI Carbon Measurement Methodology v4"
      },
      {
        id: "102-5-b",
        label: "Objetivos de energía renovable y eficiencia energética",
        description: "¿Ha fijado el hotel objetivos cuantificados de penetración de energía renovable —tanto en generación propia como en compra certificada— y de mejora de la intensidad energética, con horizonte 2025 y 2030, integrados en su estrategia de inversión y en los contratos de suministro energético?",
        guidance: "Los objetivos de energía renovable son el instrumento más inmediato y verificable de la transición energética de un hotel. Un objetivo robusto de energía renovable debe especificar: (1) El porcentaje de electricidad de fuente renovable, distinguiendo entre autoconsumo fotovoltaico (la fuente más robusta y verificable), compra de electricidad con Garantía de Origen (GdO) o contrato Power Purchase Agreement (PPA) con productor renovable, y compra de RECs en mercados internacionales (menos robusto, criticado como greenwashing si no hay adición de capacidad nueva); (2) El objetivo de reducción de la intensidad energética (kWh/habitación ocupada), con horizonte temporal y metodología de cálculo consistente con el HCMI; (3) El objetivo de electrificación de los usos térmicos (porcentaje de la demanda de calor cubierta con bombas de calor eléctricas alimentadas con renovables); (4) El objetivo de certificación energética de los edificios (porcentaje del portfolio en clase A o B para 2030). La iniciativa RE100 ofrece a las empresas la posibilidad de comprometerse públicamente al 100% de electricidad renovable, lo que aporta credibilidad y visibilidad. Para hoteles de cadenas internacionales, el compromiso debe alinearse con los objetivos de la marca (p.ej. Marriott comprometida al 100% electricidad renovable para 2025, IHG con objetivo similar).",
        weight: 0.35,
        compliance: 48,
        evidenceItems: ["Objetivo de % de electricidad renovable para 2025 y 2030 con desglose por tipo (autoconsumo, GdO, PPA, RECs)", "Objetivo de intensidad energética (kWh/habitación ocupada) con año base, meta 2030 y metodología HCMI", "Contratos PPA o acuerdos GdO vigentes con duración, volumen y precio acordados", "Objetivo de certificación energética del portfolio (% propiedades en clase A/B para 2030) con plan de rehabilitación"],
        regulation: "GRI 102-5 (2025) · ESRS E1-4 para. 37 · ESRS E1-5 para. 56 · Directiva Energías Renovables 2018/2001 revisada · RE100 Criteria and Guidance · HCMI Methodology · Iniciativa 24/7 Carbon-Free Energy"
      },
      {
        id: "102-5-c",
        label: "Objetivos de resiliencia climática y adaptación",
        description: "¿Ha definido el hotel objetivos cuantificados de mejora de la resiliencia climática de sus activos y operaciones —reducción de la exposición a riesgos físicos, mejora de la eficiencia hídrica, preparación para condiciones climáticas extremas— con inversión asignada y horizonte temporal?",
        guidance: "La adaptación climática es frecuentemente el aspecto más olvidado en las estrategias climáticas corporativas, que tienden a centrarse casi exclusivamente en la mitigación (reducción de emisiones). Sin embargo, para un hotel en el Mediterráneo, en el Caribe o en zonas costeras, la adaptación puede ser existencialmente crítica. Los objetivos de resiliencia pueden incluir: (1) Reducción de la intensidad de consumo de agua (litros/habitación ocupada) en un objetivo del -20% para 2030, crítico en destinos con escasez hídrica proyectada como las Islas Baleares, Canarias o Chipre; (2) Mejora de los sistemas de refrigeración para afrontar picos de calor más frecuentes e intensos, con tecnologías como el enfriamiento adiabático o el free cooling nocturno; (3) Refuerzo estructural de edificios en zonas de mayor riesgo de inundación o viento extremo, con revisión de las pólizas de seguro para garantizar cobertura ante eventos extremos; (4) Diversificación geográfica del portfolio hacia destinos con menor riesgo climático físico proyectado; (5) Digitalización de sistemas de gestión del agua y energía para respuesta en tiempo real ante condiciones extremas. Los objetivos de resiliencia deben estar respaldados por el análisis de escenarios (GRI 102-1) y cuantificados en términos de inversión y reducción de la exposición al riesgo.",
        weight: 0.25,
        compliance: 38,
        evidenceItems: ["Objetivos de reducción de intensidad hídrica (litros/habitación) con año base, meta 2030 y plan de acción hídrico", "Plan de adaptación climática de activos con inversiones en resiliencia física por propiedad (refuerzo estructural, sistemas de refrigeración, drenaje)", "Revisión de cobertura de seguros para eventos climáticos extremos con ajuste a la exposición actualizada", "Objetivo de diversificación de portfolio hacia destinos climáticamente resilientes o reducción de exposición a zonas de alto riesgo físico"],
        regulation: "GRI 102-5 (2025) · ESRS E1-4 paras. 37-38 · ISO 14091:2021 Adaptación al Cambio Climático · Estrategia de Adaptación al Cambio Climático de España 2030 · UNEP Finance Initiative Physical Climate Risk Assessment"
      }
    ]
  },

  {
    code: "102-6", area: "E", topic: "Cambio Climático", risk: "High", weight: 0.14,
    title: "Métricas relacionadas con el cambio climático",
    question: "¿Mide, registra y reporta el hotel un conjunto completo de métricas climáticas —incluyendo emisiones de GEI por Scope, intensidad de carbono, exposición financiera al riesgo climático y métricas de oportunidades climáticas— con metodología verificable, comparativa histórica y alineación con estándares internacionales como el GHG Protocol y el TCFD?",
    metric: "tCO2e totales Scope 1+2+3; intensidad de carbono (kgCO2e/habitación ocupada); % reducción de emisiones vs año base; valor en riesgo climático (€M)",
    evidence: "Inventario GHG verificado externamente, informe TCFD con métricas cuantitativas, cálculo de carbon footprint por el GHG Protocol, integración de métricas climáticas en informes financieros (ESRS E1)",
    hotelKPI: "Carbon Intensity Index (kgCO2e/room night) · Scope 1+2 Absolute Emissions (tCO2e) · % Reducción vs año base",
    benchmark: "Scope 1+2 intensity <15 kgCO2e/room night (benchmark HCMI 2023) · Verificación externa anual de inventario GHG · Alineación GHG Protocol Corporate Standard",
    compliance: 50,
    details: [
      {
        id: "102-6-a",
        label: "Emisiones de GEI por Scope (inventario completo GHG Protocol)",
        description: "¿Calcula el hotel un inventario completo de emisiones de gases de efecto invernadero conforme al GHG Protocol Corporate Standard, cubriendo los tres alcances, con los seis gases GEI (CO2, CH4, N2O, HFCs, PFCs, SF6), con factores de emisión actualizados y verificado por un tercero independiente?",
        guidance: "El inventario de GEI es la métrica fundacional de toda estrategia climática. Para que sea creíble y comparable, debe seguir el GHG Protocol Corporate Standard de manera rigurosa. Los errores más frecuentes que el GRI 102-6 ayuda a detectar son: (1) Omitir el Scope 2 market-based (que refleja el impacto real de las decisiones de compra de energía renovable) y reportar solo el location-based; (2) Ignorar las emisiones de gases refrigerantes en el Scope 1, que pueden ser muy significativas para hoteles con grandes instalaciones de climatización —el potencial de calentamiento global de los HFCs usados en refrigeración (R-410A, R-134a) es 1.300-2.000 veces el del CO2; (3) Usar factores de emisión de electricidad desactualizados que no reflejen el mix eléctrico real del año de reporte; (4) No incluir el Scope 3 con el argumento de que 'es difícil de calcular' —el GRI 102-6 exige al menos identificar las categorías de Scope 3 materiales y reportar una estimación. Para el Scope 3 de hoteles, las categorías más relevantes según el GHG Protocol son: Categoría 1 (bienes y servicios adquiridos, especialmente alimentos), Categoría 6 (viajes de negocio de empleados), Categoría 11 (uso del producto por el cliente, equivalente a las emisiones del desplazamiento de los huéspedes) y Categoría 12 (fin de vida de residuos generados). La verificación externa de nivel limitado (ISO 14064-3) por una entidad acreditada como AENOR, Bureau Veritas o DNV debe realizarse anualmente.",
        weight: 0.35,
        compliance: 55,
        evidenceItems: ["Inventario GHG con Scope 1, 2 (location-based y market-based) y Scope 3 por categorías materiales, en tCO2e", "Verificación externa del inventario GHG por entidad acreditada (informe de verificación con conclusión y nivel de seguridad)", "Factores de emisión utilizados por fuente energética y año de referencia (DEFRA, AIB, IPCC AR6)", "Serie histórica de emisiones (≥3 años) por Scope con evolución en términos absolutos y de intensidad (kgCO2e/habitación ocupada)"],
        regulation: "GRI 102-6 (2025) · GHG Protocol Corporate Standard (2004) · GHG Protocol Scope 3 Standard (2011) · ISO 14064-1:2018 Cuantificación GEI · ISO 14064-3:2019 Verificación · HCMI Carbon Methodology · AIB European Residual Mixes"
      },
      {
        id: "102-6-b",
        label: "Intensidad de carbono y evolución histórica comparada",
        description: "¿Calcula el hotel la intensidad de carbono normalizada por unidad de negocio (kgCO2e/habitación ocupada, kgCO2e/RevPAR) y la presenta en serie histórica de al menos 3 años, con análisis de los factores que explican las variaciones y comparativa con benchmarks sectoriales?",
        guidance: "La intensidad de carbono es a las emisiones lo que la intensidad energética es al consumo de energía: el indicador que permite comparaciones justas entre períodos con diferente ocupación y entre hoteles de diferente tamaño. El indicador más utilizado en el sector hotelero es el Carbon Intensity Index (CII) = kgCO2e totales (Scope 1 + Scope 2 market-based) / número de habitaciones-noche vendidas. El HCMI (Hotel Carbon Measurement Initiative), promovido por el World Travel & Tourism Council (WTTC) y adoptado por la mayoría de grandes cadenas hoteleras, define la metodología estándar para este cálculo y publica benchmarks sectoriales anuales. Para un hotel de 5 estrellas en Europa Occidental, el benchmark HCMI para 2022 situaba la intensidad de carbono en torno a 12-20 kgCO2e/habitación vendida, con los mejores desempeños por debajo de 10 kgCO2e. La evolución histórica debe explicar las variaciones: la bajada de ocupación durante COVID generó una paradoja en que la intensidad por habitación subió (menos habitaciones vendidas con los mismos costes fijos energéticos), lo que debe explicarse con el contexto correcto. El análisis debe también separar la contribución de los diferentes Scopes a la intensidad total.",
        weight: 0.30,
        compliance: 52,
        evidenceItems: ["Cálculo de Carbon Intensity Index (kgCO2e/habitación vendida) con metodología HCMI para últimos 3 años", "Comparativa del CII con benchmark sectorial HCMI con identificación de la posición relativa del hotel (percentil)", "Análisis de los factores que explican las variaciones interanuales de la intensidad (ocupación, mix energético, medidas de eficiencia)", "Desglose de la intensidad de carbono por Scope (Scope 1, Scope 2 market-based, Scope 3 estimado)"],
        regulation: "GRI 102-6 (2025) · HCMI Hotel Carbon Measurement Initiative v4.0 · ESRS E1-6 paras. 55-58 · GHG Protocol Market-Based Scope 2 Guidance · STR Carbon Benchmarking Tool · WTTC Hotel Sustainability Basics"
      },
      {
        id: "102-6-c",
        label: "Métricas de exposición financiera al riesgo climático y oportunidades cuantificadas",
        description: "¿Cuantifica el hotel la exposición financiera de sus activos y resultados a los principales riesgos climáticos identificados —valor en riesgo por riesgos físicos, impacto del precio del carbono sobre el EBITDA, valor de los activos potencialmente varados— y ha valorado económicamente las principales oportunidades climáticas?",
        guidance: "La cuantificación financiera del riesgo y la oportunidad climática es el nivel más exigente del GRI 102-6 y del ESRS E1, pero también el más relevante para los inversores y financiadores del hotel. Las métricas financieras climáticas más relevantes para un hotel son: (1) Climate VaR (Value at Risk climático): el valor de los activos inmobiliarios del hotel que podría perderse o deteriorarse en un escenario climático de 4°C en el horizonte 2050, calculado mediante herramientas de riesgo físico geoespacial como MSCI Real Estate Climate Analytics o Moody's ESG; (2) Coste de carbono proyectado sobre el EBITDA: asumiendo que el EU ETS2 se extienda al sector edificios desde 2027 con un precio de carbono de 50-100 €/tCO2e, el impacto sobre el EBITDA de un hotel emisor de 2.000 tCO2e/año sería de 100.000-200.000€/año —equivalente al 1-2% del EBITDA típico de un hotel de 200 habitaciones; (3) Valor de activos potencialmente varados (stranded assets): propiedades que podrían perder valor de mercado o quedar fuera de los requisitos normativos por su pobre desempeño energético (clase F o G) si la EPBD se endurece; (4) ROI de las inversiones de oportunidad climática (proyectos de eficiencia, renovables, certificaciones verdes) con TIR, payback y VAN calculados explícitamente.",
        weight: 0.35,
        compliance: 40,
        evidenceItems: ["Cálculo del Climate VaR para el portfolio de propiedades del hotel con herramienta acreditada y resultado en € y % del valor del portfolio", "Análisis de sensibilidad del EBITDA ante diferentes precios de carbono (50, 100, 150 €/tCO2e) en 2027 y 2030", "Valoración de activos en riesgo de convertirse en 'stranded assets' por requisitos EPBD (% del portfolio en clase F/G con inversión de renovación estimada)", "ROI, TIR y payback de las principales inversiones de oportunidad climática (proyectos solares, renovación HVAC, certificaciones verdes)"],
        regulation: "GRI 102-6 (2025) · ESRS E1-9 paras. 72-74 — Efectos Financieros del Riesgo Climático · TCFD Metrics & Targets Pillar · IFRS S2 Climate-related Disclosures para. 29-37 · CDP Climate Change Questionnaire — C10 Métricas · Reglamento Taxonomía UE Art. 8 — KPIs alineados con Taxonomía"
      }
    ]
  },

  {
    code: "103-1", area: "E", topic: "Energía", risk: "High", weight: 0.15,
    title: "Enfoque de gestión de la energía: política, compromisos y gobernanza",
    question: "¿Cuenta el hotel con una política energética formal y aprobada por la alta dirección que establezca compromisos cuantificados de eficiencia, transición a renovables y reducción del consumo, con responsables designados, indicadores de seguimiento y revisión periódica documentada?",
    metric: "Existencia de política energética aprobada (sí/no); % de objetivos energéticos con KPI asignado; frecuencia de revisión del sistema de gestión energética",
    evidence: "Política de Energía aprobada y firmada por dirección, certificado ISO 50001, manual del Sistema de Gestión Energética, actas de revisión anual del SGE, organigrama de responsabilidades energéticas",
    hotelKPI: "Energy Management Maturity Score · % de propiedades con SGE certificado · Nº de objetivos energéticos con KPI activo",
    benchmark: "Política energética aprobada por CEO · ISO 50001 en ≥50% propiedades · Revisión SGE anual documentada · Responsable energético C-level designado",
    compliance: 55,
    details: [
      {
        id: "103-1-a",
        label: "Política energética: alcance, compromisos y aprobación directiva",
        description: "¿Dispone el hotel de una política energética escrita, aprobada por la alta dirección y comunicada a toda la organización, que establezca de manera explícita los compromisos de reducción del consumo, los objetivos de penetración de energía renovable, el principio de eficiencia energética prioritaria ('Energy Efficiency First') y el alineamiento con los objetivos de descarbonización del sector hotelero?",
        guidance: "La política energética es la piedra angular del enfoque de gestión que exige el GRI 103-1. Para un hotel, una política energética robusta debe contener elementos muy concretos que vayan más allá de las declaraciones genéricas de intención. En primer lugar, debe definir el alcance organizativo: si cubre solo las operaciones propias del hotel, o si también incluye los establecimientos franquiciados, los suministradores de servicios externalizados (lavandería, catering industrial) y las oficinas corporativas. En segundo lugar, debe expresar compromisos cuantificados: una reducción de la intensidad energética del X% para 2030 respecto al año base, el 100% de electricidad de fuente renovable para un año determinado, o la eliminación de combustibles fósiles de los sistemas de calefacción para una fecha concreta. En tercer lugar, debe incorporar el principio de 'Energy Efficiency First' (Eficiencia Energética Primero), consagrado en la Directiva de Eficiencia Energética revisada (2023/1791/UE), que obliga a evaluar soluciones de eficiencia antes de ampliar la capacidad energética. Para hoteles de cadena, la política debe estar integrada en el marco de gobernanza corporativo y ser coherente con los compromisos de sostenibilidad publicados a nivel de grupo. La aprobación formal por parte del CEO o del Consejo de Administración y la difusión documentada a todos los empleados y proveedores son requisitos ineludibles del GRI 103-1.",
        weight: 0.30,
        compliance: 58,
        evidenceItems: [
          "Política Energética aprobada y firmada por el CEO/Director General con fecha de vigencia y próxima revisión",
          "Evidencia de comunicación de la política a empleados (boletín interno, formación de acogida, intranet) y a proveedores principales",
          "Compromisos cuantificados incluidos en la política (% reducción intensidad, % renovable, fecha eliminación fósiles)",
          "Política alineada con los compromisos de sostenibilidad corporativos del grupo hotelero (referencia cruzada documentada)"
        ],
        regulation: "GRI 103-1 (2025) · ISO 50001:2018 Cláusula 5.2 Política Energética · Directiva Eficiencia Energética 2023/1791/UE Art. 3 'Energy Efficiency First' · ESRS E1-5 para. 37 · Reglamento UE Taxonomía Art. 10 — Actividades relacionadas con energía"
      },
      {
        id: "103-1-b",
        label: "Sistema de Gestión Energética (SGE): estructura, certificación y procesos operativos",
        description: "¿Ha implementado el hotel un Sistema de Gestión Energética estructurado conforme a ISO 50001 o equivalente, con procesos documentados de planificación energética, medición y verificación, identificación de usos significativos de la energía (USE), línea de base energética, indicadores de desempeño energético (IDEn) y mecanismo de revisión periódica por la dirección?",
        guidance: "El Sistema de Gestión Energética (SGE) es el mecanismo operativo que convierte la política energética en acción sistemática. ISO 50001:2018 es el estándar internacional de referencia y su adopción por parte de un hotel aporta un marco riguroso y auditado externamente. Para un hotel, los elementos críticos del SGE son los siguientes. La identificación de los Usos Significativos de la Energía (USE) —es decir, los sistemas que consumen la mayor parte de la energía o que presentan mayor potencial de mejora— es el punto de partida: en la mayoría de hoteles los USE principales son el sistema de climatización (HVAC) con un peso del 40-50% del consumo total, el agua caliente sanitaria (ACS) con el 20-25%, la iluminación con el 10-15%, y las cocinas industriales con el 8-12%. Los Indicadores de Desempeño Energético (IDEn) son métricas operativas que permiten monitorizar los USE en tiempo real o periódicamente: por ejemplo, el coeficiente de rendimiento (COP) del sistema de climatización, el rendimiento estacional (SCOP/SEER), la eficiencia de los calentadores de ACS (kWh/litro producido) o la densidad de potencia instalada en iluminación (W/m²). La línea de base energética (LBEn) establece el punto de referencia histórico contra el cual medir el avance. El ciclo de revisión por la dirección, documentado en actas formales, cierra el bucle de mejora continua.",
        weight: 0.40,
        compliance: 52,
        evidenceItems: [
          "Certificado ISO 50001:2018 vigente (o evidencia de implantación del SGE con auditoría interna documentada)",
          "Registro de Usos Significativos de la Energía (USE) con consumo en GJ/kWh, porcentaje sobre el total y variables relevantes",
          "Línea de Base Energética (LBEn) definida por USE con período de referencia y factores de ajuste estadístico aplicados",
          "Indicadores de Desempeño Energético (IDEn) con valores objetivo, frecuencia de medición y sistema de reporte a dirección",
          "Actas de las revisiones anuales del SGE por la dirección con análisis de desviaciones y decisiones de mejora"
        ],
        regulation: "GRI 103-1 (2025) · ISO 50001:2018 Cláusulas 6.3-6.6 (Planificación Energética) · ISO 50006:2014 IDEn y LBEn · Directiva Eficiencia Energética 2023/1791/UE Art. 11 (Auditorías Energéticas) · ESRS E1-5 · Real Decreto 56/2016 Auditorías Energéticas España"
      },
      {
        id: "103-1-c",
        label: "Gobernanza energética: roles, responsabilidades y competencias del equipo gestor",
        description: "¿Ha definido el hotel con precisión los roles y responsabilidades en la gestión energética —desde el nivel estratégico (C-Suite, Consejo) hasta el nivel operativo (responsable energético de establecimiento, mantenimiento)— con mandatos documentados, recursos asignados y programas de formación y certificación en eficiencia energética para el personal relevante?",
        guidance: "La gobernanza energética efectiva requiere una arquitectura de responsabilidades clara en todos los niveles de la organización. En el nivel estratégico, el Consejo o la Alta Dirección deben aprobar los objetivos energéticos plurianuales y el presupuesto de inversión en eficiencia y renovables, y deben recibir un reporte de desempeño energético al menos anualmente. En el nivel ejecutivo, el CFO debe integrar los costes y riesgos energéticos en la planificación financiera (incluyendo el análisis del impacto del precio de la energía en el EBITDA bajo diferentes escenarios), mientras que el COO es responsable del desempeño operativo energético consolidado. En el nivel operativo, el papel más crítico es el del Responsable Energético (Energy Manager) o Gestor Energético, cuya función incluye supervisar los USE, identificar oportunidades de mejora, gestionar las auditorías energéticas, coordinar los proyectos de eficiencia y reportar los IDEn con periodicidad mensual. Para hoteles de cadena, cada establecimiento debería contar con un referente energético local (que puede ser el director de mantenimiento con formación especializada). La formación es un componente clave del GRI 103-1: el personal de recepción, mantenimiento, cocina y housekeeping tiene un impacto directo sobre el consumo energético diario, y su sensibilización y formación en buenas prácticas puede generar ahorros del 5-10% sin inversión de capital. Certificaciones relevantes para el equipo incluyen el Certified Energy Manager (CEM) de la AEE, los cursos del IDAE o el certificado de Gestor Energético según la norma UNE-EN 16247-5.",
        weight: 0.30,
        compliance: 50,
        evidenceItems: [
          "Organigrama de gobernanza energética con nombres, cargos y mandatos documentados en cada nivel (estratégico, ejecutivo, operativo)",
          "Descripción de puesto del Responsable Energético / Energy Manager con alcance de sus funciones y recursos asignados",
          "Plan de formación en eficiencia energética con cursos realizados, horas de formación y personal afectado en los últimos 12 meses",
          "Evidencia de asignación presupuestaria específica para gestión energética (auditorías, monitorización, proyectos de eficiencia)"
        ],
        regulation: "GRI 103-1 (2025) · ISO 50001:2018 Cláusula 7.2 Competencia · UNE-EN 16247-5:2015 Gestores Energéticos · AEE Certified Energy Manager · IDAE Programa de Formación en Eficiencia Energética · Real Decreto 56/2016 España"
      }
    ]
  },

  {
    code: "103-2", area: "E", topic: "Energía", risk: "High", weight: 0.16,
    title: "Consumo de energía dentro de la organización",
    question: "¿Mide, registra y reporta el hotel el consumo total de energía dentro de su perímetro organizativo —desglosado por fuente (combustibles fósiles, electricidad, calor/frío adquirido, energía renovable autoproducida), por uso final (climatización, ACS, iluminación, cocina, otros) y por tipología de energía renovable vs. no renovable— con datos verificados y comparativa histórica de al menos tres años?",
    metric: "GJ o MWh totales consumidos por fuente y tipo; % energía renovable sobre total; desglose por uso final; kWh/habitación ocupada (EII)",
    evidence: "Facturas energéticas completas (electricidad, gas, gasóleo, GLP), lecturas de medidores inteligentes (BMS/EMS), certificados de Garantía de Origen (GdO), facturas de district heating/cooling, registros de producción fotovoltaica",
    hotelKPI: "Total Energy Consumption (GJ) · Energy Mix Renewable Share (%) · Energy Intensity Index — EII (kWh/room night)",
    benchmark: "EII < 45 kWh/habitación ocupada (benchmark HCMI 2023) · Renovable share >40% · Medición sub-contadores por área funcional",
    compliance: 65,
    details: [
      {
        id: "103-2-a",
        label: "Consumo de combustibles fósiles: identificación, cuantificación y factores de conversión",
        description: "¿Ha identificado el hotel todas las fuentes de combustible fósil empleadas en sus instalaciones —gas natural en calderas y cocinas, gasóleo en calderas de emergencia y generadores, GLP en instalaciones sin red de gas, combustible de la flota de vehículos propios— y las cuantifica en unidades de energía primaria (GJ) usando factores de conversión actualizados y documentados, con medición directa en cada punto de consumo?",
        guidance: "La cuantificación precisa del consumo de combustibles fósiles es el punto de partida del inventario energético y, por extensión, del cálculo de emisiones de Scope 1. El GRI 103-2 exige que esta medición sea sistemática, completa y metodológicamente coherente. Para un hotel, las fuentes fósiles típicas incluyen: el gas natural (el combustible más frecuente en calderas de calefacción central y ACS, medido en m³ o kWh según el contador del distribuidor), el gasóleo tipo C (fuel-oil para calderas de establecimientos sin acceso a red de gas, medido en litros por los albaranes de suministro), el GLP o propano (en instalaciones aisladas o cocinas en propiedades sin red de gas urbano), el gasóleo de automoción (flota de vehículos propios: furgonetas de mantenimiento, vehículo de representación, lanzaderas) y el gas natural o propano en cocinas industriales (especialmente en hornos y planchas en hoteles con oferta gastronómica extensa). La conversión a GJ debe realizarse con los factores del Poder Calorífico Inferior (PCI) proporcionados por el operador de la red de gas o, en su defecto, los valores oficiales publicados por ENAGAS para España o los del IPCC AR6 para la comunicación internacional. Un error frecuente es usar el Poder Calorífico Superior (PCS) que infla los valores; el GHG Protocol y el GRI recomiendan el PCI. Se recomienda instalar caudalímetros en cada caldera y contador de gas en cada cocina para obtener datos de medición directa en lugar de depender solo de las facturas globales.",
        weight: 0.30,
        compliance: 68,
        evidenceItems: [
          "Inventario completo de fuentes de combustible fósil por establecimiento con tipo de combustible, uso final y equipo consumidor",
          "Registro mensual de consumo por fuente en unidades físicas (m³, litros, kg) con albaranes de suministro o lecturas de contador",
          "Conversión a GJ/MWh con factores PCI documentados por fuente y año de referencia (ENAGAS, IPCC AR6, DEFRA)",
          "Comparativa anual del consumo de combustibles por fuente con análisis de variaciones > 5% respecto al año anterior"
        ],
        regulation: "GRI 103-2 (2025) · GHG Protocol Corporate Standard Cap. 4 — Combustión Estacionaria · ESRS E1-5 paras. 52-54 · ISO 50001:2018 Cláusula 6.4 Planificación Energética · ENAGAS Factores PCI Gas Natural España · Real Decreto 616/2007 Fomento Cogeneración"
      },
      {
        id: "103-2-b",
        label: "Consumo de electricidad: desglose por origen, certificación renovable y autoconsumo",
        description: "¿Distingue el hotel en su reporte de consumo eléctrico entre la electricidad adquirida de la red sin certificación renovable, la electricidad adquirida con Garantía de Origen (GdO) o contrato PPA de fuente renovable, y la electricidad autogenerada en instalaciones fotovoltaicas u otras renovables in-situ, reportando cada categoría en MWh con la documentación acreditativa correspondiente?",
        guidance: "La distinción entre tipos de electricidad no es un tecnicismo: tiene consecuencias directas sobre las emisiones de Scope 2 que el hotel puede reportar y, por tanto, sobre su cumplimiento de los objetivos climáticos. El GRI 103-2 y el GHG Protocol Scope 2 Guidance exigen reportar la electricidad usando dos metodologías en paralelo: el enfoque location-based, que utiliza el factor de emisión medio de la red eléctrica del país donde está ubicado el hotel (para España, publicado anualmente por la REE —Red Eléctrica de España— y suele oscilar entre 0,18 y 0,25 kgCO2e/kWh dependiendo del año), y el enfoque market-based, que utiliza los certificados de origen de la electricidad comprada. Si el hotel ha contratado electricidad con GdOs de fuente eólica o solar, su Scope 2 market-based puede ser cero o próximo a cero, lo que mejora significativamente su huella de carbono reportada. Sin embargo, el sistema de GdOs ha sido objeto de críticas —especialmente la compra de GdOs de centrales hidráulicas ya amortizadas que no generan adicionalidad— y los inversores e instituciones financieras más exigentes (como el Science Based Targets initiative) empiezan a favorecer los contratos PPA a largo plazo y el autoconsumo fotovoltaico como evidencias más sólidas de transición energética real. Para el autoconsumo fotovoltaico, el dato de producción debe proceder directamente del inversor solar (no de la capacidad instalada) y debe deducirse del consumo bruto para calcular el consumo neto de red. En los hoteles con baterías de almacenamiento, debe reportarse también la energía almacenada y descargada.",
        weight: 0.40,
        compliance: 70,
        evidenceItems: [
          "Facturas eléctricas mensuales con kWh desglosados por punto de suministro y comercializadora, con el año de datos completo",
          "Certificados de Garantía de Origen (GdO) o documentos de transferencia GdO emitidos por la CNMC o equivalente europeo, con fuente renovable especificada",
          "Contrato PPA (Power Purchase Agreement) con productor renovable, si aplica, con volumen anual acordado y precio",
          "Registros de producción del inversor fotovoltaico (lectura mensual y anual en kWh) con especificación de la potencia instalada (kWp) y fecha de puesta en marcha",
          "Cálculo del consumo eléctrico location-based y market-based con los factores de emisión de red utilizados y fuente oficial"
        ],
        regulation: "GRI 103-2 (2025) · GHG Protocol Scope 2 Guidance (2015) — Market-Based vs Location-Based · RE-DISS Scheme European Residual Mixes · AIB (Association of Issuing Bodies) GdO Framework · ESRS E1-5 paras. 55-58 · Real Decreto 244/2019 Autoconsumo España · Directiva Energías Renovables 2018/2001 revisada (RED III 2023)"
      },
      {
        id: "103-2-c",
        label: "Calor, frío y vapor adquiridos; desglose por uso final y series históricas",
        description: "¿Reporta el hotel el consumo de calor, frío y vapor adquiridos de terceros (redes de district heating/cooling, suministros de proceso), lo desglosa por uso final (climatización de espacios, agua caliente sanitaria, cocina, procesos de lavandería) y presenta una serie histórica de al menos tres años con análisis de la evolución, los factores explicativos de las variaciones y el porcentaje de energía renovable sobre el consumo total?",
        guidance: "El GRI 103-2 exige que el inventario energético sea exhaustivo: no solo los combustibles y la electricidad, sino también cualquier forma de energía térmica adquirida externamente. Aunque en España las redes de district heating no están muy extendidas, en ciudades como Barcelona, Bilbao o en los desarrollos de nueva construcción en el norte de Europa son cada vez más comunes. Un hotel integrado en un polígono con generación distribuida o en un edificio de uso mixto puede recibir calefacción o refrigeración de una fuente centralizada. Para estos casos, el GRI 103-2 requiere que se reporte el volumen de energía térmica recibida en GJ, se especifique si procede de fuentes renovables (biomasa, geotermia, calor residual de cogeneración) o convencionales, y se incluya el factor de emisión de la red térmica suministradora para calcular el Scope 2 correspondiente. El desglose por uso final —que puede obtenerse mediante subcontadores o mediante un modelo de distribución validado— es especialmente valioso para identificar los usos con mayor potencial de mejora. En un hotel tipo, el HVAC representa el 40-50% del consumo total, la producción de ACS el 20-25%, la cocina el 8-12% y la iluminación el 10-15%. La serie histórica de tres años con normalización por habitaciones ocupadas permite destilar el efecto de la eficiencia real de los efectos del volumen de actividad.",
        weight: 0.30,
        compliance: 55,
        evidenceItems: [
          "Registro de consumo de calor/frío/vapor adquirido (si aplica) con facturas del proveedor y fracción renovable del suministro documentada",
          "Desglose del consumo total de energía por uso final (HVAC, ACS, cocina, iluminación, otros) mediante subcontadores o modelo de distribución validado",
          "Serie histórica de 3 años del consumo total de energía (GJ) por fuente y por establecimiento, con normalización por habitaciones ocupadas",
          "Análisis de los factores que explican variaciones interanuales >5% (cambios en ocupación, reformas, incorporación de renovables, condiciones climáticas)"
        ],
        regulation: "GRI 103-2 (2025) · GHG Protocol Corporate Standard — Scope 2 (heat and steam) · ESRS E1-5 paras. 52-58 · ISO 50001:2018 · Directiva Eficiencia Energética 2023/1791/UE Art. 24 (Contabilización calor/frío) · HCMI Hotel Carbon Measurement Initiative v4.0"
      }
    ]
  },

  {
    code: "103-3", area: "E", topic: "Energía", risk: "Medium", weight: 0.12,
    title: "Consumo de energía fuera de la organización (cadena de valor energética)",
    question: "¿Estima y reporta el hotel el consumo de energía fuera de su perímetro operativo directo —en particular la energía embebida en los productos y servicios adquiridos, en los desplazamientos de empleados y huéspedes, y en el uso post-operativo de sus instalaciones— identificando las categorías más significativas y utilizando metodologías de cálculo reconocidas internacionalmente?",
    metric: "GJ de energía en cadena de valor (upstream + downstream) estimados; principales categorías de consumo energético indirecto; ratio Scope 3 energético / Scope 1+2 (%)",
    evidence: "Estimación de la huella energética de la cadena de suministro (metodología input-output o LCA), datos de desplazamiento de empleados, estimación del consumo energético de los viajes de los huéspedes para llegar al hotel",
    hotelKPI: "Upstream Energy Footprint (GJ) · Downstream Guest Travel Energy (GJ) · Supply Chain Energy Intensity",
    benchmark: "Identificación y cuantificación de ≥3 categorías de Scope 3 energético · Huella energética cadena alimentaria estimada · Plan de reducción de Scope 3 energético definido",
    compliance: 35,
    details: [
      {
        id: "103-3-a",
        label: "Energía embebida en bienes y servicios adquiridos (cadena de suministro upstream)",
        description: "¿Estima el hotel la energía embebida en los principales bienes y servicios que adquiere —alimentos y bebidas, productos de limpieza e higiene, lencería y uniformes, equipamiento y maquinaria— identificando los proveedores y categorías de compra con mayor intensidad energética y comunicando sus expectativas de mejora de eficiencia energética a los proveedores más significativos?",
        guidance: "El consumo de energía fuera de la organización —equivalente al Scope 3 energético— es frecuentemente mucho mayor que el consumo directo de un hotel, pero raramente se mide con rigor. El GRI 103-3 introduce este elemento de transparencia sobre la cadena de valor completa. Para un hotel con oferta gastronómica significativa, la energía embebida en los alimentos puede ser la categoría de Scope 3 energético más importante: la producción de 1 kg de carne de vacuno requiere entre 50 y 100 MJ de energía fósil (incluyendo la alimentación del ganado, los fertilizantes de síntesis, el transporte), mientras que 1 kg de verduras de temporada producidas localmente requiere entre 2 y 5 MJ. Esto significa que el menú de un restaurante de hotel tiene una huella energética indirecta que puede superar varios órdenes de magnitud al consumo energético de la cocina que lo prepara. Otros vectores significativos de energía embebida son: los productos de limpieza y químicos de piscina (producción de detergentes y biocidas es altamente intensiva en energía), la lencería y los uniformes (producción textil y tintado), y los equipos electrónicos en habitaciones (fabricación de televisiones, tabletas, sistemas de domótica). La metodología más accesible para los hoteles es el análisis input-output basado en tablas de coeficientes de intensidad energética sectoriales publicadas por organismos como EUROSTAT o el EXIOBASE académico, combinado con los datos de compras del hotel. Para proveedores estratégicos, puede solicitarse directamente un informe de huella energética o la adhesión a iniciativas como el Science Based Targets para la cadena de suministro.",
        weight: 0.35,
        compliance: 32,
        evidenceItems: [
          "Estimación de la energía embebida en las principales categorías de compra (alimentos, productos de limpieza, lencería, equipos) usando coeficientes input-output",
          "Identificación de los 10-20 proveedores con mayor intensidad energética y plan de engagement para reducir su huella",
          "Política de compras sostenibles con criterios de eficiencia energética aplicables a proveedores estratégicos",
          "Datos de origen local de alimentos (% compras locales < 100 km) como proxy de reducción de energía de transporte"
        ],
        regulation: "GRI 103-3 (2025) · GHG Protocol Scope 3 Standard Categoría 1 (Bienes y Servicios Adquiridos) · ESRS E1-5 para. 60 · ISO 14044:2006 Análisis de Ciclo de Vida · EXIOBASE Environmentally Extended Input-Output Database · CDP Supply Chain Program"
      },
      {
        id: "103-3-b",
        label: "Energía en desplazamientos de empleados y viajes de negocio",
        description: "¿Estima el hotel la energía consumida en los desplazamientos de sus empleados para ir y volver del trabajo (commuting) y en los viajes de negocio del personal corporativo y directivo, con desglose por modo de transporte, e implementa medidas para reducir esta huella energética indirecta?",
        guidance: "Los desplazamientos del personal son una fuente de Scope 3 energético que muchos hoteles ignoran pero que puede ser significativa, especialmente en establecimientos situados fuera de núcleos urbanos bien comunicados por transporte público. Para hoteles con plantillas de varios cientos de empleados, el commuting puede sumar miles de GJ anuales. La metodología estándar es la encuesta de movilidad: preguntar al personal su modo de desplazamiento habitual, la distancia media de cada trayecto y la frecuencia (días/semana), y aplicar los factores de energía por pasajero-kilómetro según el modo de transporte (los datos del Observatorio del Transporte de España o del DEFRA en UK son referencias habituales). Los factores clave para reducir esta huella incluyen: facilitar el acceso en transporte público (negociar bonos de transporte, ubicar los hoteles en zonas bien servidas), promover el vehículo compartido (carpooling), instalar puntos de recarga para vehículos eléctricos en el aparcamiento del personal, fomentar el uso de bicicletas (aparcabicis, vestuarios con duchas), y reducir la necesidad de desplazamiento mediante el teletrabajo para los puestos que lo permitan (personal de oficinas corporativas, revenue management, marketing). Para los viajes de negocio, la política de viaje corporativo debe incluir la preferencia por el tren frente al avión para distancias inferiores a 700 km, la utilización de videoconferencia como alternativa a los viajes de corta duración, y la compensación verificada de las emisiones inevitables.",
        weight: 0.30,
        compliance: 30,
        evidenceItems: [
          "Encuesta de movilidad del personal con resultados (% por modo de transporte, distancia media, frecuencia) y estimación de GJ anuales",
          "Registro de viajes de negocio (billetes de avión, tren, hotel) con estimación del consumo energético asociado",
          "Plan de movilidad sostenible del hotel con medidas implementadas (bonos transporte, carpooling, recarga VE, política de reuniones por videoconferencia)",
          "Instalación de puntos de recarga para vehículos eléctricos del personal (nº puntos, potencia, kWh entregados en el año)"
        ],
        regulation: "GRI 103-3 (2025) · GHG Protocol Scope 3 Standard Categorías 6 (Viajes de Negocio) y 7 (Commuting) · ESRS E1-5 para. 60 · DEFRA UK Conversion Factors for GHG Reporting · Observatorio del Transporte y la Movilidad Sostenible MITMA España"
      },
      {
        id: "103-3-c",
        label: "Energía en el desplazamiento de huéspedes y uso de instalaciones por terceros",
        description: "¿Estima el hotel la energía consumida en los desplazamientos de sus huéspedes para llegar al establecimiento (avión, coche, tren) —como elemento relevante de su Scope 3 downstream— e implementa medidas para influir positivamente en el modo de transporte elegido por sus clientes, ofreciendo información sobre alternativas de baja huella energética?",
        guidance: "El Scope 3 energético downstream —en particular la energía gastada por los huéspedes para llegar al hotel— es con mucha frecuencia la categoría de Scope 3 más grande en términos absolutos para un hotel, especialmente si recibe una proporción significativa de turistas internacionales que viajan en avión. Un vuelo intercontinental de ida y vuelta puede consumir 1.000-2.000 kWh de combustible de aviación por pasajero, mientras que la estancia de ese mismo pasajero en el hotel consume 100-300 kWh en toda la estadía. Esto significa que la huella energética del viaje puede superar en 5-15 veces la del alojamiento. Aunque el hotel no controla el modo de transporte elegido por sus huéspedes, el GRI 103-3 introduce la expectativa de que la organización sea consciente de este impacto, lo cuantifique y tome medidas de influencia razonable: proporcionar información sobre acceso en tren de alta velocidad o autobús exprés (especialmente relevante para destinos bien conectados por rail), ofrecer servicios de recogida en estación de tren o aeropuerto con vehículo eléctrico, publicar la huella energética media de la estancia incluyendo el transporte para diferentes orígenes geográficos, y ofrecer programas de compensación verificada para los huéspedes que deseen neutralizar la huella de su viaje. La metodología HCMI incluye la categoría de 'traveler transport' en su marco de medición extendida.",
        weight: 0.35,
        compliance: 28,
        evidenceItems: [
          "Estimación del modo de transporte de llegada al hotel por origen de los huéspedes (datos de reserva, encuesta de satisfacción post-estancia)",
          "Cálculo estimado de la energía de desplazamiento de los huéspedes (GJ) usando el mix modal y los factores de energía por pasajero-km del HCMI extendido",
          "Medidas de comunicación a huéspedes sobre alternativas de bajo consumo energético para llegar al hotel (web, confirmación de reserva, bienvenida)",
          "Servicio de recogida en estación o aeropuerto con vehículo eléctrico o híbrido (flota y kWh/litros consumidos por este servicio)"
        ],
        regulation: "GRI 103-3 (2025) · GHG Protocol Scope 3 Standard Categoría 11 (Uso del Producto — desplazamiento de huéspedes) · HCMI Extended Carbon Methodology · ESRS E1-5 · ICAO Carbon Emissions Calculator (metodología aviación) · UNE-EN ISO 14064-1 Scope 3"
      }
    ]
  },

  {
    code: "103-4", area: "E", topic: "Energía", risk: "Medium", weight: 0.13,
    title: "Intensidad energética: indicadores normalizados y comparativa sectorial",
    question: "¿Calcula el hotel la intensidad energética mediante indicadores normalizados por unidad de actividad hotelera (kWh/habitación ocupada, kWh/m² climatizado, kWh/RevPAR), los presenta con una serie histórica de al menos tres años, los compara con benchmarks sectoriales reconocidos y los utiliza activamente para la toma de decisiones operativas y de inversión?",
    metric: "kWh/habitación ocupada (EII · benchmark: <45 kWh/noche); kWh/m² área total (benchmark: <200 kWh/m²/año); kWh/RevPAR; ratio de mejora anual de la intensidad (%)",
    evidence: "Cálculo del Energy Intensity Index (EII) con metodología HCMI, informe de intensidad energética por establecimiento, comparativa con STR Energy Report o equivalente, análisis de regresión para normalización por factores climáticos",
    hotelKPI: "Energy Intensity Index EII (kWh/room night) · kWh/RevPAR · Heating Degree Days (HDD) normalized intensity",
    benchmark: "EII < 45 kWh/RN · Mejora anual ≥ -3% EII · Desglose de intensidad por área funcional (habitaciones, F&B, MICE, SPA)",
    compliance: 58,
    details: [
      {
        id: "103-4-a",
        label: "Metodología de cálculo del indicador de intensidad energética y justificación del denominador",
        description: "¿Ha definido el hotel con precisión la metodología de cálculo de sus indicadores de intensidad energética, especificando el numerador (consumo total o por fuente, en kWh o GJ), el denominador (habitaciones ocupadas, m² climatizados, RevPAR, huéspedes-noche), el alcance del consumo incluido, las reglas de normalización por factores externos (clima, ocupación) y la coherencia metodológica año a año?",
        guidance: "La elección del indicador de intensidad energética y la definición precisa de su metodología de cálculo son decisiones técnicas de primer orden que determinan la comparabilidad y la utilidad del indicador. El GRI 103-4 exige transparencia total sobre esta metodología. Para el sector hotelero, el indicador más extendido internacionalmente es el Energy Intensity Index (EII) definido por el HCMI (Hotel Carbon Measurement Initiative): EII = Consumo total de energía (kWh) / Número de habitaciones-noche vendidas. Este indicador tiene la ventaja de ser reconocido sectorialmente y permite comparaciones con el benchmark HCMI publicado anualmente, pero tiene limitaciones: no captura bien las diferencias entre hoteles con servicios muy diferentes (un resort con spa y campos de golf consume muchísima más energía por habitación que un hotel de negocios urbano, no por ineficiencia sino por la amplitud de sus servicios). Por eso, para hoteles con F&B extenso, se complementa con el indicador kWh/cubierto servido, y para hoteles de reuniones y congresos, con el kWh/m² de espacio de eventos. La normalización por Grados Día de Calefacción (GDC) y Grados Día de Refrigeración (GDR) es fundamental para comparar el desempeño entre años con condiciones climáticas diferentes: un verano excepcionalmente caluroso elevará el consumo de climatización incluso sin cambios en la eficiencia de los equipos. La coherencia metodológica año a año es tan importante como la metodología en sí: cambios en la definición del indicador deben justificarse y recalcularse los históricos con la nueva metodología para mantener la comparabilidad.",
        weight: 0.35,
        compliance: 62,
        evidenceItems: [
          "Ficha técnica del indicador EII con fórmula explícita, definición del numerador (alcance del consumo incluido) y del denominador (habitaciones-noche vendidas o m²)",
          "Metodología de normalización climática documentada (GDC/GDR) con datos meteorológicos de la estación de referencia utilizados",
          "Reglas de tratamiento de años con ocupación atípica (COVID, reformas) para mantener la comparabilidad de la serie histórica",
          "Justificación de la elección del denominador principal con comparativa frente a indicadores alternativos"
        ],
        regulation: "GRI 103-4 (2025) · HCMI Hotel Carbon Measurement Initiative v4.0 — Metodología EII · ISO 50006:2014 Indicadores de Desempeño Energético · ESRS E1-5 para. 57 · UNE-EN ISO 50015:2015 Medición y Verificación del Desempeño Energético"
      },
      {
        id: "103-4-b",
        label: "Serie histórica del indicador y análisis de los factores de variación",
        description: "¿Presenta el hotel la evolución del indicador de intensidad energética en una serie histórica de al menos tres años, desglosada por establecimiento o tipo de propiedad, con análisis cuantitativo de los factores internos (eficiencia de equipos, cambios en servicios, ocupación) y externos (clima, precio de la energía) que explican las variaciones significativas?",
        guidance: "Una serie histórica de intensidad energética sin contexto explicativo tiene valor informativo limitado. El GRI 103-4 va más allá de la cifra: exige que la organización entienda y comunique por qué cambia el indicador. Para un hotel, los factores internos más comunes que reducen la intensidad son: la renovación del sistema de climatización (reemplazar equipos de eficiencia estacional SEER 2,5 por equipos SEER 4,5 puede reducir el consumo de climatización un 40%), la sustitución de iluminación convencional por LED (ahorro típico del 60-70% en iluminación), la instalación de BMS (Building Management System) que optimiza la climatización por zona y horario (ahorro del 15-25%), la implementación de sistemas de recuperación de calor en ventilación (recuperadores entálpicos), y la formación del personal en buenas prácticas. Los factores externos que elevan la intensidad sin reflejar ineficiencia son: una temporada de verano más calurosa que la media histórica (que incrementa el uso de climatización), un año con menor ocupación (el consumo de los sistemas en stand-by se distribuye entre menos habitaciones vendidas), o la apertura de nuevas instalaciones de servicio (spa, piscina climatizada) que elevan el denominador de servicios pero aumentan el numerador de consumo aún más. Desglosar la serie por establecimiento es especialmente valioso para grupos con múltiples propiedades: permite identificar los establecimientos de mejor y peor desempeño y establecer un programa de learning from the best interno.",
        weight: 0.35,
        compliance: 55,
        evidenceItems: [
          "Tabla o gráfico de la evolución del EII (kWh/habitación ocupada) para los últimos 3-5 años por establecimiento",
          "Análisis cuantitativo de waterfall que descomponga la variación anual del EII en sus factores (eficiencia equipos, ocupación, clima, nuevos servicios)",
          "Comparativa del EII de cada establecimiento con el benchmark HCMI sectorial y con la media interna del grupo hotelero",
          "Identificación del establecimiento con mejor desempeño energético y documentación de las prácticas que lo explican"
        ],
        regulation: "GRI 103-4 (2025) · HCMI Benchmarking Tool · STR Green Study Energy Benchmarks · ESRS E1-5 para. 57 · ISO 50015:2015 Medición y Verificación · Protocolo IPMVP (International Performance Measurement and Verification Protocol)"
      },
      {
        id: "103-4-c",
        label: "Objetivo de mejora de la intensidad energética y trayectoria hacia benchmarks de excelencia",
        description: "¿Ha fijado el hotel un objetivo plurianual de mejora de la intensidad energética —cuantificado, con año base y horizonte 2030— alineado con la trayectoria de descarbonización del sector hotelero y con los benchmarks de los establecimientos más eficientes de su categoría, e integrado en los objetivos de desempeño de los directores de operaciones y mantenimiento?",
        guidance: "Un objetivo de intensidad energética con base científica y sectorial permite que el hotel gestione su eficiencia con el mismo rigor que sus objetivos financieros. El punto de referencia más relevante para fijar el objetivo es la trayectoria de descarbonización del sector hotelero según la Science Based Targets initiative (SBTi). Para el sector Buildings (edificios), la SBTi exige una reducción de la intensidad de carbono de al menos el 4,2% anual para estar alineado con 1,5°C. Dado que la intensidad energética y la intensidad de carbono están estrechamente correlacionadas (especialmente mientras persista el consumo de gas natural en el Scope 1), una reducción del 3-4% anual del EII es coherente con esta trayectoria. El HCMI publica cuartiles de desempeño sectorial: situar el objetivo en alcanzar el primer cuartil del benchmark sectorial para el horizonte 2030 es una aspiración ambiciosa pero alcanzable para hoteles que parten de una posición media. Para hoteles de lujo, el benchmark de referencia son los establecimientos Leading Hotels of the World o Small Luxury Hotels con las mejores calificaciones en Green Key o Travelife Gold. La integración de este objetivo en los bonus de los directores de operaciones y mantenimiento —como subconjunto de los KPIs energéticos mencionados en GRI 102-3-c— cierra el bucle de alineación entre estrategia, operación e incentivos.",
        weight: 0.30,
        compliance: 48,
        evidenceItems: [
          "Objetivo de reducción del EII (% anual o acumulado 2030) aprobado por dirección con base en el benchmark HCMI y la trayectoria SBTi Buildings",
          "Plan de acción para alcanzar el objetivo de intensidad con iniciativas priorizadas, responsables, plazos e inversión estimada",
          "KPI de intensidad energética incluido en los objetivos de desempeño y/o remuneración variable de directores de operaciones y mantenimiento",
          "Tablero de mando energético (dashboard) con visualización del EII en tiempo real o mensual para cada establecimiento"
        ],
        regulation: "GRI 103-4 (2025) · SBTi Buildings Sector Guidance — 4.2%/año intensidad carbono · HCMI Benchmarking · ISO 50001:2018 Cláusula 6.6 (Objetivos Energéticos) · ESRS E1-5 para. 56 · Green Key Criteria Energy · Travelife Gold Standard Energy KPIs"
      }
    ]
  },

  {
    code: "103-5", area: "E", topic: "Energía", risk: "Medium", weight: 0.13,
    title: "Reducción del consumo de energía: iniciativas, cuantificación e impacto verificado",
    question: "¿Ha implementado el hotel iniciativas documentadas de reducción del consumo de energía —tanto en eficiencia de equipos como en gestión operativa y comportamiento del personal— con cuantificación verificable del ahorro energético conseguido, análisis de la rentabilidad de las inversiones y alineación con el plan de transición energética de la organización?",
    metric: "kWh o GJ ahorrados por iniciativas de eficiencia (verificados con IPMVP); % reducción del consumo total vs año base; coste de las iniciativas vs ahorro conseguido (ROI energético-financiero)",
    evidence: "Informes M&V (Medición y Verificación IPMVP), proyectos de renovación de HVAC/LED/BMS con ahorro documentado, registros de auditoría energética con implementación de recomendaciones, plan de eficiencia energética con seguimiento de ejecución",
    hotelKPI: "Energy Savings Realization Rate (%) · Verified Energy Savings (kWh/año) · Energy ROI (€ ahorro / € invertido)",
    benchmark: "Reducción ≥ 3% consumo total anual · ROI energético > 15% · ≥ 80% recomendaciones de auditoría implementadas en 3 años · IPMVP Opción A o B para iniciativas > 50.000 kWh",
    compliance: 60,
    details: [
      {
        id: "103-5-a",
        label: "Programa de auditorías energéticas y plan de implementación de recomendaciones",
        description: "¿Realiza el hotel auditorías energéticas periódicas conforme a la norma UNE-EN 16247 o equivalente, con identificación y priorización de medidas de eficiencia por coste-beneficio, seguimiento documentado de la implementación de recomendaciones y análisis de la tasa de ejecución acumulada?",
        guidance: "La auditoría energética es el instrumento más poderoso para identificar oportunidades de mejora que no son visibles en el análisis rutinario de facturas. La norma UNE-EN 16247-2 (específica para edificios) establece los requisitos metodológicos que una auditoría energética de un hotel debe cumplir. Para las grandes empresas (más de 250 empleados o 50 millones de euros de facturación), el Real Decreto 56/2016 exige en España la realización de una auditoría energética cada cuatro años. Una auditoría completa de un hotel de 200 habitaciones debería cubrir: la envolvente térmica del edificio (muros, cubierta, carpinterías, factor solar de vidrios), el sistema de climatización (rendimientos estacionales de los equipos, eficiencia de la distribución hidráulica y aeráulica, pérdidas en la red de tuberías), el sistema de agua caliente sanitaria (caldera, acumuladores, pérdidas de distribución, punto de ajuste de temperatura), la iluminación interior y exterior (niveles de iluminancia, tipo de luminaria, presencia de sensores de ocupación y regulación), y los usos específicos de cocina, lavandería y piscina. El resultado de la auditoría es un listado priorizado de medidas con la inversión estimada, el ahorro energético proyectado (kWh/año), el ahorro económico (€/año) y el período de retorno simple. La tasa de implementación de las medidas recomendadas es uno de los mejores indicadores de la madurez del SGE: un hotel de referencia debería haber implementado más del 80% de las recomendaciones de una auditoría en un plazo de tres años.",
        weight: 0.30,
        compliance: 62,
        evidenceItems: [
          "Informe de auditoría energética vigente (≤4 años) conforme a UNE-EN 16247 con listado priorizado de medidas y ficha técnico-económica por medida",
          "Registro de estado de implementación de las medidas de la última auditoría (implementada / en proceso / pendiente) con responsable y fecha prevista",
          "Tasa de implementación acumulada (% medidas implementadas sobre total recomendadas, ponderada por ahorro potencial)",
          "Ahorro energético real verificado de las medidas implementadas vs. el proyectado en la auditoría (análisis de desviación)"
        ],
        regulation: "GRI 103-5 (2025) · UNE-EN 16247-2:2014 Auditorías Energéticas de Edificios · Real Decreto 56/2016 España Auditorías Energéticas · Directiva Eficiencia Energética 2023/1791/UE Art. 11 · ISO 50002:2014 Auditorías Energéticas"
      },
      {
        id: "103-5-b",
        label: "Iniciativas de eficiencia implementadas: cuantificación de ahorros con metodología IPMVP",
        description: "¿Cuantifica el hotel los ahorros energéticos conseguidos por las iniciativas de eficiencia implementadas usando una metodología de medición y verificación (M&V) reconocida —como el Protocolo Internacional de Medición y Verificación del Desempeño (IPMVP)— que establezca la línea de base, los ajustes por factores externos y la atribución verificable del ahorro a cada medida?",
        guidance: "La cuantificación rigurosa del ahorro energético mediante metodologías de M&V es el diferencial entre una gestión energética seria y una que simplemente observa si la factura total baja o sube. Sin una metodología de M&V, es imposible saber si una reducción del consumo se debe a las medidas de eficiencia implementadas, a una baja de la ocupación, a unas temperaturas exteriores más suaves o a una combinación de todos estos factores. El IPMVP (International Performance Measurement and Verification Protocol), desarrollado por EVO (Efficiency Valuation Organization) y reconocido por la Comisión Europea y el Banco Mundial, define cuatro opciones de M&V con diferente nivel de rigor. La Opción A (medición de parámetros clave con estimación de algunos) es adecuada para proyectos de iluminación LED donde el ahorro es altamente predecible. La Opción B (medición continua del consumo del sistema antes y después de la medida) es recomendable para renovaciones de sistemas de climatización. La Opción C (análisis de regresión de la factura global normalizada por factores climáticos y de ocupación) es útil para evaluar el impacto agregado de múltiples medidas. La Opción D (simulación calibrada con modelo energético del edificio) es la más potente para proyectos de rehabilitación integral. Para hoteles, la recomendación práctica es aplicar la Opción B o C para las tres o cuatro iniciativas de mayor impacto (típicamente renovación de HVAC, LED y BMS), y la Opción A para el resto. Los resultados deben expresarse en kWh ahorrados, tCO2e evitadas y euros ahorrados, con el análisis de desviación respecto a las proyecciones de la auditoría.",
        weight: 0.40,
        compliance: 55,
        evidenceItems: [
          "Ficha de M&V por iniciativa con la Opción IPMVP elegida, la línea de base establecida, los ajustes aplicados y el ahorro verificado (kWh/año)",
          "Informe anual de verificación de ahorros energéticos por medida, firmado por el responsable energético o verificado por un tercero",
          "Análisis de desviación ahorro real vs. proyectado para las 5 principales iniciativas de eficiencia implementadas",
          "Cuadro resumen de ahorros verificados acumulados (kWh, tCO2e y €) desde la implantación del programa de eficiencia energética"
        ],
        regulation: "GRI 103-5 (2025) · IPMVP Core Concepts 2022 (Efficiency Valuation Organization) · ISO 17741:2016 Medición de Ahorros Energéticos · ESRS E1-5 para. 54 · Directiva Eficiencia Energética 2023/1791/UE Art. 8 (Contratos de Rendimiento Energético) · IDAE Guía IPMVP España"
      },
      {
        id: "103-5-c",
        label: "Análisis de rentabilidad, ROI y pipeline de inversiones en eficiencia energética",
        description: "¿Analiza el hotel la rentabilidad de sus inversiones en eficiencia energética —calculando el ROI, la Tasa Interna de Retorno (TIR) y el período de retorno simple de cada proyecto— y cuenta con un pipeline de inversiones futuras en eficiencia priorizado por coste-beneficio e integrado en el proceso de presupuestación de capex?",
        guidance: "La eficiencia energética no es solo una obligación ambiental: es una oportunidad de inversión con retornos financieros muy atractivos que, sin embargo, frecuentemente pierde la batalla por el capex frente a inversiones en renovación estética o tecnología de gestión hotelera. Una de las razones es la falta de análisis financiero riguroso que traduzca los ahorros energéticos en términos que hablen el mismo idioma que el CFO. El GRI 103-5 impulsa esta conversión al exigir que los ahorros se expresen también en términos económicos. Los períodos de retorno típicos para las principales medidas de eficiencia en hoteles son los siguientes. La sustitución de iluminación por LED tiene un retorno de 1-3 años y una TIR del 30-80% dependiendo del número de horas de uso. La instalación de un BMS completo tiene un retorno de 3-5 años con una TIR del 20-30%. La renovación de sistemas de climatización (chillers, UTAs, fan-coils) tiene un retorno de 5-8 años con una TIR del 12-20%. La instalación de paneles solares fotovoltaicos tiene un retorno de 6-9 años (mejorado sustancialmente por las subvenciones del IDAE) con una TIR del 10-15%. Los recuperadores de calor en ventilación tienen un retorno de 4-7 años. La gestión activa de habitaciones (termostatos inteligentes que ajustan la temperatura cuando no hay huésped) tiene un retorno de 2-4 años con ahorros del 15-25% en climatización de habitaciones. Presentar estas cifras en el proceso de presupuestación anual, con una comparativa del ROI energético frente a otras inversiones de capex del hotel, es el mecanismo más efectivo para conseguir el compromiso financiero necesario para la transición energética.",
        weight: 0.30,
        compliance: 52,
        evidenceItems: [
          "Análisis financiero (TIR, VAN, payback) de los proyectos de eficiencia implementados en los últimos 3 años y comparativa con las proyecciones iniciales",
          "Pipeline de inversiones en eficiencia energética pendientes de aprobación, priorizadas por coste marginal de abatimiento (€/kWh ahorrado) o por TIR",
          "Evidencia de presentación del pipeline energético en el proceso de presupuestación de capex anual (extracto de acta o presentación al Comité de Inversiones)",
          "Relación entre el presupuesto aprobado para eficiencia energética y el capex total de mantenimiento e inversión del hotel (% de capex verde sobre capex total)"
        ],
        regulation: "GRI 103-5 (2025) · ESRS E1-6 paras. 45-50 — Medidas de Reducción de Energía · ISO 50001:2018 Cláusula 6.2 (Objetivos) · IPMVP · Directiva Eficiencia Energética 2023/1791/UE Art. 8 EPC (Contratos de Rendimiento Energético) · IDAE Programa de Préstamos para Eficiencia Energética"
      }
    ]
  },

  {
    code: "103-6", area: "E", topic: "Energía", risk: "Medium", weight: 0.11,
    title: "Suficiencia energética y energía suministrada a terceros",
    question: "¿Evalúa el hotel el concepto de suficiencia energética —la reducción del volumen absoluto de energía necesaria para prestar sus servicios a través de cambios en el modelo de servicio, en el diseño de los espacios y en el comportamiento de huéspedes y empleados— e informa sobre la energía que suministra a terceros (usuarios del edificio, propietarios, operadores de servicios externalizados)?",
    metric: "kWh suministrados a terceros (propietarios de activos, locatarios, suministradores externalizados); % de iniciativas de suficiencia sobre total de iniciativas energéticas; kWh ahorrados por medidas de suficiencia (cambio de comportamiento, diseño de servicio)",
    evidence: "Registros de suministro de energía a terceros (facturas emitidas o repercutidas), programas de comportamiento energético de huéspedes y empleados con KPIs, evaluaciones de suficiencia en proyectos de reforma y nuevas construcciones, datos de impacto de campañas de reducción de consumo",
    hotelKPI: "Energy Supplied to Third Parties (kWh) · Sufficiency Savings (kWh/año) · Guest Engagement Energy Score",
    benchmark: "Contabilización y repercusión de energía a locatarios y servicios externalizados · Programa de suficiencia con huéspedes activo · Diseño energéticamente suficiente en nuevas instalaciones (pasivhaus o similar)",
    compliance: 42,
    details: [
      {
        id: "103-6-a",
        label: "Energía suministrada a terceros: propietarios, locatarios y operadores en el edificio del hotel",
        description: "¿Contabiliza y reporta el hotel la energía que suministra a terceros que operan dentro de sus instalaciones —propietarios de activos en régimen de management contract, locatarios de espacios comerciales (tiendas, restaurantes independientes, spas operados por terceros), franquiciados— con distinción respecto al consumo propio y mecanismos de repercusión de costes energéticos?",
        guidance: "El suministro de energía a terceros dentro del perímetro del hotel es un elemento que el GRI 103-6 introduce explícitamente como parte de la transparencia energética completa. En los modelos de negocio hotelero actuales, los límites organizativos son complejos: muchos hoteles operan bajo contratos de management o de franquicia en los que el propietario del activo inmobiliario es diferente del operador, y en muchos establecimientos coexisten espacios operados directamente con locales arrendados a terceros (una boutique de moda en el lobby, un restaurante de un chef externo, un spa operado por una compañía especializada). En estos casos, la energía que suministra el hotel a estos terceros debe ser medida —preferiblemente con subcontadores individuales por local— y debe distinguirse claramente del consumo propio en el reporte. Esto evita una distorsión del EII (al incluir consumos de terceros en el numerador pero excluirlos del denominador de habitaciones vendidas), y además permite que cada operador conozca y gestione su propio consumo energético. Cuando el hotel repercute el coste de la energía a los terceros (lo cual es la práctica habitual en los contratos de arrendamiento de locales), debe hacerlo de manera transparente y proporcional al consumo medido, no mediante un reparto proporcional al m² que es menos equitativo y desincentiva la eficiencia individual. El GRI 103-6 también incluye en esta categoría la energía autogenerada (solar fotovoltaica) que se exporta a la red eléctrica en régimen de excedentes, que debe reportarse separada del consumo propio.",
        weight: 0.35,
        compliance: 45,
        evidenceItems: [
          "Inventario de terceros que reciben energía del hotel (locatarios, propietarios del activo, operadores de servicios) con volumen anual por tercero (kWh)",
          "Subcontadores individuales instalados en los locales de terceros con lecturas mensuales y procedimiento de repercusión de costes documentado",
          "Energía fotovoltaica exportada a red en régimen de excedentes (kWh anuales) con las liquidaciones del comercializador",
          "Desglose del reporte de consumo energético con distinción entre consumo propio y suministro a terceros"
        ],
        regulation: "GRI 103-6 (2025) · GHG Protocol Corporate Standard — Alcance organizativo (control operacional vs. participación accionarial) · Real Decreto 244/2019 Autoconsumo y excedentes fotovoltaicos España · ESRS E1-5 para. 53 — Perímetro del reporte energético · ISO 50001:2018 Cláusula 4.3 Alcance del SGE"
      },
      {
        id: "103-6-b",
        label: "Suficiencia energética: diseño de servicios, cambios en el modelo de negocio y comportamiento",
        description: "¿Incorpora el hotel el principio de suficiencia energética —la reducción del volumen absoluto de energía necesario mediante cambios en el diseño de los servicios, en la gestión de la demanda y en la modulación de los estándares de confort— en sus decisiones de diseño, operación y comunicación con huéspedes, más allá de las mejoras de eficiencia tecnológica?",
        guidance: "La suficiencia energética es el concepto más avanzado e infrecuente en las estrategias energéticas corporativas, y es precisamente por eso por lo que el GRI 103 le dedica un apartado específico. La eficiencia energética se centra en 'hacer lo mismo con menos energía'; la suficiencia se centra en 'necesitar menos desde el diseño'. Para un hotel, las palancas de suficiencia energética son muy concretas. En cuanto al diseño arquitectónico: en las renovaciones o nuevos proyectos, adoptar estándares de construcción pasiva o NZEB (Nearly Zero-Energy Buildings) que minimicen la demanda energética de calefacción y refrigeración antes de instalar sistemas mecánicos; diseñar zonas de hospitality que maximicen la iluminación y ventilación natural; incorporar vegetación en cubiertas y fachadas que reduzcan el efecto isla de calor. En cuanto a los estándares de confort: revisar los rangos de temperatura de confort en zonas comunes (el rango 20-24°C en invierno y 22-26°C en verano es confortable para la mayoría de los huéspedes y reduce significativamente el consumo de climatización frente a rangos más estrechos), utilizar ropa de cama y toallas con mayor vida útil que necesite menos lavados, y optar por amenities de mayor concentración o en dispensadores recargables que reducen la producción de bienes de un solo uso. En cuanto a la modulación de servicios: digitalizar el check-in/check-out para reducir el consumo de energía de los espacios de recepción en horas de baja demanda, gestionar activamente la carga energética de las piscinas y spas en función del uso real (en lugar de mantenerlos a temperatura óptima las 24 horas), y comunicar a los huéspedes los impactos de sus elecciones de consumo de agua caliente o climatización de la habitación.",
        weight: 0.35,
        compliance: 38,
        evidenceItems: [
          "Evidencia de aplicación de criterios de suficiencia energética en proyectos de reforma o nuevas instalaciones (bioclimática, NZEB, iluminación natural)",
          "Política de gestión de la demanda en zonas de alto consumo (piscinas, spa, zonas comunes) con umbrales de activación según nivel de ocupación",
          "Programa de comunicación a huéspedes sobre consumo energético de su estancia con opciones para reducirlo voluntariamente (reutilización de toallas, ajuste de temperatura, check-out digital)",
          "Medición del impacto en kWh de las iniciativas de suficiencia implementadas vs. iniciativas de eficiencia tecnológica"
        ],
        regulation: "GRI 103-6 (2025) · Directiva Eficiencia Energética 2023/1791/UE — Artículo 3 Suficiencia Energética · ESRS E1-5 · Directiva EPBD 2024/1275/UE — Edificios de Energía Casi Nula (NZEB) · Estándar PassivHaus · Green Key Criteria Comunicación con Huéspedes · Travelife Gold — Guest Engagement Standard"
      },
      {
        id: "103-6-c",
        label: "Programas de implicación de huéspedes y empleados en la reducción del consumo energético",
        description: "¿Cuenta el hotel con programas activos y documentados para implicar a sus huéspedes y empleados en la reducción del consumo energético —con objetivos medibles, comunicación eficaz, incentivos y seguimiento del impacto real en kWh— que vayan más allá de los carteles genéricos de 'reutiliza las toallas'?",
        guidance: "Los programas de implicación de huéspedes y empleados son la palanca de suficiencia energética con menor inversión de capital y mayor capacidad de generar cultura de sostenibilidad. Para que sean efectivos y cumplan con el nivel de reporte que exige el GRI 103-6, deben tener varios elementos. En primer lugar, objetivos medibles: no 'fomentar el ahorro de agua y energía', sino 'reducir el consumo de toallas en un 20% respecto al año anterior' o 'conseguir que el 60% de los huéspedes ajusten el termostato durante su ausencia de la habitación'. En segundo lugar, comunicación eficaz: los mensajes que muestran el consumo real de la habitación del huésped comparado con el promedio del hotel (Social Norms Messaging) han demostrado reducciones del 5-15% en el consumo en estudios de campo; la tableta o televisión de la habitación puede mostrar el 'carbon footprint' de la estancia en tiempo real. En tercer lugar, incentivos: programas de fidelización que premien con puntos o beneficios a los huéspedes que opten por estancias más eficientes (sin cambio diario de ropa de cama, ducha corta, temperatura moderada). Para los empleados, las campañas de sensibilización deben ser específicas por rol: el personal de housekeeping puede identificar fugas o equipos mal configurados, el personal de mantenimiento puede optimizar los sistemas hora a hora, el personal de recepción puede comunicar las iniciativas de sostenibilidad del hotel a los huéspedes. La medición del impacto de estas campañas —aunque compleja— puede hacerse mediante grupos de control (comparar el consumo de habitaciones con y sin el programa activo en un período determinado).",
        weight: 0.30,
        compliance: 40,
        evidenceItems: [
          "Descripción documentada del programa de implicación de huéspedes en eficiencia energética con objetivos, métricas y resultados del último año",
          "Evidencia de comunicación energética en habitaciones (tableta, TV o tarjeta con datos de consumo de la estancia o comparativa con el promedio)",
          "Plan de formación en eficiencia energética para empleados con contenidos por rol, asistencia registrada y evaluación de conocimientos",
          "Estimación del impacto en kWh de los programas de implicación de huéspedes (metodología de grupo de control o análisis pre/post campaña)"
        ],
        regulation: "GRI 103-6 (2025) · Directiva Eficiencia Energética 2023/1791/UE — Papel de los consumidores · Green Key Criteria Education and Information · Travelife Standard — Staff Training Energy · ISO 50001:2018 Cláusula 7.3 Concienciación · Opower Social Norms Methodology (Oracle Utilities)"
      }
    ]
  },

  {
    code: "204-1", area: "G", topic: "Abastecimiento", risk: "Medium", weight: 0.11,
    title: "Proporción de gasto en proveedores locales",
    question: "¿Calcula y reporta el hotel el porcentaje del presupuesto de abastecimiento destinado a proveedores locales para sus ubicaciones significativas, con definición clara de 'local' y metodología de cálculo transparente?",
    metric: "% del gasto total en proveedores locales · % por categoría de compra (F&B, servicios, construcción)",
    evidence: "Registro de facturas por proveedor y origen geográfico, política de compras locales, mapa de proveedores con geolocalización, informe de compras local/no local",
    hotelKPI: "Local Procurement Rate (%) · Local Spend (€/habitación)",
    benchmark: ">35% gasto en proveedores locales · Definición 'local' ≤100 km o misma región",
    compliance: 43,
    details: [
      {
        id: "204-1-a", label: "Porcentaje de gasto en proveedores locales y definición de 'local'",
        description: "¿Ha calculado el hotel el porcentaje del presupuesto de abastecimiento destinado a proveedores locales para sus ubicaciones significativas, con definición clara y consistente del criterio geográfico para clasificar a un proveedor como 'local'?",
        guidance: "El GRI 204-1-a exige dos elementos: el dato cuantitativo (%) y la definición de 'local'. El GRI Glosario define 'proveedor local' como el que tiene su sede en el mismo mercado geográfico que la organización informante. Para hoteles las definiciones más habituales son: (a) Comunidad cercana <50 km — la más restrictiva y la que más directamente beneficia al entorno inmediato; (b) Región/Comunidad Autónoma — útil para destinos con vocación de producto regional; (c) Nacional — captura el valor de no importar de otros países. La metodología de cálculo recomendada es basada en facturas del período (contabilidad de causación). Se recomienda desglosar el % por categoría: alimentos y bebidas, limpieza y amenities, servicios de mantenimiento, lavandería, construcción y reforma.",
        weight: 0.40, compliance: 45,
        evidenceItems: ["% de gasto en proveedores locales calculado con facturas del período", "Definición documentada de 'local' con criterio geográfico específico (km o región)", "Desglose por categoría de gasto (F&B, limpieza, mantenimiento, construcción)", "Mapa de proveedores locales con geolocalización"],
        regulation: "GRI 204-1-a (2016) · GRI 2-6 Actividades y cadena de valor · ESRS S2 · ODS 8.3"
      },
      {
        id: "204-1-b", label: "Impacto del abastecimiento local en la comunidad y economía",
        description: "¿Evalúa el hotel el impacto económico de sus compras locales sobre la economía del destino, incluyendo empleo indirecto generado y multiplicador económico del gasto local?",
        guidance: "El GRI 204 tiene como objetivo no solo medir el porcentaje de compras locales, sino comprender el impacto en la economía local. El abastecimiento local puede: atraer inversión indirecta hacia la economía local generando demanda estable para proveedores de la zona; garantizar el suministro diversificando la dependencia de proveedores internacionales; fomentar la estabilidad económica del destino turístico — especialmente relevante en Canarias, Baleares o Costa del Sol; mantener relaciones comunitarias al ser reconocido como socio económico del territorio. Para evaluar el impacto: (1) estimar el empleo directo generado en proveedores locales (€ de compras / coste salarial medio = empleos equivalentes sostenidos); (2) calcular el multiplicador económico del gasto local — habitualmente de 1,5-2x; (3) evaluar la estabilidad financiera de proveedores locales clave.",
        weight: 0.30, compliance: 38,
        evidenceItems: ["Estimación de empleo indirecto generado por compras locales", "Análisis de multiplicador económico del gasto local (si disponible)", "Iniciativas de desarrollo de proveedores locales (formación, apoyo a certificación)", "Reconocimiento como socio económico del destino"],
        regulation: "GRI 204-1 (2016) · GRI 413-1 Comunidades Locales · ESRS S3 · ODS 8 y ODS 17"
      },
      {
        id: "204-1-c", label: "Prácticas de abastecimiento que pueden causar impactos negativos",
        description: "¿Ha identificado el hotel prácticas de abastecimiento propias que puedan ocasionar impactos negativos en sus proveedores (plazos de pago, precios de compra, inestabilidad de pedidos) y ha tomado medidas para ajustarlas?",
        guidance: "El GRI 204 aborda no solo el 'qué se compra' sino 'cómo se compra'. Las prácticas de abastecimiento irresponsables pueden causar impactos negativos significativos: (1) PLAZOS DE PAGO: plazos superiores a 30 días ejercen presión financiera sobre proveedores pequeños. La Ley 3/2004 de Morosidad establece 30 días para el sector público y 60 para el privado; (2) PRECIOS DE COMPRA: negociar precios que no cubren los costes de producción sostenible puede incentivar reducir condiciones laborales o ambientales; (3) INESTABILIDAD DE PEDIDOS: los pedidos irregulares dificultan la planificación de proveedores locales; (4) DURACIÓN DE LAS RELACIONES: relaciones a corto plazo limitan la capacidad de inversión del proveedor en mejoras de sostenibilidad. Para hoteles merecen revisión los plazos de pago a proveedores de alimentos frescos y pequeños artesanos.",
        weight: 0.30, compliance: 42,
        evidenceItems: ["Política de pago a proveedores con plazo máximo documentado", "Estadísticas de pago (% pagado en plazo, días medios de pago)", "Análisis de impacto de las prácticas de compra sobre proveedores clave", "Protocolo de comunicación de cambios de pedido con tiempo de preaviso"],
        regulation: "GRI 204-1-c (2016) · Ley 3/2004 Morosidad España · Directiva EU 2011/7/UE · ESRS S2 · Líneas Directrices OCDE Cáp. IV"
      }
    ]
  },

  {
    code: "301-1", area: "E", topic: "Materiales", risk: "Medium", weight: 0.09,
    title: "Materiales utilizados por peso o volumen",
    question: "¿Cuantifica el hotel el total de materiales utilizados para la prestación de sus servicios (renovables y no renovables), con desglose por tipo de material?",
    metric: "Toneladas o m³ de materiales consumidos/año · % renovables vs. no renovables · % reciclados vs. vírgenes",
    evidence: "Registros de compras por categoría, inventarios de almacén, facturas de amenities/lencería/alimentos, registros de obras y reformas",
    hotelKPI: "Material Intensity per Guest Night (kg/noche) · Renewable Material Rate (%)",
    benchmark: ">25% materiales renovables · >15% materiales reciclados · Tendencia de desmaterialización anual",
    compliance: 38,
    details: [
      {
        id: "301-1-a", label: "Materiales no renovables utilizados",
        description: "¿Identifica y cuantifica el hotel los materiales no renovables consumidos en sus principales servicios (plásticos, metales, minerales, materiales de construcción)?",
        guidance: "Para hoteles los principales materiales no renovables son: (1) PLÁSTICOS: envases de amenities (champú, gel, acondicionador, crema), botellas de agua en habitaciones, vasos y cubiertos desechables en buffets y eventos, envoltorios de alimentos; (2) METALES: vajilla, cubertería, equipamiento de cocina, cerraduras y herrajes, sistemas de tuberías; (3) MATERIALES DE CONSTRUCCIÓN NO RENOVABLES: cemento, acero, vidrio, piedra natural en reformas; (4) TEXTILES SINTÉTICOS (derivados del petróleo): algunos tejidos de lencería, tapizados, moquetas. Para cuantificar: facturas de compras clasificadas por tipo de material, inventarios del almacén de amenities y limpieza, registros de obras con materiales utilizados. La transición hacia plásticos reciclados post-consumo (rPET) y la eliminación de plásticos de un solo uso (Directiva SUP 2019/904) son las medidas de reducción más impactantes.",
        weight: 0.35, compliance: 40,
        evidenceItems: ["Inventario de materiales no renovables por categoría (kg o unidades/año)", "Mapa de materiales más significativos por peso y volumen", "Registro de amenities con análisis de materiales utilizados", "Materiales de construcción usados en reformas del período"],
        regulation: "GRI 301-1-a (2016) · ESRS E5-4 · Directiva SUP 2019/904 · ISO 14001:2015"
      },
      {
        id: "301-1-b", label: "Materiales renovables utilizados y certificaciones",
        description: "¿Identifica y cuantifica el hotel los materiales renovables utilizados (madera, algodón, lino, papel, alimentos), verificando que su origen sea gestionado de forma sostenible mediante certificaciones reconocidas?",
        guidance: "Los materiales renovables para hoteles incluyen: (1) TEXTILES: sábanas, toallas, mantelerías, uniformes. Las certificaciones GOTS (Global Organic Textile Standard) y OEKO-TEX Standard 100 verifican el origen sostenible y la ausencia de sustancias peligrosas; (2) MADERA Y PAPEL: mobiliario, packaging, papel de oficina. La certificación FSC o PEFC garantiza la gestión forestal sostenible; (3) ALIMENTOS: frutas, verduras, cereales, carne, pescado, lácteos son materiales renovables cuando proceden de agricultura sostenible y pesca responsable. Las certificaciones MSC (pesca), ASC (acuicultura), Rainforest Alliance (café, cacao) y productos ecológicos certificados (sello EU Bio) son las referencias. La distinción entre materiales renovables vírgenes y reciclados/reutilizados es fundamental: una toalla de algodón reciclado es preferible medioambientalmente a una de algodón convencional.",
        weight: 0.35, compliance: 42,
        evidenceItems: ["Inventario de materiales renovables por categoría con certificaciones", "% lencería con certificación GOTS, OEKO-TEX o equivalente", "% madera y papel con certificación FSC o PEFC", "% productos alimentarios de pesca/agricultura sostenible certificada"],
        regulation: "GRI 301-1-b (2016) · FSC International Standard · GOTS Standard · MSC Chain of Custody · ESRS E5-4 · EU Bio Regulation 2018/848"
      },
      {
        id: "301-1-c", label: "Estrategia de transición a materiales sostenibles y economía circular",
        description: "¿Dispone el hotel de un plan de transición hacia materiales más sostenibles, con objetivos cuantitativos y hoja de ruta temporal alineada con la Directiva SUP y el Plan de Acción de Economía Circular de la UE?",
        guidance: "Una estrategia de materiales sostenibles para hoteles puede incluir: (1) ELIMINACIÓN DE PLÁSTICOS DE UN SOLO USO: plan de sustitución de amenities individuales de plástico por dispensadores de materiales naturales o reciclados (Directiva SUP 2019/904 — obligatoria para hostelería en muchos países de la UE); (2) TRANSICIÓN DE AMENITIES: de formatos individuales a dispensadores de pared con productos certificados de origen natural (cosmética certificada NAT.SELF o COSMOS); (3) LENCERÍA SOSTENIBLE: sustitución progresiva de algodón convencional por algodón orgánico certificado GOTS o mezclas con fibras recicladas; (4) CONSTRUCCIÓN Y REFORMA CIRCULAR: criterios de materiales sostenibles en pliegos de obra (madera FSC, acero reciclado, pintura sin VOCs, aislamiento natural); (5) DISEÑO PARA LA DURABILIDAD: selección de equipamiento con criterios de durabilidad y reparabilidad para reducir la tasa de sustitución.",
        weight: 0.30, compliance: 32,
        evidenceItems: ["Plan de transición a materiales sostenibles con hoja de ruta y objetivos", "Objetivo de eliminación de plásticos de un solo uso con plazo", "% de reducción de materiales no renovables vs. año base", "Criterios de circularidad en contratos de compra y pliegos de obra"],
        regulation: "GRI 301-1 (2016) · Directiva SUP 2019/904 · EU Circular Economy Action Plan · ESRS E5"
      }
    ]
  },

  {
    code: "302-1", area: "E", topic: "Energy", risk: "High", weight: 0.18,
    title: "Consumo de energía dentro de la organización",
    question: "¿Documenta el hotel el consumo total de energía (eléctrica, combustibles, vapor) desglosado por fuente y tipo de uso, con comparativa respecto al año anterior?",
    metric: "kWh por habitación ocupada (benchmark: 35–55 kWh/noche); kWh totales por fuente energética",
    evidence: "Facturas energéticas, medidores inteligentes (BMS), informe ISO 50001, certificado LEED/BREEAM, estados contadores por suministro",
    hotelKPI: "Energy Intensity Index (EII)",
    benchmark: "45 kWh/room/night · Sector ref. HCMI 2023",
    compliance: 72,
    details: [
      {
        id: "302-1-a",
        label: "Consumo total de combustibles no renovables",
        description: "¿Ha identificado y cuantificado el hotel el consumo de todos los combustibles fósiles utilizados (gas natural, gasóleo, GLP) en calderas, cocinas, generadores y flota propia, expresado en GJ o kWh?",
        guidance: "El GRI 302-1 exige reportar el consumo de combustibles con conversión a una unidad común (GJ). Para hoteles, los principales focos son: calderas de calefacción y ACS (gas natural o gasóleo), cocinas industriales (gas natural), grupos electrógenos de emergencia (gasóleo), y flota de vehículos propios. La conversión debe hacerse con factores PCI (Poder Calorífico Inferior) actualizados, disponibles en el Reglamento UE de Factores de Emisión o en el inventario nacional de GHG. Se recomienda instalar caudalímetros en cada punto de consumo y llevar un registro mensual comparado con el año base.",
        weight: 0.25,
        compliance: 70,
        evidenceItems: ["Facturas de gas y gasóleo con m³/litros consumidos", "Registro de consumo por equipo (BMS o hoja de seguimiento)", "Factores PCI aplicados documentados", "Comparativa mensual con año anterior"],
        regulation: "GRI 302-1-a (2016) · ESRS E1-5 · GHG Protocol Energy Guidance · ISO 50001:2018 Cláusula 6.4"
      },
      {
        id: "302-1-b",
        label: "Consumo total de electricidad",
        description: "¿Mide y registra el hotel el consumo eléctrico total, distinguiendo entre electricidad de red convencional, electricidad de fuentes renovables con Garantía de Origen (GdO), y autoconsumo fotovoltaico u otras fuentes renovables in-situ?",
        guidance: "La distinción entre electricidad convencional, renovable certificada y autoconsumo es fundamental para el GRI 302-1. Un hotel puede tener tres tipos: (1) electricidad de red estándar medida en facturas del comercializador; (2) electricidad renovable con GdOs adquiridas —lo que permite reportar 0 emisiones market-based en Scope 2—; (3) producción propia de paneles fotovoltaicos medida por el inversor. Para la futura exigencia CSRD/ESRS E1, la energía solar in-situ debe documentarse con producción real (kWh) del inversor, no con capacidad instalada. Se recomienda separar contadores por área (habitaciones, F&B, SPA, zonas comunes) para identificar oportunidades de ahorro.",
        weight: 0.30,
        compliance: 75,
        evidenceItems: ["Facturas eléctricas mensuales con kWh desglosados", "Certificados GdO / Guarantee of Origin emitidos por el comercializador", "Lecturas del inversor fotovoltaico (si aplicable)", "Desglose por áreas funcionales del hotel (si hay subcontadores)"],
        regulation: "GRI 302-1-b (2016) · ESRS E1-5 paras. 55-58 · RE-DISS Scheme · Directiva Energías Renovables 2018/2001"
      },
      {
        id: "302-1-c",
        label: "Consumo de calor, frío y vapor adquirido",
        description: "¿Registra el hotel el consumo de energía térmica adquirida externamente (red de district heating/cooling, suministro de vapor de terceros) y lo distingue del generado in-situ?",
        guidance: "En hoteles urbanos o integrados en redes de suministro térmico (district heating/cooling), el consumo de calor o frío adquirido debe reportarse separado del generado in-situ. Aunque en España este tipo de redes no está muy extendido, en el norte de Europa o en hoteles integrados en grandes desarrollos inmobiliarios es relevante. El GRI 302-1 exige que si la organización adquiere calor, frío o vapor de fuentes externas, lo reporte en GJ indicando si procede de fuentes renovables o convencionales, con el documento de factura o certificado del proveedor como evidencia.",
        weight: 0.15,
        compliance: 60,
        evidenceItems: ["Facturas de district heating/cooling (si aplicable)", "Contrato de suministro térmico con datos de origen energético", "Documentación de la fracción renovable del suministro térmico"],
        regulation: "GRI 302-1-c (2016) · ESRS E1-5 · Directiva Eficiencia Energética 2012/27/UE Art. 24"
      },
      {
        id: "302-1-d",
        label: "Intensidad energética y objetivo de reducción",
        description: "¿Calcula el hotel la intensidad energética (kWh/habitación ocupada o kWh/m²) y la compara con el año base y con benchmarks sectoriales para establecer objetivos de reducción anuales?",
        guidance: "La intensidad energética es el indicador clave para comparar el desempeño entre propiedades y con el sector. El indicador más utilizado en el sector hotelero es el Energy Intensity Index (EII) = kWh totales / número de habitaciones ocupadas. Para hoteles con F&B relevante, se usa también kWh/cubierto. El HCMI (Hotel Carbon Measurement Initiative) recomienda una metodología estandarizada de cálculo. Se deben fijar objetivos anuales de reducción de la intensidad (p.ej. -3% anual) alineados con la trayectoria de descarbonización del sector definida por la Science Based Targets Initiative (SBTi). La comparación con el benchmark sectorial requiere datos de fuentes como STR, IHIF Energy Report o la base de datos del IHG Green Engage.",
        weight: 0.30,
        compliance: 68,
        evidenceItems: ["Cálculo del EII (kWh/habitación ocupada) con serie histórica", "Comparativa con benchmark HCMI / STR Energy Report", "Objetivo de reducción de intensidad energética aprobado por dirección", "Evolución del porcentaje de energía renovable sobre total"],
        regulation: "GRI 302-1 (2016) · ESRS E1-5 · SBTi Buildings Pathway · HCMI Methodology · ISO 50001:2018"
      }
    ]
  },

  {
    code: "302-3", area: "E", topic: "Energy", risk: "Medium", weight: 0.12,
    title: "Intensidad energética",
    question: "¿Calcula el hotel la intensidad energética normalizada por unidad de negocio (habitación ocupada, m² y huésped-noche) y la utiliza para la gestión activa del desempeño energético?",
    metric: "kWh/m² área total climatizada (benchmark: <200 kWh/m²/año); kWh/RevPAR",
    evidence: "Informe anual consumo normalizado, auditoría energética, certificados eficiencia",
    hotelKPI: "Energy Intensity Ratio",
    benchmark: "185 kWh/m² · 0.52 kWh/RevPAR",
    compliance: 58,
    details: [
      {
        id: "302-3-a",
        label: "Definición y metodología del ratio de intensidad",
        description: "¿Ha definido el hotel los ratios de intensidad energética que utiliza, especificando el numerador (consumo en kWh o GJ), el denominador (habitaciones ocupadas, RevPAR, m² climatizados), el alcance incluido y la metodología de cálculo?",
        guidance: "El GRI 302-3 requiere que la organización especifique exactamente la fórmula del ratio y su justificación. Para hoteles existen múltiples ratios posibles: kWh/habitación ocupada (estándar HCMI para comparación sectorial), kWh/m² climatizado (útil para comparar propiedades de diferente tamaño), kWh/RevPAR (vincula eficiencia energética con rendimiento económico). La elección del denominador debe justificarse y mantenerse consistente año a año. El HCMI recomienda usar habitaciones-noche vendidas como denominador base para facilitar la comparación. Si el hotel opera F&B, eventos o spa, debe decidir si incluye esos consumos en el numerador y si ajusta el denominador para reflekjar la amplitud de servicios.",
        weight: 0.30,
        compliance: 55,
        evidenceItems: ["Definición documentada del ratio de intensidad con fórmula explícita", "Justificación de la elección del denominador", "Alcance del consumo incluido en el numerador (solo habitaciones vs. total hotel)", "Metodología de cálculo aprobada y publicada en informe ESG"],
        regulation: "GRI 302-3 (2016) · HCMI v4.0 · ESRS E1-5 · ISO 50001:2018 Cláusula 6.5"
      },
      {
        id: "302-3-b",
        label: "Evolución histórica y comparativa sectorial",
        description: "¿Reporta el hotel la evolución de la intensidad energética en una serie temporal de al menos 3 años, con comparativa frente a benchmarks sectoriales reconocidos y explicación de las variaciones significativas?",
        guidance: "La utilidad de la intensidad energética aumenta enormemente cuando se analiza en tendencia temporal y en comparación con el sector. El GRI 302-3 espera que se informe no solo del valor actual, sino de cómo ha evolucionado y qué factores explican los cambios. Para hoteles, los factores que pueden afectar la intensidad energética son: cambios en la tasa de ocupación (una baja ocupación sube la intensidad por habitación), reformas de instalaciones (sustitución de HVAC, iluminación LED), incorporación de energía solar, cambios en el mix de servicios (apertura/cierre de spa), y condiciones climáticas (veranos más calurosos elevan el consumo de climatización). Benchmarks disponibles: STR Energy Report, IHIF Annual Energy Survey, Green Key Partner data, HCMI Industry Average.",
        weight: 0.35,
        compliance: 60,
        evidenceItems: ["Serie histórica de intensidad energética (≥3 años en gráfico)", "Comparativa con benchmark sectorial con fuente citada", "Explicación de variaciones >5% entre años consecutivos", "Análisis de factores internos y externos que explican la tendencia"],
        regulation: "GRI 302-3 (2016) · ESRS E1-5 para. 57 · HCMI Benchmarking Tool · STR Green Study"
      },
      {
        id: "302-3-c",
        label: "Intensidad por fuente renovable y objetivo de mejora",
        description: "¿Desglosa el hotel la intensidad energética distinguiendo entre energía renovable y no renovable, y ha fijado objetivos anuales de mejora de la intensidad alineados con la descarbonización del sector?",
        guidance: "Un nivel de reporte avanzado incluye el desglose de la intensidad según el origen de la energía: intensidad de energía fósil vs. renovable. Esto permite visualizar el progreso de transición energética. Para establecer objetivos de mejora de la intensidad, el hotel puede basarse en: la trayectoria de descarbonización del sector hotelero según SBTi Buildings (<-4.2% anual de intensidad de carbono), los objetivos del Green Deal europeo (reducción del 55% de emisiones para 2030 vs. 1990), o los compromisos de las cadenas hoteleras internacionales (IHG, Marriott, Hilton, Meliá). Los objetivos deben ser SMART: específicos, medibles, alcanzables, relevantes y con plazo definido, y deben estar aprobados por la dirección.",
        weight: 0.35,
        compliance: 52,
        evidenceItems: ["Desglose de intensidad por tipo de energía (renovable vs. fósil)", "Objetivo anual de reducción de intensidad energética aprobado", "Alineación con SBTi Buildings o trayectoria sectorial equivalente", "Plan de acción con medidas específicas para alcanzar el objetivo"],
        regulation: "GRI 302-3 (2016) · SBTi Buildings v1.0 · ESRS E1-5 para. 58 · EU Green Deal"
      }
    ]
  },

  {
    code: "302-4", area: "E", topic: "Energy", risk: "Medium", weight: 0.10,
    title: "Reducción del consumo de energía",
    question: "¿Ha implementado el hotel medidas documentadas de reducción energética con impacto medible y verificable, estableciendo el nexo causal entre las medidas y los ahorros conseguidos?",
    metric: "% reducción vs año base (objetivo mínimo: -3% anual); GJ o kWh ahorrados por medida específica",
    evidence: "Plan de eficiencia energética, informe M&V (IPMVP), proyectos LED/HVAC/BMS con ahorros cuantificados",
    hotelKPI: "Annual Energy Reduction Rate (%)",
    benchmark: "-4.2% YoY · SBTi Hotels pathway",
    compliance: 45,
    details: [
      {
        id: "302-4-a",
        label: "Inventario de medidas de eficiencia implementadas",
        description: "¿Mantiene el hotel un inventario actualizado de todas las medidas de eficiencia energética implementadas, incluyendo fecha de instalación, inversión realizada, ahorro estimado y ahorro real medido?",
        guidance: "El GRI 302-4 requiere que la organización demuestre que ha tomado acciones concretas para reducir el consumo, no solo que el consumo ha bajado. Para hoteles, las medidas más comunes son: (1) Iluminación: sustitución de fluorescentes por LED (ahorro típico 50-70%); (2) HVAC: instalación de termostatos inteligentes y sistemas de control por presencia en habitaciones; (3) BMS (Building Management System): integración de todos los sistemas en una plataforma de gestión centralizada; (4) Envolvente del edificio: mejora de aislamientos, vidrios de baja emisividad; (5) Laundry: optimización de cargas y temperaturas de lavado; (6) Cocinas: equipos de inducción y hornos de alta eficiencia; (7) Energía solar térmica: ACS solar para cubrir el 50-70% de la demanda. Para cada medida debe documentarse el ahorro mediante el Protocolo Internacional de Medición y Verificación del Desempeño Energético (IPMVP).",
        weight: 0.35,
        compliance: 50,
        evidenceItems: ["Inventario de medidas de eficiencia con ficha técnica por proyecto", "Informes M&V (IPMVP Opciones A, B o C) por medida", "Comparativa consumo antes/después con mismo nivel de actividad", "Certificados de instalación (LED, HVAC, BMS)"],
        regulation: "GRI 302-4 (2016) · ESRS E1-5 · IPMVP Protocol 2022 · ISO 50006:2017 · EU Energy Efficiency Directive"
      },
      {
        id: "302-4-b",
        label: "Reducción atribuida a medidas específicas vs. cambios de actividad",
        description: "¿Distingue el hotel entre la reducción de consumo debida a medidas de eficiencia implementadas (mejora real) y la reducción debida a menor actividad (menor ocupación, cierre de instalaciones), reportando ambas por separado?",
        guidance: "Esta distinción es fundamental para la credibilidad del reporte. Una reducción del 10% en el consumo puede deberse a: (a) medidas de eficiencia reales (LED, HVAC mejorado), lo que es un logro genuino; o (b) menor ocupación del hotel, lo que no refleja mejora de eficiencia. El GRI 302-4 exige que la organización identifique cuánto de la reducción es atribuible a sus acciones y cuánto a cambios de actividad u otras variables. El método más riguroso es la normalización de la línea base (baseline adjustment) según el IPMVP: se ajusta el consumo esperado sin medidas de eficiencia por los factores de actividad (ocupación, temperatura exterior, número de huéspedes) para estimar el ahorro real atribuible a las medidas.",
        weight: 0.35,
        compliance: 38,
        evidenceItems: ["Análisis de normalización de baseline por factores de actividad", "Descomposición del cambio en consumo: eficiencia vs. actividad", "Modelo de regresión consumo-ocupación-temperatura (si disponible)", "Revisión independiente del cálculo de ahorros atribuidos"],
        regulation: "GRI 302-4 (2016) · IPMVP Baseline Adjustment · ESRS E1-5 para. 59 · ISO 50047:2016"
      },
      {
        id: "302-4-c",
        label: "Plan prospectivo de reducción y alineación con objetivos climáticos",
        description: "¿Dispone el hotel de un plan de reducción energética con hoja de ruta hasta 2030/2050, con medidas identificadas, inversiones planificadas y alineación con trayectorias de descarbonización del sector?",
        guidance: "Además de reportar las reducciones pasadas, el GRI 302-4 alienta a que las organizaciones divulguen sus planes futuros de reducción. Para hoteles, un plan prospectivo robusto incluye: (1) roadmap de medidas por propiedad hasta 2030, con priorización según TIR (tasa interna de retorno) y reducción de huella de carbono; (2) objetivos intermedios verificables (p.ej. -30% intensidad energética en 2025 vs. 2019); (3) presupuesto de CAPEX asignado a eficiencia energética y renovables; (4) análisis de coste de la tonelada de CO₂ evitada por cada medida; (5) alineación con alguno de los marcos de referencia del sector: SBTi Buildings, CRREM (Carbon Risk Real Estate Monitor), o los objetivos de descarbonización de la cadena hotelera. Para resorts y hoteles con CAPEX intensivo, la contratación de una Auditoría Energética Nivel III (ASHRAE) o un Certificado de Eficiencia Energética (CEE) es el punto de partida habitual.",
        weight: 0.30,
        compliance: 42,
        evidenceItems: ["Hoja de ruta de eficiencia energética 2025-2030 con medidas e inversiones", "Análisis de coste de carbono evitado por proyecto (€/tCO₂e)", "Alineación documentada con SBTi Buildings o CRREM Pathway", "Auditoría energética ASHRAE o equivalente (<3 años de antigüedad)"],
        regulation: "GRI 302-4 (2016) · SBTi Buildings v1.0 · CRREM Pathway Hotels · ESRS E1-5 · EU Renovation Wave"
      }
    ]
  },

  {
    code: "303-1", area: "E", topic: "Water", risk: "High", weight: 0.16,
    title: "Interacciones con el agua como recurso compartido",
    question: "¿Evalúa el hotel el contexto de estrés hídrico de todas sus cuencas operativas y gestiona el agua como recurso compartido con las comunidades locales, con una política hídrica formal?",
    metric: "Litros por huésped/noche (benchmark: 200–350 L/huésped/noche); % extracción vs. disponibilidad de cuenca",
    evidence: "Water risk assessment (WRI Aqueduct, WRSI), política hídrica aprobada, plan de cuenca, diagnóstico de estrés hídrico por propiedad",
    hotelKPI: "Water Intensity per Guest Night (L/guest/night)",
    benchmark: "280 L/guest/night · HCMI 2023",
    compliance: 63,
    details: [
      {
        id: "303-1-a",
        label: "Evaluación del estrés hídrico de las cuencas operativas",
        description: "¿Ha evaluado el hotel el nivel de estrés hídrico de cada cuenca donde opera, utilizando herramientas reconocidas (WRI Aqueduct, WWF Water Risk Filter, WRSI), e identifica qué propiedades operan en zonas de estrés hídrico alto o extremo?",
        guidance: "El GRI 303-1 (versión 2018) exige que la organización comprenda el contexto hídrico de cada ubicación antes de cuantificar el consumo. Para hoteles, esto es especialmente relevante en destinos del mediterráneo, Canarias, Caribe, norte de África o sudeste asiático, donde el estrés hídrico es alto y el turismo compite con el suministro agrícola y doméstico. La herramienta recomendada es WRI Aqueduct (gratuita, online), que clasifica las cuencas en 5 niveles de riesgo de estrés hídrico (Low → Extremely High). Para propiedades en cuencas con riesgo Alto o Extremadamente Alto, el GRI espera un análisis más detallado de la huella hídrica relativa a la disponibilidad de la cuenca, y la consideración de medidas adicionales de ahorro o de reutilización del agua.",
        weight: 0.30,
        compliance: 55,
        evidenceItems: ["Informe WRI Aqueduct por propiedad con nivel de estrés hídrico", "Mapa de propiedades en zonas de alto estrés hídrico", "Análisis de disponibilidad hídrica de la cuenca vs. extracción del hotel", "Reuniones o acuerdos con organismos de cuenca (CHE, CHS, etc.)"],
        regulation: "GRI 303-1-a (2018) · ESRS E3-4 · WRI Aqueduct 4.0 · CDP Water Security"
      },
      {
        id: "303-1-b",
        label: "Política hídrica y compromisos de gestión",
        description: "¿Dispone el hotel de una política hídrica formal que establezca compromisos de reducción, objetivos cuantitativos y principios de gestión responsable del agua, aprobada por la dirección y comunicada a todo el personal?",
        guidance: "Una política hídrica efectiva debe ir más allá de un declaración de intenciones. Para hoteles, el GRI 303-1 espera que la política incluya: compromisos concretos (p.ej. reducir el consumo en un 20% para 2027 vs. 2022), referencia a la dependencia del negocio de la disponibilidad de agua limpia (el agua es clave para el F&B, la limpieza, las piscinas y el mantenimiento de jardines), respeto al agua como bien común y reconocimiento de la competencia con otros usuarios de la cuenca (comunidades locales, agricultura), y mecanismos de seguimiento y reporte. La política debe estar firmada por el CEO o Director General, comunicada a todos los empleados y disponible públicamente. Es recomendable que esté alineada con el CEO Water Mandate de UNGC o el Standard de Alliance for Water Stewardship (AWS).",
        weight: 0.25,
        compliance: 65,
        evidenceItems: ["Política hídrica firmada por la dirección con objetivos cuantificados", "Comunicación de la política al 100% de la plantilla", "Alineación con CEO Water Mandate o AWS Standard", "Presupuesto asignado a medidas de ahorro hídrico"],
        regulation: "GRI 303-1-b (2018) · ESRS E3-1 · AWS Standard v2.0 · CEO Water Mandate UNGC"
      },
      {
        id: "303-1-c",
        label: "Interacciones con comunidades y otros usuarios de agua",
        description: "¿Evalúa el hotel el impacto de sus extracciones de agua sobre los demás usuarios de la cuenca (comunidades, agricultura, ecosistemas acuáticos) y participa en iniciativas de gestión colectiva del recurso hídrico?",
        guidance: "El GRI 303-1 tiene una dimensión de 'recurso compartido' que exige que la organización considere cómo su uso del agua afecta a otros usuarios. Para hoteles de resort o con grandes jardines y piscinas en destinos con estrés hídrico, esto es crítico: la extracción de agua subterránea puede reducir el nivel del acuífero y afectar a pozos de comunidades vecinas, la captación de ríos puede reducir caudales ecológicos mínimos, y el retorno de aguas residuales tratadas (o no) puede afectar la calidad del agua de sistemas acuáticos cercanos. Las medidas de responsabilidad compartida incluyen: participar en organizaciones de cuenca o mesas de agua locales, contribuir a proyectos de restauración de acuíferos, reciclar aguas grises para riego reduciendo la presión sobre el recurso, y financiar auditorías de calidad del agua en la cuenca.",
        weight: 0.25,
        compliance: 45,
        evidenceItems: ["Evaluación de impacto de extracciones sobre otros usuarios", "Participación documentada en organismos de cuenca o mesas de agua", "Proyectos de reutilización de aguas grises o pluviales implementados", "Auditorías de calidad del agua en la cuenca (<3 años)"],
        regulation: "GRI 303-1-c (2018) · ESRS E3 · AWS Standard v2.0 · Directiva Marco Agua 2000/60/CE"
      },
      {
        id: "303-1-d",
        label: "Objetivos de reducción hídrica y seguimiento",
        description: "¿Ha establecido el hotel objetivos cuantitativos de reducción del consumo de agua, con hitos intermedios, responsables asignados y métricas de seguimiento mensual?",
        guidance: "Los objetivos de reducción hídrica deben ser específicos y verificables. El GRI espera que se informe sobre: el objetivo absoluto (p.ej. reducir el consumo en 15.000 m³/año para 2026) o el objetivo de intensidad (p.ej. reducir a 250 L/huésped-noche para 2026), el año base del que parte la reducción, las medidas planificadas para alcanzar el objetivo (aeradores, sistemas de recuperación de condensados, reutilización de aguas grises, riego por goteo), y el sistema de seguimiento (lecturas mensuales de subcontadores, dashboard de gestión hídrica). Herramientas útiles: IHG Green Engage Water Module, Higg Facility Environmental Module, o cualquier sistema BMS con monitoreo de agua. La verificación por terceros de los datos de consumo hídrico refuerza la credibilidad.",
        weight: 0.20,
        compliance: 70,
        evidenceItems: ["Objetivo de reducción hídrica aprobado con año base y horizonte temporal", "Plan de medidas de ahorro de agua con inversión y plazo", "Dashboard mensual de consumo hídrico por área del hotel", "Informe de verificación de datos hídricos por tercero (si aplicable)"],
        regulation: "GRI 303-1 (2018) · ESRS E3-5 · CDP Water Security Targets · AWS Standard"
      }
    ]
  },

  {
    code: "303-3", area: "E", topic: "Water", risk: "High", weight: 0.14,
    title: "Captación de agua",
    question: "¿Reporta el hotel el volumen total de agua captada desglosado por fuente (red municipal, aguas subterráneas, superficiales, pluviales, agua de mar) y por calidad (dulce, salobre, salada)?",
    metric: "m³ totales por fuente y calidad del agua; % agua dulce vs. no dulce captada",
    evidence: "Lecturas de contadores certificados, facturas suministro municipal, análisis de calidad de pozos propios, registros de captación de pluviales",
    hotelKPI: "Total Water Withdrawal by Source (m³)",
    benchmark: "12.400 m³/año (12 propiedades) · 80% red municipal",
    compliance: 81,
    details: [
      {
        id: "303-3-a",
        label: "Captación por fuente con desglose de calidad",
        description: "¿Desglosa el hotel la captación de agua por cada fuente utilizada (red municipal, pozos propios, ríos/embalses, lluvia, agua de mar/salobre), indicando para cada fuente si el agua es dulce (<1.000 mg/L TDS), salobre (1.000-10.000 mg/L TDS) o salada (>10.000 mg/L)?",
        guidance: "El GRI 303-3 exige un desglose detallado de las fuentes de agua para entender la presión sobre recursos hídricos diferenciados. Para hoteles, las fuentes habituales son: (1) RED MUNICIPAL: cuantificada con el contador del suministrador; (2) POZOS PROPIOS (aguas subterráneas): requieren caudalímetro propio y análisis de calidad periódico; (3) AGUA SUPERFICIAL (ríos, embalses): poco común en hoteles pero relevante en algunos resorts rurales; (4) AGUA PLUVIAL: captada con sistemas de recogida de cubierta para riego o uso en WCs; (5) AGUA DE MAR: en hoteles costeros con desalinizadora propia para suministro de agua potable o para piscinas de agua salada. La clasificación por calidad es relevante porque el agua dulce es el recurso más escaso y su uso debe justificarse con mayor rigor que el de agua marina o salobre.",
        weight: 0.40,
        compliance: 82,
        evidenceItems: ["Facturas de agua municipal con m³ anuales", "Lecturas del caudalímetro del pozo propio (si aplica)", "Registros de captación pluvial (m³ recogidos, m³ utilizados)", "Análisis de calidad del agua de pozo (conductividad, TDS)"],
        regulation: "GRI 303-3-a (2018) · ESRS E3-4 para. 42 · DMA Agua 2000/60/CE · ISO 14046:2014"
      },
      {
        id: "303-3-b",
        label: "Captación en zonas de estrés hídrico",
        description: "¿Reporta el hotel por separado el volumen de agua captada de fuentes ubicadas en zonas clasificadas como de alto o extremadamente alto estrés hídrico según WRI Aqueduct u herramienta equivalente?",
        guidance: "El GRI 303-3 (revisión 2018) introduce la distinción entre captación en zonas de estrés hídrico y captación en zonas sin estrés, reconociendo que el mismo volumen de agua tiene diferente impacto según la disponibilidad del recurso en la cuenca. Para hoteles en el Mediterráneo, Canarias, Caribe, Oriente Medio o norte de África (zonas clasificadas generalmente como High o Extremely High stress en WRI Aqueduct), toda la captación de agua dulce debe reportarse como captación en zona de alto estrés hídrico. Esta información es relevante para inversores y calificadoras ESG (CDP, MSCI, Sustainalytics) que evalúan el riesgo hídrico del negocio. Se recomienda que los hoteles en zonas de alto estrés implementen el Alliance for Water Stewardship (AWS) Standard como marco de gestión hídrica y obtengan la certificación correspondiente.",
        weight: 0.35,
        compliance: 78,
        evidenceItems: ["Clasificación de cada propiedad según WRI Aqueduct (con evidencia de la consulta)", "Volumen de captación en zonas de alto estrés hídrico separado del total", "Plan de reducción de captación específico para propiedades en zonas de alto estrés", "AWS Standard assessment o equivalente para propiedades en zonas de alto riesgo"],
        regulation: "GRI 303-3-b (2018) · ESRS E3-4 · WRI Aqueduct 4.0 · CDP Water 2023 · AWS Standard v2.0"
      },
      {
        id: "303-3-c",
        label: "Evolución histórica y objetivos de captación",
        description: "¿Presenta el hotel la evolución histórica del volumen de captación total y por fuente (mínimo 3 años), con análisis de las variaciones y objetivos de reducción alineados con la disponibilidad del recurso en cada cuenca?",
        guidance: "La tendencia temporal de la captación de agua, normalizada por nivel de actividad (m³/habitación ocupada), permite evaluar si el hotel está mejorando su eficiencia hídrica. El GRI espera que se expliquen las variaciones significativas: un aumento puede deberse a mayor ocupación (variación de actividad, no de eficiencia), apertura de nuevas instalaciones acuáticas, o pérdidas en la red interna (fugas). Una reducción puede deberse a medidas de eficiencia (aeradores, tecnología de doble descarga en WC, eliminación de bañeras, reutilización de aguas grises) o a menor actividad. La normalización de la captación por m³/habitación ocupada permite desligar el efecto de la actividad del efecto de la eficiencia. Los objetivos de captación deben estar alineados con la disponibilidad del recurso en la cuenca, especialmente en zonas de estrés hídrico donde puede ser necesario un objetivo de reducción absoluta.",
        weight: 0.25,
        compliance: 84,
        evidenceItems: ["Serie histórica de captación total y por fuente (≥3 años)", "Captación normalizada por habitación ocupada con evolución", "Análisis de variaciones con factores explicativos documentados", "Objetivos de captación por fuente con horizonte temporal"],
        regulation: "GRI 303-3 (2018) · ESRS E3-4 · CDP Water C-W6 · ISO 14046"
      }
    ]
  },

  {
    code: "305-1", area: "E", topic: "Emissions", risk: "High", weight: 0.15,
    title: "Emisiones directas de GEI (Alcance 1)",
    question: "¿Calcula y reporta el hotel las emisiones directas de GEI (Alcance 1) de acuerdo con el Protocolo GHG, incluyendo todas las fuentes: combustión estacionaria, móvil, procesos y emisiones fugitivas de refrigerantes?",
    metric: "tCO₂e Scope 1 total; kg CO₂e/habitación ocupada (benchmark: <8 kg/noche)",
    evidence: "Inventario GHG verificado (ISO 14064-1 / GHG Protocol), facturas combustible, registros recarga refrigerantes, facturas flota",
    hotelKPI: "Scope 1 GHG Intensity (kg CO₂e/occupied room)",
    benchmark: "7.2 kg CO₂e/room/night · HCMI Carbon Report",
    compliance: 55,
    details: [
      {
        id: "305-1-a",
        label: "Combustión estacionaria (calderas, cocinas, generadores)",
        description: "¿Cuantifica el hotel las emisiones de CO₂e procedentes de la combustión de combustibles fósiles en instalaciones fijas (calderas de calefacción y ACS, cocinas industriales, grupos electrógenos), utilizando factores de emisión actualizados?",
        guidance: "La combustión estacionaria es habitualmente la mayor fuente de Scope 1 en hoteles. Para cada equipo de combustión (caldera de gas, quemador de gasóleo, cocina industrial a gas) el cálculo es: consumo de combustible (m³ o litros) × poder calorífico × factor de emisión de CO₂ × potencial de calentamiento global (para CH₄ y N₂O). Los factores de emisión deben proceder de fuentes oficiales actualizadas: IPCC, DEFRA UK, o el inventario nacional de GHG de España (MITECO). Para grupos electrógenos de emergencia, aunque en uso normal el consumo es mínimo, deben incluirse las horas de prueba mensual. Una fuente de imprecisión habitual es no incluir las emisiones de CH₄ y N₂O en la combustión, que aunque son pequeñas en porcentaje, deben reportarse para la conformidad con el GRI 305-1.",
        weight: 0.30,
        compliance: 62,
        evidenceItems: ["Registro de consumo por equipo de combustión con facturas de aprovisionamiento", "Factores de emisión por combustible utilizados (con fuente y año)", "Cálculo de emisiones de CO₂, CH₄ y N₂O con conversión a CO₂e", "Ficha técnica de cada equipo de combustión (potencia, rendimiento, combustible)"],
        regulation: "GRI 305-1-a (2016) · GHG Protocol Corporate Standard · ESRS E1-6 · ISO 14064-1 · MITECO FE España"
      },
      {
        id: "305-1-b",
        label: "Emisiones fugitivas de gases refrigerantes",
        description: "¿Registra y cuantifica el hotel las emisiones fugitivas de gases fluorados (HFCs, HCFCs, PFCs) procedentes del mantenimiento y recargas de equipos de climatización, refrigeración industrial y mini-bares?",
        guidance: "Las emisiones fugitivas de refrigerantes son frecuentemente la fuente de Scope 1 más significativa en hoteles, y también la más subestimada. Los refrigerantes modernos como el R-410A o el R-32 tienen un GWP (Global Warming Potential) de 2.088 y 675 veces el CO₂ respectivamente, por lo que una recarga de solo 1 kg de R-410A equivale a 2,08 tCO₂e. En hoteles con muchas unidades de aire acondicionado (splits, fan-coils, VRF) y maquinaria de refrigeración (câmaras frigoríficas de cocina), las emisiones fugitivas pueden superar a las de combustión. El cálculo se basa en el Libro de Registro de Fluorados (obligatorio por ley en España para instalaciones con >5 toneladas CO₂e equivalente), usando el método de 'diferencia de inventario': recarga total - recarga teórica por reparación = emisión fugitiva. El Reglamento UE F-Gas 517/2014 exige controles de estanqueidad periódicos.",
        weight: 0.35,
        compliance: 40,
        evidenceItems: ["Libro de Registro de Instalaciones de Fluorados (RIIF)", "Registros de recarga de refrigerantes por equipo y año", "Cálculo de emisiones fugitivas con GWP por tipo de gas (AR6 IPCC)", "Certificados de manipulador de gases fluorados del personal de mantenimiento"],
        regulation: "GRI 305-1-b (2016) · Reglamento UE F-Gas 517/2014 · ESRS E1-6 · RD 115/2017 España · IPCC AR6 GWP values"
      },
      {
        id: "305-1-c",
        label: "Combustión móvil (flota de vehículos)",
        description: "¿Incluye el hotel en su inventario de Scope 1 las emisiones de la flota de vehículos de propiedad o arrendamiento financiero (furgonetas de mantenimiento, coches de dirección, minibuses de transfer, embarcaciones)?",
        guidance: "Las emisiones de la flota de vehículos propios forman parte del Scope 1. Para hoteles, la flota puede incluir: vehículos de mantenimiento y logística, coches de servicio para directivos, minibuses de transfer aeropuerto-hotel, y en resorts náuticos, embarcaciones. El cálculo utiliza el consumo de combustible (litros de gasolina o gasóleo) de los registros de repostaje y los factores de emisión de DEFRA o MITECO para cada tipo de vehículo. Para los vehículos eléctricos propios, las emisiones de la carga se reportan en Scope 2, no en Scope 1. Una buena práctica es distinguir en el reporte entre la flota propia (Scope 1) y la flota de empresas de transporte contratadas (Scope 3 Categoría 4: Transporte y Distribución Aguas Abajo).",
        weight: 0.20,
        compliance: 55,
        evidenceItems: ["Registro de repostaje de la flota por vehículo y mes", "Facturas de combustible de flota con litros consumidos", "Ficha técnica de cada vehículo (tipo de combustible, consumo homologado)", "Política de flota (si existe) con criterios de electrificación"],
        regulation: "GRI 305-1-c (2016) · GHG Protocol Mobile Combustion Guide · ESRS E1-6 · DEFRA UK Vehicle Emission Factors"
      },
      {
        id: "305-1-d",
        label: "Verificación y metodología del inventario GHG Scope 1",
        description: "¿Ha verificado el hotel su inventario de emisiones Scope 1 por un tercero independiente acreditado (ISO 14064-3 o equivalente), y documenta la metodología, los factores de emisión y los límites organizativos utilizados?",
        guidance: "La credibilidad del inventario de GHG depende de la metodología documentada y, en un nivel avanzado, de la verificación independiente. El GRI 305-1 requiere que se informe sobre: (a) la norma aplicada (GHG Protocol, ISO 14064-1 u otra); (b) los límites organizativos y operativos (¿se incluyen propiedades en régimen de franquicia? ¿Se usa el enfoque de control financiero, control operativo o participación accionarial?); (c) los factores de emisión y su fuente; (d) el potencial de calentamiento global (GWP) utilizado (AR5 o AR6 del IPCC). Para hoteles cotizados o que participan en el CDP, la verificación independiente de Scope 1 es prácticamente obligatoria. Para el resto, se recomienda al menos una revisión del inventario por parte de un consultor externo especializado en GHG.",
        weight: 0.15,
        compliance: 52,
        evidenceItems: ["Informe de verificación del inventario GHG por tercero acreditado (Scope 1)", "Descripción de límites organizativos y operativos del inventario", "Tabla de factores de emisión utilizados con fuente y año de publicación", "GWP utilizado (AR5 o AR6) con referencia al informe IPCC correspondiente"],
        regulation: "GRI 305-1 (2016) · ISO 14064-1:2018 · ISO 14064-3:2019 · ESRS E1-6 para. 47 · GHG Protocol Verification"
      }
    ]
  },

  {
    code: "305-2", area: "E", topic: "Emissions", risk: "High", weight: 0.15,
    title: "Emisiones indirectas de GEI por energía (Alcance 2)",
    question: "¿Calcula el hotel las emisiones indirectas de Scope 2 tanto en la metodología market-based (con factores de mercado: GdOs, contratos de energía verde) como en location-based (con el factor de emisión de la red eléctrica nacional)?",
    metric: "tCO₂e Scope 2 market-based vs. location-based; kg CO₂e/kWh consumido",
    evidence: "Facturas eléctricas, Garantías de Origen (GdOs) o RECs, contratos PPA, factor de emisión Red Eléctrica de España (MITECO) actualizado",
    hotelKPI: "Scope 2 Market-Based Intensity (kg CO₂e/room/night)",
    benchmark: "15 kg CO₂e/room · Market-based · Sector ref.",
    compliance: 48,
    details: [
      {
        id: "305-2-a",
        label: "Cálculo location-based con factor de red nacional",
        description: "¿Calcula el hotel las emisiones de Scope 2 location-based utilizando el factor de emisión de la red eléctrica nacional (o regional si está disponible) actualizado para cada año, aplicado al total de kWh consumidos de la red?",
        guidance: "El método location-based utiliza el factor de emisión medio de la red eléctrica del país o región donde se consume la energía, publicado por el organismo oficial (en España: MITECO / Red Eléctrica de España, típicamente en torno a 0,20-0,25 kg CO₂/kWh). Este cálculo es el más sencillo y refleja la realidad física de la energía consumida. El factor de emisión de la red eléctrica española se publica anualmente en el inventario de emisiones del MITECO y varía según el mix de generación de cada año. Para hoteles en Portugal, Canarias (sistema eléctrico aislado) u otros territorios con factores de emisión diferentes, debe usarse el factor correspondiente a la red específica. El GRI 305-2 exige que se reporten ambos métodos (location y market) de forma separada.",
        weight: 0.30,
        compliance: 65,
        evidenceItems: ["Factor de emisión location-based utilizado con fuente y año", "Consumo eléctrico total de red (kWh) por propiedad", "Cálculo de emisiones location-based (kWh × factor = tCO₂e)", "Fuente oficial del factor de emisión (MITECO, REE, DEFRA según país)"],
        regulation: "GRI 305-2 location-based (2016) · ESRS E1-6 · MITECO Factor Emisión Red · GHG Protocol Scope 2 Guidance 2015"
      },
      {
        id: "305-2-b",
        label: "Cálculo market-based con instrumentos de atribución",
        description: "¿Calcula el hotel las emisiones de Scope 2 market-based utilizando los instrumentos de atribución reconocidos (Garantías de Origen / Renewable Energy Certificates / contratos PPA), aplicando factor cero a la energía cubierta por GdOs y el residual mix factor para el resto?",
        guidance: "El método market-based permite a los hoteles reflejar en su huella de carbono las decisiones de compra de energía renovable. Los instrumentos reconocidos por el GHG Protocol Scope 2 Guidance son: (1) Garantías de Origen (GdOs) o Renewable Energy Certificates (RECs): certificados que acreditan que 1 MWh ha sido producido por una fuente renovable específica; (2) Power Purchase Agreements (PPAs) con suministrador renovable identificado; (3) Tarifa verde directa del comercializador con trazabilidad de origen. Para la energía no cubierta por estos instrumentos, debe usarse el 'residual mix factor' de la red eléctrica del país, que es diferente (y generalmente mayor) que el factor medio, porque descuenta las renovables ya 'reclamadas' mediante GdOs. En España, el residual mix factor lo publica AIB (Association of Issuing Bodies) anualmente. Un error común es usar factor cero para toda la electricidad del contrato 'verde' sin verificar que el comercializador ha adquirido las GdOs correspondientes.",
        weight: 0.40,
        compliance: 35,
        evidenceItems: ["Certificados GdO / RECs con MWh cubiertos por propiedad y año", "Contratos PPA con confirmación de origen renovable y auditoría", "Residual mix factor aplicado a la electricidad no cubierta por GdOs (AIB)", "Cálculo comparativo market-based vs. location-based con diferencia explicada"],
        regulation: "GRI 305-2 market-based (2016) · GHG Protocol Scope 2 Guidance · ESRS E1-6 · RE-DISS Residual Mix · AIB Annual Report"
      },
      {
        id: "305-2-c",
        label: "Estrategia de descarbonización del Scope 2",
        description: "¿Ha definido el hotel una hoja de ruta para alcanzar el 100% de electricidad renovable verificada, incluyendo combinación de GdOs, PPAs y autoconsumo fotovoltaico, con objetivos anuales?",
        guidance: "Alcanzar emisiones de Scope 2 = 0 tCO₂e market-based es el objetivo de descarbonización más accesible para los hoteles, ya que la tecnología y los mecanismos de mercado están disponibles. La hoja de ruta puede combinar: (1) Contratos de suministro eléctrico con garantía de origen renovable (medida inmediata, bajo coste de transacción); (2) PPAs (Power Purchase Agreements) a largo plazo con productores renovables, que ofrecen precio fijo y mayor impacto de adicionalidad; (3) Autoconsumo fotovoltaico en cubierta o parking (reducción directa del consumo de red); (4) Participación en comunidades energéticas locales. Para que el compromiso sea creíble ante terceros (CDP, SBTi, GRI), debe estar respaldado por contratos firmados o compromisos verificados, no solo por declaraciones de intención. El objetivo RE100 exige que el 100% de la electricidad sea renovable verificada para 2030-2050.",
        weight: 0.30,
        compliance: 42,
        evidenceItems: ["Hoja de ruta de descarbonización Scope 2 con objetivo 100% renovable", "Contratos de suministro renovable vigentes con % de cobertura", "Análisis técnico-económico de autoconsumo fotovoltaico", "Adhesión a RE100, SBTi o compromiso equivalente documentado"],
        regulation: "GRI 305-2 (2016) · RE100 Initiative · SBTi Corporate Net-Zero Standard · ESRS E1-6 · CDP Climate Change C-C12.1"
      }
    ]
  },

  {
    code: "305-3", area: "E", topic: "Emissions", risk: "Medium", weight: 0.10,
    title: "Otras emisiones indirectas de GEI (Alcance 3)",
    question: "¿Estima el hotel las emisiones de Scope 3 para las categorías más relevantes (viajes de huéspedes, cadena de suministro, residuos, aguas residuales, viajes de negocio del personal) con metodologías estandarizadas?",
    metric: "tCO₂e Scope 3 por categoría GHG Protocol; % categorías cubiertas sobre total estimado",
    evidence: "Cuestionario a proveedores, datos de reservas aéreas y transporte, herramienta HCMI Carbon, facturas de residuos y agua",
    hotelKPI: "Scope 3 Coverage Ratio (% categorías cubiertas)",
    benchmark: ">60% categorías relevantes cubiertas · HCMI",
    compliance: 22,
    details: [
      {
        id: "305-3-a",
        label: "Identificación de categorías de Scope 3 relevantes",
        description: "¿Ha identificado el hotel qué categorías del Scope 3 del GHG Protocol son materialmente significativas para su negocio, mediante un screening de relevancia (hotspot analysis), y las ha priorizado para el reporte?",
        guidance: "El GHG Protocol divide el Scope 3 en 15 categorías. Para hoteles, el screening de relevancia generalmente identifica las siguientes como más significativas: Categoría 1 (Bienes y servicios comprados): alimentos y bebidas de restauración, productos de limpieza; Categoría 3 (Actividades relacionadas con la energía no incluidas en Scope 1 y 2): extracción y refinado de combustibles, pérdidas de transmisión; Categoría 5 (Residuos generados en las operaciones): emisiones de CH₄ en vertedero por residuos orgánicos; Categoría 6 (Viajes de negocio del personal): vuelos y hoteles de empleados en desplazamiento; Categoría 11 (Uso de productos vendidos): emisiones del uso de los servicios hoteleros por parte de los huéspedes, si se considera la experiencia de estadía; Categoría 13 (Leasing aguas abajo): propiedades gestionadas bajo franquicia o bajo contratos de management. La categoría más relevante cuantitativamente suele ser el transporte de huéspedes hasta el hotel (aunque no está en las 15 categorías estándar, el HCMI propone una metodología específica). Realizar el screening no requiere cuantificar todas las categorías: puede basarse en datos de referencia del sector y proporción del gasto.",
        weight: 0.25,
        compliance: 30,
        evidenceItems: ["Screening de relevancia de categorías Scope 3 (hotspot analysis)", "Listado de categorías incluidas y excluidas con justificación", "Referencia a metodología de priorización utilizada (GHG Protocol, HCMI, etc.)", "Presentación a la dirección de resultados del screening"],
        regulation: "GRI 305-3 (2016) · GHG Protocol Corporate Value Chain Standard 2011 · ESRS E1-6 para. 50 · HCMI Carbon Scope 3"
      },
      {
        id: "305-3-b",
        label: "Cuantificación de emisiones por categoría",
        description: "¿Cuantifica el hotel las emisiones de Scope 3 para cada categoría prioritaria identificada, utilizando metodologías reconocidas (datos de actividad × factores de emisión, modelos input-output, datos de proveedores)?",
        guidance: "La cuantificación del Scope 3 requiere combinar datos de actividad propios con factores de emisión de bases de datos reconocidas. Para las categorías más relevantes en hoteles: (1) ALIMENTACIÓN (Cat. 1): datos de volumen de compras de alimentos por categoría × factores de emisión por tipo de alimento (p.ej. carne de vacuno: 27 kg CO₂e/kg; frutas y verduras: 0,4-2 kg CO₂e/kg) de bases como Ecoinvent, USDA, o FAO Agri-footprint; (2) RESIDUOS (Cat. 5): toneladas de residuos por tipo × factor de emisión por destino (vertedero: 0,45 tCO₂e/t; incineración: 0,62 tCO₂e/t; compostaje: 0,01 tCO₂e/t) de DEFRA o EPA; (3) VIAJES DE NEGOCIO (Cat. 6): km por modo de transporte × factor de emisión de DEFRA o ICAO Carbon Calculator; (4) TRANSPORTE DE HUÉSPEDES: noches de estancia × distancia media viajada × factor de emisión por modo, usando el HCMI Carbon Calculator. Los datos de actividad pueden obtenerse de las facturas de compras, contratos de gestión de residuos, informes de aerolíneas, y sistemas de reservas.",
        weight: 0.40,
        compliance: 20,
        evidenceItems: ["Inventario de emisiones Scope 3 por categoría (en tCO₂e)", "Factores de emisión utilizados por categoría con fuente (Ecoinvent, DEFRA, HCMI)", "Datos de actividad fuente por categoría (facturas, datos de reservas, etc.)", "Porcentaje del Scope 3 estimado cubierto por el inventario actual"],
        regulation: "GRI 305-3 (2016) · GHG Protocol Scope 3 Standard · ESRS E1-6 · HCMI Carbon Scope 3 · Ecoinvent v3 · DEFRA FE 2023"
      },
      {
        id: "305-3-c",
        label: "Reducción de Scope 3 y compromiso con proveedores",
        description: "¿Ha definido el hotel objetivos de reducción del Scope 3 para las categorías más significativas, con planes de acción que involucren a proveedores y huéspedes, y ha comunicado sus expectativas de descarbonización a la cadena de suministro?",
        guidance: "El Scope 3 es el área donde las iniciativas de reducción más relevantes para el sector hotelero son: (1) MENÚ SOSTENIBLE: reducir la huella de carbono de la restauración mediante menús plant-forward, reducción de la carne roja y los lácteos, y aumento de productos locales y de temporada (menor transporte). Potencial de reducción: 30-50% de las emisiones de F&B; (2) MINIMIZACIÓN DE RESIDUOS: plan de reducción de residuos orgánicos a vertedero (compostaje, donación de alimentos) para reducir el CH₄ de la categoría 5; (3) TRANSPORTE DE HUÉSPEDES: fomentar el transporte sostenible mediante acuerdos con empresas de movilidad eléctrica, descuentos para huéspedes que lleguen en tren, y cargadores de VE en el hotel; (4) CADENA DE SUMINISTRO: requerir a los proveedores clave que divulguen sus emisiones de GHG y establezcan objetivos de reducción (cuestionarios de sostenibilidad de proveedores, integración en plataformas como EcoVadis o CDP Supply Chain). Alinear los objetivos de reducción de Scope 3 con el SBTi Corporate Net-Zero Standard es cada vez más exigido por inversores institucionales.",
        weight: 0.35,
        compliance: 15,
        evidenceItems: ["Objetivos de reducción Scope 3 por categoría con horizonte temporal", "Cuestionario de huella de carbono para proveedores clave", "Plan de menú sostenible con métricas de reducción de huella alimentaria", "Iniciativas de movilidad sostenible para huéspedes y empleados"],
        regulation: "GRI 305-3 (2016) · SBTi Corporate Net-Zero Standard · ESRS E1-6 · CDP Supply Chain · Science Based Targets Food & Beverage"
      }
    ]
  },

  {
    code: "306-2", area: "E", topic: "Waste", risk: "Medium", weight: 0.12,
    title: "Gestión de impactos significativos relacionados con residuos",
    question: "¿Tiene el hotel un plan de gestión de residuos con objetivos cuantificados por categoría y flujo, con seguimiento mensual de generación, reciclaje y valorización, conforme al GRI 306 (2020)?",
    metric: "Kg residuos por estancia (benchmark: <0.8 kg/estancia); % reciclaje sobre total residuos; % residuos a vertedero",
    evidence: "Plan de gestión de residuos, contratos con gestores autorizados (NIMA), pesadas mensuales por fracción, informe de trazabilidad de residuos",
    hotelKPI: "Waste per Stay (kg) · Recycling Rate (%)",
    benchmark: "0.65 kg/stay · >55% recycling · <10% landfill",
    compliance: 67,
    details: [
      {
        id: "306-2-a",
        label: "Caracterización y cuantificación de residuos por tipo y destino",
        description: "¿Cuantifica el hotel todos los flujos de residuos generados, clasificándolos por tipo (orgánicos, papel/cartón, plástico, vidrio, metal, residuos peligrosos, RAEE) y por destino de gestión (reciclaje, compostaje, incineración con recuperación, vertedero, reutilización)?",
        guidance: "El GRI 306-2 (actualización 2020) exige una caracterización detallada de los residuos que va más allá del simple pesaje total. Para hoteles, los principales flujos de residuos son: (1) ORGÁNICOS: restos de cocina y restauración (mayor fracción), que pueden destinarse a compostaje o biometanización; (2) PAPEL Y CARTÓN: embalajes de compras, periódicos, documentación; (3) PLÁSTICO: envases de amenities, embalajes, utensilios de un solo uso; (4) VIDRIO: botellas de bebidas; (5) RESIDUOS PELIGROSOS: aceites usados de cocina, fluorescentes, pilas, productos de limpieza, residuos sanitarios del spa si aplica; (6) RAEE: equipos electrónicos al final de su vida útil (televisores, ordenadores, pequeños electrodomésticos). Para cada fracción debe registrarse el volumen/peso mensual y el gestor autorizado al que se entrega, con número NIMA (Número de Identificación Medioambiental) verificado. Los documentos de aceptación (DA) y control de traslado (DCT) son la evidencia documental fundamental.",
        weight: 0.35,
        compliance: 70,
        evidenceItems: ["Registros de pesadas mensuales por fracción de residuos", "Contratos con gestores autorizados (NIMA verificado)", "Documentos de Aceptación (DA) y de Control de Traslado (DCT)", "Ficha de caracterización de residuos actualizada"],
        regulation: "GRI 306-2 (2020) · ESRS E5-5 · Ley 7/2022 Residuos España · Directiva Marco Residuos 2008/98/CE art. 11"
      },
      {
        id: "306-2-b",
        label: "Reducción en origen y prevención de residuos",
        description: "¿Ha implementado el hotel medidas específicas de prevención y reducción de residuos en origen, incluyendo eliminación de plásticos de un solo uso, programas de food rescue y donación de alimentos, y política de compras con criterios de reducción de envases?",
        guidance: "La jerarquía de residuos prioriza la prevención sobre el reciclaje. El GRI 306-2 espera que la organización informe sobre las medidas de reducción en origen, que para hoteles incluyen: (1) ELIMINACIÓN DE PLÁSTICOS DE UN SOLO USO: sustitución de amenities en miniatura de plástico por dispensadores recargables (champú, gel de baño, acondicionador), eliminación de pajitas, cubiertos y vasos de plástico, sustitución de botellas de agua por sistema de agua filtrada en habitaciones y restaurante (alineado con Directiva SUP 2019/904); (2) PREVENCIÓN DE FOOD WASTE: implementación de sistema de control de porciones, donación de excedentes alimentarios a bancos de alimentos (cumplimiento Ley 7/2022 Art. 24), compostaje in-situ o acuerdo con planta de compostaje externa; (3) COMPRAS SIN RESIDUO: criterios de packaging mínimo en contratos de compras, preferencia por suministros en formato mayor que reduce envases unitarios, criterios de fin de vida de los productos comprados. La reducción medida de residuos generados por estancia vs. año base es el KPI clave para verificar la efectividad de estas medidas.",
        weight: 0.35,
        compliance: 60,
        evidenceItems: ["Registro de eliminación de plásticos de un solo uso con fechas y sustitutos", "Acuerdo de donación de alimentos con banco de alimentos (pesadas)", "Métricas de food waste (kg de residuo orgánico/cubierto servido)", "Política de compras con criterios de packaging mínimo"],
        regulation: "GRI 306-2 (2020) · Directiva SUP 2019/904 · Ley 7/2022 Art.24 España · ESRS E5 · FUSIONS Food Waste Hierarchy"
      },
      {
        id: "306-2-c",
        label: "Plan de residuos peligrosos y RAEE",
        description: "¿Gestiona el hotel sus residuos peligrosos (aceites usados, fluorescentes, productos químicos, pilas, residuos sanitarios) con gestores autorizados para cada categoría, llevando un registro de producción de residuos peligrosos (RPPI) conforme a la legislación?",
        guidance: "Los residuos peligrosos requieren una gestión especialmente rigurosa. Para hoteles, los principales residuos peligrosos son: aceites usados de cocina (código LER 20 01 25 - potencial de valorización biodiesel, precio de mercado positivo), fluorescentes y lámparas de mercurio (LER 20 01 21), pilas y acumuladores (LER 20 01 33-34), productos de limpieza y desinfección caducados (LER 20 01 29), residuos de los sistemas de tratamiento de agua de la piscina (LER 07 05 08), y en spas y salones de belleza, cosméticos caducados y productos de peluquería (LER 20 01 27). Todos deben entregarse a gestores con autorización para el código LER específico. La Ley 7/2022 exige que los productores de más de 10 t/año de residuos peligrosos tengan un plan de gestión aprobado. Los RAEE (residuos de aparatos eléctricos y electrónicos) siguen un régimen específico de responsabilidad ampliada del productor, por lo que los televisores, ordenadores y pequeños electrodomésticos deben entregarse a los sistemas de gestión (SCRAP) reconocidos.",
        weight: 0.30,
        compliance: 72,
        evidenceItems: ["RPPI (Registro de Producción y Gestión de Residuos) actualizado", "Contratos con gestores autorizados para cada código LER peligroso", "DCTs de residuos peligrosos del último año por categoría", "Albaranes de entrega de RAEE a SCRAP reconocido"],
        regulation: "GRI 306-2 (2020) · Ley 7/2022 Art. 41-55 · RD 553/2020 RAEE · ESRS E5 · Reglamento REACH"
      }
    ]
  },

  {
    code: "401-1", area: "S", topic: "Empleo", risk: "High", weight: 0.13,
    title: "Nuevas contrataciones de empleados y rotación de personal",
    question: "¿Registra y reporta el hotel el número y la tasa de nuevas contrataciones y de rotación voluntaria e involuntaria del personal, desglosadas por grupo de edad, género y región geográfica, con análisis de las causas y tendencias que permitan gestionar proactivamente el capital humano?",
    metric: "Tasa de rotación voluntaria (%) · Tasa de nuevas contrataciones (%) · Coste estimado de la rotación (€/empleado reemplazado) · Desglose por género, edad y departamento",
    evidence: "Registros del sistema HRIS con altas y bajas del período, informes de headcount mensual, encuestas de salida (exit interviews), análisis de causas de baja voluntaria, informe de plantilla por categoría y demografía",
    hotelKPI: "Voluntary Turnover Rate (%) · Retention Rate (%) · Cost of Turnover (€/FTE reemplazado) · New Hire Rate (%)",
    benchmark: "Rotación voluntaria < 25% (benchmark sector hotelero España 2023) · Coste rotación < 6.000 € / empleado reemplazado · Rotación por género y edad documentada",
    compliance: 62,
    details: [
      {
        id: "401-1-a",
        label: "Nuevas contrataciones: tasa, demografía y análisis de fuentes de captación",
        description: "¿Registra el hotel el número total de nuevas contrataciones durante el período y calcula la tasa de nuevas contrataciones (nuevas altas / plantilla media × 100), desglosada por grupo de edad (< 30, 30-50, > 50 años), género y región geográfica, con análisis de las fuentes de captación (portales de empleo, bolsas de escuelas de hostelería, referidos internos, ETT) y del tiempo medio de cobertura de vacantes?",
        guidance: "La tasa de nuevas contrataciones es el indicador de crecimiento o renovación de la plantilla. Para el sector hotelero, caracterizado por una fuerte estacionalidad en destinos de sol y playa o de esquí, esta tasa tiene una lectura diferente que en sectores con demanda constante: un resort mediterráneo puede contratar el 40-60% de su plantilla cada temporada como personal de temporada, lo que dispara la tasa de nuevas contrataciones sin que eso implique ni inestabilidad ni crecimiento organizativo. Por eso, el desglose entre contrataciones de carácter indefinido y de carácter temporal es fundamental para interpretar correctamente el indicador. Desde la perspectiva de gestión del talento, las tres preguntas que más valor aportan al análisis de nuevas contrataciones son las siguientes. ¿Estamos contratando a los perfiles demográficos que necesitamos para rejuvenecer la plantilla y garantizar la sostenibilidad organizativa? En muchos hoteles la pirámide de edad está muy envejecida en departamentos como mantenimiento o cocina, y la incorporación de jóvenes de menos de 30 años es una necesidad estratégica. ¿Son las fuentes de captación eficaces y diversas? La dependencia excesiva de ETTs (Empresas de Trabajo Temporal) para cubrir picos de demanda eleva el coste y reduce la calidad de la experiencia del huésped. Las alianzas con escuelas de hostelería (EUHT, IE Hospitality, EHT Sant Pol, Escuela de Hostelería de Sevilla) para programas de prácticas que deriven en contratación directa son una fuente de talento más sostenible. ¿El tiempo medio de cobertura de vacantes es razonable? En un mercado laboral tensionado como el hotelero post-COVID, los puestos de cocina, housekeeping y mantenimiento pueden tardar semanas en cubrirse, lo que impacta directamente en la calidad de servicio y en la carga de trabajo del resto del equipo.",
        weight: 0.35,
        compliance: 65,
        evidenceItems: [
          "Informe de nuevas contrataciones del período con desglose por grupo de edad (< 30 / 30-50 / > 50), género y departamento",
          "Tasa de nuevas contrataciones calculada sobre plantilla media (% anual) con comparativa respecto a los últimos 3 años",
          "Desglose por tipo de contrato (indefinido, temporal, tiempo parcial, fijo-discontinuo) de las nuevas incorporaciones",
          "Análisis de las fuentes de captación utilizadas con coste por contratación y tasa de conversión por canal"
        ],
        regulation: "GRI 401-1 (2016) · ESRS S1-1 paras. 30-32 — Condiciones de Trabajo · ET Art. 15-17 Contratos Temporales España · Directiva 2019/1152/UE Condiciones Laborales Transparentes · OIT Convenio 158 Terminación de la Relación de Trabajo"
      },
      {
        id: "401-1-b",
        label: "Rotación de personal: tasa, causas y coste económico de la desvinculación",
        description: "¿Calcula el hotel la tasa de rotación total y la tasa de rotación voluntaria, las desglosa por grupo de edad, género y departamento, analiza sistemáticamente las causas de las bajas voluntarias mediante encuestas de salida estructuradas, y cuantifica el coste económico total de la rotación (reclutamiento, formación del sustituto, pérdida de productividad durante el período de adaptación)?",
        guidance: "La rotación del personal es uno de los grandes retos estructurales del sector hotelero a nivel mundial. El WTTC (World Travel & Tourism Council) estima que la tasa media de rotación en el sector hotelero global oscila entre el 30% y el 70% dependiendo del país y del segmento, muy por encima de la media del mercado laboral. En España, los datos de la EPA y los estudios sectoriales sitúan la rotación media hotelera en torno al 35-45% anual, con picos del 60-80% en establecimientos de temporada. Esta cifra tiene implicaciones económicas enormes que frecuentemente no se cuantifican: el coste de reemplazar un empleado de nivel base en hostelería (camarero de piso, cocinero de partida, recepcionista) se estima entre 3.000 y 8.000€ si se consideran todos los costes ocultos: el tiempo del personal de RRHH en la selección, las comisiones de ETTs o portales de empleo, el tiempo invertido en la formación inicial (onboarding), la menor productividad durante los primeros 3-6 meses de trabajo, y el impacto en la calidad de servicio que pueden percibir los clientes durante el período de adaptación. Para un hotel con 200 empleados y una rotación del 40%, esto representa 80 reemplazos anuales con un coste potencial total de 240.000 a 640.000€/año, una cifra que justifica ampliamente la inversión en programas de retención. Las encuestas de salida (exit interviews) son la fuente de información más valiosa para entender las causas reales de la rotación voluntaria. Las causas más frecuentes en el sector hotelero son la insatisfacción con la remuneración (especialmente cuando los empleados comparan con otros sectores de servicios), las condiciones de trabajo (turnos partidos, trabajo en festivos y fines de semana, carga física), la falta de oportunidades de progreso profesional, y el estilo de gestión de los mandos intermedios.",
        weight: 0.40,
        compliance: 60,
        evidenceItems: [
          "Tasa de rotación total y voluntaria (anual y trimestral) desglosada por género, grupo de edad y departamento, con serie histórica de 3 años",
          "Informe de causas de bajas voluntarias basado en encuestas de salida estructuradas (exit interviews) con % de empleados encuestados y principales motivos",
          "Cálculo del coste de rotación (€/empleado reemplazado) con descomposición de los costes directos e indirectos",
          "Plan de retención con iniciativas específicas para los segmentos de mayor rotación, objetivos de reducción y seguimiento trimestral"
        ],
        regulation: "GRI 401-1 (2016) · ESRS S1-1 para. 32 · ET Art. 49 Extinción del Contrato España · Convenio Colectivo de Hostelería (provincial/nacional vigente) · OIT Convenio 158 · SHRM Voluntary Turnover Benchmark"
      },
      {
        id: "401-1-c",
        label: "Desglose por región geográfica, temporalidad y análisis de la estacionalidad hotelera",
        description: "¿Reporta el hotel las contrataciones y bajas desglosadas por región geográfica (cuando opera en múltiples destinos) y analiza el impacto de la estacionalidad en la estructura de su plantilla, con indicadores de la proporción de empleados fijos-discontinuos, temporales y a tiempo parcial, y medidas para ofrecer continuidad laboral a los trabajadores estacionales?",
        guidance: "Para grupos hoteleros con propiedades en múltiples destinos turísticos, el desglose geográfico de las contrataciones y bajas es esencial porque las dinámicas del mercado laboral local son muy diferentes. En las Islas Canarias, por ejemplo, la temporada alta coincide con el invierno europeo (noviembre-abril), mientras que en la Costa Brava o Mallorca la temporada alta es el verano (junio-septiembre). Un grupo con propiedades en ambos destinos puede teóricamente diseñar una estrategia de movilidad interna estacional que ofrezca contratos fijo-discontinuos de doce meses a empleados que alternan entre las dos ubicaciones, reduciendo la rotación y los costes de formación. El contrato fijo-discontinuo, reformado por la Reforma Laboral española de 2022 (RDL 32/2021), es el instrumento más adecuado para el sector hotelero estacional: permite que la empresa llame al empleado cuando lo necesita y garantiza al trabajador la continuidad de su vinculación laboral y la acumulación de antigüedad. El GRI 401-1 no exige explícitamente el análisis de estacionalidad, pero las empresas con modelos de negocio estacionales deberían incluirlo como contexto indispensable para interpretar correctamente las tasas de contratación y rotación.",
        weight: 0.25,
        compliance: 55,
        evidenceItems: [
          "Desglose de la plantilla por tipo de contrato (indefinido, fijo-discontinuo, temporal, tiempo parcial) con evolución mensual durante el año",
          "Análisis de la estacionalidad de la plantilla con índice de variación entre temporada alta y baja por establecimiento",
          "Porcentaje de trabajadores fijos-discontinuos respecto al total de contratos no indefinidos, con llamamiento promedio anual",
          "Iniciativas para ofrecer continuidad laboral a trabajadores estacionales (movilidad geográfica interna, formación en temporada baja, contratos plurianuales)"
        ],
        regulation: "GRI 401-1 (2016) · RDL 32/2021 Reforma Laboral España — Contrato Fijo-Discontinuo Art. 16 ET · Convenio Colectivo de Hostelería · ESRS S1-1 para. 31 · OIT Convenio 175 Trabajo a Tiempo Parcial"
      }
    ]
  },

  {
    code: "401-2", area: "S", topic: "Empleo", risk: "Medium", weight: 0.11,
    title: "Beneficios para los empleados a tiempo completo que no se ofrecen a los empleados temporales o a tiempo parcial",
    question: "¿Identifica el hotel los beneficios adicionales a la remuneración salarial que ofrece a sus empleados a tiempo completo —seguro médico privado, plan de pensiones o jubilación, cobertura de baja por enfermedad, permisos remunerados adicionales, ayudas para guardería y educación de hijos— y documenta de manera transparente si estos beneficios se extienden o no a los empleados temporales, a tiempo parcial y fijos-discontinuos?",
    metric: "Nº y tipo de beneficios ofrecidos a empleados a tiempo completo vs. parcial/temporal · % de plantilla con acceso a cada beneficio · Coste total de beneficios sociales (€/empleado)",
    evidence: "Política de compensación y beneficios, convenio colectivo aplicable, registros del sistema de RRHH con beneficios por tipo de contrato, plan de pensiones de empleo documentado, acuerdos con proveedores de seguros y servicios de bienestar",
    hotelKPI: "Benefits Coverage Rate (%) · Benefits Cost per FTE (€) · Benefits Equity Index (ratio beneficios full-time / part-time)",
    benchmark: "Seguro médico privado para ≥ 80% plantilla · Plan de pensiones de empleo o beneficios equivalentes · Extensión progresiva de beneficios a tiempo parcial · Beneficios de conciliación para 100% plantilla con hijos",
    compliance: 58,
    details: [
      {
        id: "401-2-a",
        label: "Catálogo completo de beneficios y cobertura por tipo de contrato y jornada",
        description: "¿Ha elaborado el hotel un catálogo completo de los beneficios adicionales al salario que ofrece a su plantilla, con especificación de qué tipo de empleados tienen acceso a cada beneficio (indefinido a tiempo completo, indefinido a tiempo parcial, fijo-discontinuo, temporal), incluyendo los beneficios obligatorios por convenio colectivo y los voluntarios otorgados unilateralmente por la empresa?",
        guidance: "El GRI 401-2 parte de una distinción fundamental: los beneficios que una empresa está obligada a proporcionar por ley o convenio colectivo no son indicadores de la voluntad de la empresa de invertir en su capital humano —son simplemente el umbral mínimo legal—; lo que revela la cultura empresarial son los beneficios voluntarios adicionales que la empresa decide ofrecer. Para el sector hotelero español, el Convenio Colectivo Estatal de Hostelería establece una serie de derechos mínimos (complementos salariales, plus de nocturnidad, días de libre disposición, complemento por manutención si no hay comida de empresa), pero las empresas más comprometidas con su capital humano van mucho más allá. Los beneficios más comunes en hoteles de referencia incluyen el seguro médico privado para el empleado y, en algunos casos, para su unidad familiar (con un coste para la empresa de 600-1.500€/empleado/año), el plan de pensiones de empleo o plan de ahorro empresarial (con una aportación empresa del 2-5% del salario bruto anual), el seguro de vida y de accidentes más amplio que la cobertura mínima de Seguridad Social, la ayuda a comedor o la comida de empresa en el turno trabajado, el abono de transporte o aparcamiento subvencionado, la ayuda para guardería (ticket guardería exento de IRPF hasta 1.000€/año por hijo menor de 3 años), la retribución flexible (que permite al empleado convertir parte de su salario bruto en beneficios exentos o de menor tributación en IRPF), y los programas de Employee Assistance (asistencia psicológica, jurídica y financiera confidencial).",
        weight: 0.40,
        compliance: 60,
        evidenceItems: [
          "Catálogo de beneficios sociales con descripción de cada beneficio, coste estimado para la empresa y tipo de empleados con acceso",
          "Tabla comparativa de beneficios por tipo de contrato (indefinido TC / indefinido TP / fijo-discontinuo / temporal) con las diferencias justificadas",
          "Plan de Pensiones de Empleo vigente o compromiso por pensiones (DBA o DC) con % de plantilla adherida y aportación empresa documentada",
          "Acuerdo o póliza de seguro médico privado con cobertura familiar (si aplica), prima abonada y porcentaje de plantilla cubierta"
        ],
        regulation: "GRI 401-2 (2016) · ESRS S1-1 para. 35 — Beneficios Sociales · Convenio Colectivo Estatal de Hostelería vigente · ET Art. 26 (Salario) y Art. 38 (Vacaciones) · RDL 16/2013 Contratos a Tiempo Parcial · Ley 12/2022 Planes de Pensiones de Empleo España"
      },
      {
        id: "401-2-b",
        label: "Beneficios de conciliación de la vida personal, familiar y laboral",
        description: "¿Ofrece el hotel beneficios específicos para facilitar la conciliación de la vida personal, familiar y laboral —permisos de maternidad y paternidad más amplios que los mínimos legales, flexibilidad horaria, teletrabajo para puestos que lo permitan, reducciones de jornada sin penalización salarial, ayudas para cuidado de hijos o familiares dependientes— y evalúa su utilización y su impacto en la retención y el bienestar del personal?",
        guidance: "Los beneficios de conciliación son especialmente relevantes en el sector hotelero porque las condiciones laborales intrínsecas del sector —trabajo en turnos, en festivos y en fines de semana, turnos partidos en restauración— hacen especialmente difícil la conciliación familiar. Esta dificultad es una de las causas más citadas en las encuestas de salida como motivo de abandono del sector. Las empresas hoteleras que trabajan activamente en la conciliación obtienen ventajas competitivas en la captación y retención de talento, especialmente entre mujeres con cargas familiares, que están infrarrepresentadas en la plantilla y en los puestos de dirección del sector. Las medidas de conciliación más impactantes para el sector hotelero incluyen la garantía de al menos dos fines de semana libres al mes y la posibilidad de conciliar los turnos con las necesidades familiares mediante cuadrantes flexibles o bolsas de intercambio de turno entre compañeros, la licencia de paternidad y maternidad ampliada más allá del permiso legal (16 semanas obligatorias para ambos progenitores desde 2021), el permiso retribuido adicional para cuidado de familiar con enfermedad grave o dependencia, y la ayuda económica para guardería o centros de día de personas dependientes. Para los puestos que lo permiten (administración, revenue management, marketing, recursos humanos), el teletrabajo parcial puede ser una medida de conciliación efectiva sin impacto en la operación del hotel.",
        weight: 0.35,
        compliance: 52,
        evidenceItems: [
          "Plan de Igualdad o Protocolo de Conciliación con medidas específicas de conciliación laboral-familiar implementadas y evaluadas",
          "Registro de utilización de permisos de conciliación (maternidad, paternidad, reducción de jornada, excedencias por cuidado) por género y categoría",
          "Acuerdo de teletrabajo o flexibilidad horaria con porcentaje de puestos acogidos y valoración del impacto en la satisfacción del empleado",
          "Encuesta de satisfacción con los beneficios de conciliación (Net Promoter Score o escala Likert) con resultados del último año"
        ],
        regulation: "GRI 401-2 (2016) · LRJOEI Ley Orgánica 3/2007 Igualdad Efectiva España · RDL 6/2019 Permiso Parental Igualitario · Directiva 2019/1158/UE Conciliación Vida Personal y Profesional · OIT Convenio 156 Trabajadores con Responsabilidades Familiares"
      },
      {
        id: "401-2-c",
        label: "Retribución flexible, beneficios de bienestar y programas de Employee Assistance",
        description: "¿Ha implementado el hotel un sistema de retribución flexible que permita al empleado personalizar parte de su paquete retributivo en beneficios exentos de IRPF (transporte, restaurante, guardería, formación, seguro médico), y cuenta con programas de bienestar integral —apoyo psicológico, financiero y jurídico— accesibles a toda la plantilla de manera confidencial?",
        guidance: "La retribución flexible (también llamada retribución a la carta o salario en especie eficiente fiscalmente) es uno de los beneficios con mayor impacto en el poder adquisitivo neto del empleado y menor coste para la empresa. Funciona de la siguiente manera: el empleado decide destinar una parte de su salario bruto (hasta ciertos límites legales) a la adquisición de productos o servicios a través de la empresa, que los contrata a precio de empresa (generalmente inferior al precio de mercado) y los pone a disposición del empleado; al tratarse de retribución en especie con beneficio fiscal, el empleado mejora su renta disponible neta sin que la empresa tenga que incrementar el coste laboral. Los principales productos de retribución flexible con ventaja fiscal en España son el cheque transporte (exento hasta 1.500€/año), el cheque restaurante (exento hasta 11€/día), el cheque guardería (exento hasta 1.000€/año por hijo menor de 3 años), el seguro médico privado (exento hasta 500€/año por persona, 1.500€ si es persona con discapacidad), y los cursos de formación relacionados con la actividad de la empresa (exentos sin límite). Los Programas de Asistencia al Empleado (EAP, Employee Assistance Programs) son un complemento de bienestar cada vez más extendido en el sector hotelero: ofrecen al empleado y su familia acceso confidencial a servicios de apoyo psicológico (especialmente relevante en el sector por el alto nivel de estrés laboral y los episodios de burnout), asesoría jurídica básica y orientación financiera.",
        weight: 0.25,
        compliance: 45,
        evidenceItems: [
          "Sistema de retribución flexible implementado con productos disponibles, límites fiscales aplicados y porcentaje de plantilla participante",
          "Programa de Employee Assistance (EAP) con servicios disponibles (psicológico, jurídico, financiero), proveedor y tasa de utilización anual (anonimizada)",
          "Encuesta de satisfacción con el paquete total de compensación y beneficios (Total Rewards Survey) con resultados y acciones derivadas",
          "Coste total de los beneficios sociales voluntarios (€/empleado/año) con desglose por tipo de beneficio y comparativa con benchmark sectorial"
        ],
        regulation: "GRI 401-2 (2016) · LIRPF Art. 42-43 Retribuciones en Especie Exentas España · ESRS S1-1 para. 35 · Directiva 2019/1152/UE Condiciones Laborales Transparentes · OIT Recomendación 202 Pisos de Protección Social"
      }
    ]
  },

  {
    code: "401-3", area: "S", topic: "Empleo", risk: "Medium", weight: 0.09,
    title: "Permiso parental: tasas de acogida, reincorporación y retención",
    question: "¿Registra el hotel el número de empleados con derecho a permiso parental por género, la tasa de acogida del permiso, la tasa de reincorporación tras el permiso y la tasa de retención (permanencia en la empresa 12 meses después de la reincorporación), con análisis de las diferencias por género y medidas para garantizar la igualdad en el uso del permiso parental?",
    metric: "Tasa de acogida del permiso parental (%) por género · Tasa de reincorporación (%) · Tasa de retención 12 meses post-permiso (%) · Brecha de género en acogida del permiso (%)",
    evidence: "Registros de permisos de maternidad y paternidad del período, datos de reincorporaciones y bajas definitivas post-permiso, análisis de brecha de género en uso del permiso, informes de Planes de Igualdad",
    hotelKPI: "Parental Leave Return Rate (%) · Post-Leave Retention Rate (%) · Gender Gap in Parental Leave Take-Up (%)",
    benchmark: "Tasa de reincorporación ≥ 90% para ambos géneros · Tasa de retención 12 meses ≥ 85% · Brecha de género en acogida < 10 pp · 100% empleados con derecho informados sobre el permiso",
    compliance: 65,
    details: [
      {
        id: "401-3-a",
        label: "Tasas de acogida del permiso parental por género y tipo de permiso",
        description: "¿Registra el hotel el número total de empleados con derecho a permiso parental durante el período (por género), el número que efectivamente lo ejerció, la duración media del permiso tomado vs. el legal, y analiza los factores que explican por qué algunos empleados con derecho no acogen el permiso al que tienen derecho?",
        guidance: "El permiso parental es un derecho fundamental que, a pesar de las reformas legales significativas en España (el RDL 6/2019 igualó los permisos de maternidad y paternidad en 16 semanas para ambos progenitores a partir de 2021), sigue presentando una brecha de género notable en su uso real: las mujeres utilizan el permiso de maternidad en prácticamente el 100% de los casos, mientras que los hombres utilizan el permiso de paternidad en un porcentaje significativamente menor —estimaciones del Ministerio de Igualdad apuntan a que entre el 15% y el 25% de los padres no llegan a agotar la totalidad de su permiso de paternidad. En el sector hotelero, donde la cultura organizativa ha sido históricamente muy masculina en los puestos de responsabilidad, las barreras culturales para que los hombres ejerzan su permiso parental son especialmente relevantes. Un hotel que realmente apuesta por la igualdad de género debe ir más allá de garantizar el derecho legalmente reconocido y crear una cultura en la que sea igualmente aceptado y natural que hombres y mujeres tomen el permiso completo al que tienen derecho. El GRI 401-3 introduce precisamente la tasa de acogida como indicador de esta cultura: si los hombres tienen derecho al permiso pero no lo toman, algo está fallando en la cultura organizativa o en los mecanismos de sustitución y cobertura.",
        weight: 0.35,
        compliance: 68,
        evidenceItems: [
          "Número de empleados con derecho a permiso parental en el período y número que lo ejerció, desglosado por género",
          "Duración media del permiso tomado vs. el máximo legal permitido, por género, con análisis de la brecha",
          "Análisis de las razones por las que empleados con derecho no ejercen el permiso (encuesta anónima o datos de HR)",
          "Medidas implementadas para promover el uso igualitario del permiso parental (comunicación interna, cobertura garantizada de la posición)"
        ],
        regulation: "GRI 401-3 (2016) · RDL 6/2019 Permiso Parental Igualitario España (16 semanas ambos progenitores) · ET Art. 48 bis Permiso por Paternidad · Directiva 2019/1158/UE Art. 4-5 Permisos de Paternidad y Parental · ESRS S1-1 para. 33"
      },
      {
        id: "401-3-b",
        label: "Tasa de reincorporación y retención post-permiso parental",
        description: "¿Calcula el hotel la tasa de reincorporación al trabajo tras la finalización del permiso parental (número de empleados que vuelven / número que tenían derecho a reincorporarse) y la tasa de retención a los 12 meses de la reincorporación, desglosadas por género, e implementa medidas de acompañamiento durante la reincorporación para reducir la desvinculación post-permiso?",
        guidance: "La tasa de reincorporación y la tasa de retención post-permiso son los indicadores más reveladores de si el entorno laboral del hotel es realmente compatible con la crianza. Una baja tasa de reincorporación (empleados que optan por no volver tras el permiso) puede indicar que el hotel no ofrece las condiciones de flexibilidad y conciliación necesarias para las personas con responsabilidades de cuidado de menores. Una baja tasa de retención a los 12 meses (empleados que vuelven pero abandonan en el primer año post-permiso) puede indicar dificultades de adaptación, problemas de conciliación con los horarios hoteleros, o la percepción de haber perdido posición relativa en el equipo durante la ausencia. El protocolo de reincorporación es una herramienta práctica y de bajo coste que muchos hoteles subestiman: una reunión de bienvenida antes de la reincorporación para actualizar al empleado de los cambios ocurridos durante su ausencia, la asignación de un tutor o buddy de reincorporación, la posibilidad de una reincorporación gradual (comenzando con menor jornada o turno preferente las primeras semanas), y el seguimiento activo durante los primeros tres meses post-reincorporación pueden marcar la diferencia entre retener o perder a un empleado con talento.",
        weight: 0.35,
        compliance: 65,
        evidenceItems: [
          "Tasa de reincorporación post-permiso parental (%) por género con serie histórica de 3 años",
          "Tasa de retención a 12 meses post-reincorporación (%) por género con análisis de causas de bajas en este período",
          "Protocolo de reincorporación documentado con pasos, responsables y evidencias de su aplicación",
          "Número de empleados con reducción de jornada por guarda legal o cuidado de familiar y condiciones negociadas"
        ],
        regulation: "GRI 401-3 (2016) · ET Art. 46 Excedencias España · Directiva 2019/1158/UE Art. 10 Protección frente al despido · ESRS S1-1 para. 33 · Plan de Igualdad — Conciliación y Corresponsabilidad · OIT Convenio 183 Protección de la Maternidad"
      },
      {
        id: "401-3-c",
        label: "Impacto del permiso parental en la brecha de género y en la progresión profesional",
        description: "¿Analiza el hotel si el uso del permiso parental tiene impacto negativo sobre la progresión profesional de los empleados que lo toman (promociones, incrementos salariales, acceso a formación) y ha implementado medidas explícitas para garantizar que la maternidad y la paternidad no constituyen un freno en la carrera profesional dentro de la organización?",
        guidance: "La llamada 'penalización de la maternidad' (motherhood penalty) es uno de los factores más documentados en la investigación sobre desigualdad de género en el mercado laboral. Los estudios económicos muestran consistentemente que las mujeres con hijos experimentan, en promedio, reducciones de sus perspectivas de promoción y de sus incrementos salariales en los años inmediatamente posteriores al permiso de maternidad. En el sector hotelero, donde la cultura de 'disponibilidad total' y la asociación entre compromiso y presencia física es muy fuerte, este riesgo es particularmente elevado. El GRI 401-3-c aborda este riesgo invitando a las organizaciones a medir explícitamente si las tasas de promoción y los incrementos salariales de los empleados que toman el permiso parental son comparables a las de empleados con características similares que no lo toman. Si se detecta una brecha, la empresa tiene la obligación ética y legal (en muchos países) de corregirla. Las medidas concretas incluyen garantizar que el período de permiso no cuenta como tiempo 'sin rendimiento' en las evaluaciones de desempeño, asegurar que los empleados en permiso reciben los incrementos salariales pactados por convenio o por política de empresa durante su ausencia, y comunicar explícitamente en la política de desarrollo de talento que la maternidad/paternidad no es un factor en las decisiones de promoción.",
        weight: 0.30,
        compliance: 50,
        evidenceItems: [
          "Análisis de tasas de promoción y variación salarial de empleados que tomaron permiso parental vs. empleados con perfil similar que no lo tomaron (2-3 años post-permiso)",
          "Política de desarrollo de talento con declaración explícita de no discriminación por maternidad/paternidad en promociones y formación",
          "Registro de empleados en permiso parental que recibieron incrementos salariales generales durante la ausencia",
          "Resultados del Plan de Igualdad (si aplica) en el indicador de brecha de género en progresión profesional post-maternidad"
        ],
        regulation: "GRI 401-3 (2016) · LO 3/2007 Art. 44 Conciliación y Corresponsabilidad España · Directiva 2006/54/CE Igualdad de Trato · Directiva 2019/1158/UE Art. 11 Prohibición de discriminación · ESRS S1-4 para. 45 Igualdad de Oportunidades"
      }
    ]
  },

  {
    code: "402-1", area: "S", topic: "Relaciones Laborales", risk: "Medium", weight: 0.09,
    title: "Períodos mínimos de preaviso sobre cambios operativos",
    question: "¿Respeta el hotel los períodos mínimos de preaviso establecidos por la legislación laboral y por los convenios colectivos aplicables cuando realiza cambios operativos significativos que afectan a los trabajadores —modificaciones sustanciales de condiciones de trabajo, reestructuraciones, expedientes de regulación de empleo— y va más allá del mínimo legal en la comunicación y consulta con los representantes de los trabajadores?",
    metric: "Semanas de preaviso ofrecidas vs. mínimo legal (ratio) · % de cambios operativos significativos comunicados con preaviso adecuado · Nº de consultas realizadas con representantes de trabajadores en el período",
    evidence: "Registro de modificaciones sustanciales de condiciones de trabajo notificadas, actas de reuniones del Comité de Empresa o Delegados de Personal, acuerdos de ERTE o ERE con documentación del proceso de consulta, convenio colectivo aplicable con plazos de preaviso",
    hotelKPI: "Notice Period Compliance Rate (%) · Collective Consultation Index · Nº de acuerdos laborales alcanzados vs. impuestos unilateralmente",
    benchmark: "100% cambios significativos con preaviso ≥ legal · Comunicación proactiva al Comité de Empresa · 0 conflictos laborales por falta de preaviso · Acuerdos negociados en > 80% de cambios significativos",
    compliance: 72,
    details: [
      {
        id: "402-1-a",
        label: "Períodos de preaviso en modificaciones sustanciales de condiciones de trabajo",
        description: "¿Cumple el hotel con los períodos mínimos de preaviso establecidos en el Estatuto de los Trabajadores y en el convenio colectivo aplicable para las modificaciones sustanciales de las condiciones de trabajo individuales y colectivas —incluyendo cambios en la jornada, horario, turnos, sistema de remuneración, funciones y movilidad geográfica— y documenta el proceso de notificación y consulta?",
        guidance: "El artículo 41 del Estatuto de los Trabajadores (ET) es la norma de referencia en España para las modificaciones sustanciales de condiciones de trabajo. Establece un preaviso mínimo de 15 días para las modificaciones individuales y un período de consulta de 15 días con los representantes de los trabajadores para las modificaciones colectivas (que afectan, en el plazo de 90 días, a 10 o más trabajadores en empresas de menos de 100, o al 10% de la plantilla en empresas de 100-299 trabajadores, o a 30 o más trabajadores en empresas de 300 o más). Para el sector hotelero, las modificaciones sustanciales más frecuentes son los cambios de turno (especialmente el paso de turno partido a turno continuo o viceversa), los cambios en el sistema de distribución irregular de la jornada anual, y los cambios en el sistema retributivo (por ejemplo, la integración de propinas en el salario base). El GRI 402-1 va más allá del mero cumplimiento del mínimo legal: pregunta si la empresa tiene una cultura de diálogo social que anticipa los cambios, consulta genuinamente con los representantes antes de tomar decisiones, y busca el acuerdo como primera opción antes de imponer unilateralmente la modificación. Los hoteles que tienen una relación constructiva con sus representantes de trabajadores gestionan mejor los cambios operativos, tienen menos conflictividad laboral y presentan mayores tasas de aceptación de las reformas necesarias para mantener la competitividad.",
        weight: 0.40,
        compliance: 75,
        evidenceItems: [
          "Registro de todas las notificaciones de modificación sustancial de condiciones de trabajo del período con fecha de notificación, fecha de efectividad y días de preaviso otorgados",
          "Actas de las reuniones de consulta con el Comité de Empresa o Delegados de Personal sobre cambios operativos significativos",
          "Estadística de modificaciones sustanciales por tipo (jornada, horario, turno, salario, funciones, movilidad) con resultado del proceso (acuerdo vs. imposición unilateral)",
          "Convenio colectivo aplicable con plazos de preaviso superiores al mínimo legal (si los hubiera) y evidencia de cumplimiento"
        ],
        regulation: "GRI 402-1 (2016) · ET Art. 41 Modificaciones Sustanciales de Condiciones de Trabajo · ET Art. 51-52 ERE y Despido Colectivo · Directiva 2002/14/CE Información y Consulta · ESRS S1-4 para. 44 — Diálogo Social · OIT Convenio 98 Negociación Colectiva"
      },
      {
        id: "402-1-b",
        label: "Información y consulta en reestructuraciones, ERTEs y cambios organizativos significativos",
        description: "¿Cumple el hotel los procedimientos legales de información y consulta con los representantes de los trabajadores en situaciones de reestructuración, Expedientes de Regulación Temporal de Empleo (ERTE), cambios de titularidad empresarial (sucesión de empresa) o externalización de servicios, respetando los plazos, el contenido de la información y la buena fe negociadora exigidos por la legislación?",
        guidance: "Los procesos de reestructuración, ERTE y ERE son los momentos más críticos en las relaciones laborales de un hotel y donde el incumplimiento de los procedimientos legales tiene consecuencias más graves —desde la nulidad del despido colectivo hasta conflictos colectivos con huelgas que dañan gravemente la reputación del establecimiento. La pandemia de COVID-19 fue un test de fuego para la gobernanza de las relaciones laborales en el sector hotelero español: los hoteles que habían construido una relación de confianza con sus representantes de trabajadores gestionaron los ERTEs de manera ágil y negociada, manteniendo el vínculo laboral con sus plantillas para una recuperación más rápida; los que no tenían esa base de confianza experimentaron procesos más conflictivos y, en algunos casos, perdieron talento clave. El GRI 402-1 pregunta por la sustancia del proceso, no solo por el cumplimiento formal: ¿Se proporciona a los representantes de trabajadores información suficiente, veraz y con tiempo suficiente para que puedan consultarla y formular propuestas alternativas? ¿Se escuchan y valoran genuinamente estas propuestas? ¿Se negocia de buena fe buscando el acuerdo o simplemente se respeta el mínimo formal para luego imponer la decisión ya tomada?",
        weight: 0.35,
        compliance: 70,
        evidenceItems: [
          "Documentación completa de los procesos de ERTE o reestructuración del período (si los hubiera) incluyendo acta de inicio del período de consultas, información económica y organizativa proporcionada y acta de acuerdo o desacuerdo",
          "Registro de los cambios de titularidad o externalizaciones de servicios del período con notificación a representantes y plazo de preaviso",
          "Valoración de la calidad del proceso de consulta por parte de los representantes de los trabajadores (acta o declaración)",
          "Número de procedimientos de conflicto colectivo, huelgas o denuncias ante la ITSS relacionadas con falta de información o preaviso"
        ],
        regulation: "GRI 402-1 (2016) · ET Art. 44 Sucesión de Empresa · ET Art. 47 ERTE y Medidas de Flexibilidad · ET Art. 51 ERE · RD 1483/2012 Procedimiento ERE y ERTE · Directiva 2001/23/CE Transmisión de Empresas · ESRS S1-4 para. 44"
      },
      {
        id: "402-1-c",
        label: "Calidad del diálogo social, negociación colectiva y canales de comunicación laboral",
        description: "¿Cuenta el hotel con mecanismos activos y efectivos de diálogo social con sus representantes de trabajadores —más allá de los comités legalmente obligatorios— incluyendo reuniones periódicas de información, canales para que los empleados expresen preocupaciones, procesos de negociación colectiva proactiva y métricas para evaluar la calidad de las relaciones laborales?",
        guidance: "El diálogo social de calidad es la variable que más diferencia a las empresas excelentes en relaciones laborales de las que meramente cumplen con la ley. Para el sector hotelero, donde la atomización de la plantilla en múltiples turnos y departamentos hace muy difícil la comunicación directa con todos los empleados, el papel de los representantes de los trabajadores como intermediarios de confianza es especialmente valioso. Los hoteles con mejores relaciones laborales suelen tener prácticas como las siguientes: reuniones mensuales del Director General con el Comité de Empresa para compartir los resultados operativos del hotel y las perspectivas de los próximos meses; buzones de sugerencias y preocupaciones anónimas accesibles desde el teléfono móvil para empleados sin acceso fácil a email corporativo; políticas de puertas abiertas del equipo directivo; encuestas de clima laboral anuales con publicación de resultados y planes de acción derivados; y procesos de negociación colectiva que se inician con antelación suficiente para que ambas partes puedan negociar sin urgencias.",
        weight: 0.25,
        compliance: 65,
        evidenceItems: [
          "Calendario y actas de reuniones del Comité de Empresa o Delegados de Personal del último año con temáticas tratadas",
          "Canales de comunicación y expresión de preocupaciones disponibles para empleados (buzón de sugerencias, línea ética, app de empleados) con tasa de utilización",
          "Encuesta de clima laboral más reciente con indicador específico de satisfacción con la comunicación y el diálogo social (% positivo)",
          "Convenio colectivo vigente (propio o de sector) con fecha de inicio y vencimiento, estado de la negociación y principales contenidos pactados"
        ],
        regulation: "GRI 402-1 (2016) · ET Art. 61-76 Representación Colectiva · LO LOLS Libertad Sindical · Directiva 2002/14/CE · ESRS S1-4 paras. 43-45 Diálogo Social · OIT Convenio 135 Representantes de los Trabajadores"
      }
    ]
  },

  {
    code: "403-1", area: "S", topic: "OHS", risk: "High", weight: 0.16,
    title: "Sistema de gestión de salud y seguridad en el trabajo",
    question: "¿Dispone el hotel de un sistema de gestión de SST documentado (ISO 45001 o propio), con cobertura del 100% de los trabajadores y contratistas, comité de seguridad operativo y evaluaciones de riesgo actualizadas por puesto?",
    metric: "LTIFR (Lost Time Injury Frequency Rate) = nº accidentes con baja × 1.000.000 / horas trabajadas; cobertura del SGSST (%)",
    evidence: "Certificado ISO 45001 o equivalente, actas comité de SST (≥4/año), evaluaciones de riesgo por puesto, informes de auditoría interna SGSST",
    hotelKPI: "LTIFR Housekeeping · SGSST Coverage (%)",
    benchmark: "LTIFR < 12 · ISO 45001 certificado · 100% cobertura",
    compliance: 74,
    details: [
      {
        id: "403-1-a",
        label: "Alcance y cobertura del sistema de gestión SST",
        description: "¿Cubre el sistema de gestión SST del hotel al 100% de los trabajadores directos, trabajadores de empresas de trabajo temporal (ETT) y contratistas que desarrollan actividades en las instalaciones, y se extiende a los trabajadores de las contratas de servicios externos (limpieza, mantenimiento, catering)?",
        guidance: "El GRI 403-1 exige que se informe sobre qué trabajadores están cubiertos por el sistema y en qué porcentaje. En el sector hotelero, la cobertura es especialmente compleja porque: (1) se usan abundantemente ETTs y contratistas para cubrir puntas de actividad; (2) hay servicios externalizados con personal propio (empresas de limpieza, mantenimiento, seguridad, eventos). El GRI 403 (2018) incluye expresamente a 'trabajadores no empleados cuyas actividades son controladas por la organización' (contratistas). Para el sector hotelero, esto significa que la empresa que gestiona la limpieza o el mantenimiento de la piscina debe integrarse en el SGSST del hotel, participar en los análisis de riesgo y ser formada en los procedimientos de emergencia. La coordinación de actividades empresariales (CAE) según el RD 171/2004 es el marco legal español para esto. El % de cobertura debe calcularse como trabajadores cubiertos / total trabajadores presentes (incluyendo ETTs y contratistas en el momento del cálculo).",
        weight: 0.25,
        compliance: 78,
        evidenceItems: ["Registro de contratistas y ETTs con protocolo de integración en SGSST", "Documentos de coordinación CAE por empresa contratista", "% de trabajadores cubiertos por SGSST (cálculo documentado)", "Certificado ISO 45001 o equivalente con alcance definido"],
        regulation: "GRI 403-1 (2018) · ISO 45001:2018 Cláusula 4.3 · RD 171/2004 CAE España · ESRS S1-14 · LPRL Art. 24"
      },
      {
        id: "403-1-b",
        label: "Identificación de peligros y evaluación de riesgos por puesto",
        description: "¿Dispone el hotel de evaluaciones de riesgo actualizadas para todos los puestos de trabajo, incluyendo los riesgos específicos del sector hotelero (sobreesfuerzos en housekeeping, riesgos de resbalones en cocina, exposición a productos químicos de limpieza, riesgo psicosocial)?",
        guidance: "Las evaluaciones de riesgo son la base del sistema de gestión SST. En el sector hotelero, los riesgos más significativos son: (1) SOBREESFUERZOS Y TME en housekeeping: las camareras de piso tienen las tasas de accidente más altas del sector (cambio de ropa de cama, limpieza de bañeras, manipulación del carro de limpieza). La normativa ergonómica (NTP 177, Guía INSST MTE) debe aplicarse; (2) RESBALONES Y CAÍDAS en cocina, zonas de piscina y terrazas: la evaluación debe contemplar la gestión de suelos mojados (sistema antideslizante, señalización, calzado adecuado); (3) RIESGOS QUÍMICOS: manipulación de productos de limpieza y desinfección (fichas de seguridad SDS actualizadas, EPI adecuados, formación en manipulación segura, ventilación de almacenes); (4) RIESGO PSICOSOCIAL: el sector hotelero tiene alta prevalencia de burnout por trabajo emocional, trabajo en turnos y contacto con clientes difíciles. La evaluación de riesgos psicosociales (Método ISTAS21 o similar) debe realizarse al menos cada 2 años; (5) LEGIONELLA: protocolo de vigilancia y control del riesgo de legionelosis en sistemas de agua sanitaria y torres de refrigeración (RD 487/2022).",
        weight: 0.30,
        compliance: 72,
        evidenceItems: ["Evaluaciones de riesgo por puesto de trabajo (actualización ≤2 años)", "Estudio ergonómico específico para housekeeping", "Fichas SDS de productos químicos con acceso al personal", "Evaluación de riesgo psicosocial (ISTAS21 o equivalente)", "Protocolo de Legionella con análisis periódicos documentados"],
        regulation: "GRI 403-2 (2018) · ISO 45001:2018 Cláusula 6.1 · RD 487/2022 Legionella · INSST Guía MTE · ESRS S1-14"
      },
      {
        id: "403-1-c",
        label: "Participación de los trabajadores y comité de SST",
        description: "¿Funciona el comité de seguridad del hotel de forma efectiva, con reuniones periódicas documentadas, participación real de los representantes de los trabajadores, y mecanismos de notificación de situaciones de riesgo sin represalias?",
        guidance: "La participación de los trabajadores es un elemento diferenciador de los sistemas maduros de SST. El GRI 403-4 (complementario al 403-1) exige que se informe sobre los mecanismos de participación. Para hoteles, esto incluye: el comité de seguridad (obligatorio cuando hay más de 50 trabajadores: RD 39/1997 Art. 38), que debe reunirse al menos trimestralmente y dejar actas documentadas con los acuerdos adoptados; sistemas de comunicación de incidentes near-miss (cuasi-accidentes) sin consecuencias disciplinarias, que son un indicador líder de cultura preventiva; buzones físicos o digitales para reportar condiciones inseguras; y participación activa en la identificación de mejoras en los procedimientos de trabajo. En cadenas hoteleras, los programas de reconocimiento a los trabajadores que reportan incidentes y contribuyen a la mejora continua de la seguridad han demostrado reducir significativamente las tasas de accidente.",
        weight: 0.25,
        compliance: 68,
        evidenceItems: ["Actas del Comité de SST (≥4 reuniones/año)", "Registro de incidentes y near-miss reportados por trabajadores", "Protocolo de notificación de riesgos sin represalias documentado", "Estadísticas de participación en inspecciones de seguridad"],
        regulation: "GRI 403-4 (2018) · ISO 45001:2018 Cláusula 5.4 · RD 39/1997 LPRL Art. 38 · ESRS S1-14"
      },
      {
        id: "403-1-d",
        label: "Formación en SST y competencias preventivas",
        description: "¿Garantiza el hotel que todos los trabajadores, incluyendo nuevas incorporaciones y ETTs, reciben formación inicial en SST y formación específica para los riesgos de su puesto, con registro de la formación impartida y evaluación de la eficacia?",
        guidance: "La formación en SST es una obligación legal en España (LPRL Art. 19) y un elemento nuclear del SGSST. Para hoteles, el plan de formación en SST debe incluir: (1) Formación inicial de incorporación: todos los nuevos trabajadores y ETTs deben recibir formación en SST antes de incorporarse a su puesto, incluyendo los riesgos generales del hotel y los riesgos específicos del puesto asignado; (2) Formación específica por puesto: housekeeping (manipulación manual de cargas, productos de limpieza), cocina (cortes, quemaduras, manipulación de alimentos), mantenimiento (trabajos en altura, riesgo eléctrico, espacios confinados), recepción (riesgo de robo, situaciones de estrés), spa (riesgo eléctrico, productos cosméticos); (3) Formación en emergencias: todos los trabajadores deben conocer el plan de emergencia y los puntos de reunión; (4) Formación de primeros auxilios: un porcentaje del personal debe estar formado en RCP y uso del DEA (desfibrilador). La eficacia de la formación debe evaluarse mediante pruebas o simulacros.",
        weight: 0.20,
        compliance: 76,
        evidenceItems: ["Registro de formación SST por trabajador (tipo, fecha, duración, evaluación)", "Plan anual de formación SST con presupuesto asignado", "Certificados de formación de primeros auxilios y emergencias", "Registro de formación impartida a ETTs y contratistas"],
        regulation: "GRI 403-5 (2018) · LPRL Art. 19 · ISO 45001:2018 Cláusula 7.2 · ESRS S1-13"
      }
    ]
  },

  {
    code: "403-2", area: "S", topic: "SST", risk: "High", weight: 0.13,
    title: "Identificación de peligros, evaluación de riesgos e investigación de incidentes",
    question: "¿Dispone el hotel de un proceso sistemático, documentado y participativo para identificar peligros, evaluar y controlar riesgos laborales —incluyendo los específicos del sector hotelero (sobreesfuerzos, resbalones, riesgos químicos, psicosociales)— e investigar todos los incidentes y accidentes con análisis causal formal?",
    metric: "% puestos con evaluación de riesgo actualizada (≤2 años); nº near-miss reportados/año; % accidentes investigados con análisis causal; nº medidas correctivas cerradas sobre total",
    evidence: "Evaluaciones de riesgo por puesto (Plan de Prevención), registro de near-miss e incidentes, informes de investigación de accidentes con Árbol de Causas, actas de seguimiento de medidas correctivas",
    hotelKPI: "Risk Assessment Coverage (%) · Near-Miss Reporting Rate · Corrective Action Closure Rate (%)",
    benchmark: "100% puestos con evaluación de riesgo vigente · ≥ 10 near-miss/100 trabajadores/año · 100% accidentes con baja investigados · >80% medidas correctivas cerradas en plazo",
    compliance: 63,
    details: [
      {
        id: "403-2-a",
        label: "Proceso de identificación de peligros y evaluación de riesgos por puesto",
        description: "¿Tiene el hotel evaluaciones de riesgo individualizadas y actualizadas para todos los puestos de trabajo —incluyendo los riesgos ergonómicos en housekeeping, los riesgos de resbalones en cocina y zonas de piscina, la exposición a productos químicos de limpieza y desinfección, el riesgo de legionela en instalaciones de agua sanitaria y el riesgo psicosocial por turnos, trabajo emocional y carga mental— con jerarquía de controles aplicada (eliminación, sustitución, controles de ingeniería, administrativos, EPI)?",
        guidance: "La evaluación de riesgos es el núcleo técnico del sistema preventivo y el GRI 403-2 exige describir el proceso con el que se identifican los peligros y se evalúan y controlan los riesgos, no simplemente declarar que existe un plan de prevención. Para un hotel, los peligros más significativos por departamento son muy concretos. En housekeeping —el departamento con mayor accidentabilidad del sector— los peligros principales son los sobreesfuerzos por manipulación manual de cargas (cambio de colchones, arrastre del carro de limpieza) y por posturas forzadas (limpieza de bañeras, tendido de camas): la normativa ergonómica obliga a una evaluación específica con el método REBA o RULA, y las medidas de control incluyen camas regulables en altura, carros más ligeros con ruedas giratorias y técnicas de trabajo con menor carga biomecánica. En cocina, los peligros son los cortes con herramientas de corte (cuchillos, mandolinas), las quemaduras por contacto con superficies calientes o vapor, los resbalones por suelos mojados con grasa y la exposición a calor por las condiciones de trabajo cerca de fogones. En la zona de piscina, el principal peligro es el riesgo de ahogamiento (ausencia de socorrista, falta de señalización) y el riesgo de legionela en sistemas de hidromasaje. En mantenimiento, los peligros incluyen el riesgo eléctrico, los trabajos en altura, la manipulación de productos químicos agresivos y potencialmente los espacios confinados. La jerarquía de controles exige considerar primero la eliminación del peligro (¿podemos eliminar el proceso peligroso?), luego la sustitución (¿producto menos tóxico?), luego controles de ingeniería (barandillas, ventilación), controles administrativos (rotación de tareas, formación, señalización) y, como última medida, los equipos de protección individual (guantes, calzado antideslizante, mascarillas).",
        weight: 0.35,
        compliance: 68,
        evidenceItems: [
          "Evaluaciones de riesgo ergonómico para housekeeping (método REBA/RULA o equivalente) con medidas correctivas implementadas",
          "Evaluación de riesgo químico con fichas SDS de todos los productos utilizados, EPI requeridos y protocolo de primeros auxilios ante exposición accidental",
          "Evaluación de riesgo psicosocial (método ISTAS21 CopSoQ o equivalente INSST) con resultados por dimensión y plan de intervención",
          "Protocolo de Vigilancia y Control de Legionela (RD 487/2022) con análisis microbiológicos periódicos y registros de mantenimiento de instalaciones de agua",
          "Registro de la jerarquía de controles aplicada a los tres peligros de mayor puntuación de riesgo, con estado de implementación de cada medida"
        ],
        regulation: "GRI 403-2 (2018) · ISO 45001:2018 Cláusula 6.1.2 (Identificación de Peligros) · RD 39/1997 RSPRL España · NTP 330 Método Simplificado Evaluación de Riesgos · INSST Guía Técnica MMC · RD 487/2022 Legionela · ESRS S1-14 paras. 88-91"
      },
      {
        id: "403-2-b",
        label: "Sistema de notificación de incidentes y near-miss: cultura preventiva proactiva",
        description: "¿Ha implantado el hotel un sistema de notificación de incidentes y cuasi-accidentes (near-miss) accesible a todos los trabajadores, con garantía de ausencia de represalias, que capture tanto los accidentes con y sin baja como los situaciones de peligro que no llegaron a generar lesión, y que genere estadísticas de indicadores proactivos (leading indicators) de cultura preventiva?",
        guidance: "La relación entre el número de near-miss reportados y el número de accidentes reales fue formulada por Heinrich en su pirámide de accidentalidad: por cada accidente grave hay aproximadamente 29 accidentes leves y 300 near-miss. Una organización que solo registra los accidentes con baja está gestionando de forma reactiva; una organización que registra y analiza los near-miss está actuando de forma proactiva, interviniendo en la base de la pirámide antes de que los accidentes ocurran. El GRI 403-2 valora explícitamente la existencia de sistemas de notificación de near-miss como indicador de madurez preventiva. Para un hotel, un sistema efectivo de notificación de near-miss requiere: (1) ACCESIBILIDAD: que cualquier trabajador pueda reportar fácilmente (app móvil, formulario en papel, buzón físico, QR en cada departamento) sin necesidad de que pase por su supervisor directo; (2) GARANTÍA DE NO REPRESALIA: una declaración explícita de que reportar un near-miss no genera consecuencias disciplinarias para quien lo notifica; (3) RESPUESTA VISIBLE: que el trabajador que reporta reciba retroalimentación sobre qué se hizo con su notificación, para reforzar el comportamiento de reporte; (4) ANÁLISIS Y ACCIÓN: cada near-miss debe generar al menos una verificación de si el peligro identificado está controlado y, si no, una medida correctiva inmediata. La tasa de near-miss reportados por cada 100 trabajadores y año es uno de los mejores leading indicators de cultura preventiva: valores por encima de 10 near-miss/100 trabajadores/año indican una cultura abierta y proactiva.",
        weight: 0.35,
        compliance: 55,
        evidenceItems: [
          "Registro anual de near-miss notificados con categoría de peligro, departamento y estado de cierre de la acción correctiva",
          "Tasa de near-miss reportados por cada 100 trabajadores y año con evolución histórica (≥3 años)",
          "Política de no represalia documentada y comunicada a todos los trabajadores (referencia en el reglamento interno o en el acta del comité de seguridad)",
          "Evidencia de retroalimentación al notificante sobre las acciones tomadas (sistema de cierre del loop de comunicación)"
        ],
        regulation: "GRI 403-2 (2018) · ISO 45001:2018 Cláusula 10.2 (Incidentes, No Conformidades, Acciones Correctivas) · Pirámide de Heinrich — Near-Miss Management · INSST NTP 442 Investigación de Incidentes · ESRS S1-14 · Bird Triangle Safety Management"
      },
      {
        id: "403-2-c",
        label: "Metodología de investigación de accidentes y seguimiento de medidas correctivas",
        description: "¿Investiga el hotel todos los accidentes con baja laboral y los incidentes de alta gravedad potencial mediante una metodología formal de análisis causal —como el Árbol de Causas, los 5 Por Qués o el SCAT (Systematic Cause Analysis Technique)— que identifique causas raíz organizativas y de gestión más allá de los factores inmediatos, y dispone de un sistema de seguimiento del cierre de las medidas correctivas generadas?",
        guidance: "La investigación de accidentes es el momento de la verdad del sistema preventivo: determina si la organización aprende de lo ocurrido o simplemente registra el hecho y sigue adelante. La metodología del Árbol de Causas, desarrollada por el INSST y recomendada para el sector hotelero, parte del accidente y remonta hacia atrás identificando los antecedentes necesarios y suficientes que lo causaron. La clave es que el árbol siempre llega a causas raíz que son decisiones de gestión: un procedimiento que no existía, una formación que no se impartió, un equipo que no se sustituyó cuando debía, una carga de trabajo que generó fatiga. Estas causas raíz son las que generan medidas correctivas realmente preventivas: si la causa raíz es que no había formación sobre ergonomía para el cambio de sábanas, la medida correctiva no es 'recordar al trabajador que levante los pies', sino 'implantar la formación ergonómica para todo el departamento de housekeeping y revisarla anualmente'. El seguimiento de las medidas correctivas —con responsable, plazo, estado y verificación de cierre— es tan importante como la investigación misma: una medida que se propone pero no se implementa es peor que no haberla propuesto, porque genera una falsa sensación de control. La tasa de cierre de medidas correctivas en plazo (objetivo: >80%) es un KPI de gestión preventiva de primer orden.",
        weight: 0.30,
        compliance: 58,
        evidenceItems: [
          "Informe de investigación de los últimos 3 accidentes con baja usando metodología de Árbol de Causas o equivalente, con causas raíz identificadas",
          "Registro de medidas correctivas generadas por las investigaciones con responsable, plazo acordado, estado actual y fecha de cierre verificado",
          "Tasa de cierre de medidas correctivas en plazo sobre el total acordado (objetivo >80%) con tendencia histórica",
          "Evidencia de comunicación de los resultados de las investigaciones a los trabajadores del departamento afectado (acta de reunión o comunicación escrita)"
        ],
        regulation: "GRI 403-2 (2018) · ISO 45001:2018 Cláusula 10.2 · INSST NTP 274 Árbol de Causas · SCAT Bird-Loftus Metodología · RD 39/1997 Art. 23 Obligaciones Documentación · ESRS S1-14"
      }
    ]
  },

  {
    code: "403-3", area: "S", topic: "SST", risk: "Medium", weight: 0.10,
    title: "Servicios de salud en el trabajo",
    question: "¿Tiene el hotel acceso a servicios de salud en el trabajo —ya sea mediante Servicio de Prevención Propio (SPP), Servicio de Prevención Ajeno (SPA) o Servicio de Prevención Mancomunado (SPM)— que cubran las cuatro especialidades preventivas (seguridad, higiene, ergonomía y medicina del trabajo), con vigilancia de la salud adaptada a los riesgos del puesto y programas de promoción de la salud para los trabajadores?",
    metric: "% trabajadores con vigilancia de la salud realizada en el año; % trabajadores que han podido acceder al médico del trabajo; modalidad del servicio de prevención y especialidades cubiertas",
    evidence: "Contrato con Servicio de Prevención Ajeno (con especialidades contratadas), plan anual de actividad preventiva, resultados agregados de vigilancia de la salud, programas de promoción de la salud",
    hotelKPI: "Health Surveillance Coverage (%) · Occupational Health Program Reach (% workforce)",
    benchmark: "100% trabajadores con vigilancia de la salud ofrecida · Programa de promoción de la salud activo · Medicina del trabajo integrada en el servicio de prevención",
    compliance: 70,
    details: [
      {
        id: "403-3-a",
        label: "Modalidad y cobertura del Servicio de Prevención: especialidades y planificación",
        description: "¿Cubre el servicio de prevención contratado por el hotel las cuatro especialidades preventivas legalmente exigidas —seguridad en el trabajo, higiene industrial, ergonomía y psicosociología aplicada, y medicina del trabajo— y existe un Plan Anual de Actividad Preventiva (PAAP) aprobado con los recursos humanos y materiales asignados?",
        guidance: "La Ley de Prevención de Riesgos Laborales (LPRL) y el Reglamento de los Servicios de Prevención (RD 39/1997) obligan a que las organizaciones dispongan de los recursos preventivos necesarios, y permiten hacerlo mediante cuatro modalidades: el empresario asume la prevención personalmente (solo en empresas muy pequeñas con bajo riesgo), el Servicio de Prevención Propio (SPP, obligatorio para empresas de más de 500 trabajadores o de más de 250 en actividades de riesgo especial), el Servicio de Prevención Ajeno (SPA, la modalidad más utilizada por hoteles medianos), o el Servicio de Prevención Mancomunado (SPM, entre varias empresas del mismo grupo). Para un hotel con más de 50 trabajadores en un sector de riesgo medio-alto como la hostelería, la opción más habitual es el SPA, cuyo contrato debe especificar las cuatro especialidades cubiertas y las actividades concretas a realizar (número de evaluaciones de riesgo, reconocimientos médicos, formaciones, inspecciones de seguridad). El Plan Anual de Actividad Preventiva (PAAP) —obligatorio según el RD 39/1997— debe detallar las actividades preventivas planificadas para el año, los responsables, el presupuesto y los plazos, y debe ser elaborado con la participación de los Delegados de Prevención. El GRI 403-3 introduce el principio de que los servicios de salud en el trabajo deben ser preventivos y curativos, pero sobre todo deben estar orientados a identificar, controlar y eliminar los factores de riesgo en origen, no simplemente a detectar daños una vez producidos.",
        weight: 0.35,
        compliance: 72,
        evidenceItems: [
          "Contrato con Servicio de Prevención Ajeno (SPA) con especificación de las cuatro especialidades contratadas y la planificación de actividades",
          "Plan Anual de Actividad Preventiva (PAAP) aprobado para el ejercicio actual, con presupuesto asignado y responsables",
          "Acreditación del SPA en las cuatro especialidades (certificado de acreditación de la autoridad laboral autonómica correspondiente)",
          "Evidencia de participación de los Delegados de Prevención en la elaboración o revisión del PAAP (acta de consulta)"
        ],
        regulation: "GRI 403-3 (2018) · LPRL Art. 31 Servicios de Prevención · RD 39/1997 RSPRL Capítulo III · ISO 45001:2018 Cláusula 8.1 · ESRS S1-14 para. 87"
      },
      {
        id: "403-3-b",
        label: "Vigilancia de la salud: reconocimientos médicos periódicos adaptados a los riesgos del puesto",
        description: "¿Realiza el hotel vigilancia de la salud periódica y adaptada a los riesgos específicos de cada puesto de trabajo —incluyendo controles de aptitud musculoesquelética para housekeeping, dermatológicos para personal expuesto a productos químicos de limpieza, y audiométricos para personal expuesto a ruido— con análisis de los resultados agregados para identificar tendencias en la salud de la plantilla?",
        guidance: "La vigilancia de la salud en el trabajo es uno de los derechos fundamentales del trabajador reconocidos en la LPRL (Art. 22): el trabajador tiene derecho a que se vigile periódicamente su estado de salud en función de los riesgos de su puesto. Para el hotel, la vigilancia debe ser específica por puesto y no genérica: no es lo mismo el reconocimiento de un recepcionista que el de una camarera de piso. Para housekeeping, la vigilancia de la salud musculoesquelética es crítica: los reconocimientos deben incluir una exploración del aparato locomotor (columna vertebral, hombros, muñecas) para detectar precozmente las patologías osteomusculares relacionadas con el trabajo (DORT), que son la primera causa de baja laboral de larga duración en el sector hotelero. Para el personal expuesto a productos de limpieza, los controles dermatológicos (dermitis de contacto) y respiratorios (asma profesional por inhalación de aerosoles de productos de limpieza) son prioritarios. Para el personal de cocina expuesto a ruido de alta intensidad (extractores, campanas, maquinaria de cocina), la audiometría periódica es obligatoria. El análisis estadístico de los resultados de los reconocimientos médicos —en forma agregada y anonimizada, para proteger la confidencialidad— permite identificar tendencias de salud en la plantilla y ajustar las medidas preventivas antes de que las patologías se consoliden. El GRI 403-3 valora que la organización informe sobre esta dimensión de análisis agregado de la salud de la plantilla.",
        weight: 0.35,
        compliance: 68,
        evidenceItems: [
          "Protocolos de vigilancia de la salud por puesto de trabajo (housekeeping, cocina, mantenimiento, recepción) con periodicidad y pruebas específicas incluidas",
          "% de trabajadores a los que se ha ofrecido y realizado el reconocimiento médico en el último año (desglose por departamento)",
          "Informe del médico del trabajo con resultados agregados de la vigilancia de la salud (sin datos individuales) y recomendaciones de mejora",
          "Estadística de aptitud/no aptitud/aptitud con restricciones de los reconocimientos médicos con análisis de tendencia"
        ],
        regulation: "GRI 403-3 (2018) · LPRL Art. 22 Vigilancia de la Salud · RD 39/1997 RSPRL · Protocolos de Vigilancia Sanitaria Específica INSST (TME, Exposición Dermal, Ruido) · ISO 45001:2018 Cláusula 8.1 · ESRS S1-14"
      },
      {
        id: "403-3-c",
        label: "Programas de promoción de la salud: bienestar integral del trabajador",
        description: "¿Ofrece el hotel programas de promoción de la salud que vayan más allá de la vigilancia de la salud obligatoria —como apoyo a la salud mental, programas de actividad física, programas de nutrición y hábitos saludables, apoyo para el abandono del tabaco— con datos de participación y evaluación del impacto en indicadores de salud y absentismo?",
        guidance: "La promoción de la salud en el trabajo es el nivel más avanzado de la gestión de la salud laboral: ya no se trata solo de prevenir enfermedades profesionales sino de mejorar activamente el bienestar integral de los trabajadores. El GRI 403-3 la incluye explícitamente como parte de los servicios de salud en el trabajo. Para un hotel, los programas de promoción de la salud más relevantes y con mayor evidencia de impacto son los siguientes. Los programas de salud mental y bienestar psicológico son prioritarios en el sector hotelero, donde la prevalencia del burnout, la ansiedad laboral y las consecuencias del trabajo emocional intensivo son elevadas: pueden incluir acceso a sesiones de psicología (Employee Assistance Program o EAP), formación en mindfulness y gestión del estrés, líneas de apoyo emocional confidencial. Los programas de actividad física son especialmente relevantes para el personal sedentario (recepción, administración): convenios con gimnasios, clases de yoga o pilates en el hotel, convenios con aplicaciones de actividad física. Los programas de nutrición son paradójicamente relevantes en hoteles, donde el personal tiene acceso a comedores de empleados pero donde la cultura de la comida rápida y el trabajo en turnos dificulta una dieta saludable. La medición de la participación y del impacto (reducción del absentismo por enfermedad común, mejora en las encuestas de bienestar) es esencial para justificar la inversión en estos programas.",
        weight: 0.30,
        compliance: 55,
        evidenceItems: [
          "Catálogo de programas de promoción de la salud disponibles para los trabajadores (salud mental, actividad física, nutrición, tabaquismo) con descripción y proveedor",
          "Tasa de participación en los programas de promoción de la salud por programa y departamento",
          "Resultado de la encuesta de bienestar laboral más reciente con indicadores de salud mental, satisfacción y estrés percibido",
          "Análisis del impacto de los programas de promoción de la salud en el índice de absentismo por enfermedad común"
        ],
        regulation: "GRI 403-3 (2018) · ISO 45001:2018 · ESRS S1-14 · Red Europea de Promoción de la Salud en el Trabajo (ENWHP) · OIT Convenio 155 Seguridad y Salud · Iniciativa Healthy Workplaces EU-OSHA"
      }
    ]
  },

  {
    code: "403-4", area: "S", topic: "SST", risk: "Medium", weight: 0.09,
    title: "Participación, consulta y comunicación de los trabajadores en SST",
    question: "¿Garantiza el hotel la participación efectiva y documentada de los trabajadores —a través de sus representantes en el Comité de Seguridad y los Delegados de Prevención— en la identificación de peligros, la evaluación de riesgos, la planificación preventiva y la revisión del sistema de gestión de SST, con canales de consulta accesibles a todos los colectivos, incluidos los trabajadores temporales y contratistas?",
    metric: "Nº reuniones del Comité de SST/año (≥4); % trabajadores cubiertos por representación preventiva; nº consultas sobre SST formuladas por trabajadores y respondidas en plazo; % evaluaciones de riesgo revisadas con participación del trabajador",
    evidence: "Actas del Comité de Seguridad y Salud, nombramiento de Delegados de Prevención, registros de consultas de los trabajadores sobre SST, encuesta de clima preventivo",
    hotelKPI: "Comité SST Meeting Frequency · Worker Safety Consultation Rate · Preventive Culture Index",
    benchmark: "≥ 4 reuniones Comité SST/año con actas · Delegados de Prevención en plantilla para todos los centros > 10 trabajadores · 100% trabajadores con canal de consulta SST accesible",
    compliance: 66,
    details: [
      {
        id: "403-4-a",
        label: "Comité de Seguridad y Salud: funcionamiento efectivo y representación de los trabajadores",
        description: "¿Funciona el Comité de Seguridad y Salud del hotel de forma efectiva —con reuniones trimestrales documentadas, participación paritaria de representantes de los trabajadores (Delegados de Prevención) y de la empresa (dirección y técnicos de prevención), y seguimiento de los acuerdos adoptados— y han sido elegidos los Delegados de Prevención según el procedimiento legal con los medios y el tiempo necesarios para el ejercicio de sus funciones?",
        guidance: "El Comité de Seguridad y Salud (CSS) es el órgano de participación paritaria —igual número de representantes de la empresa y de los trabajadores— para la consulta regular y periódica sobre las actuaciones en materia de prevención de riesgos laborales, obligatorio en empresas con 50 o más trabajadores (LPRL Art. 38). En el sector hotelero, muchos establecimientos tienen menos de 50 trabajadores directos, pero si se suma el personal de contratas y ETTs que trabajan habitualmente en las instalaciones, la cifra puede superarse con facilidad. Incluso en hoteles con menos de 50 trabajadores directos, la existencia de Delegados de Prevención (obligatorios desde 6 trabajadores) y de un proceso de consulta y participación es un indicador de madurez preventiva que el GRI 403-4 valora explícitamente. Para que el CSS funcione de forma efectiva —no meramente formal— deben darse varias condiciones: que las reuniones sean convocadas con antelación suficiente y con un orden del día concreto que incluya siempre los accidentes e incidentes ocurridos desde la última reunión, el estado de implementación de las medidas correctivas, y los nuevos peligros identificados; que los Delegados de Prevención tengan acceso a toda la documentación preventiva (evaluaciones de riesgo, resultados de vigilancia de la salud, estadísticas de accidentabilidad) para poder ejercer su función de forma informada; y que las actas reflejen no solo los puntos tratados sino los compromisos adoptados con responsable y plazo.",
        weight: 0.40,
        compliance: 70,
        evidenceItems: [
          "Actas de las reuniones del Comité de Seguridad y Salud del último año (mínimo 4) con orden del día, asistentes, acuerdos y seguimiento",
          "Certificado de elección de los Delegados de Prevención con indicación del centro de trabajo, número de trabajadores representados y fecha de designación",
          "Evidencia del crédito horario utilizado por los Delegados de Prevención para el ejercicio de sus funciones",
          "Acceso de los Delegados de Prevención a la documentación preventiva: registro de entrega o acuse de recibo de evaluaciones de riesgo, planificación preventiva y estadísticas de AT"
        ],
        regulation: "GRI 403-4 (2018) · LPRL Art. 33-40 Delegados de Prevención y CSS · RD 39/1997 RSPRL · ISO 45001:2018 Cláusula 5.4 Consulta y Participación · Directiva Marco 89/391/CEE Art. 11 · ESRS S1-4 paras. 43-45"
      },
      {
        id: "403-4-b",
        label: "Canales de comunicación y consulta sobre SST para todos los trabajadores, ETTs y contratistas",
        description: "¿Dispone el hotel de canales accesibles para que todos los trabajadores —incluyendo empleados eventuales, trabajadores de ETT y personal de contratas— puedan comunicar situaciones de riesgo, proponer mejoras en seguridad y hacer consultas sobre SST, con garantía de que la comunicación no generará represalias y con un proceso de respuesta documentado?",
        guidance: "El GRI 403-4 va más allá de la representación formal (Comité de SST, Delegados de Prevención) para abarcar la participación real de todos los trabajadores en la gestión de la seguridad. En un hotel, la diversidad de los colectivos de trabajadores hace que esto sea especialmente complejo: los trabajadores de ETT solo están en el hotel durante un período corto y no tienen acceso a los canales formales de representación; los trabajadores de contratas (empresa de limpieza, empresa de seguridad privada, técnicos de mantenimiento externos) tienen sus propias estructuras de representación que pueden estar muy alejadas de la realidad del hotel; los trabajadores de temporada alta tienen un alto peso en el total de la plantilla pero una menor integración en la cultura preventiva del hotel. Para superar estas barreras, el hotel debe diseñar canales de comunicación sobre SST que sean sencillos, accesibles y anónimos si el trabajador lo desea: un sistema de QR codes en cada área que lleve a un formulario de notificación de riesgos e incidentes, una línea telefónica de SST, una aplicación de mensajería interna con canal específico de seguridad, o simplemente un buzón físico en el tablón de anuncios de cada departamento. Lo crítico, como ya se ha mencionado en GRI 403-2, es cerrar el ciclo: el trabajador que notifica un riesgo debe recibir retroalimentación sobre qué se hizo con su notificación. Sin ese cierre del ciclo, los trabajadores dejan de reportar rápidamente.",
        weight: 0.35,
        compliance: 62,
        evidenceItems: [
          "Descripción de los canales de comunicación sobre SST disponibles (app, formulario web, buzón, teléfono) con accesibilidad para ETTs y contratistas",
          "Estadística de comunicaciones de riesgo recibidas por canal en el último año (distinguiendo empleados directos, ETT y contratistas)",
          "Procedimiento documentado de respuesta a las comunicaciones de riesgo con plazo máximo de respuesta y responsable",
          "Encuesta de percepción de la cultura preventiva con resultado del indicador 'me siento libre de reportar situaciones de riesgo sin miedo a consecuencias'"
        ],
        regulation: "GRI 403-4 (2018) · ISO 45001:2018 Cláusula 5.4 · LPRL Art. 18 Información, Consulta y Participación · RD 171/2004 Coordinación Actividades Empresariales · ESRS S1-4 · EU-OSHA Participación Trabajadores en SST"
      },
      {
        id: "403-4-c",
        label: "Integración de trabajadores vulnerables y temporales en los procesos de participación SST",
        description: "¿Garantiza el hotel que los trabajadores con menor arraigo en la organización —eventuales, temporales, de nueva incorporación, procedentes de ETT, con barrera idiomática— tienen acceso efectivo a información, consulta y participación en SST, con mecanismos específicos adaptados a sus características (formación de acogida reforzada, materiales en varios idiomas, tutor de integración)?",
        guidance: "Los trabajadores de nueva incorporación y los trabajadores temporales tienen un riesgo de accidentabilidad significativamente mayor que los trabajadores con experiencia en la empresa. Estudios del INSST muestran que la tasa de accidente en el primer mes de trabajo es entre 3 y 5 veces superior a la tasa general. Esto se debe a que desconocen los procedimientos específicos del hotel, los peligros particulares de su puesto, las vías de evacuación de emergencia y los recursos preventivos disponibles. En el sector hotelero, donde la temporalidad y la rotación son especialmente altas, este factor de riesgo es estructural. El GRI 403-4 exige que la organización describa cómo garantiza la participación de estos colectivos vulnerables en los procesos de SST. Para los trabajadores de nueva incorporación, la solución más efectiva es una formación de acogida en SST sólida, estructurada y verificada: no un folleto que se entrega el primer día, sino una formación interactiva que cubra los riesgos generales del hotel, los riesgos específicos del puesto, los procedimientos de emergencia, y los canales de comunicación de riesgos, con una evaluación de conocimiento al final. Para los trabajadores con barrera idiomática (que en muchos hoteles representan una proporción significativa del personal de pisos, cocina y mantenimiento), los materiales formativos y preventivos deben estar disponibles en los idiomas relevantes y deben usarse técnicas formativas que no dependan exclusivamente de la comprensión lectora.",
        weight: 0.25,
        compliance: 55,
        evidenceItems: [
          "Programa de acogida en SST para nuevas incorporaciones con contenidos, duración, materiales y evaluación de conocimiento final",
          "Disponibilidad de materiales de SST (fichas de riesgo, procedimientos de emergencia, fichas SDS) en los idiomas más relevantes de la plantilla",
          "Estadística de accidentabilidad comparativa entre trabajadores con antigüedad < 6 meses y el resto de la plantilla",
          "Protocolo específico de integración preventiva para trabajadores de ETT (con acreditación de formación previa y complementación con riesgos específicos del hotel)"
        ],
        regulation: "GRI 403-4 (2018) · ISO 45001:2018 Cláusula 5.4 · LPRL Art. 19 Formación · INSST NTP 781 Trabajadores Temporales y Prevención · RD 171/2004 CAE · ESRS S1-1 Diversidad e Inclusión"
      }
    ]
  },

  {
    code: "403-5", area: "S", topic: "SST", risk: "Medium", weight: 0.09,
    title: "Formación de los trabajadores sobre salud y seguridad en el trabajo",
    question: "¿Garantiza el hotel que todos los trabajadores reciben formación suficiente, específica y periódica en SST —adaptada a los riesgos reales de su puesto y al nivel de responsabilidad que tienen en la gestión preventiva— con registro individual, evaluación de eficacia y actualización cuando cambian las condiciones de trabajo o cuando la accidentabilidad lo indica?",
    metric: "Horas de formación en SST por trabajador/año (benchmark: ≥8 h/año para puestos de riesgo medio-alto); % trabajadores con formación SST inicial completada; % puestos con formación específica actualizada (≤3 años)",
    evidence: "Registro de formación SST por trabajador y puesto (RLPT o equivalente), contenidos formativos específicos por departamento, evaluaciones de conocimiento, certificados de formación de primeros auxilios y emergencias",
    hotelKPI: "SST Training Hours per Worker · SST Training Coverage Rate (%) · First Aid Certified Staff (%)",
    benchmark: "100% trabajadores con formación SST inicial · ≥8 h/año formación SST para puestos de riesgo alto (housekeeping, mantenimiento, cocina) · ≥10% plantilla certificada en primeros auxilios",
    compliance: 68,
    details: [
      {
        id: "403-5-a",
        label: "Plan de formación en SST: contenidos específicos por puesto y actualización periódica",
        description: "¿Cuenta el hotel con un plan anual de formación en SST que especifique los contenidos formativos requeridos para cada puesto de trabajo, la periodicidad de actualización, los métodos formativos empleados (presencial, e-learning, práctico in-situ) y el presupuesto asignado, alineado con las evaluaciones de riesgo y con los accidentes e incidentes ocurridos?",
        guidance: "La formación en SST es una obligación legal del empresario (LPRL Art. 19) y uno de los instrumentos preventivos de mayor eficacia cuando está bien diseñada y ejecutada. El error más frecuente en la gestión de la formación preventiva en hoteles es tratarla como un trámite burocrático —impartir una formación genérica de seguridad de cuatro horas a todos los trabajadores al inicio del contrato y no volver a repetirla— en lugar de como una inversión estratégica en la seguridad de la plantilla. Un plan de formación en SST maduro y alineado con el GRI 403-5 debe tener las siguientes características. Debe ser específico por puesto: la formación de una camarera de piso es radicalmente diferente de la de un técnico de mantenimiento o de un cocinero, en términos de riesgos identificados, procedimientos seguros de trabajo y EPI requeridos. Debe estar vinculado a las evaluaciones de riesgo: cada vez que se actualiza una evaluación de riesgo y se identifican nuevos peligros o nuevas medidas de control, se debe generar una necesidad formativa asociada. Debe tener una periodicidad definida de actualización: para los puestos de mayor riesgo (mantenimiento con trabajos en altura, cocina con equipos de alta presión o temperatura, housekeeping con riesgo ergonómico severo) la formación debe actualizarse al menos cada dos años. Y debe incluir componentes prácticos verificables: no basta con que el trabajador haya asistido a la formación, hay que verificar que ha adquirido las competencias prácticas (por ejemplo, mediante una simulación de uso correcto de EPI, una práctica de evacuación o una demostración de técnica correcta de manipulación de cargas).",
        weight: 0.35,
        compliance: 70,
        evidenceItems: [
          "Plan Anual de Formación en SST con descripción de contenidos por puesto, metodología, duración, periodicidad y presupuesto aprobado",
          "Registro de formación SST por trabajador con fecha, duración, contenidos, método (presencial/e-learning) y firma o evidencia de asistencia",
          "Análisis de vinculación entre los accidentes/incidentes del año anterior y las acciones formativas planificadas para el año siguiente",
          "Evaluación de la eficacia de las formaciones SST (prueba de conocimiento antes/después, o supervisión de aplicación práctica a los 30-60 días)"
        ],
        regulation: "GRI 403-5 (2018) · LPRL Art. 19 Formación en SST · RD 39/1997 RSPRL Art. 19 · ISO 45001:2018 Cláusula 7.2 Competencia · ESRS S1-13 paras. 71-74 · INSST Guía Técnica Formación Preventiva"
      },
      {
        id: "403-5-b",
        label: "Formación en emergencias, primeros auxilios y evacuación",
        description: "¿Ha formado el hotel a un porcentaje suficiente de su plantilla en primeros auxilios y RCP (incluyendo el uso del DEA), en los procedimientos de evacuación y emergencia del establecimiento, y en los roles y responsabilidades específicos del Plan de Autoprotección, con registro de los simulacros realizados y las mejoras identificadas?",
        guidance: "La formación en respuesta ante emergencias es el tipo de formación preventiva con mayor impacto potencial sobre la seguridad tanto de los trabajadores como de los huéspedes. El GRI 403-5 abarca explícitamente esta formación como parte del derecho de los trabajadores a recibir formación suficiente para proteger su seguridad y la de los demás. Para un hotel, los componentes de esta formación incluyen: en primer lugar, la formación en el Plan de Autoprotección (PAU), obligatorio para hoteles (RD 393/2007), que debe traducirse en que todos los trabajadores conozcan el procedimiento a seguir ante una emergencia (señal de alarma, acciones de cada rol, puntos de reunión, vías de evacuación), no solo el director de seguridad. Los simulacros de evacuación, obligatorios al menos una vez al año, son la mejor herramienta para verificar que esta formación es operativa y no solo teórica: deben realizarse en condiciones realistas, incluir al personal de guardia, y concluir con un análisis de los fallos detectados y las mejoras a implementar. En segundo lugar, la formación en primeros auxilios y RCP con uso de DEA (Desfibrilador Externo Automático) debe cubrir al menos al 10-15% de la plantilla por turno: la probabilidad de una parada cardiorrespiratoria entre huéspedes o trabajadores es suficientemente alta como para que el hotel tenga capacidad de respuesta inmediata. Muchas comunidades autónomas en España exigen la presencia de un DEA en hoteles a partir de un número determinado de habitaciones.",
        weight: 0.35,
        compliance: 65,
        evidenceItems: [
          "Registro de trabajadores formados en primeros auxilios y RCP con certificado de formación vigente (renovación ≤4 años) y % sobre total plantilla por turno",
          "Actas de los simulacros de evacuación realizados (al menos uno al año) con descripción del desarrollo, incidencias detectadas y medidas de mejora adoptadas",
          "Formación de los Equipos de Emergencia definidos en el PAU con roles asignados (Jefe de Emergencia, Equipos de Primera Intervención, Equipos de Evacuación) y evidencia de la formación específica por rol",
          "Inventario de DEAs del hotel con ubicación, últimas revisiones y % de trabajadores formados en su uso"
        ],
        regulation: "GRI 403-5 (2018) · RD 393/2007 Plan de Autoprotección · LPRL Art. 20 Medidas de Emergencia · ISO 45001:2018 Cláusula 8.2 Preparación y Respuesta ante Emergencias · Normativas autonómicas sobre DEA · ESRS S1-14"
      },
      {
        id: "403-5-c",
        label: "Formación SST para ETTs, contratistas y personal de nueva incorporación",
        description: "¿Garantiza el hotel que los trabajadores de ETT, los contratistas que trabajan en sus instalaciones y los trabajadores de nueva incorporación reciben una formación en SST adecuada antes de iniciar su actividad, con acreditación documental de la formación previa recibida y complementación con los riesgos específicos del hotel?",
        guidance: "La formación en SST de los trabajadores que no son empleados directos del hotel es una de las áreas con mayor riesgo de incumplimiento y de accidente. El marco legal en España establece obligaciones claras pero frecuentemente incumplidas. Para los trabajadores de ETT, existe una distribución específica de responsabilidades: la ETT es responsable de la formación en SST general y teórica del trabajador, mientras que la empresa usuaria (el hotel) es responsable de la formación en los riesgos específicos del puesto de trabajo en las instalaciones del hotel y de las medidas preventivas aplicables. Esta distribución de responsabilidades debe estar documentada en el contrato de puesta a disposición entre el hotel y la ETT, y el hotel debe verificar que la ETT efectivamente ha formado al trabajador antes de enviarlo a prestar servicios. Para los contratistas, el hotel debe entregarles información sobre los riesgos de sus instalaciones que puedan afectar al trabajo de los contratistas (riesgos por interferencia de actividades), y debe exigir que los contratistas acrediten que sus trabajadores están formados en los riesgos específicos de su oficio. El GRI 403-5 valora especialmente que la organización informe sobre estos mecanismos de garantía de la formación de colectivos vulnerables, porque es donde el riesgo de accidente es mayor y donde los sistemas preventivos suelen ser más débiles.",
        weight: 0.30,
        compliance: 60,
        evidenceItems: [
          "Procedimiento de acogida en SST para nuevas incorporaciones y ETTs con contenidos mínimos, metodología y sistema de verificación del aprendizaje",
          "Registro de la formación en SST impartida a trabajadores de ETT con distinción entre la formación de la ETT (documentación aportada) y la complementación por riesgos específicos del hotel",
          "Documentación de Coordinación de Actividades Empresariales (CAE) con cada contratista que incluya la acreditación de formación SST del personal de la contrata",
          "% de trabajadores de ETT y contratistas con la formación SST documentada antes del inicio de su actividad en el hotel"
        ],
        regulation: "GRI 403-5 (2018) · RD 171/2004 Coordinación Actividades Empresariales · Ley 14/1994 ETT Art. 16.5 Formación SST · LPRL Art. 19 y 24 · ISO 45001:2018 Cláusula 7.2 · ESRS S1-13 y S1-14"
      }
    ]
  },

  {
    code: "403-6", area: "S", topic: "SST", risk: "Low", weight: 0.08,
    title: "Fomento de la salud de los trabajadores",
    question: "¿Ofrece el hotel programas y servicios voluntarios que fomenten activamente la salud de los trabajadores más allá de las obligaciones legales de vigilancia de la salud —como apoyo a la salud mental, programas de actividad física, nutrición saludable, apoyo para el abandono del tabaco, acceso a servicios médicos adicionales— con datos de participación y de impacto en la salud y el bienestar de la plantilla?",
    metric: "% trabajadores que participan en al menos un programa de fomento de la salud; resultado de encuesta de bienestar laboral (eNPS o Índice de Bienestar específico); tasa de absentismo por enfermedad común (% horas perdidas sobre total)",
    evidence: "Catálogo de programas de salud y bienestar disponibles, estadísticas de participación por programa, resultados de encuesta de bienestar (Gallup Q12, Great Place to Work Survey o equivalente), datos de absentismo por enfermedad común",
    hotelKPI: "Employee Wellbeing Index · Health Program Participation Rate (%) · Sick Leave Rate (%)",
    benchmark: ">60% participación en al menos un programa de bienestar · Absentismo enfermedad común <3,5% · Encuesta de bienestar >70% empleados satisfechos con el apoyo a su salud",
    compliance: 52,
    details: [
      {
        id: "403-6-a",
        label: "Programas de salud mental y bienestar psicológico: apoyo y recursos disponibles",
        description: "¿Ofrece el hotel acceso a recursos de apoyo a la salud mental —como un Employee Assistance Program (EAP) con acceso a psicólogos, una línea de apoyo emocional confidencial, talleres de gestión del estrés o programas de mindfulness— dado el alto impacto del trabajo emocional, los turnos rotativos y la interacción constante con clientes que tienen sobre el bienestar psicológico del personal hotelero?",
        guidance: "La salud mental de los trabajadores es el reto más urgente y más desatendido de la gestión de personas en el sector hotelero. Los datos del sector son preocupantes: estudios del sector publicados por la OIT y por Eurofound señalan que los trabajadores de hostelería tienen una de las mayores prevalencias de síntomas de burnout y de estrés laboral de todos los sectores de actividad económica, superados solo por el sector sanitario y el de servicios sociales. Las causas son estructurales: el trabajo emocional intensivo (gestionar emociones propias para satisfacer al cliente siempre, incluso ante situaciones de conflicto o clientes difíciles), el trabajo en turnos rotativos (que altera los ritmos circadianos y la vida social y familiar), la alta temporalidad (que genera incertidumbre económica), y la exposición a entornos de trabajo de alto ritmo en períodos de máxima ocupación. Un Employee Assistance Program (EAP) es el instrumento más completo y reconocido para dar soporte a la salud mental de los trabajadores: ofrece acceso gratuito y confidencial a psicólogos clínicos para el trabajador y sus familiares, con un número de sesiones anuales garantizadas (habitualmente entre 6 y 12), línea de crisis 24/7, y recursos online de autoayuda. Su coste para la empresa es relativamente bajo (10-30€ por empleado y año) pero el retorno sobre la inversión en términos de reducción del absentismo por problemas de salud mental y de rotación voluntaria puede ser muy elevado.",
        weight: 0.40,
        compliance: 48,
        evidenceItems: [
          "Descripción del Employee Assistance Program (EAP) o equivalente: proveedor, contenido del servicio, número de sesiones anuales, confidencialidad garantizada",
          "Tasa de utilización del EAP por parte de los trabajadores en el último año (% de trabajadores que han utilizado el servicio al menos una vez)",
          "Resultados de la encuesta de bienestar psicológico laboral más reciente con indicadores de burnout, estrés percibido y satisfacción con el apoyo de la empresa",
          "Programas de gestión del estrés y mindfulness ofrecidos (descripción, metodología, nº de participantes, evaluación de satisfacción)"
        ],
        regulation: "GRI 403-6 (2018) · ISO 45003:2021 Gestión de Riesgos Psicosociales · ESRS S1-14 · OIT Directrices Riesgos Psicosociales · EU-OSHA Healthy Workplaces Campaign 2023-2025 (Mental Health) · INSST Guía ISTAS21"
      },
      {
        id: "403-6-b",
        label: "Programas de actividad física, nutrición y hábitos de vida saludable",
        description: "¿Pone el hotel a disposición de sus trabajadores programas o incentivos para la práctica de actividad física regular, el acceso a una alimentación saludable (menú de empleados equilibrado, información nutricional) y el apoyo para hábitos saludables como el abandono del tabaco o la reducción del consumo de alcohol, con datos de participación y de impacto medido?",
        guidance: "Los programas de actividad física, nutrición y hábitos de vida saludable tienen un impacto demostrado en la reducción del absentismo por enfermedad común, en la mejora de la satisfacción laboral y en la reducción del riesgo de enfermedades crónicas que son la primera causa de absentismo de larga duración en la población activa. Para un hotel, la implementación de estos programas tiene la ventaja adicional de que muchas de las instalaciones que necesita ya están disponibles (spa, gimnasio, cocina, restaurante de empleados), lo que reduce considerablemente el coste de los programas. Un programa de actividad física puede incluir: un convenio con un gimnasio cercano con descuento para empleados, acceso gratuito o con descuento a las instalaciones del hotel en horas de baja actividad (piscina, gimnasio, clases de yoga), o un sistema de puntos o gamificación que premie los pasos diarios o las sesiones de ejercicio (apps como Strava, Wellhub o Gympass). Para la nutrición, el menú de empleados —que en hoteles con cocina propia tiene un coste marginal bajo— es una oportunidad de oro para ofrecer una alternativa de alimentación saludable, equilibrada y variada. El GRI 403-6 valora que la organización no solo ofrezca estos programas sino que mida su participación y su impacto.",
        weight: 0.35,
        compliance: 55,
        evidenceItems: [
          "Descripción de los programas de actividad física disponibles para empleados (convenio con gimnasio, acceso a instalaciones del hotel, app de actividad física) con coste para el empleado y la empresa",
          "Análisis nutricional del menú de empleados con valoración de su equilibrio y salubridad (si aplica)",
          "Programa de apoyo para el abandono del tabaco (si ofrecido): metodología, número de participantes, tasa de éxito",
          "% de empleados que participan regularmente (≥1 vez/semana) en alguno de los programas de actividad física promovidos por el hotel"
        ],
        regulation: "GRI 403-6 (2018) · ISO 45001:2018 · ESRS S1-14 · OMS Workplace Health Promotion Framework · ENWHP 10 Modelos de Mejores Prácticas · Iniciativa EU Healthier Together"
      },
      {
        id: "403-6-c",
        label: "Medición del impacto de los programas de bienestar: absentismo, satisfacción y retorno",
        description: "¿Evalúa el hotel el impacto de sus programas de fomento de la salud en indicadores cuantificables —como la tasa de absentismo por enfermedad común, el índice de bienestar laboral medido mediante encuesta, la rotación voluntaria y el coste sanitario por trabajador— para fundamentar la continuidad y mejora de los programas con datos de retorno sobre la inversión?",
        guidance: "La medición del impacto de los programas de bienestar laboral es el elemento que los convierte de un gasto de RRHH en una inversión con retorno demostrable. El ROI de la promoción de la salud en el trabajo es uno de los más elevados de todas las inversiones en gestión de personas: estudios publicados en el Journal of Occupational and Environmental Medicine y revisados por el Harvard Business Review cifran el retorno medio en 2,5 a 4,8 euros por cada euro invertido en programas de bienestar, fundamentalmente a través de la reducción del absentismo por enfermedad (que en España tiene un coste directo para la empresa del 35-50% del salario durante los primeros 15 días de baja) y la mejora de la productividad. Para un hotel, los indicadores de impacto más relevantes son la tasa de absentismo por enfermedad común (horas perdidas por enfermedad común / horas planificadas × 100, objetivo < 3,5%), el índice de bienestar laboral (medido mediante encuesta eNPS de bienestar, Gallup Q12 o herramienta equivalente, con frecuencia semestral o anual), y la tasa de rotación voluntaria (% de trabajadores que deciden dejar la empresa por iniciativa propia, un indicador indirecto del bienestar y del compromiso). La comparativa de estos indicadores antes y después de la implantación de los programas de bienestar permite cuantificar el impacto y fundamentar la decisión de inversión ante la dirección.",
        weight: 0.25,
        compliance: 42,
        evidenceItems: [
          "Tasa de absentismo por enfermedad común (horas perdidas/horas planificadas × 100) con serie histórica de 3 años y comparativa con benchmark sectorial (hostelería CNAE 55)",
          "Resultado de la encuesta de bienestar laboral más reciente (eNPS de bienestar, Gallup Q12 o equivalente) con resultado global y por departamento",
          "Análisis de correlación entre la participación en los programas de bienestar y la reducción del absentismo o la mejora de la satisfacción",
          "Cálculo del ROI de los programas de bienestar más significativos (coste del programa vs. estimación del ahorro en absentismo y rotación)"
        ],
        regulation: "GRI 403-6 (2018) · ESRS S1-14 · OMS Workplace Health Promotion Evaluation Framework · ENWHP Return on Investment Calculator · ISO 45001:2018 Cláusula 9.1 Seguimiento y Medición"
      }
    ]
  },

  {
    code: "403-7", area: "S", topic: "SST", risk: "Medium", weight: 0.08,
    title: "Prevención y mitigación de los impactos en SST directamente relacionados con relaciones comerciales",
    question: "¿Gestiona el hotel los impactos en SST que sus relaciones comerciales pueden generar en los trabajadores de sus proveedores y contratistas estratégicos —en particular los servicios externalizados con mayor presencia en las instalaciones (empresas de limpieza, mantenimiento, seguridad, restauración)— exigiendo el cumplimiento de estándares mínimos de seguridad, verificando su aplicación y actuando ante los incumplimientos?",
    metric: "% contratas con auditoría de SST realizada en el año; % contratas con índice de accidentabilidad por debajo del benchmark sectorial; nº cláusulas de SST en contratos de servicios externalizados que son verificadas",
    evidence: "Contratos de servicios externalizados con cláusulas SST, registros CAE (Coordinación de Actividades Empresariales), resultados de auditorías a contratistas, estadísticas de accidentabilidad de contratas",
    hotelKPI: "Contractor SST Compliance Rate (%) · Contractor LTIFR vs Direct Employees LTIFR",
    benchmark: "100% contratas estratégicas con evaluación SST anual · LTIFR de contratas ≤ LTIFR empleados directos · Cláusulas SST verificables en 100% contratos > 50.000€",
    compliance: 55,
    details: [
      {
        id: "403-7-a",
        label: "Requisitos de SST en la selección y contratación de proveedores y contratistas",
        description: "¿Incluye el hotel requisitos mínimos de SST en sus criterios de selección y en los contratos de sus principales proveedores y contratistas —en particular las empresas de limpieza, mantenimiento, seguridad y catering— con cláusulas de cumplimiento verificable, derecho de auditoría y consecuencias ante incumplimientos?",
        guidance: "La gestión de la SST en la cadena de suministro y en los contratos de externalización es uno de los aspectos del GRI 403-7 más directamente relevantes para el sector hotelero. En un hotel moderno, una parte significativa de las actividades de mayor riesgo laboral está externalizada: la empresa de limpieza (cuyas trabajadoras de pisos tienen el mismo perfil de riesgo ergonómico que las camareras de piso propias), la empresa de mantenimiento técnico (con riesgos eléctricos, de trabajos en altura y de espacios confinados), la empresa de seguridad privada (con riesgos de agresión), y la empresa de catering o de cocina (con riesgos de cortes, quemaduras y manipulación de alérgenos). El GRI 403-7 exige que la organización describa cómo previene y mitiga los impactos en SST que se generan a través de estas relaciones comerciales, no simplemente que cumpla con la normativa de Coordinación de Actividades Empresariales. Un enfoque robusto incluye: requisitos mínimos de SST en los pliegos de condiciones o Request for Proposal de los contratos de externalización (certificación ISO 45001 o plan de prevención con evaluaciones de riesgo actualizadas, estadísticas de accidentabilidad del último año, compromiso de formación para el personal destinado al hotel); cláusulas contractuales que establezcan las consecuencias en caso de accidente grave o incumplimiento reiterado (rescisión de contrato, penalizaciones económicas); y el derecho de auditoría del hotel para verificar el cumplimiento de los requisitos de SST pactados.",
        weight: 0.35,
        compliance: 58,
        evidenceItems: [
          "Pliego de condiciones o criterios de selección de proveedores y contratistas con requisitos explícitos de SST (certificaciones, estadísticas de accidentabilidad, plan de formación)",
          "Contratos de los cinco principales servicios externalizados con las cláusulas de SST incluidas (texto de las cláusulas verificadas)",
          "Evidencia de verificación del cumplimiento de los requisitos de SST de los contratistas en el último año (auditoría, cuestionario, visita de seguimiento)",
          "Registro de incumplimientos de requisitos de SST detectados en contratistas y acciones tomadas (advertencia, plan de mejora, rescisión)"
        ],
        regulation: "GRI 403-7 (2018) · RD 171/2004 Coordinación Actividades Empresariales · LPRL Art. 24 · ISO 45001:2018 Cláusula 8.1.4 Contratación · ESRS S2 Trabajadores de la Cadena de Valor · OCDE Líneas Directrices Empresas Multinacionales — Empleo y Relaciones Laborales"
      },
      {
        id: "403-7-b",
        label: "Implementación de la Coordinación de Actividades Empresariales (CAE) en el hotel",
        description: "¿Ha implementado el hotel el sistema de Coordinación de Actividades Empresariales (CAE) exigido por el RD 171/2004 para todas las empresas contratistas y subcontratistas que prestan servicios de forma habitual en sus instalaciones, con intercambio de información sobre riesgos, designación de recursos preventivos en actividades peligrosas y seguimiento activo de la seguridad de los trabajadores de contratas?",
        guidance: "La Coordinación de Actividades Empresariales (CAE) es el mecanismo legal en España para gestionar los riesgos derivados de la concurrencia de trabajadores de diferentes empresas en un mismo centro de trabajo. Para un hotel, que tiene habitualmente trabajadores de 5 a 15 empresas diferentes trabajando simultáneamente en sus instalaciones, la CAE es una obligación legal compleja pero fundamental para garantizar la seguridad de todos. Los pasos básicos del proceso CAE son los siguientes. Primero, el hotel como empresa titular del centro de trabajo debe informar a todas las empresas concurrentes sobre los riesgos generales del hotel (incendio, riesgo eléctrico, riesgos de resbalones en cocinas y zonas húmedas, protocolo de evacuación) y las medidas preventivas generales aplicables. Segundo, las empresas concurrentes deben informar al hotel sobre los riesgos específicos de sus actividades que puedan afectar a otros trabajadores en el hotel (por ejemplo, la empresa de mantenimiento que usa productos químicos agresivos en el tratamiento de piscinas, o la empresa de seguridad que puede portar armas). Tercero, para actividades con riesgos especiales (trabajos en altura, trabajos con electricidad, espacios confinados, demoliciones), el hotel debe exigir que la empresa contratista designe un Recurso Preventivo —es decir, una persona con formación preventiva suficiente que permanezca presente durante la ejecución de la actividad para vigilar el cumplimiento de las medidas preventivas—. La gestión documental de la CAE puede hacerse mediante plataformas especializadas como Iddea, Nalanda, Metacontratas o CAEsistemas, que automatizan el intercambio de documentación entre el hotel y sus contratas.",
        weight: 0.35,
        compliance: 62,
        evidenceItems: [
          "Listado de todas las empresas concurrentes en el hotel con descripción de la actividad, nivel de riesgo y modalidad de coordinación aplicada",
          "Documentación CAE con cada empresa contratista: intercambio de información de riesgos, instrucciones del hotel, reconocimiento de recibo firmado",
          "Registro de Recursos Preventivos designados para actividades de riesgo especial (trabajos en altura, espacios confinados, trabajos con electricidad)",
          "Estadísticas de accidentabilidad de los trabajadores de contratas que prestan servicio en el hotel, con comparativa frente a los trabajadores propios"
        ],
        regulation: "GRI 403-7 (2018) · RD 171/2004 Coordinación Actividades Empresariales · LPRL Art. 24 · RD 1627/1997 Construcción (si hay obras en el hotel) · ISO 45001:2018 Cláusula 8.1.4 · ESRS S2 · Guía INSST CAE"
      },
      {
        id: "403-7-c",
        label: "Monitorización del desempeño en SST de contratistas y mejora continua de la cadena de valor",
        description: "¿Monitoriza el hotel el desempeño en SST de sus principales contratistas —mediante auditorías periódicas, revisión de sus estadísticas de accidentabilidad, seguimiento de los incidentes ocurridos en las instalaciones del hotel— y utiliza estos datos para promover la mejora continua de la seguridad en su cadena de valor de servicios externalizados?",
        guidance: "El último nivel de madurez en la gestión de la SST en la cadena de valor es la monitorización activa y la mejora continua del desempeño de los contratistas. El GRI 403-7 valora que la organización no solo establezca requisitos sino que los verifique y actúe sobre las brechas identificadas. Para un hotel, esto implica: recopilar anualmente las estadísticas de accidentabilidad de los principales contratistas (LTIFR, días perdidos, accidentes graves) y compararlas con las propias y con el benchmark sectorial; realizar visitas de seguimiento o auditorías in-situ al menos una vez al año para los contratistas con mayor presencia en el hotel o con mayor perfil de riesgo; investigar conjuntamente con el contratista los accidentes que ocurran en las instalaciones del hotel, independientemente de quién sea el empleador del trabajador accidentado; y compartir las buenas prácticas y las lecciones aprendidas con todos los contratistas del hotel, generando una comunidad de práctica de seguridad que eleve el estándar de todo el ecosistema de proveedores. Los hoteles que tienen un programa de certificación de proveedores en SST —con niveles de acreditación progresivos basados en el desempeño preventivo— obtienen mejores resultados de seguridad en la cadena de valor y generan además un factor de fidelización de los mejores contratistas.",
        weight: 0.30,
        compliance: 45,
        evidenceItems: [
          "Resultados de las auditorías de SST realizadas a los principales contratistas en el último año con clasificación de hallazgos y planes de acción acordados",
          "Estadísticas de accidentabilidad de los 5 principales contratistas del hotel con comparativa vs. el benchmark de su sector y vs. los empleados directos del hotel",
          "Registro de incidentes ocurridos con trabajadores de contratas en las instalaciones del hotel con estado de investigación y medidas adoptadas",
          "Evidencia de actividades de mejora compartida con contratistas (talleres de seguridad, comunicación de lecciones aprendidas, programa de acreditación de proveedores en SST)"
        ],
        regulation: "GRI 403-7 (2018) · ISO 45001:2018 Cláusula 9.1 Seguimiento, Medición, Análisis y Evaluación · ESRS S2 paras. 30-34 Trabajadores Cadena de Valor · OCDE Líneas Directrices Capítulo V Empleo · LPRL Art. 24 · RD 171/2004"
      }
    ]
  },

  {
    code: "403-8", area: "S", topic: "SST", risk: "Medium", weight: 0.08,
    title: "Trabajadores cubiertos por un sistema de gestión de SST",
    question: "¿Puede el hotel cuantificar y reportar el porcentaje de sus trabajadores —directos, eventuales, de ETT y de contratas— cubiertos por un Sistema de Gestión de Salud y Seguridad en el Trabajo verificado internamente o auditado por un tercero independiente, con desglose por tipo de trabajador y por establecimiento?",
    metric: "% trabajadores propios cubiertos por SGSST; % trabajadores de contratas y ETTs cubiertos; % establecimientos con SGSST auditado externamente",
    evidence: "Registro del alcance del SGSST por tipo de trabajador y centro de trabajo, informe de auditoría interna o externa del SGSST, contrato con SPA con alcance definido, acreditación ISO 45001 (si aplica)",
    hotelKPI: "OHSMS Coverage Rate — Direct Workers (%) · OHSMS Coverage Rate — Contractors (%) · % Establishments with External Audit",
    benchmark: "100% trabajadores directos cubiertos · >80% contratistas cubiertos por requisitos del SGSST del hotel · Auditoría externa del SGSST al menos cada 3 años",
    compliance: 72,
    details: [
      {
        id: "403-8-a",
        label: "Alcance y cobertura del SGSST: definición del perímetro y métodos de verificación",
        description: "¿Ha definido el hotel con precisión el alcance de su Sistema de Gestión de SST —especificando qué centros de trabajo, qué categorías de trabajadores (propios, ETT, contratistas habituales) y qué actividades están incluidos— y puede demostrar mediante evidencia documentada qué porcentaje de cada colectivo está efectivamente cubierto por el sistema?",
        guidance: "El GRI 403-8 es esencialmente un divulgador de transparencia cuantitativa: exige que la organización reporte no simplemente que tiene un SGSST, sino qué fracción de su plantilla total está realmente cubierta por ese sistema. Esta distinción es importante porque, en la práctica, muchas organizaciones tienen un SGSST que cubre formalmente a sus empleados directos pero que no alcanza efectivamente a los trabajadores temporales, a los de ETT o a los de contratas. Para calcular el porcentaje de cobertura, el GRI 403-8 define dos métricas: el porcentaje de trabajadores cubiertos por un SGSST que ha sido verificado internamente (mediante auditorías internas con metodología estructurada) y el porcentaje cubiertos por un sistema auditado por un tercero independiente (que puede ser la certificación ISO 45001 u otra certificación de tercera parte reconocida, como OHSAS 18001 si aún está en proceso de transición). Para el sector hotelero, el cálculo del total de trabajadores que hay que incluir en el denominador debe ser claro: ¿se incluyen los trabajadores de las empresas de limpieza, mantenimiento y seguridad que trabajan en el hotel de forma habitual? El GRI 403 (2018) responde que sí, si el hotel controla o influye significativamente sobre sus condiciones de trabajo. Esta es precisamente la filosofía de la CAE en España y de la gestión de la cadena de suministro SST del ISO 45001.",
        weight: 0.40,
        compliance: 75,
        evidenceItems: [
          "Definición documentada del alcance del SGSST con listado de centros de trabajo y categorías de trabajadores incluidos",
          "Cálculo del % de trabajadores propios cubiertos por el SGSST (con metodología de cálculo explícita: numerador y denominador)",
          "Cálculo del % de trabajadores de contratas y ETTs cubiertos por los requisitos del SGSST del hotel (en base a los documentos CAE y los contratos con requisitos SST)",
          "Certificado de auditoría interna o externa del SGSST más reciente con alcance y conclusiones principales"
        ],
        regulation: "GRI 403-8 (2018) · ISO 45001:2018 Cláusula 4.3 Alcance del SGSST · RD 39/1997 RSPRL · ESRS S1-14 paras. 86-89 · OHSAS 18001:2007 (si en proceso de transición) · Guía INSST Sistemas de Gestión SST"
      },
      {
        id: "403-8-b",
        label: "Auditorías del SGSST: internas, de certificación y de seguimiento",
        description: "¿Realiza el hotel auditorías internas periódicas del SGSST y, cuando es aplicable, dispone de una certificación de tercera parte (ISO 45001) que incluye auditorías de seguimiento anuales y de renovación cada tres años, con planes de acción para los hallazgos detectados y seguimiento del cierre de las no conformidades?",
        guidance: "Las auditorías del Sistema de Gestión de SST son el mecanismo de verificación independiente que valida si el sistema funciona como está diseñado o si hay brechas entre el sistema documentado y la práctica real. El GRI 403-8 valora la distinción entre la verificación interna (auditorías internas del SGSST realizadas por personal del hotel o del grupo hotelero con formación en auditoría) y la verificación externa (auditorías de certificación o de segunda parte realizadas por organismos independientes). Una auditoría interna anual del SGSST, realizada por auditores internos formados en ISO 45001 y en la metodología de auditoría del ISO 19011, debe cubrir todos los elementos del sistema: la política preventiva, las evaluaciones de riesgo, la planificación preventiva, la formación, la vigilancia de la salud, la investigación de accidentes, la participación de los trabajadores y los resultados de los indicadores. Los hallazgos se clasifican en no conformidades mayores (incumplimientos significativos del sistema), no conformidades menores (incumplimientos puntuales) y observaciones (áreas de mejora sin incumplimiento). Para cada hallazgo debe generarse un plan de acción con responsable, plazo y método de verificación del cierre. La certificación ISO 45001 añade una capa adicional de credibilidad: un organismo de certificación acreditado (como AENOR, Bureau Veritas, SGS, Lloyd's Register) audita el sistema con independencia total y emite un certificado que el mercado y los stakeholders reconocen como garantía de un nivel mínimo de gestión preventiva.",
        weight: 0.35,
        compliance: 68,
        evidenceItems: [
          "Informe de auditoría interna del SGSST del último año con clasificación de hallazgos (no conformidades mayores, menores, observaciones) y plan de acción",
          "Certificado ISO 45001:2018 vigente (si aplica) con alcance definido y próxima fecha de auditoría de seguimiento",
          "Registro del estado de cierre de las no conformidades de la última auditoría (% cerradas en plazo, % abiertas con justificación)",
          "Programa de auditorías internas del SGSST para el año en curso con criterios de auditoría y auditores designados"
        ],
        regulation: "GRI 403-8 (2018) · ISO 45001:2018 Cláusula 9.2 Auditoría Interna · ISO 19011:2018 Directrices para Auditorías · ISO 45001:2018 Cláusula 9.3 Revisión por la Dirección · ESRS S1-14 · RD 39/1997 RSPRL Art. 30"
      },
      {
        id: "403-8-c",
        label: "Desglose de la cobertura del SGSST por establecimiento, tipo de trabajador y evolución histórica",
        description: "¿Reporta el hotel el porcentaje de cobertura del SGSST desglosado por establecimiento (o país de operación en grupos internacionales), por tipo de trabajador (directos, ETT, contratistas), y muestra la evolución histórica de la cobertura para evidenciar el progreso hacia la cobertura universal de todos los trabajadores bajo el estándar de gestión preventiva del grupo?",
        guidance: "El desglose de la cobertura del SGSST es especialmente valioso para los grupos hoteleros con múltiples establecimientos, donde puede existir una variabilidad significativa en el nivel de madurez preventiva entre propiedades de diferente antigüedad, tamaño o ubicación geográfica. Para un grupo hotelero internacional, este desglose permite identificar los establecimientos con menor cobertura y priorizar los recursos de apoyo preventivo hacia ellos. También permite detectar patrones: por ejemplo, si los establecimientos en un determinado país tienen sistemáticamente una cobertura más baja, puede deberse a diferencias regulatorias, culturales o de capacidad local que requieren una respuesta específica. La evolución histórica de la cobertura —mostrando cómo el porcentaje de trabajadores cubiertos ha aumentado a lo largo de los años como resultado de las inversiones en implantación y certificación del SGSST— es una demostración tangible del compromiso de la organización con la mejora continua de la seguridad laboral. Un objetivo razonable para un grupo hotelero es alcanzar el 100% de cobertura de sus trabajadores directos y el 80% de sus contratistas habituales en un horizonte de tres a cinco años.",
        weight: 0.25,
        compliance: 62,
        evidenceItems: [
          "Tabla de cobertura del SGSST por establecimiento (o por país) con distinción entre trabajadores directos y contratistas cubiertos",
          "Evolución histórica del % de cobertura del SGSST (últimos 3 años) con explicación de los avances conseguidos",
          "Plan de implantación del SGSST en los establecimientos aún no cubiertos, con hitos y fecha objetivo de cobertura completa",
          "Comparativa de indicadores de SST entre establecimientos con SGSST auditado externamente vs. establecimientos sin certificación"
        ],
        regulation: "GRI 403-8 (2018) · ISO 45001:2018 · ESRS S1-14 · ESRS 1 Cláusula de Alcance — Cobertura de la Información de Sostenibilidad · OIT Convenio 155 Seguridad y Salud en el Trabajo"
      }
    ]
  },

  {
    code: "403-9", area: "S", topic: "OHS", risk: "High", weight: 0.14,
    title: "Lesiones relacionadas con el trabajo",
    question: "¿Reporta el hotel los indicadores de accidentabilidad laboral (LTIFR, TRIFR, días perdidos) desagregados por colectivo (trabajadores propios, ETTs, contratistas), departamento y género, con análisis causal de los accidentes graves y mortales?",
    metric: "LTIFR (accidentes con baja × 10⁶ / horas); días perdidos; tasa de absentismo por AT",
    evidence: "Estadísticas AT (partes DELT@ oficiales), informe médico laboral, análisis por puesto, registro de investigaciones de accidentes",
    hotelKPI: "LTIFR by Department · Days Away Case Rate",
    benchmark: "LTIFR <12 · Absentismo AT <2% · 0 accidentes mortales",
    compliance: 61,
    details: [
      {
        id: "403-9-a",
        label: "Indicadores de accidentabilidad con metodología GRI 403",
        description: "¿Calcula el hotel los indicadores de accidentabilidad conforme a la metodología del GRI 403-9 (basada en 200.000 horas), con desglose por tipo de accidente (con baja, sin baja, in itinere), gravedad (leve, grave, muy grave, mortal) y colectivo?",
        guidance: "El GRI 403-9 define con precisión los indicadores a reportar y su metodología de cálculo. Los principales son: (1) TASA DE LESIONES (equivalente al LTIFR): número de lesionados × 1.000.000 / número de horas trabajadas [nota: el GRI usa el multiplicador 1.000.000, diferente al que usa la estadística española de 10⁶/horas trabajadas pero idéntico en resultado]; (2) TASA DE DÍAS PERDIDOS (Lost Day Rate): número de días perdidos × 1.000.000 / horas trabajadas; (3) TASA DE ABSENTISMO: horas perdidas / horas planificadas × 100. Todos estos indicadores deben calcularse para dos colectivos: (a) trabajadores propios (empleados directos del hotel) y (b) trabajadores no empleados cuya actividad la controla la organización (contratistas). El GRI también requiere reportar el número de fallecidos relacionados con el trabajo, que debe ser cero en condiciones normales. Para el sector hotelero, los departamentos con mayor accidentabilidad históricamente son: housekeeping (sobreesfuerzos), cocina (cortes y quemaduras), y mantenimiento (accidentes con maquinaria).",
        weight: 0.35,
        compliance: 65,
        evidenceItems: ["Cálculo de LTIFR, Days Lost Rate y Absentismo AT con metodología GRI 403", "Desglose por colectivo (propios vs. contratistas) y por departamento", "Partes de accidente DELT@ del período reportado", "Registro de accidentes graves/mortales con investigación documentada"],
        regulation: "GRI 403-9 (2018) · ESRS S1-14 · LPRL España · RD 39/1997 · INSST Estadísticas AT"
      },
      {
        id: "403-9-b",
        label: "Investigación de accidentes y análisis causal",
        description: "¿Investiga el hotel todos los accidentes con baja y los incidentes graves mediante metodologías de análisis causal (Árbol de Causas, 5 Por Qués, SCAT) y implementa medidas correctivas y preventivas verificadas?",
        guidance: "La investigación de accidentes es uno de los elementos que más diferencia a las organizaciones con cultura preventiva madura de las que solo cumplen formalmente. El GRI 403-9 espera que la organización informe sobre los procesos de investigación de accidentes. Para hoteles, la metodología recomendada es el Árbol de Causas (técnica del INSST), que permite identificar las causas raíz (organizativas, de gestión, de diseño del puesto) más allá de los factores inmediatos (acto inseguro del trabajador, condición insegura). Es crítico que la investigación no culpabilice al trabajador sino que identifique fallos del sistema. Cada investigación debe concluir con medidas correctivas (eliminan la causa del accidente) y preventivas (evitan que se repita en otros puestos o situaciones similares), con responsable asignado y plazo de implementación. El seguimiento de la implementación de estas medidas debe documentarse. Una buena práctica es también investigar los incidentes (near-miss) sin lesión, que son precursores de accidentes futuros.",
        weight: 0.35,
        compliance: 55,
        evidenceItems: ["Informes de investigación de accidentes con metodología de análisis causal", "Registro de medidas correctivas y preventivas con estado de implementación", "Porcentaje de accidentes investigados sobre total accidentes con baja", "Estadísticas de near-miss reportados y acciones derivadas"],
        regulation: "GRI 403-9 (2018) · ISO 45001:2018 Cláusula 10.2 · NTP 274 Árbol de Causas INSST · ESRS S1-14"
      },
      {
        id: "403-9-c",
        label: "Tendencia histórica y objetivos de reducción de accidentabilidad",
        description: "¿Presenta el hotel la evolución histórica de sus indicadores de accidentabilidad (mínimo 3 años), analiza los factores que explican las tendencias y ha fijado objetivos de reducción de la accidentabilidad con hitos anuales?",
        guidance: "Contextualizar los datos de accidentabilidad en una tendencia temporal y frente a benchmarks sectoriales es fundamental para demostrar mejora continua. Para hoteles en España, los benchmarks de referencia son los publicados por el INSST (Instituto Nacional de Seguridad y Salud en el Trabajo) para el sector de hostelería (CNAE 55), así como los datos del sector de la patronal hotelera (CEHAT). A nivel internacional, el HCMI publica datos de seguridad hotelera. Los objetivos de reducción de accidentabilidad deben ser ambiciosos pero alcanzables: reducir el LTIFR en un 10% anual hasta alcanzar cero accidentes mortales y graves es el estándar de referencia. Programas como 'Cero Accidentes' o 'Safety First' de las cadenas internacionales (Marriott, Hilton) incluyen también indicadores de seguridad psicológica (acoso, burnout) que reflejan una visión más completa del bienestar laboral.",
        weight: 0.30,
        compliance: 62,
        evidenceItems: ["Serie histórica de LTIFR y accidentabilidad (≥3 años) con gráfico de tendencia", "Comparativa con benchmark sectorial INSST hostelería CNAE 55", "Objetivo de reducción de accidentabilidad aprobado por dirección", "Análisis de los factores que explican la tendencia observada"],
        regulation: "GRI 403-9 (2018) · ESRS S1-14 · INSST Estadísticas AT Hostelería · CEHAT Safety Data"
      }
    ]
  },

  {
    code: "403-10", area: "S", topic: "SST", risk: "Medium", weight: 0.09,
    title: "Enfermedades profesionales relacionadas con el trabajo",
    question: "¿Identifica, registra y reporta el hotel los casos de enfermedades profesionales y enfermedades relacionadas con el trabajo —con especial atención a los trastornos musculoesqueléticos (TME) en housekeeping y mantenimiento, las dermatitis profesionales en personal de limpieza y cocina, y el burnout y los trastornos mentales relacionados con el trabajo— con análisis causal, medidas de prevención y datos desagregados por colectivo y por puesto?",
    metric: "Tasa de enfermedades profesionales reconocidas (nº EP × 100.000 / trabajadores expuestos); nº partes de enfermedad profesional comunicados al INSS; días perdidos por EP; nº casos de TME reconocidos",
    evidence: "Partes de enfermedad profesional (cuadro de enfermedades profesionales RD 1299/2006), informes del médico del trabajo sobre EP detectadas, estadísticas de incapacidad temporal por contingencias profesionales, resultados de la vigilancia de la salud específica por riesgo",
    hotelKPI: "Occupational Disease Rate (per 100k workers) · TME Days Lost Rate · Mental Health Work-Related Absences (%)",
    benchmark: "Tasa de EP declarada comparable con el benchmark sectorial INSST (hostelería CNAE 55) · 100% EP sospechosas comunicadas al INSS · Programa específico de prevención de TME en housekeeping activo",
    compliance: 58,
    details: [
      {
        id: "403-10-a",
        label: "Identificación y declaración de enfermedades profesionales: trastornos musculoesqueléticos y dermatitis",
        description: "¿Dispone el hotel de mecanismos para identificar, diagnosticar y declarar las enfermedades profesionales de sus trabajadores —en especial los trastornos musculoesqueléticos (TME) de origen laboral en housekeeping y mantenimiento, y las dermatitis de contacto en personal expuesto a productos de limpieza— incluyendo la comunicación obligatoria al INSS a través del parte de enfermedad profesional?",
        guidance: "Las enfermedades profesionales son, por definición, aquellas recogidas en el cuadro del RD 1299/2006 que son consecuencia directa de la realización del trabajo: el trabajo es la causa y la enfermedad es la consecuencia. Sin embargo, en España la tasa de declaración de enfermedades profesionales es notoriamente baja en comparación con otros países europeos, lo que no se debe a una menor incidencia real sino a una subcaptura de los casos por falta de reconocimiento o de comunicación. Para el sector hotelero, las enfermedades profesionales más prevalentes son los trastornos musculoesqueléticos (TME) de columna vertebral y extremidades superiores en camareras de piso (incluidos en el Grupo 2 del cuadro de EP: enfermedades osteomusculares causadas por posturas forzadas y movimientos repetitivos), las dermatitis de contacto en personal de limpieza y cocina por exposición a detergentes y agentes de limpieza (Grupo 4: enfermedades de la piel), y el asma profesional por inhalación de aerosoles de productos de limpieza. El médico del trabajo juega un papel crucial en la identificación de la relación causal entre la exposición laboral y la patología detectada en los reconocimientos médicos: cuando hay sospecha fundada de enfermedad profesional, debe emitir el parte de sospecha al INSS, que tiene la obligación de investigar y reconocer la contingencia si procede. El GRI 403-10 valora que la organización informe con transparencia sobre los casos de EP reconocidos y sobre las medidas preventivas adoptadas para reducir la exposición a los factores de riesgo causantes.",
        weight: 0.35,
        compliance: 55,
        evidenceItems: [
          "Estadística de partes de enfermedad profesional comunicados al INSS en el último año, con tipo de EP, puesto de trabajo y colectivo afectado",
          "Resultados específicos de los reconocimientos médicos dirigidos a la detección precoz de TME (housekeeping, mantenimiento) y dermatitis (personal de limpieza, cocina)",
          "Programa específico de prevención de TME en housekeeping con medidas implementadas (camas regulables, carros ergonómicos, formación, rotación de tareas) y reducción de incidencia medida",
          "Comparativa de la tasa de EP declarada por el hotel con el benchmark sectorial del INSST para hostelería (CNAE 55)"
        ],
        regulation: "GRI 403-10 (2018) · RD 1299/2006 Cuadro de Enfermedades Profesionales España · LPRL Art. 23 Documentación · INSST Estadísticas EP Hostelería · ISO 45001:2018 Cláusula 10.2 · ESRS S1-14 paras. 88-91"
      },
      {
        id: "403-10-b",
        label: "Trastornos de salud mental relacionados con el trabajo: burnout, estrés y acoso",
        description: "¿Reconoce el hotel los trastornos de salud mental relacionados con el trabajo —burnout (síndrome de estar quemado), estrés laboral crónico, ansiedad y depresión de origen laboral, y trastornos derivados del acoso laboral o sexual— como enfermedades relacionadas con el trabajo que requieren identificación, apoyo al trabajador afectado y medidas de prevención organizativa, más allá de derivarlos al sistema público de salud como contingencia común?",
        guidance: "El burnout fue reconocido por la OMS como enfermedad profesional en la CIE-11 (Clasificación Internacional de Enfermedades, 11ª revisión) en 2019, con vigencia desde enero de 2022. Aunque en España el cuadro de enfermedades profesionales (RD 1299/2006) aún no lo incluye explícitamente, la evolución regulatoria europea apunta claramente hacia su reconocimiento, y el GRI 403-10 ya incluye los trastornos de salud mental relacionados con el trabajo dentro del ámbito de las enfermedades relacionadas con el trabajo que deben reportarse. Para el sector hotelero, la prevalencia del burnout es especialmente alta por las razones estructurales ya mencionadas: trabajo emocional intensivo, turnos rotativos, alta temporalidad, interacción con clientes difíciles. Identificar los casos de burnout y estrés laboral severo requiere: vigilancia activa mediante la encuesta de riesgo psicosocial (ISTAS21 o Copenhagen Burnout Inventory) con periodicidad mínima bienal; sensibilización de los mandos intermedios para que puedan identificar señales de alerta temprana en sus equipos (absentismo frecuente por causas menores, cambios de humor, reducción del rendimiento, conflictividad creciente); y canales confidenciales de comunicación para que los trabajadores puedan notificar situaciones de malestar psicológico sin miedo a consecuencias profesionales. El protocolo de actuación ante casos de acoso laboral o sexual (obligatorio en España conforme a la Ley 10/2022 y al Convenio 190 de la OIT) debe incluir un procedimiento de denuncia accesible, una investigación imparcial y medidas de protección de la víctima durante la investigación.",
        weight: 0.35,
        compliance: 52,
        evidenceItems: [
          "Resultado de la evaluación de riesgos psicosociales más reciente (ISTAS21 o equivalente) con porcentaje de trabajadores en zona desfavorable por dimensión y departamento",
          "Protocolo de detección y actuación ante casos de burnout y estrés laboral severo, incluyendo la derivación a apoyo psicológico especializado",
          "Protocolo de prevención y actuación ante el acoso laboral y sexual (conforme a Ley 10/2022 y OIT C190) con descripción del procedimiento de denuncia",
          "Estadística de bajas por enfermedad común relacionadas con trastornos de salud mental (ICD-10 F00-F99) con evolución histórica"
        ],
        regulation: "GRI 403-10 (2018) · OMS CIE-11 — Burnout Profesional · ISO 45003:2021 Seguridad Psicológica en el Trabajo · OIT Convenio 190 Violencia y Acoso en el Trabajo · Ley Org. 10/2022 Garantía Integral Libertad Sexual · INSST NTP 704 Síndrome de Estar Quemado · ESRS S1-14"
      },
      {
        id: "403-10-c",
        label: "Tendencia histórica de enfermedades profesionales, comparativa y objetivos de reducción",
        description: "¿Presenta el hotel la evolución histórica de las enfermedades profesionales y enfermedades relacionadas con el trabajo (mínimo 3 años), analiza los factores que explican la tendencia, compara los datos con los benchmarks del sector hotelero y ha fijado objetivos de reducción de la incidencia de enfermedades profesionales?",
        guidance: "El análisis de tendencias de las enfermedades profesionales es el nivel más avanzado del GRI 403-10 y el que mayor valor aporta a la mejora continua del sistema preventivo. Para que sea válido y comparable, el análisis debe usar métricas estandarizadas: la tasa de incidencia de enfermedades profesionales = (nº EP nuevas × 100.000) / (nº trabajadores expuestos en el período). Esta tasa permite comparar entre períodos con diferente número de trabajadores y entre hoteles de diferente tamaño. Los benchmarks sectoriales publicados por el INSST para hostelería (CNAE 55) son el punto de referencia más relevante para los hoteles en España. El análisis histórico debe distinguir entre la tendencia real en la incidencia de EP (que debería reducirse con las medidas preventivas implementadas) y los cambios en la tasa de declaración (que en España tiende a subir cuando se mejoran los sistemas de identificación y comunicación). Estos dos efectos van en sentido contrario y pueden enmascararse mutuamente: si el hotel mejora su protocolo de detección y comunicación de EP, puede observar un aumento inicial en el número de casos declarados que no refleja un deterioro de la prevención sino una mejor identificación de los casos existentes. Los objetivos de reducción de la incidencia de EP deben ser específicos para las patologías más prevalentes: reducir la incidencia de TME en housekeeping en un 20% en 3 años como resultado del programa de ergonomía, o reducir los casos de dermatitis profesional en cocina en un 30% mediante la sustitución de detergentes agresivos por productos de menor potencial alergénico.",
        weight: 0.30,
        compliance: 50,
        evidenceItems: [
          "Serie histórica de EP declaradas (≥3 años) con desglose por tipo de EP, grupo profesional y departamento",
          "Comparativa de la tasa de incidencia de EP del hotel con el benchmark sectorial INSST para hostelería (CNAE 55)",
          "Objetivos de reducción de incidencia de EP aprobados por dirección con hitos anuales, alineados con las medidas preventivas planificadas",
          "Análisis de la relación entre las medidas de prevención implementadas y la tendencia observada en la incidencia de EP"
        ],
        regulation: "GRI 403-10 (2018) · RD 1299/2006 · INSST Estadísticas EP por Sector · ISO 45001:2018 Cláusula 9.1 Seguimiento · ESRS S1-14 · OIT Convenio 155 Art. 11 — Estadísticas de AT y EP"
      }
    ]
  },

  {
    code: "404-1", area: "S", topic: "Training", risk: "Medium", weight: 0.11,
    title: "Promedio de horas de formación por año y por empleado",
    question: "¿Registra y reporta el hotel las horas de formación impartidas por empleado/año desglosadas por categoría profesional, género, tipo de formación y propiedad, con análisis de necesidades y plan formativo anual?",
    metric: "Horas formación/empleado/año (benchmark: >25 h); % plantilla formada; inversión en formación (€/empleado)",
    evidence: "Libro de registro formación (RLPT), plan de formación anual aprobado, certificados y diplomas, datos FUNDAE, evaluaciones de eficacia de la formación",
    hotelKPI: "Training Hours per FTE · % Workforce Trained",
    benchmark: "28 h/FTE/year · 95% workforce trained · €450/FTE training investment",
    compliance: 55,
    details: [
      {
        id: "404-1-a",
        label: "Registro y cálculo de horas de formación por colectivo",
        description: "¿Calcula el hotel el promedio de horas de formación por empleado desagregado por categoría profesional (dirección, mandos intermedios, empleados base), género (hombres/mujeres), tipo de contrato (tiempo completo/parcial) y área funcional (operaciones, F&B, ventas, administración)?",
        guidance: "El GRI 404-1 requiere el desglose del promedio de horas de formación para identificar inequidades en el acceso a la formación. Para hoteles, los desglose clave son: (1) POR CATEGORÍA PROFESIONAL: la dirección suele recibir más formación (formación ejecutiva, habilidades de liderazgo), mientras que los empleados de base en housekeeping o cocina pueden recibir menos. Identificar y corregir esta brecha es relevante para la equidad; (2) POR GÉNERO: las mujeres representan una gran proporción del personal de housekeeping (sector muy feminizado) y pueden recibir menos formación de desarrollo profesional. El GRI exige el desglose para visibilizar estas diferencias; (3) POR TIPO DE CONTRATO: los trabajadores temporales o de ETT frecuentemente reciben menos formación, lo que puede aumentar los riesgos de seguridad y reducir la calidad del servicio. Incluirlos en el cálculo (o reportar separado) refleja una gestión de personas más inclusiva. El cálculo del promedio debe hacerse dividiendo las horas totales impartidas por el número de empleados en plantilla a final del período.",
        weight: 0.30,
        compliance: 60,
        evidenceItems: ["Registro de formación por empleado con horas y tipo (RLPT o equivalente)", "Datos FUNDAE con horas bonificadas por trabajador y empresa", "Cálculo de horas medias por categoría, género y área funcional", "Informe de acceso equitativo a formación con análisis de brechas"],
        regulation: "GRI 404-1 (2016) · ESRS S1-13 · RD 395/2007 Formación Profesional para el Empleo · Ley 30/2015"
      },
      {
        id: "404-1-b",
        label: "Calidad y tipo de formación: competencias técnicas, sostenibilidad y habilidades digitales",
        description: "¿Clasifica el hotel la formación impartida por tipo (técnica/operativa, sostenibilidad ESG, competencias digitales, habilidades directivas, seguridad alimentaria, idiomas, inclusión) y tiene un plan de formación alineado con la estrategia del negocio?",
        guidance: "El tipo de formación impartida refleja las prioridades estratégicas del hotel. Para una gestión de formación alineada con los retos del sector hotelero en 2024-2030, el plan de formación debe incluir: (1) FORMACIÓN TÉCNICA OPERATIVA: cocina y sala, housekeeping, mantenimiento, APPCC, atención al cliente; (2) SOSTENIBILIDAD Y ESG: concienciación ambiental (ahorro de agua, energía, gestión de residuos), formación en estándares ESG y certificaciones sostenibles (Green Key, Travelife, ISO 14001), comprensión de los ODS; (3) HABILIDADES DIGITALES: manejo de nuevas tecnologías (PMS, revenue management, CRM, herramientas de gestión de sostenibilidad), formación en ciberseguridad básica para todos los empleados; (4) COMPETENCIAS DIRECTIVAS: liderazgo, gestión de equipos, resolución de conflictos, gestión del cambio; (5) SEGURIDAD ALIMENTARIA: APPCC, alergias e intolerancias (Reglamento 1169/2011), manipulación higiénica de alimentos. La bonificación a través de FUNDAE (Fundación Estatal para la Formación en el Empleo) puede financiar hasta el 100% de la formación para empresas con menos de 5 empleados y el 40-70% para empresas mayores.",
        weight: 0.35,
        compliance: 50,
        evidenceItems: ["Plan de formación anual con tipología de cursos y presupuesto", "Horas de formación en sostenibilidad ESG por empleado", "Módulos de ciberseguridad y habilidades digitales impartidos", "Solicitudes FUNDAE presentadas y bonificaciones obtenidas (€)"],
        regulation: "GRI 404-2 (2016) · ESRS S1-13 · Ley 30/2015 FPE · FUNDAE Bonificaciones · NTC APPCC Hostelería"
      },
      {
        id: "404-1-c",
        label: "Evaluación de eficacia y retorno de la inversión en formación",
        description: "¿Evalúa el hotel la eficacia de la formación impartida mediante pruebas de conocimiento, observación del desempeño o indicadores de resultado (reducción de accidentes, mejora en calidad, reducción de rotación), y calcula el retorno de la inversión en formación?",
        guidance: "La evaluación de la eficacia de la formación eleva la madurez del sistema de gestión de personas. El GRI 404-1 alienta a las organizaciones a informar no solo sobre las horas de formación sino sobre el impacto real en el desempeño. Para hoteles, el modelo de evaluación de Kirkpatrick es útil: (Nivel 1) Reacción: encuesta de satisfacción del participante al final del curso (sencillo pero insuficiente); (Nivel 2) Aprendizaje: prueba de conocimientos antes/después de la formación; (Nivel 3) Comportamiento: observación de si el trabajador aplica lo aprendido en su puesto (puede hacerse mediante evaluaciones del supervisor a los 30-90 días del curso); (Nivel 4) Resultados: impacto en KPIs del negocio (p.ej. la formación en upselling aumentó el RevPAR en X%, la formación en seguridad redujo los accidentes en Y%). El ROI de la formación (Return on Investment) puede calcularse como: (Beneficio económico generado - Coste de la formación) / Coste de la formación × 100. Para la formación en seguridad, el beneficio incluye la reducción del coste de los accidentes (absentismo, prestaciones, sanciones).",
        weight: 0.35,
        compliance: 42,
        evidenceItems: ["Resultados de evaluaciones de eficacia por curso (nivel Kirkpatrick aplicado)", "KPIs de negocio vinculados a programas de formación específicos", "Análisis de ROI de los principales programas formativos", "Plan de mejora del sistema de evaluación de la formación"],
        regulation: "GRI 404-1 (2016) · ESRS S1-13 · Modelo Kirkpatrick · ISO 10015:2019 Gestión de la Formación"
      }
    ]
  },

  {
    code: "404-2", area: "S", topic: "Formación", risk: "Medium", weight: 0.10,
    title: "Programas de mejora de las aptitudes de los empleados y programas de ayuda para la transición",
    question: "¿Ofrece el hotel programas formales de desarrollo profesional y de reskilling para preparar a sus empleados ante los cambios tecnológicos y del mercado —digitalización, sostenibilidad, nuevos perfiles del cliente— y dispone de programas de asistencia para la transición hacia el retiro o para los trabajadores cuyo puesto pueda verse afectado por reestructuraciones, automatización o cambios en el modelo de negocio?",
    metric: "% plantilla con plan de desarrollo individual activo; % empleados que han recibido formación de reskilling/upskilling en el año; nº de programas de transición para colectivos en situación de vulnerabilidad laboral",
    evidence: "Planes de desarrollo individual (PDI) por empleado, programa de mentoría o coaching, planes de formación en competencias digitales y de sostenibilidad, programas de prejubilación o transición a jubilación, acuerdos de ERE con planes de recolocación",
    hotelKPI: "Individual Development Plan Coverage (%) · Reskilling Investment (€/employee) · Internal Promotion Rate (%)",
    benchmark: ">70% empleados con PDI activo · Inversión en reskilling y upskilling > €300/empleado/año · Tasa de promoción interna > 30% de vacantes cubiertas con candidatos internos",
    compliance: 48,
    details: [
      {
        id: "404-2-a",
        label: "Planes de desarrollo individual y gestión del talento: identificación, desarrollo y retención",
        description: "¿Cuenta el hotel con un sistema de gestión del talento que incluya planes de desarrollo individual (PDI) para todos los empleados —o al menos para los perfiles con potencial de desarrollo identificado—, con conversaciones de carrera periódicas entre el empleado y su responsable, identificación de necesidades de formación vinculadas al PDI, y seguimiento formal del progreso hacia los objetivos de desarrollo?",
        guidance: "Los Planes de Desarrollo Individual (PDI) son el instrumento más poderoso de la gestión del talento y el que mayor impacto tiene en la retención de los empleados con mayor potencial. En el sector hotelero, donde la rotación de personal es estructuralmente alta (tasas del 30-60% anual en algunos mercados y categorías), el desarrollo profesional es una de las palancas de retención de mayor efecto. El GRI 404-2 exige que la organización informe sobre los programas de mejora de aptitudes, y el PDI es el mecanismo por excelencia para implementar estos programas de forma estructurada e individualizada. Para un hotel, la implementación de PDIs eficaces requiere: identificar los perfiles con potencial de desarrollo (no solo los directivos, sino también los empleados de base con actitud y aptitudes para crecer), utilizar metodologías de evaluación del potencial (Nine Box Grid, evaluación 360°, entrevistas de carrera), establecer conversaciones de carrera entre el empleado y su responsable con una periodicidad semestral o anual, documentar los objetivos de desarrollo acordados (qué competencias desarrollar, mediante qué actividades formativas o de experiencia, en qué plazo), y hacer un seguimiento formal del progreso. Los programas de mentoría —en los que empleados senior del hotel o del grupo comparten su experiencia y conocimiento con empleados de menor experiencia— son un complemento de bajo coste y alto impacto para el desarrollo del talento interno.",
        weight: 0.35,
        compliance: 45,
        evidenceItems: [
          "Descripción del sistema de gestión del talento con metodología de identificación de potencial y proceso de PDI (fases, periodicidad, responsables)",
          "% de empleados con PDI activo y actualizado en los últimos 12 meses, con desglose por nivel jerárquico y área funcional",
          "Tasa de promoción interna (% de vacantes cubiertas con candidatos internos) como indicador de efectividad del programa de desarrollo",
          "Evidencia del programa de mentoría o coaching: número de pares mentor-mentee activos, duración media del programa, evaluación de satisfacción de participantes"
        ],
        regulation: "GRI 404-2 (2016) · ESRS S1-13 paras. 71-74 · ISO 10015:2019 Gestión de la Formación · ODS 4 Educación de Calidad · ODS 8 Trabajo Decente · Estrategia de Habilidades de la OCDE"
      },
      {
        id: "404-2-b",
        label: "Programas de reskilling y upskilling para la transformación digital y la transición sostenible",
        description: "¿Ha diseñado el hotel programas específicos de reskilling (adquisición de competencias nuevas para roles diferentes) y upskilling (profundización en competencias actuales) para preparar a su plantilla ante la transformación digital del sector hotelero —revenue management con IA, Property Management Systems avanzados, experiencia de cliente digital, ciberseguridad— y ante los requerimientos de la transición sostenible —competencias en gestión ESG, eficiencia energética, economía circular?",
        guidance: "La transformación digital y la transición hacia la sostenibilidad están cambiando profundamente el perfil de competencias requerido en el sector hotelero. El GRI 404-2 valora que la organización anticipe estos cambios y prepare activamente a su plantilla, en lugar de recurrir sistemáticamente a contrataciones externas de nuevos perfiles. En el ámbito digital, las competencias emergentes más demandadas en hoteles son: el uso avanzado de sistemas de Property Management (PMS) de nueva generación con funciones de IA para la optimización de precios y de la asignación de habitaciones; el manejo de herramientas de Revenue Management que incorporan machine learning para la predicción de la demanda; la gestión de la reputación online y de las redes sociales como parte del trabajo de recepción y de atención al cliente; y la ciberseguridad básica para todos los empleados (reconocimiento de phishing, gestión segura de contraseñas, manejo de datos de clientes conforme al RGPD). En el ámbito de la sostenibilidad, las competencias emergentes son: la comprensión de los indicadores GRI y ESG que el empleado contribuye a generar con su actividad diaria (ahorro de agua, gestión de residuos, eficiencia energética), la capacidad de comunicar la propuesta de valor de sostenibilidad del hotel a los huéspedes, y el conocimiento de las certificaciones verdes (Green Key, Travelife) y de los estándares que la propiedad debe cumplir. Los programas de upskilling en estas áreas pueden financiarse con los créditos FUNDAE y complementarse con recursos gratuitos de plataformas como Coursera, LinkedIn Learning o los programas de formación de las asociaciones hoteleras (CEHAT, HOTREC).",
        weight: 0.35,
        compliance: 42,
        evidenceItems: [
          "Plan de reskilling y upskilling digital y de sostenibilidad con descripción de competencias objetivo, cursos/programas seleccionados, colectivos destinatarios y horizonte temporal",
          "Horas de formación en competencias digitales y de sostenibilidad por empleado en el último año, con evolución respecto al año anterior",
          "Evidencia de utilización de FUNDAE para financiar la formación en competencias digitales y de sostenibilidad (solicitudes presentadas, bonificaciones obtenidas en €)",
          "Evaluación del nivel de competencia digital de la plantilla antes y después de los programas de upskilling (self-assessment o test de competencia digital)"
        ],
        regulation: "GRI 404-2 (2016) · ESRS S1-13 · Marco de Competencias Digitales DigComp 2.2 (Comisión Europea) · Ley 30/2015 Formación Profesional para el Empleo · FUNDAE Bonificaciones · ODS 4 y 8 · World Economic Forum — Future of Jobs Report"
      },
      {
        id: "404-2-c",
        label: "Programas de asistencia para la transición laboral: prejubilación, recolocación y desvinculación responsable",
        description: "¿Ofrece el hotel programas de asistencia a los trabajadores que se van a jubilar o que se ven afectados por reestructuraciones, automatización o cambios en el modelo de negocio —como programas de prejubilación gradual, outplacement y recolocación externa, formación para la reconversión profesional, o apoyo psicológico ante la pérdida del empleo— gestionando las transiciones de forma responsable y transparente?",
        guidance: "El GRI 404-2 incluye de forma explícita los programas de asistencia para la transición como parte de los programas de formación y desarrollo: la organización tiene la responsabilidad de apoyar a sus empleados no solo durante su vida activa en la empresa sino también en los momentos de transición. Para un hotel, las situaciones de transición laboral más frecuentes son la jubilación de trabajadores de cierta edad (especialmente relevante en hoteles con plantillas de alta antigüedad), los procesos de reestructuración derivados de fusiones o de la digitalización de procesos (por ejemplo, la automatización del check-in puede reducir la necesidad de personal de recepción en ciertos turnos), y las desvinculaciones involuntarias en períodos de baja ocupación. Los programas de asistencia para la transición responsable incluyen: el outplacement, un servicio de recolocación profesional —proporcionado por empresas especializadas— que ayuda al trabajador desvinculado a reescribir su CV, preparar entrevistas, explorar oportunidades del mercado y gestionar el impacto emocional de la pérdida del trabajo; los programas de prejubilación gradual, que permiten a los trabajadores mayores reducir progresivamente su jornada en los años previos a la jubilación, combinando el trabajo a tiempo parcial con la transición hacia una vida sin trabajo; y la formación para la reconversión profesional, que ayuda a los trabajadores cuyo puesto desaparece a adquirir las competencias para acceder a un nuevo empleo en el mismo sector u en otro. Estos programas no son solo una obligación ética: también tienen un impacto positivo en la reputación del empleador y en el clima laboral del resto de la plantilla, que observa cómo la empresa gestiona las desvinculaciones.",
        weight: 0.30,
        compliance: 40,
        evidenceItems: [
          "Descripción de los programas de prejubilación o jubilación parcial disponibles para trabajadores de cierta edad, con condiciones y número de participantes en el último año",
          "Descripción del servicio de outplacement o recolocación ofrecido a los trabajadores desvinculados de forma involuntaria, con proveedor, duración y tasa de recolocación",
          "Acuerdos de ERE o ERTE que incluyan medidas activas de formación y recolocación para los trabajadores afectados, con evidencia de su implementación",
          "Evaluación de la satisfacción de los trabajadores que han participado en programas de transición (encuesta post-programa)"
        ],
        regulation: "GRI 404-2 (2016) · ESRS S1-13 · ET Art. 51 (ERE) y Art. 47 (ERTE) — Medidas de Acompañamiento · RD 1484/2012 Outplacement Empresas en Crisis · OIT R166 Recomendación sobre Terminación de la Relación de Trabajo · ODS 8 Trabajo Decente"
      }
    ]
  },

  {
    code: "404-3", area: "S", topic: "Formación", risk: "Medium", weight: 0.09,
    title: "Porcentaje de empleados que reciben evaluaciones periódicas del desempeño y desarrollo profesional",
    question: "¿Realiza el hotel evaluaciones formales y periódicas del desempeño y del desarrollo profesional a todos sus empleados —o al menos a un porcentaje significativo de ellos— con criterios objetivos y transparentes, retroalimentación bidireccional, vinculación con el desarrollo profesional y la formación, y con datos desagregados por género y categoría profesional para detectar posibles sesgos en el proceso?",
    metric: "% empleados con evaluación de desempeño formal en el año (objetivo: >80%); % empleados que reciben retroalimentación regular sobre su desempeño (≥2 veces/año); diferencia en % de evaluación entre hombres y mujeres (objetivo: <5pp)",
    evidence: "Registro de evaluaciones de desempeño por empleado, metodología del sistema de evaluación, resultados agregados por categoría y género, conexión documentada entre evaluación de desempeño y plan de formación y desarrollo",
    hotelKPI: "Performance Review Coverage Rate (%) · Gender Gap in Performance Review Access (pp) · Feedback Frequency Index",
    benchmark: ">85% empleados con evaluación anual formal · Diferencia H/M < 3pp en acceso a evaluación · Evaluación vinculada a PDI en ≥70% de los casos",
    compliance: 50,
    details: [
      {
        id: "404-3-a",
        label: "Sistema de evaluación del desempeño: metodología, criterios y cobertura",
        description: "¿Dispone el hotel de un sistema formal y documentado de evaluación del desempeño —con criterios objetivos definidos para cada puesto, escala de valoración clara, proceso de calibración para evitar sesgos del evaluador y metodología de retroalimentación estructurada— que cubra a todos los empleados con al menos 6 meses de antigüedad, con periodicidad mínima anual?",
        guidance: "Un sistema de evaluación del desempeño bien diseñado es uno de los instrumentos de gestión de personas con mayor retorno sobre la inversión: cuando funciona bien, mejora el rendimiento individual, identifica necesidades de formación, fundamenta las decisiones de promoción y aumento salarial de forma objetiva y transparente, y refuerza el vínculo entre el empleado y sus objetivos de la organización. El GRI 404-3 establece la expectativa de que la organización reporte qué porcentaje de empleados recibe este tipo de evaluación formal. Para un hotel, los elementos de un sistema de evaluación robusto son: criterios de evaluación específicos por puesto y nivel jerárquico (un recepcionista es evaluado por competencias como atención al cliente, resolución de problemas y conocimiento del PMS, mientras que un director de operaciones es evaluado por competencias de liderazgo, gestión de presupuesto y pensamiento estratégico); una escala de valoración clara y calibrada (para que un mismo nivel de desempeño sea puntuado de forma consistente por diferentes evaluadores); un proceso de retroalimentación bidireccional (no solo el jefe evalúa al empleado, sino que el empleado también puede dar feedback sobre su propia experiencia de trabajo, sus necesidades de apoyo y su percepción del liderazgo de su responsable); y un proceso de calibración entre directivos para asegurar la equidad y la consistencia de las evaluaciones entre departamentos. El riesgo más frecuente en los sistemas de evaluación del desempeño es el sesgo del evaluador: los evaluadores tienden a dar mejores puntuaciones a las personas que se parecen a ellos, que son más visibles o con las que tienen mejor relación personal. Este sesgo puede tener una dimensión de género significativa, especialmente en sectores con alta diferenciación de roles por género como el hotelero.",
        weight: 0.35,
        compliance: 52,
        evidenceItems: [
          "Descripción del sistema de evaluación del desempeño con metodología, criterios, escala, periodicidad y proceso de calibración",
          "% de empleados con evaluación de desempeño formal en el último año, con desglose por categoría profesional y género",
          "Evidencia del proceso de calibración de evaluaciones entre directivos (acta de sesión de calibración)",
          "Resultados agregados de las evaluaciones de desempeño del año (distribución de puntuaciones por categoría y área funcional)"
        ],
        regulation: "GRI 404-3 (2016) · ESRS S1-13 para. 74 · ISO 10015:2019 Gestión de la Formación · ET Art. 22-23 Clasificación Profesional y Promoción · Directiva 2019/1152/UE Condiciones de Trabajo Transparentes"
      },
      {
        id: "404-3-b",
        label: "Equidad y ausencia de sesgo en el acceso a la evaluación del desempeño: análisis por género, edad y colectivo",
        description: "¿Analiza el hotel si existen diferencias estadísticamente significativas en el acceso a la evaluación del desempeño y en las puntuaciones obtenidas entre grupos de trabajadores definidos por género, edad, tipo de contrato o procedencia, que puedan indicar sesgos sistemáticos en el proceso de evaluación, y ha tomado medidas para corregirlos?",
        guidance: "El análisis de equidad en el sistema de evaluación del desempeño es el nivel más avanzado del GRI 404-3 y el que conecta de forma más directa con el GRI 405 (Diversidad e Igualdad de Oportunidades) y el GRI 406 (No Discriminación). El principio es sencillo: si los sistemas de evaluación del desempeño están sesgados —aunque sea de forma no intencional— pueden generar y perpetuar desigualdades de acceso a la formación, la promoción y las mejoras salariales. Para un hotel, los análisis de equidad más relevantes son los siguientes. La brecha de género en las puntuaciones de desempeño: ¿reciben las mujeres puntuaciones sistemáticamente más bajas que los hombres en competencias como liderazgo o comunicación, aunque su desempeño objetivo sea comparable? ¿Tienen las mujeres menor acceso a la evaluación del desempeño que los hombres (por ser evaluadas con menos frecuencia o en menor proporción)? La brecha por tipo de contrato: ¿reciben los trabajadores temporales y a tiempo parcial evaluaciones de desempeño en la misma proporción que los trabajadores indefinidos a tiempo completo, o son sistemáticamente excluidos del proceso formal de evaluación? La brecha por edad: ¿tienen los trabajadores de mayor edad peores puntuaciones en competencias digitales que sus colegas más jóvenes, y si es así, ¿se usa esto como base para decisiones de promoción sin haber ofrecido formación digital suficiente? El análisis de estas brechas debe hacerse con datos estadísticos —no con impresiones subjetivas— y cualquier diferencia significativa debe generar una investigación de la causa raíz y un plan de mejora.",
        weight: 0.35,
        compliance: 45,
        evidenceItems: [
          "Análisis de la brecha de género en el acceso a la evaluación del desempeño (% mujeres evaluadas vs. % hombres evaluados) con resultado y explicación de posibles diferencias",
          "Análisis de la distribución de puntuaciones de desempeño por género y por categoría profesional para detectar posibles sesgos sistemáticos",
          "Análisis de acceso a evaluación del desempeño para trabajadores a tiempo parcial y temporales vs. trabajadores indefinidos a tiempo completo",
          "Plan de acción para eliminar los sesgos identificados en el sistema de evaluación (si aplica), con responsable y plazo"
        ],
        regulation: "GRI 404-3 (2016) · GRI 406 No Discriminación · Ley Org. 3/2007 Igualdad Efectiva · RD 901/2020 Planes de Igualdad · ESRS S1-12 (Igualdad de Remuneración) · Directiva UE 2023/970 Transparencia Retributiva"
      },
      {
        id: "404-3-c",
        label: "Vinculación de la evaluación del desempeño con el desarrollo profesional y la formación",
        description: "¿Está el sistema de evaluación del desempeño del hotel efectivamente vinculado con el plan de formación y desarrollo de cada empleado —de modo que las necesidades de mejora identificadas en la evaluación generen automáticamente acciones formativas específicas en el PDI— y se usa la evaluación como base objetiva para las decisiones de promoción interna y de ajuste salarial?",
        guidance: "Una evaluación del desempeño que no genera ninguna acción de desarrollo es un ejercicio burocrático sin valor real. La potencia del sistema de evaluación del desempeño reside precisamente en su capacidad de ser el punto de partida para el desarrollo del empleado: identifica las brechas de competencias actuales respecto al perfil del puesto o del puesto objetivo de promoción, y esas brechas se convierten en necesidades formativas que se incluyen en el PDI del trabajador. El GRI 404-3 valora que la organización establezca esta conexión de forma sistemática y documentada. Para un hotel, la conexión entre evaluación y formación puede funcionar de la siguiente manera: al finalizar cada evaluación del desempeño, el evaluador y el empleado identifican conjuntamente las dos o tres áreas de mejora más prioritarias; estas áreas se traducen en necesidades formativas específicas (no en cursos genéricos, sino en programas concretos vinculados a las competencias a desarrollar); estas necesidades se incluyen en el PDI del trabajador y en el plan de formación del departamento para el siguiente período; y al cabo de un año, la siguiente evaluación del desempeño incluye una revisión del progreso en estas áreas, cerrando el ciclo de aprendizaje. La vinculación entre evaluación y promoción interna también es fundamental: el hotel debe poder demostrar que sus decisiones de promoción están basadas en datos objetivos de desempeño y potencial, y no en vínculos personales o en criterios que puedan generar discriminación.",
        weight: 0.30,
        compliance: 48,
        evidenceItems: [
          "Evidencia de la conexión entre los resultados de la evaluación del desempeño y las necesidades formativas incluidas en el PDI del empleado (extracto anonimizado de un PDI vinculado a una evaluación)",
          "% de evaluaciones de desempeño que generan al menos una acción de desarrollo o formación específica en el PDI del empleado",
          "Criterios documentados de promoción interna que referencian los resultados de las evaluaciones del desempeño como requisito o factor de valoración",
          "Análisis de correlación entre puntuaciones de desempeño y tasas de promoción interna por colectivo (género, edad, área funcional)"
        ],
        regulation: "GRI 404-3 (2016) · ESRS S1-13 para. 74 · ET Art. 22-23 Clasificación y Promoción Profesional · Ley Org. 3/2007 Art. 45 Planes de Igualdad · OIT R195 Desarrollo de los Recursos Humanos"
      }
    ]
  },

  {
    code: "405-1", area: "S", topic: "Diversidad", risk: "High", weight: 0.12,
    title: "Diversidad de los órganos de gobierno y de los empleados",
    question: "¿Reporta el hotel la composición de su órgano de gobierno (Consejo de Administración o equivalente) y de su plantilla desglosada por género, grupo de edad y otras categorías de diversidad relevantes (discapacidad, origen geográfico, nivel educativo), con datos por categoría profesional y área funcional, análisis de las brechas identificadas y objetivos de mejora de la diversidad?",
    metric: "% mujeres en el Consejo de Administración; % mujeres en puestos de dirección y mandos intermedios; % empleados menores de 30 años, 30-50 años y mayores de 50; % empleados con discapacidad (objetivo ≥2%); ratio de representación femenina en dirección vs. plantilla total",
    evidence: "Datos de plantilla por género, edad y categoría (extraídos del sistema de RRHH), memoria del Plan de Igualdad con diagnóstico de representación, informe de diversidad e inclusión, datos del Consejo de Administración del registro mercantil",
    hotelKPI: "Gender Diversity Index (% women in management) · Age Diversity Index · Disability Employment Rate (%) · Board Gender Parity (%)",
    benchmark: "≥40% mujeres en el Consejo · ≥35% mujeres en puestos de dirección · ≥2% empleados con discapacidad (Ley LISMI/LGD) · Representación equilibrada en todas las categorías (diferencia H/M < 15pp)",
    compliance: 62,
    details: [
      {
        id: "405-1-a",
        label: "Diversidad del órgano de gobierno: género, edad, independencia y competencias",
        description: "¿Reporta el hotel la composición de su Consejo de Administración (u órgano de gobierno equivalente) con desglose por género, grupo de edad, tiempo de permanencia en el cargo e independencia, y ha definido objetivos de diversidad para el órgano de gobierno alineados con las recomendaciones del Código de Buen Gobierno de la CNMV y con los requisitos de la Directiva europea de igualdad en Consejos (Directiva 2022/2381/UE)?",
        guidance: "La diversidad del órgano de gobierno es el nivel más alto de la cadena de diversidad en una organización: si el Consejo de Administración carece de diversidad de género, de edad y de perspectivas, las decisiones estratégicas tendrán inevitablemente un sesgo hacia una visión homogénea del mundo. El GRI 405-1 exige reportar la composición del órgano de gobierno con una serie de desglosES que permiten evaluar su diversidad real. La dimensión más visible es el género: la Directiva europea 2022/2381/UE sobre el equilibrio de género en los órganos de dirección de las sociedades cotizadas obliga a que para 2026 el sexo menos representado ocupe al menos el 40% de los puestos de consejeros no ejecutivos (o el 33% del total de consejeros). En España, el Código de Buen Gobierno de la CNMV (recomendación 15) recomienda que la representación del sexo menos frecuente en el Consejo sea de al menos el 40% antes de 2022 para las sociedades cotizadas. Para los grupos hoteleros, aunque no sean cotizados, la adopción de estos objetivos de diversidad en el Consejo es una buena práctica que mejora la calidad de la toma de decisiones y la credibilidad del compromiso de la empresa con la igualdad de género. La edad es la segunda dimensión de diversidad del Consejo más relevante: la incorporación de consejeros más jóvenes (menores de 45 años) aporta perspectivas sobre las tendencias del mercado, la digitalización y las expectativas de las generaciones más jóvenes de consumidores y trabajadores que los consejeros de mayor edad pueden no representar tan bien. El tiempo de permanencia es un indicador de la independencia real del Consejo: los consejeros con más de 12 años en el cargo pueden haber perdido independencia de criterio respecto a la dirección.",
        weight: 0.35,
        compliance: 60,
        evidenceItems: [
          "Composición del Consejo de Administración (u órgano de gobierno equivalente) desglosada por género, edad y antigüedad en el cargo",
          "% de consejeros independientes sobre el total, con criterios de independencia aplicados",
          "Objetivo de representación femenina en el Consejo para el horizonte 2025-2026, con plan de acción para alcanzarlo (política de incorporación de consejeras en las próximas vacantes)",
          "Evaluación anual del Consejo con análisis de la diversidad de competencias, experiencias y perspectivas de sus miembros"
        ],
        regulation: "GRI 405-1 (2016) · Directiva UE 2022/2381/UE Equilibrio de Género en Consejos · Código de Buen Gobierno CNMV Recomendación 15 · Ley Org. 3/2007 Art. 75 Paridad en Órganos de Decisión · ESRS G1-2 Composición de los Órganos de Gobierno · ODS 5 Igualdad de Género"
      },
      {
        id: "405-1-b",
        label: "Diversidad de la plantilla por género y categoría profesional: diagnóstico de la brecha de representación",
        description: "¿Reporta el hotel la distribución de su plantilla por género en cada categoría profesional (dirección, mandos intermedios, técnicos y especialistas, empleados base) y área funcional, analiza la brecha de representación de la mujer en los puestos directivos respecto a su presencia en la plantilla total (glass ceiling index), e identifica las barreras estructurales que explican esa brecha?",
        guidance: "La distribución de la plantilla por género y categoría profesional es uno de los indicadores más reveladores de la madurez del compromiso de la organización con la igualdad de género. En el sector hotelero, existe una paradoja estructural que el GRI 405-1 ayuda a visibilizar: las mujeres representan mayoritariamente la plantilla total del sector (aproximadamente el 55-65% en España según los datos de la Encuesta de Población Activa), pero están muy subrepresentadas en los puestos directivos (donde suelen representar el 25-35%, aunque varía mucho según la cadena y el tipo de establecimiento). Esta paradoja se conoce como el 'techo de cristal' (glass ceiling): las mujeres acceden al mercado de trabajo en el sector en gran número, pero encuentran barreras invisibles que dificultan su ascenso a los puestos de mayor responsabilidad y remuneración. El Glass Ceiling Index (GCI) es un indicador que cuantifica esta paradoja: se calcula como el cociente entre el % de mujeres en puestos directivos y el % de mujeres en la plantilla total. Un GCI de 1,0 indica perfecta paridad (la representación de la mujer en dirección es igual a su representación en la plantilla); un GCI por debajo de 0,8 indica una subrepresentación significativa de la mujer en los puestos directivos; un GCI por debajo de 0,6 indica un techo de cristal severo. Para el sector hotelero, el GCI medio se sitúa entre 0,4 y 0,6 en la mayoría de los mercados europeos, lo que indica que hay un margen de mejora considerable. Las barreras estructurales que explican el techo de cristal en hostelería incluyen la incompatibilidad de los horarios rotativos y de los turnos de noche con las responsabilidades de cuidado que aún recaen desproporcionadamente sobre las mujeres, la cultura organizativa que valora la disponibilidad total (siempre disponible) como criterio implícito de selección para puestos directivos, y la menor participación de las mujeres en las redes informales de influencia en las organizaciones.",
        weight: 0.35,
        compliance: 65,
        evidenceItems: [
          "Tabla de distribución de la plantilla por género y categoría profesional (dirección, mandos intermedios, técnicos, empleados base) con datos del cierre del ejercicio",
          "Cálculo del Glass Ceiling Index (% mujeres en dirección / % mujeres en plantilla total) con evolución histórica de 3 años",
          "Diagnóstico de las barreras estructurales identificadas que explican la brecha de representación femenina en los puestos de mayor responsabilidad",
          "Objetivos de representación femenina en puestos de dirección y mandos intermedios para el horizonte del Plan de Igualdad vigente, con hitos anuales"
        ],
        regulation: "GRI 405-1 (2016) · Ley Org. 3/2007 Igualdad Efectiva Hombres y Mujeres · RD 901/2020 Plan de Igualdad · ESRS S1-9 Igualdad de Trato y Oportunidades · ODS 5 Igualdad de Género · CSRD Directiva 2022/2464/UE — Indicadores de Género Obligatorios"
      },
      {
        id: "405-1-c",
        label: "Diversidad por edad, discapacidad y otras categorías: empleabilidad inclusiva",
        description: "¿Reporta el hotel la distribución de su plantilla por grupos de edad (<30 años, 30-50 años, >50 años), por presencia de discapacidad reconocida, y por otras categorías de diversidad relevantes en su contexto (origen geográfico, nivel educativo, orientación sexual si la empresa la incluye en su política de diversidad), y ha definido objetivos específicos para mejorar la representación de los colectivos menos representados?",
        guidance: "La diversidad de la plantilla va más allá del género: el GRI 405-1 exige que se reporten también los datos de edad, que son un indicador de la empleabilidad de los trabajadores de mayor edad y de las oportunidades de los jóvenes en el sector. Para un hotel, la distribución por edad tiene implicaciones estratégicas importantes: una plantilla muy envejecida (alto porcentaje de mayores de 50 años) indica un riesgo de pérdida de conocimiento tácito en los próximos años por jubilaciones masivas, y también puede señalar dificultades de atracción de talento joven; una plantilla muy joven (alto porcentaje de menores de 30 años) indica alta rotación y poca experiencia acumulada, lo que puede afectar a la calidad de servicio. Un equilibrio entre generaciones es generalmente el escenario más saludable. La discapacidad es otra dimensión crítica de la diversidad: la Ley General de Discapacidad (Real Decreto Legislativo 1/2013 en España) obliga a que las empresas con más de 50 trabajadores destinen al menos el 2% de su plantilla a personas con discapacidad, o adopten medidas alternativas (contratación con centros especiales de empleo, donaciones a fundaciones del sector). El sector hotelero tiene una oportunidad real de integración de personas con discapacidad en puestos como lavandería, almacén, administración básica o apoyo en cocina, con el apoyo de fundaciones especializadas como la Fundación ONCE, Inserta Empleo o Down España. La medida del % de empleados con discapacidad y la existencia de un plan de empleo inclusivo son indicadores clave del GRI 405-1 en su dimensión de discapacidad.",
        weight: 0.30,
        compliance: 58,
        evidenceItems: [
          "Distribución de la plantilla por grupos de edad (<30, 30-50, >50) en el conjunto de la organización y por categoría profesional",
          "% de empleados con discapacidad reconocida (grado ≥33%) con evolución histórica, en relación con el umbral legal del 2% de la LGD",
          "Convenios o contratos con Centros Especiales de Empleo (CEE) como medida alternativa a la contratación directa si no se alcanza el 2% (valor de las compras a CEE en el año)",
          "Plan de Acción de Diversidad e Inclusión con objetivos de representación por colectivo (edad, discapacidad, origen), responsables y hitos de seguimiento"
        ],
        regulation: "GRI 405-1 (2016) · Real Decreto Legislativo 1/2013 Ley General de Discapacidad (LGD) Art. 42 · ESRS S1-9 · Ley Org. 3/2007 · ODS 10 Reducción de Desigualdades · OIT Convenio 111 No Discriminación · ONCE Inserta Empleo Programa Empresa y Discapacidad"
      }
    ]
  },

  {
    code: "405-2", area: "S", topic: "Diversidad", risk: "High", weight: 0.11,
    title: "Ratio del salario base y de la remuneración de mujeres frente a hombres",
    question: "¿Calcula y reporta el hotel la brecha salarial de género —tanto la brecha no ajustada (diferencia media en el salario total entre hombres y mujeres en el conjunto de la plantilla) como la brecha ajustada (diferencia de remuneración entre hombres y mujeres que realizan trabajos de igual valor)— con análisis de sus causas, objetivos de eliminación y evidencia de que el sistema retributivo está libre de discriminación directa e indirecta?",
    metric: "Brecha salarial de género no ajustada (% diferencia salario medio hombre vs. mujer); brecha salarial de género ajustada por categoría profesional (% diferencia en mismo puesto/grupo); ratio salario base mujeres/hombres por categoría (objetivo: ratio = 1,0)",
    evidence: "Registro retributivo con datos de salario por género y categoría (obligatorio en España desde RD 902/2020), auditoría retributiva del Plan de Igualdad, informe de igualdad retributiva, Registro Salarial anual, análisis de valoración de puestos de trabajo",
    hotelKPI: "Gender Pay Gap Unadjusted (%) · Gender Pay Gap Adjusted by Category (%) · Pay Ratio Women/Men per Job Level",
    benchmark: "Brecha salarial ajustada < 5% en todos los grupos · Registro Salarial elaborado y comunicado a la RLT · Auditoría retributiva realizada dentro del Plan de Igualdad · Brecha no ajustada < 15%",
    compliance: 55,
    details: [
      {
        id: "405-2-a",
        label: "Registro salarial y auditoría retributiva: transparencia y cumplimiento del RD 902/2020",
        description: "¿Elabora el hotel el Registro Salarial preceptivo —con los valores medios de los salarios, complementos y percepciones extrasalariales desagregados por sexo y por categorías profesionales, grupos profesionales o puestos de igual valor— y ha realizado la auditoría retributiva obligatoria en el marco de su Plan de Igualdad, con el análisis de valoración de puestos que permite detectar discriminación retributiva indirecta?",
        guidance: "El Real Decreto 902/2020 de igualdad retributiva entre mujeres y hombres establece en España una serie de instrumentos de transparencia retributiva que son de obligado cumplimiento para las empresas de más de 50 trabajadores (que son las obligadas también a tener un Plan de Igualdad). Estos instrumentos son: el Registro Salarial, que es un documento interno en el que la empresa consigna los valores medios de los salarios, los complementos y las percepciones extrasalariales de su plantilla, desagregados por sexo y por categorías profesionales, grupos profesionales o puestos de igual valor. El Registro Salarial debe elaborarse anualmente y debe ponerse a disposición de la Representación Legal de los Trabajadores (RLT) que lo solicite. Si el Registro muestra una diferencia de salarios entre mujeres y hombres superior al 25% en algún grupo profesional, la empresa debe justificar que esta diferencia responde a motivos no relacionados con el sexo de los trabajadores; la auditoría retributiva, que es un análisis más profundo y estructurado de la estructura retributiva de la empresa, obligatoria para las empresas que tienen Plan de Igualdad negociado. La auditoría retributiva debe incluir: la valoración de los puestos de trabajo (para identificar puestos de igual valor que no estén siendo retribuidos de forma igual), el análisis de la incidencia de la maternidad y la conciliación en la carrera profesional y la remuneración de las mujeres, y la propuesta de un plan de acción para eliminar las diferencias retributivas detectadas. El GRI 405-2 va un paso más allá y solicita el ratio de salario base de mujeres frente a hombres por categoría profesional, que permite visualizar la brecha de forma directa y comparable.",
        weight: 0.40,
        compliance: 55,
        evidenceItems: [
          "Registro Salarial elaborado conforme al RD 902/2020 con valores medios de salario, complementos y percepciones extrasalariales desagregados por sexo y categoría profesional",
          "Evidencia de la comunicación del Registro Salarial a la Representación Legal de los Trabajadores (acuse de recibo o acta de entrega)",
          "Informe de auditoría retributiva realizado en el marco del Plan de Igualdad con metodología de valoración de puestos y resultados por grupo de puestos de igual valor",
          "Plan de acción retributiva para eliminar las brechas identificadas en la auditoría, con medidas específicas, responsables y plazo de implementación"
        ],
        regulation: "GRI 405-2 (2016) · RD 902/2020 Igualdad Retributiva · Ley Org. 3/2007 Art. 28 Igualdad de Remuneración · RD 901/2020 Plan de Igualdad · ESRS S1-12 (Igualdad de Remuneración) · Directiva UE 2023/970 Transparencia Retributiva (aplicable desde 2026) · ODS 5 y 8"
      },
      {
        id: "405-2-b",
        label: "Análisis de la brecha salarial de género: brecha ajustada vs. no ajustada y causas estructurales",
        description: "¿Calcula el hotel tanto la brecha salarial de género no ajustada (diferencia en el salario medio total entre hombres y mujeres en el conjunto de la organización) como la brecha ajustada (diferencia en el salario entre hombres y mujeres que realizan el mismo trabajo o un trabajo de igual valor en la misma categoría profesional), y ha analizado las causas estructurales que explican la brecha —segregación ocupacional, menor acceso a complementos variables, impacto de la maternidad en la carrera— con objetivos de reducción?",
        guidance: "La distinción entre brecha salarial de género no ajustada y brecha ajustada es fundamental para una comunicación honesta y útil de los datos de igualdad retributiva. La brecha no ajustada compara el salario medio de todas las mujeres de la empresa con el salario medio de todos los hombres, sin controlar por el tipo de puesto, las horas trabajadas o la antigüedad. Esta brecha suele ser más alta y refleja tanto la discriminación retributiva directa (cobrar menos por el mismo trabajo) como la segregación ocupacional (las mujeres están concentradas en los puestos de menor valor salarial del hotel). La brecha ajustada compara el salario de hombres y mujeres que realizan el mismo trabajo o trabajos de igual valor en la misma categoría y con las mismas condiciones, controlando las diferencias en complementos variables, horas extraordinarias y antigüedad. Esta brecha más ajustada es la que mide más directamente si existe discriminación retributiva directa. Para el sector hotelero, los factores que más contribuyen a la brecha no ajustada son la concentración de mujeres en el departamento de housekeeping (con menor salario base que los puestos técnicos de mantenimiento, aunque con similar valor de trabajo según criterios de valoración objetivos), la menor presencia de mujeres en puestos con altos complementos variables (comercial, gestión de eventos), y el impacto del trabajo a tiempo parcial (más frecuente entre mujeres) en el salario total. El análisis de las causas de la brecha es tan importante como el dato en sí: solo identificando las causas reales se pueden diseñar medidas efectivas para reducirla.",
        weight: 0.35,
        compliance: 50,
        evidenceItems: [
          "Cálculo de la brecha salarial de género no ajustada con datos del cierre del ejercicio y evolución histórica de 3 años",
          "Cálculo de la brecha salarial ajustada por categoría profesional (o grupo de puestos de igual valor) con metodología explícita",
          "Análisis de las tres causas principales que explican la brecha no ajustada (segregación ocupacional, acceso diferencial a complementos, impacto de la conciliación)",
          "Objetivos de reducción de la brecha salarial (ajustada y no ajustada) con hitos anuales incluidos en el Plan de Igualdad vigente"
        ],
        regulation: "GRI 405-2 (2016) · Directiva UE 2023/970 Transparencia Retributiva · ESRS S1-12 paras. 66-70 · Ley Org. 3/2007 Art. 28 · RD 902/2020 Art. 9 Auditoría Retributiva · EUROSTAT Gender Pay Gap Statistics · Instituto de la Mujer España — Brecha Salarial de Género"
      },
      {
        id: "405-2-c",
        label: "Plan de acción retributiva y medidas de transparencia para la eliminación de la brecha salarial",
        description: "¿Ha diseñado e implementado el hotel un plan de acción retributiva con medidas concretas para reducir y eliminar la brecha salarial de género identificada —incluyendo la revisión de los sistemas de complementos variables para garantizar su neutralidad de género, el análisis del impacto de las políticas de conciliación en la carrera retributiva de las mujeres, y la comunicación transparente de los criterios salariales a toda la plantilla—?",
        guidance: "El plan de acción retributiva es el paso que convierte el análisis de la brecha salarial en un compromiso de mejora real. El GRI 405-2 y la Directiva europea de transparencia retributiva (2023/970/UE) piden a las organizaciones que sean transparentes sobre su brecha salarial y que actúen para reducirla de forma sistemática. Para un hotel, las medidas más efectivas para reducir la brecha salarial incluyen: la revisión de los sistemas de complementos variables para garantizar que los criterios de acceso y de cuantía son neutros respecto al género (por ejemplo, los complementos por disponibilidad o por horas extraordinarias no deben ser discriminatorios indirectamente hacia las personas con responsabilidades de cuidado); la implementación de bandas salariales transparentes para cada categoría profesional, con los mínimos y máximos publicados internamente, que dificulten la negociación individual de salarios que frecuentemente perjudica a las mujeres (que estudios de economía comportamental muestran que negocian menos agresivamente que los hombres); la revisión de los criterios de los complementos de antigüedad y de los períodos de carencia para que las interrupciones por maternidad o cuidado no penalicen la carrera retributiva de las mujeres; y el análisis sistemático del impacto de género de todas las decisiones salariales (revisiones, promociones, incorporaciones) antes de su aprobación. La Directiva 2023/970/UE, que los Estados miembros deben transponer antes de junio de 2026, establece además el derecho de los trabajadores a solicitar información sobre el nivel salarial medio de los trabajadores que realizan el mismo trabajo, lo que representa un paso importante hacia la transparencia retributiva plena.",
        weight: 0.25,
        compliance: 48,
        evidenceItems: [
          "Plan de acción retributiva incluido en el Plan de Igualdad vigente con medidas específicas para reducir la brecha, responsables y plazo",
          "Evidencia de la revisión de los complementos variables para garantizar su neutralidad de género (informe de análisis o acta de negociación con la RLT)",
          "Descripción de la política de bandas salariales o de transparencia de criterios retributivos comunicada a la plantilla",
          "Análisis del impacto de las políticas de conciliación (excedencias, reducciones de jornada, permisos de cuidado) en la carrera retributiva de las mujeres de la plantilla"
        ],
        regulation: "GRI 405-2 (2016) · Directiva UE 2023/970 Transparencia Retributiva (transposición antes junio 2026) · RD 902/2020 Art. 9 · ESRS S1-12 Igualdad de Remuneración · Ley Org. 3/2007 · ODS 5 y 8 · Instituto de la Mujer — Guía de Buenas Prácticas Retributivas"
      }
    ]
  },

  {
    code: "406-1", area: "S", topic: "No Discriminación", risk: "High", weight: 0.11,
    title: "Casos de discriminación y medidas correctivas adoptadas",
    question: "¿Registra y gestiona el hotel los casos de discriminación —por razón de género, edad, origen étnico o nacional, orientación sexual, discapacidad, religión, creencias u otras características protegidas— con un canal de denuncia confidencial, investigación imparcial, medidas correctivas documentadas y seguimiento del cierre de cada caso, reportando el número y resultado de los incidentes al final del período?",
    metric: "Nº total de incidentes de discriminación denunciados en el año; nº resueltos con medidas correctivas; nº en revisión o con resolución pendiente; tiempo medio de resolución (días); % personal formado en igualdad y no discriminación",
    evidence: "Registro del canal de denuncias (Ley 2/2023 Whistleblowing) con incidentes de discriminación, actas de investigación de expedientes, resoluciones disciplinarias, actas del Comité de Igualdad, protocolos de acoso laboral y sexual, sentencias o acuerdos extrajudiciales",
    hotelKPI: "Discrimination Incident Rate (per 1,000 employees) · % Incidents Resolved in < 90 days · Anti-Discrimination Training Coverage (%)",
    benchmark: "0 incidentes graves no resueltos · Canal de denuncias confidencial 100% operativo y conforme a Ley 2/2023 · Resolución de todos los incidentes en < 90 días · 100% plantilla formada en igualdad y no discriminación",
    compliance: 62,
    details: [
      {
        id: "406-1-a",
        label: "Canal de denuncias por discriminación: confidencialidad, accesibilidad y protección del denunciante",
        description: "¿Dispone el hotel de un canal de denuncias interno —conforme a la Ley 2/2023 reguladora de la protección de las personas que informen sobre infracciones normativas (transposición de la Directiva Whistleblowing 2019/1937/UE)— que permita a trabajadores, clientes y proveedores denunciar de forma confidencial o anónima actos de discriminación, acoso laboral o sexual y conductas contrarias al principio de igualdad de trato, con garantías documentadas de no represalia para quien denuncia de buena fe?",
        guidance: "El derecho a denunciar sin miedo a represalias es el presupuesto indispensable para que los casos de discriminación afloren y puedan ser corregidos. Sin ese canal seguro, la mayoría de los incidentes permanecen ocultos: quienes los sufren temen perder el empleo, ser marginados en el equipo o que su denuncia no sea tomada en serio. La Ley 2/2023 de 20 de febrero obliga a las empresas de más de 50 trabajadores a implantar un canal interno con garantías de confidencialidad, independencia y plazo de respuesta —acuse de recibo en 7 días hábiles y respuesta motivada en 3 meses—. Para los hoteles, el canal debe recibir también denuncias de discriminación hacia clientes: la discriminación en el acceso al servicio por razón de origen étnico, orientación sexual o discapacidad es ilegal y puede generar sanciones graves y daño reputacional severo. Un canal efectivo para un hotel debe ser accesible en los idiomas del personal (en muchos hoteles una parte significativa de la plantilla es de origen extranjero), disponible por múltiples vías (formulario web, teléfono, correo electrónico, presencial con RRHH o Delegado de Prevención), y debe explicar con claridad qué conductas se pueden denunciar, cuál es el proceso de tramitación y qué garantías tiene el denunciante. El responsable de gestionar el canal debe ser independiente de la línea jerárquica del posible infractor: en grupos hoteleros esto se resuelve designando al responsable de Compliance corporativo o a un proveedor externo de canal de denuncias (EQS, NAVEX, Safecall).",
        weight: 0.30,
        compliance: 65,
        evidenceItems: [
          "Documentación del canal de denuncias conforme a la Ley 2/2023: vías de acceso, responsable de gestión, garantías de confidencialidad y no represalia, plazos de respuesta",
          "Política de protección del denunciante aprobada por la dirección y comunicada a toda la plantilla (evidencia de difusión: intranet, tablón, formación de acogida, idiomas relevantes)",
          "Estadística anual del canal: nº de comunicaciones recibidas por tipología, nº de incidentes de discriminación identificados, plazo medio de respuesta acuse de recibo y resolución",
          "Acreditación de la independencia del gestor del canal (organigrama que muestra su línea de reporte, ajena a la de los posibles investigados)"
        ],
        regulation: "GRI 406-1 (2016) · Ley 2/2023 Canal de Denuncias España · Directiva UE 2019/1937 Whistleblowing · ESRS S1-1 para. 27 Canal de Denuncias · Ley Org. 15/2022 Igualdad de Trato y No Discriminación · OIT Convenio 111 No Discriminación · ET Art. 4.2.c Dignidad e Intimidad"
      },
      {
        id: "406-1-b",
        label: "Protocolo de investigación de denuncias por discriminación: imparcialidad, rigor y plazos",
        description: "¿Sigue el hotel un protocolo documentado de investigación de las denuncias por discriminación —con fases definidas (recepción, admisión a trámite, instrucción, resolución, seguimiento), principios de imparcialidad, presunción de inocencia, contradicción y confidencialidad de las partes, plazo máximo de resolución, y medidas cautelares para proteger a la presunta víctima durante la investigación— alineado con los protocolos de acoso laboral y sexual exigidos por la normativa española?",
        guidance: "La calidad del proceso de investigación es tan importante como la existencia del canal de denuncia: una investigación mal conducida puede agravar el daño a la víctima, exponer a la empresa a responsabilidad adicional por infracción del procedimiento, y generar una sensación de impunidad que desincentiva futuras denuncias. En el sector hotelero son especialmente relevantes dos protocolos. El protocolo de prevención y actuación ante el acoso sexual y por razón de sexo, exigido por la Ley Orgánica 3/2007 Art. 48 a todas las empresas, debe incluir una fase de medidas cautelares —separación de la presunta víctima y el presunto agresor mientras dura la investigación, sin que esa separación perjudique a la víctima— y una fase de resolución con propuesta de sanción disciplinaria si los hechos se confirman. El protocolo de acoso laboral se enmarca en la obligación del Art. 14 LPRL de garantizar un entorno libre de riesgos psicosociales. En ambos, los principios procesales básicos son celeridad (plazos máximos definidos, habitualmente 30-60 días hábiles), imparcialidad del investigador —ajeno a la línea jerárquica de las partes—, derecho de ambas partes a ser escuchadas y a presentar pruebas, resolución motivada notificada a las dos partes, y confidencialidad total durante toda la tramitación.",
        weight: 0.40,
        compliance: 60,
        evidenceItems: [
          "Protocolo de prevención y actuación ante acoso sexual y por razón de sexo, aprobado y publicado conforme a la Ley Org. 3/2007 Art. 48 y al OIT Convenio 190",
          "Protocolo de actuación ante el acoso laboral (mobbing) con fases, responsables, plazos máximos y medidas cautelares contempladas",
          "Registro de incidentes de discriminación del último año: tipo, fecha denuncia, fase, fecha resolución, medidas adoptadas y estado de seguimiento",
          "Evidencia de formación al responsable de RRHH y a los mandos intermedios instructores sobre el protocolo de investigación"
        ],
        regulation: "GRI 406-1 (2016) · Ley Org. 3/2007 Art. 48 Acoso Sexual · OIT Convenio 190 Violencia y Acoso (ratificado España 2023) · Ley Org. 10/2022 Garantía Integral Libertad Sexual · LPRL Art. 14 · ESRS S1-9 paras. 50-54 · INSST NTP 854 Protocolo Acoso · Ley 15/2022 Igualdad de Trato"
      },
      {
        id: "406-1-c",
        label: "Medidas correctivas, sanciones y cultura organizativa de no discriminación",
        description: "¿Aplica el hotel medidas correctivas proporcionadas y consistentes ante los casos de discriminación confirmados —incluyendo sanciones disciplinarias al infractor, medidas de reparación para la víctima y medidas organizativas para evitar la recurrencia— y cuenta con un programa activo de formación en igualdad, diversidad e inclusión para toda la plantilla que contribuya a construir una cultura organizativa genuina de no discriminación?",
        guidance: "Las medidas correctivas son la señal más elocuente del compromiso real de la organización con la no discriminación: cuando los incidentes confirmados no generan consecuencias proporcionales para el infractor, el mensaje implícito que se transmite es que la discriminación se tolera. Para los hoteles, las medidas correctivas tienen dos dimensiones fundamentales. La dimensión disciplinaria hacia el infractor: el Estatuto de los Trabajadores Art. 58 y los convenios colectivos de hostelería contemplan un catálogo de faltas y sanciones que incluye el despido disciplinario para los casos más graves —acoso sexual, acoso laboral grave, discriminación reiterada—. La proporcionalidad respecto a la gravedad, la ausencia de antecedentes y la actitud del infractor deben ponderarse en la resolución. La dimensión de reparación para la víctima: traslado de departamento o establecimiento a su solicitud, asistencia psicológica a través del EAP del hotel, compensación económica por daño moral si la vía judicial lo determina, y revisión de las condiciones de trabajo si la discriminación afectó a la gestión laboral (puntuaciones de evaluación, complementos). Para la prevención de recurrencia, el programa de formación en igualdad, diversidad e inclusión es el instrumento más potente a largo plazo: no un módulo genérico de e-learning, sino una formación integrada que incluya la sensibilización de los mandos intermedios —quienes toman la mayoría de las decisiones cotidianas con potencial discriminatorio—, criterios objetivos de selección y promoción, lenguaje inclusivo en comunicaciones internas, y visibilización de modelos positivos de diversidad en los puestos de mayor responsabilidad.",
        weight: 0.30,
        compliance: 58,
        evidenceItems: [
          "Registro de medidas correctivas aplicadas en incidentes de discriminación confirmados: tipo de sanción disciplinaria, medidas de reparación para la víctima y medidas organizativas de prevención de recurrencia",
          "Plan de formación en igualdad, diversidad e inclusión con contenidos, metodología, colectivos destinatarios, horas impartidas y % de plantilla formada en el último año",
          "Indicador de clima de inclusión en la encuesta de compromiso laboral (% empleados que afirman que el hotel trata a todos con equidad independientemente de sus características personales)",
          "Análisis de la tipología de incidentes por característica protegida (género, edad, origen, discapacidad) para identificar patrones sistémicos que requieran intervención organizativa específica"
        ],
        regulation: "GRI 406-1 (2016) · ET Art. 58 Régimen Disciplinario · Convenio Colectivo Hostelería España · Ley Org. 3/2007 Art. 45-49 · Ley Org. 15/2022 Igualdad de Trato y No Discriminación · ESRS S1-9 para. 50 · OIT Convenio 111 · Ley 2/2023 Art. 36 Medidas de Apoyo"
      }
    ]
  },

  {
    code: "407-1", area: "S", topic: "Libertad Sindical", risk: "Medium", weight: 0.09,
    title: "Operaciones y proveedores en los que el derecho a la libertad de asociación y negociación colectiva puede estar en riesgo",
    question: "¿Ha identificado el hotel las operaciones y relaciones con proveedores en las que el derecho a la libertad de asociación y a la negociación colectiva puede estar en riesgo —ya sea por el marco legal del país de operación, por las prácticas de la empresa o por las características de los colectivos de trabajadores— y ha adoptado medidas concretas para respaldar y garantizar el ejercicio efectivo de estos derechos en toda su cadena de valor?",
    metric: "% de operaciones en países con restricciones a la libertad sindical (Índice ITUC); % de proveedores estratégicos en países de riesgo evaluados; nº de medidas activas de apoyo al ejercicio de derechos sindicales implementadas; % de plantilla cubierta por convenio colectivo",
    evidence: "Mapa de operaciones y proveedores por país con evaluación del riesgo sindical (ITUC Global Rights Index), política de relaciones laborales, convenios colectivos de aplicación, acuerdos marco internacionales (para grupos multinacionales), auditorías sociales a proveedores",
    hotelKPI: "Collective Bargaining Coverage Rate (%) · Freedom of Association Risk Coverage (%) · % Strategic Suppliers Assessed for Labor Rights",
    benchmark: "100% plantilla cubierta por convenio colectivo o acuerdo de empresa · 100% operaciones propias con libertad sindical garantizada · ≥80% proveedores estratégicos evaluados en derechos sindicales",
    compliance: 70,
    details: [
      {
        id: "407-1-a",
        label: "Garantía activa del derecho a la libertad sindical y a la negociación colectiva en las operaciones propias",
        description: "¿Garantiza el hotel el ejercicio libre del derecho de sus trabajadores a afiliarse a un sindicato, a crear representaciones sindicales y a participar en la negociación colectiva, con una política explícita de respeto a estos derechos y con medidas para prevenir conductas —de la dirección o de los mandos intermedios— que puedan obstaculizarlos o ejercer presión sobre los trabajadores que los ejercen?",
        guidance: "Los derechos de libertad sindical y de negociación colectiva son derechos humanos laborales fundamentales reconocidos en los Convenios 87 y 98 de la OIT, en el Título III del Estatuto de los Trabajadores y en la Ley Orgánica de Libertad Sindical. Para los hoteles que operan exclusivamente en España, el marco legal proporciona una protección robusta de estos derechos y el riesgo de violación directa es bajo. Sin embargo, el GRI 407-1 espera que la organización adopte una postura activa de respaldo a los derechos sindicales, más allá de la mera ausencia de violaciones. Esta postura activa implica que exista una política escrita de relaciones laborales que exprese el compromiso de la empresa con el respeto a los derechos sindicales y que no tolera conductas de presión o discriminación contra los representantes de los trabajadores. Implica también que los representantes sindicales y los miembros de los comités de empresa tengan garantizados los medios y el tiempo necesarios: crédito horario sindical según el ET Art. 68, local y tablón de anuncios, y acceso a la información económica y laboral que necesitan para ejercer su función representativa. E implica que la negociación colectiva sea entendida como un mecanismo de diálogo social constructivo que permite alinear los intereses de la empresa y los trabajadores a largo plazo, no como un proceso adversarial que hay que evitar o minimizar.",
        weight: 0.35,
        compliance: 75,
        evidenceItems: [
          "Política de relaciones laborales con declaración explícita de respeto a la libertad sindical y a la negociación colectiva, aprobada por la dirección y publicada internamente",
          "Convenio colectivo de aplicación (propio o de sector) con fecha de vigencia, partes firmantes y referencia a las mejoras negociadas que van más allá del mínimo legal",
          "Evidencia de las facilidades materiales otorgadas a los representantes de los trabajadores: crédito horario utilizado, local de reunión disponible, acceso a información económica y laboral",
          "% de la plantilla cubierta por convenio colectivo negociado, con comparativa respecto al período anterior y al benchmark sectorial del CCNCC"
        ],
        regulation: "GRI 407-1 (2016) · OIT Convenio 87 Libertad Sindical · OIT Convenio 98 Negociación Colectiva · ET Título III Arts. 61-92 · LO LOLS Libertad Sindical España · ESRS S1-4 paras. 43-46 · Principios Rectores ONU (PRNU) Principio 12 Derechos Laborales Fundamentales"
      },
      {
        id: "407-1-b",
        label: "Evaluación del riesgo en la cadena de suministro: proveedores en contextos de restricción sindical",
        description: "¿Ha identificado el hotel los proveedores y socios comerciales que operan en países o sectores con restricciones legales o de facto a la libertad de asociación y la negociación colectiva —usando el Índice Global de Derechos del ITUC u otras metodologías reconocidas— e incorporado cláusulas de respeto a los derechos sindicales en sus contratos con proveedores estratégicos, verificando su cumplimiento mediante auditorías sociales o cuestionarios?",
        guidance: "Para los grupos hoteleros con cadenas de suministro globales, el riesgo de violación de los derechos sindicales en proveedores es significativo en determinados países y sectores. El Índice Global de Derechos del ITUC clasifica los países en una escala del 1 al 5+ según la gravedad de las violaciones de los derechos laborales fundamentales, incluyendo la libertad de asociación: en el nivel 5 están los países donde no existe garantía práctica de estos derechos (China, Bangladesh, Vietnam, Qatar), y en el nivel 5+ los países en los que los derechos están completamente suprimidos. Para un hotel europeo, los proveedores con mayor exposición son los fabricantes de textiles (lencería, uniformes) y amenities procedentes del sudeste asiático o de países del Golfo, y también algunos productores agrícolas intensivos donde el trabajo migrante estacional está en situaciones de restricción de facto del derecho de organización. La Directiva de Diligencia Debida en Materia de Sostenibilidad Empresarial (CSDD, 2024/1760/UE) obliga a las grandes empresas a identificar, prevenir y mitigar los impactos adversos sobre los derechos humanos en su cadena de valor, incluyendo los derechos sindicales. Para cumplir con este marco, los hoteles deben mapear sus proveedores por país de origen y nivel de riesgo, incorporar cláusulas de respeto a los derechos laborales fundamentales —referenciando los Convenios OIT 87 y 98— en los contratos estratégicos, y establecer mecanismos de verificación como auditorías SMETA o cuestionarios ECOVADIS.",
        weight: 0.35,
        compliance: 62,
        evidenceItems: [
          "Mapeo de proveedores estratégicos por país de origen con evaluación del riesgo para la libertad sindical usando el Índice ITUC o equivalente",
          "Cláusulas de respeto a los derechos laborales fundamentales (referenciando OIT Convenios 87 y 98) en contratos con los 20 proveedores de mayor valor o riesgo",
          "Resultados de auditorías sociales (SMETA, SA8000, BSCI o ECOVADIS) realizadas a proveedores de alto riesgo en el último año, con hallazgos y planes de acción acordados",
          "Evidencia de seguimiento de los planes de mejora acordados con proveedores en los que se detectaron restricciones a los derechos sindicales"
        ],
        regulation: "GRI 407-1 (2016) · Directiva CSDD 2024/1760/UE Diligencia Debida · PRNU Principio 17 Debida Diligencia · ESRS S2-2 Evaluación Impactos Cadena de Valor · ITUC Global Rights Index · OIT Declaración sobre Principios y Derechos Fundamentales en el Trabajo (1998)"
      },
      {
        id: "407-1-c",
        label: "Formación de mandos intermedios y comunicación a trabajadores sobre derechos de representación colectiva",
        description: "¿Forma el hotel a sus mandos intermedios en el marco legal de las relaciones laborales colectivas —para prevenir conductas que obstaculicen el ejercicio de los derechos sindicales— y comunica a todos los trabajadores, de forma clara y en los idiomas relevantes, cuáles son sus derechos de representación colectiva, cómo ejercerlos y quiénes son sus representantes en el hotel?",
        guidance: "La brecha entre el reconocimiento formal de los derechos sindicales y su ejercicio real suele explicarse no por violaciones explícitas sino por ignorancia, presión informal o cultura organizativa que los desincentiva. Los mandos intermedios de un hotel —supervisores de pisos, jefes de cocina, responsables de turno en recepción— son quienes tienen el contacto diario con los trabajadores y quienes, con sus actitudes cotidianas, transmiten el mensaje real sobre si ejercer los derechos sindicales está bien visto o no. Un supervisor que trata con menos consideración a los empleados que son miembros del comité de empresa, que dificulta el uso del crédito horario sindical o que comenta negativamente sobre los delegados sindicales está vulnerando los derechos sindicales de facto, aunque no lo haga de forma explícita ni sancionable. La formación de los mandos intermedios debe cubrir: qué derechos tienen los representantes de los trabajadores, qué conductas constituyen obstaculización del ejercicio sindical y qué consecuencias tienen, cómo gestionar las solicitudes de crédito horario y de acceso a información, y cómo mantener una relación constructiva con la representación de los trabajadores. Para los trabajadores, la comunicación de sus derechos de representación debe hacerse en el proceso de acogida y en los tablones de anuncios —en los idiomas más frecuentes entre el personal, especialmente relevante en hoteles con plantillas multiculturales—.",
        weight: 0.30,
        compliance: 68,
        evidenceItems: [
          "Evidencia de formación en derechos de representación colectiva y relaciones laborales para mandos intermedios (programa, asistencia, evaluación de conocimiento)",
          "Comunicación a los trabajadores de sus derechos de representación colectiva en el proceso de acogida y tablones de anuncios, disponible en los idiomas relevantes de la plantilla",
          "Mecanismo de comunicación entre la representación de los trabajadores y la plantilla (tablón sindical, circulares, canal digital) con evidencia de su uso regular",
          "Resultado del indicador de percepción de respeto a los derechos sindicales en la encuesta de clima laboral anual"
        ],
        regulation: "GRI 407-1 (2016) · OIT Convenio 135 Representantes de los Trabajadores · LO LOLS Art. 8-10 Garantías Sindicales · ET Art. 64-68 Comité de Empresa · ESRS S1-4 · Carta de Derechos Fundamentales UE Art. 28 Negociación y Acción Colectiva"
      }
    ]
  },

  {
    code: "408-1", area: "S", topic: "Trabajo Infantil", risk: "Medium", weight: 0.09,
    title: "Operaciones y proveedores con riesgo significativo de casos de trabajo infantil",
    question: "¿Ha identificado el hotel las operaciones y proveedores de su cadena de suministro con riesgo significativo de trabajo infantil —incluyendo las peores formas— utilizando metodologías de debida diligencia basadas en el riesgo geográfico y sectorial, y ha adoptado medidas concretas de prevención, mitigación y remediación en sus operaciones directas y en sus relaciones comerciales?",
    metric: "% de operaciones propias evaluadas para el riesgo de trabajo infantil; % de proveedores en categorías de alto riesgo con auditoría social; nº de casos de trabajo infantil identificados y remediados; nº trabajadores jóvenes (16-18 años) con restricciones documentadas aplicadas",
    evidence: "Política de derechos humanos con tolerancia cero al trabajo infantil, evaluaciones de riesgo de la cadena de suministro, auditorías sociales (SA8000, SMETA, BSCI), registro de trabajadores jóvenes con restricciones documentadas, convenios de prácticas con escuelas de hostelería, Declaración sobre Esclavitud Moderna (si aplica Ley CSDD o Modern Slavery Act UK)",
    hotelKPI: "Child Labour Risk Assessment Coverage (%) · % High-Risk Suppliers Audited · Zero Child Labour Incidents (target) · Young Worker Compliance Rate (%)",
    benchmark: "0 casos de trabajo infantil en operaciones propias · 100% trabajadores jóvenes (16-18 años) con restricciones documentadas cumplidas · 100% proveedores de alto riesgo con auditoría social · Política de DDHH publicada con compromiso explícito contra trabajo infantil",
    compliance: 72,
    details: [
      {
        id: "408-1-a",
        label: "Verificación de la edad mínima y protección de los trabajadores jóvenes en las operaciones del hotel",
        description: "¿Verifica el hotel la edad de todos los trabajadores en el proceso de contratación, garantiza que los trabajadores de entre 16 y 18 años no realizan trabajos nocturnos, horas extraordinarias ni trabajos en condiciones de especial penosidad o riesgo, y distingue claramente entre el trabajo que es legal para adolescentes en edad escolar —con las restricciones del ET Art. 6— y el trabajo que constituye trabajo infantil inaceptable?",
        guidance: "En los países con marcos legales robustos como España, el riesgo de trabajo infantil en las operaciones directas de un hotel es bajo pero requiere vigilancia. El Estatuto de los Trabajadores Art. 6 prohíbe la admisión al trabajo de los menores de 16 años —con la única excepción del trabajo en espectáculos públicos con autorización de la autoridad laboral— e impone restricciones específicas para los trabajadores de 16 a 18 años: no pueden realizar trabajos nocturnos (entre las 22:00 y las 06:00), no pueden trabajar más de 8 horas diarias ni realizar horas extraordinarias, y no pueden desarrollar trabajos en condiciones de especial insalubridad, penosidad o peligrosidad. En el sector hotelero, estas restricciones son especialmente relevantes porque el trabajo nocturno (turno de noche en recepción, cierre de bar), los trabajos físicamente exigentes en temporada alta (housekeeping intensivo, carga de equipajes) y la exposición a productos químicos de limpieza son actividades muy frecuentes que pueden afectar a trabajadores jóvenes si no se gestionan correctamente. Para los estudiantes de escuelas de hostelería en prácticas —que en muchos hoteles tienen una presencia significativa—, la empresa debe garantizar que las prácticas tienen finalidad genuinamente formativa, que están respaldadas por un convenio con la institución educativa, que el practicante tiene un tutor designado, y que no se utiliza el trabajo en prácticas para cubrir puestos ordinarios sin retribución ni sin supervisión pedagógica real.",
        weight: 0.35,
        compliance: 78,
        evidenceItems: [
          "Procedimiento de verificación de la edad en el proceso de contratación con documentos requeridos (DNI, NIE, pasaporte) y registro de su cumplimiento en todos los contratados",
          "Registro de trabajadores de 16-18 años con documentación de las restricciones de jornada y tipo de trabajo aplicadas (no trabajo nocturno, no horas extra, no trabajos peligrosos)",
          "Convenios de prácticas con escuelas de hostelería en vigor: descripción del programa formativo, tutor designado, jornada limitada y sistema de supervisión pedagógica",
          "Resultado de la verificación del cumplimiento de las restricciones para trabajadores jóvenes en la última auditoría interna del sistema de gestión laboral"
        ],
        regulation: "GRI 408-1 (2016) · ET Art. 6 Trabajo de los Menores · RD 1435/1985 Trabajo Menores España · OIT Convenio 138 Edad Mínima · OIT Convenio 182 Peores Formas de Trabajo Infantil · ESRS S1-7 para. 38 Trabajadores Jóvenes · Directiva CSDD 2024/1760/UE"
      },
      {
        id: "408-1-b",
        label: "Identificación y evaluación del riesgo de trabajo infantil en la cadena de suministro",
        description: "¿Ha identificado el hotel los segmentos de su cadena de suministro con mayor riesgo de trabajo infantil —considerando el país de origen, el sector productivo y las condiciones laborales típicas— y ha realizado evaluaciones de riesgo documentadas para los proveedores de mayor exposición, con metodologías reconocidas como auditorías SMETA, la certificación SA8000 o los cuestionarios ECOVADIS?",
        guidance: "Para un hotel, la evaluación del riesgo de trabajo infantil en la cadena de suministro exige un análisis geográfico y sectorial que identifique dónde se concentra la exposición real. Los segmentos con mayor riesgo son los textiles y uniformes producidos en el sudeste asiático (Bangladesh, Camboya, Myanmar, Vietnam), donde el sector textil tiene tasas históricamente elevadas de trabajo infantil, especialmente en el trabajo doméstico informal de costura y bordado. Los productos agrícolas de temporada —frutas, verduras, café, cacao— producidos en regiones de África Subsahariana, América Central y partes de Asia, donde el trabajo infantil en la agricultura sigue siendo prevalente. Los amenities hoteleros (jabones, champús, cosmética) pueden contener ingredientes de origen agrícola o minero de cadenas de suministro complejas y poco transparentes. Para evaluar estos riesgos, el hotel puede utilizar herramientas como el Índice de Riesgo de Trabajo Infantil por País y Sector del Departamento de Trabajo de EEUU (ILAB, Lista de Bienes Producidos con Trabajo Infantil o Trabajo Forzoso) o la base de datos MAPLECROFT. Para la verificación en proveedores, las herramientas más utilizadas son las auditorías SMETA (Sedex Members Ethical Trade Audit) de cuatro pilares, la certificación SA8000 de Social Accountability International, y los cuestionarios ECOVADIS de sostenibilidad de proveedores que incluyen la dimensión de derechos laborales.",
        weight: 0.35,
        compliance: 65,
        evidenceItems: [
          "Mapa de riesgo de trabajo infantil en la cadena de suministro por categoría de producto y país de origen, con metodología de evaluación documentada",
          "Lista de proveedores o categorías de compra clasificadas como de alto riesgo para el trabajo infantil, con el criterio de clasificación aplicado",
          "Resultados de auditorías sociales (SMETA, SA8000, BSCI o ECOVADIS) realizadas a proveedores de alto riesgo en el último año, con hallazgos y planes de acción",
          "Cláusulas de prohibición del trabajo infantil en los contratos con proveedores estratégicos, con referencia a los Convenios OIT 138 y 182"
        ],
        regulation: "GRI 408-1 (2016) · OIT Convenio 138 · OIT Convenio 182 · ILAB-USDOL Lista Bienes Trabajo Infantil · SMETA Sedex Audit · SA8000 Social Accountability International · Directiva CSDD 2024/1760/UE · ESRS S2-2 Evaluación Impactos Cadena de Valor"
      },
      {
        id: "408-1-c",
        label: "Política de tolerancia cero, remediación y participación en iniciativas sectoriales de erradicación del trabajo infantil",
        description: "¿Cuenta el hotel con una política de derechos humanos que declare explícitamente la tolerancia cero al trabajo infantil en todas sus operaciones y cadena de suministro, establezca el procedimiento de remediación ante casos identificados conforme al enfoque de la OIT —que combina la retirada del trabajo con apoyo al acceso a la educación y asistencia económica a la familia—, y participa en iniciativas públicas o sectoriales de mayor impacto para la erradicación del trabajo infantil?",
        guidance: "La declaración de tolerancia cero al trabajo infantil es hoy un requisito de entrada en la comunicación de sostenibilidad de cualquier empresa que opere en mercados internacionales. Lo que diferencia a las organizaciones más avanzadas es la concreción de esa declaración en procedimientos operativos, mecanismos de remediación efectivos y participación en iniciativas colectivas de mayor impacto. El código de conducta para proveedores debe incluir el compromiso explícito de respetar los Convenios OIT 138 y 182 y debe ser firmado por todos los proveedores estratégicos como condición de la relación comercial. El protocolo de remediación es crítico: si en una auditoría de un proveedor se identifican casos de trabajo infantil, la respuesta correcta no es simplemente despedir a los niños trabajadores —lo que puede empeorar su situación si esos ingresos son necesarios para la familia—, sino seguir el enfoque sistematizado por la OIT y UNICEF que combina la retirada gradual del trabajo con acceso garantizado a la escolarización, asistencia económica transitoria a la familia y colaboración con organizaciones locales de protección de la infancia. Para el sector hotelero específicamente, la adhesión al Código de Conducta ECPAT/The Code para la protección de los menores contra la explotación sexual en el turismo —al que se han adherido cientos de operadores globales— es una señal de compromiso reconocible y verificable.",
        weight: 0.30,
        compliance: 70,
        evidenceItems: [
          "Política de derechos humanos o código de conducta publicado con declaración de tolerancia cero al trabajo infantil y referencia a los Convenios OIT 138 y 182",
          "Código de conducta para proveedores firmado por los proveedores estratégicos con cláusulas de prohibición del trabajo infantil y derecho de auditoría",
          "Protocolo de remediación ante casos de trabajo infantil identificados en la cadena de suministro, con el enfoque OIT/UNICEF (retirada del trabajo + acceso a educación + apoyo a la familia)",
          "Adhesión al Código de Conducta ECPAT/The Code y evidencia de las 6 medidas de implementación requeridas (política, formación, personal, clientes, comunidades, informes)"
        ],
        regulation: "GRI 408-1 (2016) · OIT Convenio 138 · OIT Convenio 182 · PRNU Principio 22 Remediación · Directiva CSDD 2024/1760/UE Art. 8 Remediación · ECPAT/The Code Criterios de Adhesión · UNICEF-OIT Guía Remediación Trabajo Infantil · Pacto Global ONU Principio 5"
      }
    ]
  },

  {
    code: "409-1", area: "S", topic: "Trabajo Forzoso", risk: "Medium", weight: 0.09,
    title: "Operaciones y proveedores con riesgo significativo de casos de trabajo forzoso u obligatorio",
    question: "¿Ha evaluado el hotel el riesgo de trabajo forzoso y de trata de personas con fines de explotación laboral o sexual —en sus operaciones directas y en su cadena de suministro—, cuenta con mecanismos de detección e identificación de posibles víctimas entre sus trabajadores y en sus instalaciones, y ha adoptado medidas concretas de prevención, diligencia debida y remediación conforme a los estándares internacionales?",
    metric: "% de operaciones propias evaluadas para el riesgo de trabajo forzoso; % de proveedores en categorías de alto riesgo con evaluación de trabajo forzoso; nº de casos sospechosos de trata detectados y derivados a las autoridades; % de personal de primera línea formado en identificación de víctimas de trata",
    evidence: "Evaluación de riesgo de trabajo forzoso en la cadena de suministro, protocolos internos de detección de víctimas de trata, auditorías sociales a proveedores (SA8000, SMETA Pilar 2), formación del personal en señales de alerta de trata, adhesión al Código ECPAT/The Code, Declaración sobre Esclavitud Moderna publicada (si aplica)",
    hotelKPI: "Forced Labour Risk Assessment Coverage (%) · % Frontline Staff Trained in Trafficking Identification · Modern Slavery Statement Published (Y/N) · Anti-Trafficking Protocol Operational (Y/N)",
    benchmark: "0 casos de trabajo forzoso en operaciones propias · ≥80% personal de recepción, housekeeping y F&B formado en detección de trata · 100% proveedores de alto riesgo evaluados · Declaración sobre Esclavitud Moderna publicada anualmente",
    compliance: 58,
    details: [
      {
        id: "409-1-a",
        label: "Evaluación del riesgo de trabajo forzoso en las operaciones propias: indicadores de alerta y protocolos internos",
        description: "¿Ha evaluado el hotel la exposición de sus operaciones directas al riesgo de trabajo forzoso —incluyendo el análisis de las condiciones de contratación de trabajadores migrantes, los patrones de deuda con agencias de colocación, las condiciones de alojamiento de trabajadores en temporada alta, y el uso de las instalaciones del hotel para la explotación sexual de terceras personas— e implementado indicadores de alerta y protocolos internos de detección y derivación?",
        guidance: "El sector hotelero tiene una doble exposición al riesgo de trabajo forzoso y trata de personas que lo convierte en uno de los sectores con mayor responsabilidad preventiva. Por un lado, el trabajo forzoso puede afectar a los propios trabajadores del hotel, especialmente a los trabajadores migrantes que han incurrido en deudas con agencias de contratación para poder trabajar en el país de destino —el llamado fee-charging recruitment o reclutamiento con cobro de honorarios, en el origen de muchas situaciones de servidumbre por deudas—. Los indicadores de trabajo forzoso en la plantilla que el personal de RRHH debe conocer y reportar incluyen: trabajadores que viven en instalaciones del hotel o del empleador en condiciones de hacinamiento, trabajadores que no reciben su salario directamente sino a través de un intermediario que retiene una parte, trabajadores cuyos documentos de identidad o pasaporte son retenidos por la empresa o por un tercero, trabajadores que no pueden abandonar libremente su trabajo o que expresan miedo a hablar con el personal de RRHH. Por otro lado, las instalaciones del hotel pueden ser utilizadas por terceros para la explotación sexual de personas objeto de trata, especialmente en las habitaciones de establecimientos donde la identidad del cliente no se verifica con suficiente rigor. Los hoteles tienen la obligación moral y legal de detectar y denunciar estas situaciones. El programa internacional más reconocido es el Código de Conducta ECPAT/The Code para la protección de los menores —y las personas adultas— contra la explotación sexual en viajes y turismo.",
        weight: 0.35,
        compliance: 62,
        evidenceItems: [
          "Evaluación documentada del riesgo de trabajo forzoso en las operaciones propias, con análisis de los vectores de mayor exposición (trabajadores migrantes, contrataciones a través de intermediarios, condiciones de alojamiento)",
          "Procedimiento de verificación de que todos los trabajadores tienen sus documentos de identidad en su poder y son libres de poner fin a su relación laboral conforme a las condiciones pactadas sin costes ni represalias",
          "Adhesión al Código de Conducta ECPAT/The Code con evidencia de implementación de las 6 medidas requeridas, incluyendo la formación del personal y la comunicación a los clientes",
          "Protocolo de actuación ante la sospecha de actividad de trata de personas en las instalaciones del hotel: pasos a seguir, persona responsable de activar el protocolo y contactos de las fuerzas de seguridad y organizaciones de apoyo a víctimas"
        ],
        regulation: "GRI 409-1 (2016) · OIT Convenio 29 Trabajo Forzoso · Protocolo 2014 de la Convención OIT 29 · OIT Convenio 105 Abolición Trabajo Forzoso · Protocolo de Palermo ONU Trata de Personas · ECPAT/The Code Turismo Responsable · LO 4/2000 Art. 59bis Víctimas Trata España · ESRS S2-1 Políticas Cadena de Valor"
      },
      {
        id: "409-1-b",
        label: "Formación del personal del hotel en identificación y apoyo a posibles víctimas de trata de personas",
        description: "¿Ha formado el hotel a los trabajadores en posición de detectar posibles víctimas de trata —especialmente el personal de recepción, housekeeping, seguridad, restauración y spa— en los indicadores de alerta, el protocolo de actuación seguro y los recursos de apoyo disponibles (línea de denuncia 900 222 999, organizaciones especializadas), con registro de la formación y evaluación de la capacidad de respuesta?",
        guidance: "El personal de un hotel está en una posición privilegiada para detectar situaciones de trata de personas, ya que entra en contacto directo con los clientes y con las personas que los acompañan. Sin embargo, sin formación específica la mayoría del personal no sabe reconocer los indicadores de alerta ni actuar de forma segura. Los indicadores de posible trata en un hotel incluyen: personas que se registran sin documentación propia o con documentos que no les corresponden, personas que no pueden comunicarse libremente o que son constantemente vigiladas por otra persona que actúa como guardián, personas que muestran signos de violencia física, intimidación o desnutrición, habitaciones con un flujo inusual de visitantes diferentes a lo largo del día, o personas que no salen de la habitación y reciben servicios de comida mientras sus acompañantes sí salen frecuentemente. Ante la sospecha, el personal debe saber que no debe confrontar directamente a los posibles explotadores ni poner en riesgo a la presunta víctima. El protocolo seguro incluye: anotar los datos disponibles (número de habitación, descripción de las personas, matrículas de vehículos), informar inmediatamente al responsable de seguridad o al director, y contactar con las fuerzas de seguridad o la línea directa contra la trata del Ministerio del Interior español (900 222 999, gratuita y confidencial). Organizaciones como UNODC, OIM y la Fundación Quiero Trabajo ofrecen materiales formativos gratuitos adaptados al sector hotelero.",
        weight: 0.35,
        compliance: 52,
        evidenceItems: [
          "Plan de formación en identificación y respuesta a la trata de personas: contenidos, departamentos destinatarios, metodología, horas impartidas y % de personal de primera línea formado",
          "Material formativo utilizado (guía de indicadores de alerta, protocolo de actuación, tarjeta de contactos de emergencia) con evidencia de distribución al personal",
          "Registro de simulacros o pruebas de conocimiento para evaluar la capacidad de respuesta del personal ante situaciones de posible trata",
          "Procedimiento documentado de coordinación con las fuerzas de seguridad (Policía Nacional, UCRIF) para la denuncia de casos sospechosos de trata en las instalaciones del hotel"
        ],
        regulation: "GRI 409-1 (2016) · Protocolo de Palermo ONU Art. 9 Prevención · Plan Nacional contra la Trata España 2021-2023 · ECPAT/The Code Módulo de Formación · UNODC Hotel Training Materials · OIM Manual Contra la Trata para el Sector Turístico · Teléfono Víctimas Trata España 900 222 999 · Travelife Gold Anti-Trafficking Standard"
      },
      {
        id: "409-1-c",
        label: "Debida diligencia en la cadena de suministro: trabajo forzoso en sectores de alto riesgo y declaración de transparencia",
        description: "¿Ha evaluado el hotel el riesgo de trabajo forzoso en los segmentos de su cadena de suministro con mayor exposición —textiles, mariscos, trabajo doméstico y agricultura intensiva en países de riesgo— e incorpora la prevención del trabajo forzoso como criterio explícito en la selección de proveedores, con mecanismos de verificación y remediación, y publica anualmente una Declaración sobre la Esclavitud Moderna si está sujeto a este marco regulatorio?",
        guidance: "El trabajo forzoso en la cadena de suministro afecta a sectores y geografías muy concretos que los hoteles deben mapear y evaluar. Las categorías con mayor riesgo para un hotel son los mariscos procedentes del sudeste asiático, donde el trabajo forzoso en la industria pesquera y acuícola ha sido ampliamente documentado por organizaciones como EJF y Humanity United; los textiles y uniformes fabricados en Bangladesh, Camboya o Myanmar, donde la subcontratación informal puede involucrar trabajo doméstico forzoso; la producción agrícola intensiva de temporada en regiones de África o América Central, donde los trabajadores migrantes pueden estar atrapados en situaciones de servidumbre por deudas con los intermediarios de contratación; y los productos de minería artesanal (minerales en equipamiento electrónico) en zonas de conflicto. Para la evaluación de proveedores, la herramienta SMETA incluye el Pilar 2 (Trabajo) específicamente diseñado para identificar indicadores de trabajo forzoso, y la certificación SA8000 de Social Accountability International incluye el trabajo forzoso como uno de sus estándares de cumplimiento obligatorio. La Declaración sobre la Esclavitud Moderna —originada en la Modern Slavery Act del Reino Unido (2015) y en proceso de expansión con la Directiva CSDD europea (2024)— es una herramienta de rendición de cuentas que obliga a las empresas a describir qué medidas concretas están tomando para identificar y mitigar el trabajo forzoso en su cadena de valor, y que permite a los grupos de interés hacer un seguimiento de los compromisos y avances año a año.",
        weight: 0.30,
        compliance: 55,
        evidenceItems: [
          "Mapa de riesgo de trabajo forzoso en la cadena de suministro por categoría de producto y país de origen (mariscos, textiles, productos agrícolas, equipamiento electrónico) con metodología documentada",
          "Cláusulas de prohibición del trabajo forzoso en los contratos con proveedores estratégicos, referenciando los Convenios OIT 29 y 105, con derecho de auditoría del hotel",
          "Resultados de auditorías sociales (SMETA Pilar 2 u equivalente) realizadas a proveedores de alto riesgo en el último año, con hallazgos relativos al trabajo forzoso y planes de acción acordados",
          "Declaración sobre Esclavitud Moderna publicada anualmente (si el hotel está sujeto a Modern Slavery Act UK o a la Directiva CSDD) o compromiso equivalente documentado en el informe de sostenibilidad"
        ],
        regulation: "GRI 409-1 (2016) · OIT Convenio 29 · OIT Convenio 105 · PRNU Principio 17 Debida Diligencia · Directiva CSDD 2024/1760/UE Art. 3-8 · Modern Slavery Act UK 2015 · ESRS S2-2 Evaluación Impactos Cadena de Valor · SA8000 Social Accountability International · SMETA Sedex 4-Pillar Audit"
      }
    ]
  },

  {
    code: "410-1", area: "S", topic: "Seguridad y DDHH", risk: "Medium", weight: 0.08,
    title: "Personal de seguridad formado en políticas o procedimientos de derechos humanos",
    question: "¿Ha formado el hotel al personal de seguridad —tanto los empleados directos del departamento de seguridad como el personal de las empresas de seguridad privada contratadas— en políticas y procedimientos de derechos humanos relacionados con el desempeño de sus funciones, con especial atención al uso proporcional de la fuerza, el trato no discriminatorio a huéspedes y visitantes, la protección de la privacidad, y el protocolo de actuación ante situaciones de crisis, reportando el porcentaje del personal de seguridad que ha recibido esta formación?",
    metric: "% del personal de seguridad (directo y contratado) formado en derechos humanos en el año; horas de formación en DDHH por agente de seguridad; nº de incidentes relacionados con el uso de la fuerza o trato discriminatorio por el personal de seguridad",
    evidence: "Programa de formación del departamento de seguridad con módulo de derechos humanos, registros de formación individual de los agentes de seguridad propios y contratados, contratos con empresas de seguridad privada con requisito de formación en DDHH, registro de incidentes de seguridad y protocolo de revisión",
    hotelKPI: "Security Staff HRDD Training Coverage (%) · Security Incident Rate (per 1,000 guests) · Discriminatory Incidents by Security Staff (nº)",
    benchmark: "100% personal de seguridad (directo y contratado) formado en DDHH · 0 incidentes de uso desproporcionado de la fuerza · Cláusulas de DDHH en 100% de contratos con empresas de seguridad privada",
    compliance: 58,
    details: [
      {
        id: "410-1-a",
        label: "Formación del personal de seguridad en derechos humanos: contenidos, cobertura y periodicidad",
        description: "¿Cubre el programa de formación del personal de seguridad del hotel los principios de derechos humanos aplicables a las funciones de seguridad —uso proporcional y mínimo de la fuerza, prohibición de detenciones arbitrarias, trato no discriminatorio a todas las personas independientemente de su origen, aspecto físico, orientación sexual o discapacidad, protección de la privacidad de huéspedes y empleados, y respeto a la dignidad en toda interacción— con registro individual de la formación y evaluación de la comprensión de los conceptos?",
        guidance: "El personal de seguridad de un hotel ocupa una posición de poder relativo frente a los huéspedes, visitantes y empleados que hace especialmente importante que esté formado en derechos humanos. Las situaciones de riesgo para los derechos humanos que pueden surgir en el contexto de la seguridad hotelera incluyen: el trato discriminatorio en el control de acceso (negar la entrada o tratar de forma diferente a personas por razón de su origen étnico, apariencia física, orientación sexual o discapacidad visible), el uso desproporcionado de la fuerza en situaciones de conflicto con clientes difíciles o en la expulsión de personas del establecimiento, la violación de la privacidad mediante el uso inadecuado de sistemas de videovigilancia (acceder a grabaciones sin causa justificada, compartir grabaciones con terceros no autorizados), y el tratamiento inadecuado de situaciones que involucran a menores o a personas en situación de vulnerabilidad. El GRI 410-1 exige que la organización reporte qué porcentaje del personal de seguridad ha recibido formación específica en derechos humanos. Para los hoteles, esto debe incluir tanto al personal de seguridad contratado directamente como al personal de las empresas de seguridad privada que prestan servicio en el establecimiento. Los Principios Voluntarios sobre Seguridad y Derechos Humanos (VPSHRs), desarrollados originalmente para el sector extractivo, ofrecen un marco útil de referencia para cualquier organización que contrate servicios de seguridad. En su versión adaptada al sector servicios, los principios más relevantes son: la evaluación del riesgo de derechos humanos en las operaciones de seguridad, la selección de proveedores de seguridad con políticas de DDHH verificables, la formación continua del personal en el uso mínimo y proporcional de la fuerza, y el establecimiento de mecanismos de reclamación y rendición de cuentas ante incidentes.",
        weight: 0.35,
        compliance: 60,
        evidenceItems: [
          "Plan de formación del departamento de seguridad con módulo específico de derechos humanos: contenidos (uso proporcional de la fuerza, no discriminación, privacidad, protección de menores), duración y periodicidad",
          "Registro de formación individual de los agentes de seguridad propios con fecha, horas y resultado de la evaluación de conocimiento",
          "Documentación acreditativa de la formación en DDHH del personal de las empresas de seguridad privada contratadas (certificado de formación de la empresa contratista o formación complementaria impartida por el hotel)",
          "% del personal de seguridad (directo + contratado) con formación en DDHH en el último año, con comparativa respecto al año anterior"
        ],
        regulation: "GRI 410-1 (2016) · Principios Voluntarios sobre Seguridad y Derechos Humanos (VPSHRs) · Ley 5/2014 Seguridad Privada España · RD 2364/1994 Reglamento Seguridad Privada · PRNU Principio 12 Derechos Humanos Laborales · ESRS S4 paras. 26-28 · OIT Convenio 111 No Discriminación"
      },
      {
        id: "410-1-b",
        label: "Política de seguridad hotelera alineada con derechos humanos: uso de la fuerza, no discriminación y privacidad",
        description: "¿Cuenta el hotel con una política de seguridad documentada —aprobada por la dirección e integrada en los contratos con las empresas de seguridad privada— que establezca criterios claros sobre el uso proporcional y mínimo de la fuerza, la prohibición de perfilado discriminatorio en el control de acceso y en las actuaciones de seguridad, los límites del uso de sistemas de videovigilancia, y el protocolo de escalado ante situaciones que excedan la capacidad de respuesta del personal de seguridad?",
        guidance: "Una política de seguridad alineada con los derechos humanos no es solo una exigencia ética: es también una herramienta de gestión del riesgo legal y reputacional. Las situaciones en las que la actuación del personal de seguridad puede generar responsabilidad legal para el hotel son variadas. El uso de la fuerza física en la expulsión de un cliente puede generar una denuncia por lesiones si no se acredita proporcionalidad. La negación del acceso a una persona en base a características personales protegidas (origen étnico, discapacidad, orientación sexual) puede generar una reclamación por discriminación conforme a la Ley Orgánica 15/2022 de Igualdad de Trato. El acceso inadecuado a las grabaciones de videovigilancia puede generar una sanción de la AEPD conforme al RGPD. Y la retención de un sospechoso sin causa suficiente puede generar una denuncia por detención ilegal. Para prevenir estos escenarios, la política de seguridad debe establecer: el principio de intervención mínima (solo usar la fuerza como último recurso y en la medida estrictamente necesaria), el principio de no discriminación (el control de acceso debe aplicarse con los mismos criterios a todas las personas), los límites del uso de videovigilancia (las cámaras solo pueden accederse por personal autorizado y con causa justificada, y las grabaciones no pueden conservarse más de 30 días salvo investigación de incidente), y el protocolo de escalado ante situaciones de emergencia que requieren la intervención de las fuerzas de seguridad del Estado. Este protocolo debe ser conocido por todo el personal de seguridad y debe ejercitarse en simulacros periódicos.",
        weight: 0.35,
        compliance: 55,
        evidenceItems: [
          "Política de seguridad del hotel con secciones específicas sobre uso proporcional de la fuerza, no discriminación en el control de acceso y límites del uso de videovigilancia",
          "Cláusulas de la política de seguridad incluidas en los contratos con las empresas de seguridad privada contratadas, con derecho de supervisión del hotel sobre su cumplimiento",
          "Protocolo de actuación ante situaciones de conflicto escalado (agresiones, emergencias) con criterios de cuando llamar a las fuerzas de seguridad del Estado y procedimiento de coordinación",
          "Registro de revisión y actualización anual de la política de seguridad, incluyendo el análisis de los incidentes ocurridos en el período anterior"
        ],
        regulation: "GRI 410-1 (2016) · Ley 5/2014 Seguridad Privada España Art. 30 Uso Proporcional de la Fuerza · RGPD Art. 6 y Rec. 47 Videovigilancia · LOPDGDD Art. 22 Videovigilancia · Ley Org. 15/2022 Igualdad de Trato Art. 9 Prohibición Discriminación en Servicios · Instrucción AEPD 1/2006 Videovigilancia · ESRS S4"
      },
      {
        id: "410-1-c",
        label: "Gestión de incidentes de seguridad: registro, revisión y aprendizaje desde la perspectiva de derechos humanos",
        description: "¿Registra el hotel todos los incidentes de seguridad que involucran al personal de seguridad —incluyendo los que implican el uso de la fuerza, las quejas de huéspedes por trato discriminatorio o irrespetuoso, y los accesos a grabaciones de videovigilancia— con revisión periódica desde la perspectiva de derechos humanos, identificación de patrones y medidas correctivas cuando se detectan desviaciones de los principios establecidos en la política?",
        guidance: "El registro y la revisión de los incidentes de seguridad desde la perspectiva de los derechos humanos es el mecanismo de aprendizaje y mejora continua del sistema. Para los hoteles, los tipos de incidentes de seguridad más relevantes desde la perspectiva del GRI 410-1 son: incidentes que involucran el uso de la fuerza física (separación o expulsión física de una persona, inmovilización temporal), reclamaciones de huéspedes o visitantes que alegan trato discriminatorio o irrespetuoso por parte del personal de seguridad, accesos a las grabaciones de videovigilancia (que deben registrarse con la justificación del acceso, la persona que accedió y la fecha), y situaciones que generaron la intervención de las fuerzas de seguridad del Estado (Policía Nacional, Guardia Civil). El análisis periódico de estos registros —idealmente trimestral con revisión anual comprehensiva— permite identificar patrones problemáticos: si los incidentes de expulsión se concentran en un determinado perfil demográfico de clientes o visitantes, puede indicar un sesgo sistemático en la actuación del personal de seguridad que requiere una intervención formativa o disciplinaria. Si los accesos a videovigilancia son más frecuentes de lo esperado, puede indicar un uso inadecuado del sistema. La revisión desde la perspectiva de derechos humanos es complementaria —no sustitutiva— de la revisión operativa habitual de incidentes de seguridad: añade el prisma de si los derechos de las personas involucradas fueron respetados durante la gestión del incidente, independientemente de si el resultado operativo fue el correcto.",
        weight: 0.30,
        compliance: 52,
        evidenceItems: [
          "Registro de incidentes de seguridad del último año con categorización (uso de la fuerza, discriminación, videovigilancia, intervención policial) y resultado de la revisión de cada caso",
          "Análisis semestral o anual de los incidentes de seguridad desde la perspectiva de derechos humanos, con identificación de patrones y medidas correctivas adoptadas",
          "Registro de accesos a las grabaciones de videovigilancia con justificación del acceso, persona autorizada y fecha, conforme a la Instrucción de la AEPD",
          "Indicador de incidentes de seguridad por 1.000 huéspedes con evolución histórica de 3 años y comparativa con el objetivo establecido"
        ],
        regulation: "GRI 410-1 (2016) · Ley 5/2014 Seguridad Privada Art. 32 Actuación Proporcional · RGPD Art. 5 Principios Protección de Datos · LOPDGDD Art. 22 · AEPD Guía Videovigilancia · Ley Org. 15/2022 Art. 35 Derecho a la Reclamación · ESRS S4 paras. 26-30 · PRNU Principio 29 Mecanismos de Reclamación"
      }
    ]
  },

  {
    code: "413-1", area: "S", topic: "Community", risk: "Medium", weight: 0.10,
    title: "Operaciones con participación de la comunidad local y evaluaciones de impacto",
    question: "¿Dispone el hotel de programas formales de relación con la comunidad local con métricas de seguimiento, incluyendo % de compras locales, inversión social medida, consultas a partes interesadas y evaluaciones de impacto socio-económico?",
    metric: "% proveedores locales (<50 km) sobre total compras; inversión social (€/huésped); índice de satisfacción comunidad",
    evidence: "Política de compras locales con KPIs, mapa de impacto social, programa de voluntariado con métricas, alianzas ONG, evaluación de impacto socio-económico",
    hotelKPI: "Local Procurement Rate (%) · Social Investment (€/guest)",
    benchmark: ">35% local spend · €2.5/guest social investment",
    compliance: 43,
    details: [
      {
        id: "413-1-a",
        label: "Evaluación de impacto social y consulta a partes interesadas",
        description: "¿Realiza el hotel evaluaciones periódicas del impacto socio-económico de sus operaciones sobre la comunidad local (empleo generado, compras locales, impacto cultural, infraestructuras), y consulta formalmente a representantes de la comunidad sobre sus preocupaciones y expectativas?",
        guidance: "El GRI 413-1 coloca en el centro la participación activa de la comunidad, no solo la donación filantrópica. Para hoteles, las evaluaciones de impacto social deben analizar: (1) IMPACTO ECONÓMICO DIRECTO: número de empleados locales sobre el total de la plantilla (indicador de empleo local), volumen de compras a proveedores de la zona (<50 km o dentro de la Comunidad Autónoma), y aportación al PIB local mediante el efecto multiplicador del gasto de los huéspedes; (2) IMPACTO EN EL PATRIMONIO CULTURAL: posible gentrificación o desplazamiento de residentes en destinos turísticos saturados (p.ej. Barcelona, Palma, Canarias), impacto sobre la identidad cultural local, y contribución a la preservación del patrimonio cultural vs. su mercantilización; (3) IMPACTO AMBIENTAL LOCAL: presión sobre infraestructuras (agua, residuos, tráfico), contaminación acústica y lumínica, y efectos sobre la calidad de vida de los residentes. Las consultas a la comunidad pueden realizarse mediante reuniones con asociaciones de vecinos, ayuntamientos, organizaciones locales, o encuestas de percepción de la comunidad.",
        weight: 0.30,
        compliance: 35,
        evidenceItems: ["Evaluación de impacto socio-económico (con metodología documentada)", "Actas de reuniones con representantes de la comunidad local", "Encuesta de percepción de la comunidad sobre el impacto del hotel", "Análisis de contribución al PIB y empleo local"],
        regulation: "GRI 413-1 (2016) · ESRS S3 · ISO 26000:2010 Cláusula 6.8 · IFC Performance Standards PS1 · OCDE Líneas Directrices"
      },
      {
        id: "413-1-b",
        label: "Política de compras locales y cadena de suministro responsable",
        description: "¿Tiene el hotel una política formal de compras locales con criterios definidos de proximidad (km máximos), objetivos cuantitativos de % de compras locales y mecanismos de desarrollo de proveedores locales para ayudarles a cumplir los estándares requeridos?",
        guidance: "Las compras locales son uno de los mecanismos de mayor impacto para generar valor en la comunidad. Para hoteles, una política de compras locales efectiva incluye: (1) DEFINICIÓN DE 'LOCAL': establecer criterios claros (p.ej. menos de 100 km, dentro de la Comunidad Autónoma, productor de la región Denominación de Origen), que deben ser verificables y verificados; (2) OBJETIVOS CUANTITATIVOS: un % de compras locales sobre el total del gasto con proveedores, con hitos anuales y desglose por categoría (alimentos frescos, bebidas, amenities, servicios de mantenimiento); (3) DESARROLLO DE PROVEEDORES LOCALES: muchos proveedores locales son pequeñas empresas que pueden no tener la capacidad de cumplir inicialmente con los estándares de calidad, entrega o documentación del hotel. Un programa de desarrollo de proveedores locales (formación en calidad, apoyo para la certificación, pagos a corto plazo) genera impacto social genuino y fidelidad de los proveedores; (4) VERIFICACIÓN: el origen local debe ser verificable mediante facturas con dirección del proveedor, visitas a instalaciones, o certificaciones de origen. El uso de sellos de calidad local (p.ej. Artesanía de Canarias, Producte de les Illes Balears, etc.) facilita la verificación.",
        weight: 0.35,
        compliance: 45,
        evidenceItems: ["Política de compras locales con criterios de proximidad y objetivos (%)", "Registro de proveedores locales con facturación anual", "% de compras locales por categoría con evolución histórica", "Programa de desarrollo de proveedores locales (formación, apoyo a certificación)"],
        regulation: "GRI 413-1 (2016) · ESRS S2 · ISO 26000 Cláusula 6.6 · ODS 8 (Trabajo decente) · ODS 12 (Producción responsable)"
      },
      {
        id: "413-1-c",
        label: "Inversión social y programas comunitarios",
        description: "¿Cuantifica el hotel su inversión social en la comunidad (donaciones, patrocinios, voluntariado corporativo, programas de empleo para colectivos vulnerables) con métricas de impacto medido, y la distingue de la inversión comercial (marketing) y de los gastos regulatorios obligatorios?",
        guidance: "El GRI 413-1 exige que la organización informe sobre los programas de compromiso comunitario y el impacto generado, con una distinción importante: la inversión social genuina (filantropía y compromiso comunitario) debe distinguirse de los gastos comerciales (patrocinios con retorno publicitario) y de las inversiones regulatorias obligatorias (tasas turísticas que deben dedicarse por ley a infraestructuras). Para hoteles, los programas comunitarios más habituales son: (1) EMPLEO INCLUSIVO: programas de inserción laboral para colectivos vulnerables (personas con discapacidad, jóvenes en riesgo de exclusión, migrantes, ex-reclusos). El hotel puede colaborar con ONGs de inserción laboral, entidades de economía social, o centros especiales de empleo; (2) APOYO A LA CULTURA Y PATRIMONIO LOCAL: patrocinio de festivales culturales, exposición de arte local en el hotel, colaboración con artesanos locales para la decoración; (3) EDUCACIÓN Y FORMACIÓN: acuerdos con escuelas de hostelería para prácticas, programas de mentoring para jóvenes de la zona, charlas en institutos; (4) INICIATIVAS MEDIOAMBIENTALES COMUNITARIAS: limpieza de playas o bosques, plantaciones de árboles en colaboración con el ayuntamiento. La cuantificación del impacto social puede hacerse mediante metodologías como el SROI (Social Return on Investment) o el marco IRIS+ de Global Impact Investing Network.",
        weight: 0.35,
        compliance: 48,
        evidenceItems: ["Presupuesto de inversión social anual con desglose por programa", "Métricas de impacto por programa (personas beneficiadas, empleos creados, €/beneficiario)", "Acuerdos de colaboración con ONGs y entidades sociales", "Cálculo de SROI o métricas de impacto social equivalentes"],
        regulation: "GRI 413-1 (2016) · ESRS S3 · ISO 26000 Cláusula 6.8 · Marco IRIS+ · ODS 1, 8, 10, 11, 17"
      }
    ]
  },

  {
    code: "413-2", area: "S", topic: "Comunidades Locales", risk: "Medium", weight: 0.09,
    title: "Operaciones con impactos negativos significativos en las comunidades locales",
    question: "¿Ha identificado y evaluado el hotel las operaciones o actividades que tienen o pueden tener impactos negativos significativos —reales o potenciales— en las comunidades locales, incluyendo los impactos sobre la accesibilidad de servicios básicos, el patrimonio cultural, el medioambiente local, la estructura económica y social del entorno, y los impactos de su cadena de suministro turística sobre las comunidades en destinos de turismo con alta sensibilidad sociocultural?",
    metric: "Nº de operaciones con impactos negativos significativos identificados sobre comunidades locales; nº de reclamaciones formales recibidas de comunidades; % de operaciones con evaluación de impacto social formalizada; nº de medidas de mitigación implementadas con seguimiento",
    evidence: "Evaluación de Impacto Social (EIS) o Social Impact Assessment (SIA), mapa de partes interesadas en la comunidad, registro de reclamaciones de comunidades, acuerdos de beneficio comunitario, informes de auditoría de impacto social de la cadena de suministro turística",
    hotelKPI: "Community Complaints Received (nº) · Social Impact Assessment Coverage (%) · Community Grievance Resolution Rate (%)",
    benchmark: "100% de nuevos proyectos de expansión con EIS formalizada · Mecanismo de reclamación comunitaria accesible y operativo · 0 reclamaciones comunitarias sin respuesta en > 30 días · Plan de mitigación activo para todos los impactos negativos significativos identificados",
    compliance: 48,
    details: [
      {
        id: "413-2-a",
        label: "Identificación y evaluación de impactos negativos sobre comunidades: metodología de evaluación de impacto social",
        description: "¿Ha realizado el hotel evaluaciones de impacto social (EIS) o Social Impact Assessments (SIA) para identificar los impactos negativos reales o potenciales de sus operaciones sobre las comunidades locales —incluyendo la presión sobre infraestructuras y servicios públicos, los impactos sobre el patrimonio cultural o natural, los efectos sobre los precios de la vivienda y el coste de vida en el entorno, la generación de residuos y contaminación acústica, y los impactos de sus actividades de construcción o renovación— con metodologías participativas que incorporen la perspectiva de la comunidad?",
        guidance: "El GRI 413-2 es el contrapunto necesario al GRI 413-1 (que reporta los programas de impacto positivo): una comunicación de sostenibilidad creíble no puede limitarse a los impactos positivos ignorando los negativos. Para un hotel, los impactos negativos significativos sobre las comunidades locales tienen varias dimensiones que es necesario evaluar con rigor. En primer lugar, los impactos sobre el acceso a servicios e infraestructuras: en destinos turísticos maduros con alta densidad hotelera (como Baleares, Canarias, Costa del Sol o la ciudad histórica de Barcelona), los hoteles contribuyen colectivamente a la presión sobre el sistema de saneamiento, el abastecimiento de agua, las infraestructuras viarias y el transporte público. En segundo lugar, los impactos sobre el patrimonio cultural y natural: la rehabilitación o construcción de hoteles en entornos patrimoniales puede generar impactos visuales, acústicos y de cambio del tejido urbano que afectan al valor cultural del entorno para la comunidad local. En tercer lugar, los impactos sobre la estructura económica y social: la gentrificación impulsada por el turismo —elevación de los precios de la vivienda, desplazamiento de comercio local, pérdida de servicios orientados a la población residente— es un fenómeno documentado en múltiples destinos turísticos que los hoteles contribuyen a generar incluso cuando no lo hacen intencionalmente. La metodología de Evaluación de Impacto Social (EIS) o Social Impact Assessment (SIA), reconocida internacionalmente por el IFC (International Finance Corporation) y la Asociación Internacional para la Evaluación de Impactos (IAIA), proporciona un marco estructurado para identificar, predecir, evaluar y gestionar estos impactos, con la participación activa de las comunidades afectadas como elemento central del proceso.",
        weight: 0.35,
        compliance: 45,
        evidenceItems: [
          "Evaluación de Impacto Social (EIS o SIA) realizada para el hotel o para los proyectos de expansión o renovación más significativos, con metodología participativa documentada",
          "Mapa de grupos de interés comunitarios identificados (vecinos, asociaciones de comerciantes, organizaciones culturales, administración local) con descripción de los impactos del hotel sobre cada grupo",
          "Identificación de los tres impactos negativos más significativos del hotel sobre la comunidad con evaluación de su probabilidad, magnitud y alcance geográfico",
          "Resultados de consultas o encuestas a la comunidad local sobre la percepción de los impactos del hotel, con porcentaje de respuestas positivas y negativas por categoría de impacto"
        ],
        regulation: "GRI 413-2 (2016) · IFC Performance Standard 1 (Evaluación y Gestión de Impactos Ambientales y Sociales) · IAIA Social Impact Assessment Guidance · ESRS S3 paras. 26-33 Comunidades Afectadas · ISO 26000:2010 Cláusula 6.8 Participación y Desarrollo de la Comunidad · ODS 11 Ciudades y Comunidades Sostenibles"
      },
      {
        id: "413-2-b",
        label: "Mecanismo de reclamación comunitaria: accesibilidad, resolución y seguimiento de las quejas de la comunidad local",
        description: "¿Ha establecido el hotel un mecanismo de reclamación accesible a la comunidad local —vecinos, organizaciones comunitarias, administración local— que permita comunicar quejas sobre los impactos negativos del hotel (ruido, tráfico, residuos, gentrificación, presión sobre servicios) con un proceso de respuesta documentado, plazos de resolución definidos y evidencia de que las reclamaciones generan cambios reales en las prácticas del hotel cuando están justificadas?",
        guidance: "El mecanismo de reclamación comunitaria es el instrumento más concreto que tiene la organización para demostrar que su compromiso con la comunidad local va más allá de la filantropía: es el mecanismo a través del cual la comunidad puede hacer valer sus derechos frente a los impactos negativos del hotel. Los Principios Rectores de las Naciones Unidas sobre Empresas y Derechos Humanos (PRNU, Principio 29-31) establecen que toda empresa debe tener o participar en mecanismos de reclamación a nivel operacional que sean legítimos, accesibles, predecibles, equitativos, transparentes, compatibles con los derechos, fuente de aprendizaje continuo y basados en el diálogo y la mediación. Para un hotel, un mecanismo de reclamación comunitaria eficaz puede tomar varias formas: una dirección de correo electrónico o un formulario web dedicado a la comunicación con la comunidad (diferenciado del canal de atención al cliente), la participación en las reuniones de la junta de vecinos del edificio o del barrio, acuerdos con la administración local para recibir las reclamaciones formalizadas a través de los servicios municipales, o la designación de un Community Liaison Officer —un punto de contacto dedicado entre el hotel y la comunidad— en destinos con alta sensibilidad social. El criterio clave de evaluación de la efectividad del mecanismo no es el número de reclamaciones recibidas (que puede ser bajo si la comunidad no lo conoce o no confía en él) sino la tasa de resolución satisfactoria de las reclamaciones que se reciben y la evidencia de que las reclamaciones justificadas generan cambios reales en las operaciones del hotel.",
        weight: 0.35,
        compliance: 45,
        evidenceItems: [
          "Descripción del mecanismo de reclamación comunitaria del hotel (canal de comunicación, persona de contacto, idiomas disponibles) con evidencia de su comunicación a la comunidad",
          "Registro de reclamaciones comunitarias del último año con tipología, fecha de recepción, fecha de respuesta, resolución adoptada y estado de seguimiento",
          "Tasa de resolución de reclamaciones comunitarias en plazo (objetivo: 100% con respuesta inicial en < 30 días) y porcentaje de reclamaciones que generaron cambios en las prácticas del hotel",
          "Evidencia de participación del hotel en espacios de diálogo comunitario (reuniones de vecinos, mesas de sostenibilidad turística, órganos de participación municipal)"
        ],
        regulation: "GRI 413-2 (2016) · PRNU Principios 29-31 Mecanismos de Reclamación Operacional · ESRS S3 paras. 39-42 Mecanismos de Reclamación Comunidades · IFC Performance Standard 1 Parágrafo 35 · ISO 26000 Cláusula 6.7.7 Participación Activa de la Comunidad · ODS 16 Instituciones Sólidas e Inclusivas"
      },
      {
        id: "413-2-c",
        label: "Impactos del turismo masivo sobre comunidades de destino: gentrificación, overtourism y responsabilidad sectorial",
        description: "¿Ha evaluado el hotel su contribución a los fenómenos de turismo masivo y gentrificación en los destinos donde opera —incluyendo la presión sobre los precios de la vivienda, el desplazamiento del comercio local, la pérdida de identidad cultural del barrio o destino— y ha adoptado medidas concretas de mitigación y de apoyo a modelos turísticos más sostenibles y respetuosos con las comunidades locales?",
        guidance: "El overtourism —la saturación de un destino por exceso de visitantes hasta el punto de degradar la calidad de vida de los residentes y la experiencia del propio viajero— es uno de los impactos negativos más sistémicos y políticamente sensibles del sector hotelero en destinos como Barcelona, Venecia, Dubrovnik, Baleares o Canarias. El GRI 413-2 espera que los hoteles sean conscientes de su contribución a estos fenómenos y adopten medidas para mitigarlos. Para un hotel, las dimensiones más relevantes del overtourism y la gentrificación turística son las siguientes. La presión sobre el mercado de la vivienda: la expansión del alojamiento turístico —tanto hotelero como de apartamentos turísticos de plataformas digitales— reduce la oferta de vivienda residencial en las zonas más demandadas y eleva los precios de alquiler y compraventa hasta expulsar a los residentes locales. El hotel no controla directamente el mercado inmobiliario, pero puede contribuir a la solución apoyando iniciativas de vivienda social, favoreciendo el empleo local y distribuyendo económicamente el beneficio turístico más allá del núcleo saturado. La presión sobre el patrimonio y la identidad cultural: la homogeneización del comercio turístico (sustitución de tiendas de barrio por negocios orientados exclusivamente al turista) erosiona la autenticidad del destino que, paradójicamente, es lo que el turista vino a encontrar. El hotel puede contrarrestar esta tendencia incorporando elementos del patrimonio cultural local en su oferta gastronómica, artística y de experiencias, y colaborando con artesanos y productores locales cuya supervivencia depende de la demanda. La distribución temporal de los flujos: la concentración del turismo en períodos muy cortos del año (temporada alta) genera una presión insostenible sobre la comunidad durante esos meses y una desertización económica el resto del año. El hotel puede contribuir a la desestacionalización promoviendo activamente sus instalaciones en temporada baja mediante estrategias de revenue management y de producto orientadas a segmentos de demanda menos estacionales (turismo de negocios, turismo de salud y bienestar, turismo cultural).",
        weight: 0.30,
        compliance: 42,
        evidenceItems: [
          "Evaluación del nivel de saturación turística (overtourism) del destino o barrio donde se ubica el hotel y análisis de la contribución del establecimiento a este fenómeno",
          "Medidas concretas implementadas por el hotel para mitigar los impactos del turismo masivo (desestacionalización activa, apoyo al comercio local, promoción de la movilidad sostenible, gestión de flujos de visitantes en zonas patrimoniales)",
          "Participación en iniciativas o planes locales o regionales de gestión sostenible del turismo (Planes de Destino Sostenible, Agenda Urbana, Estrategia de Turismo Responsable del municipio)",
          "Indicadores de impacto en la comunidad utilizados por el hotel para medir su contribución al bienestar local (porcentaje de empleo local, compras locales, inversión social) con evolución histórica"
        ],
        regulation: "GRI 413-2 (2016) · ESRS S3 paras. 26-33 · Estrategia de Turismo Sostenible de España 2030 · Agenda Urbana Española · ODS 11 Ciudades y Comunidades Sostenibles · ODS 8.9 Turismo Sostenible · UNWTO Global Guidelines to Avoid Overtourism · Barcelona Declaració Tourisma Responsable"
      }
    ]
  },

  {
    code: "414-1", area: "S", topic: "Evaluación Social Proveedores", risk: "Medium", weight: 0.10,
    title: "Nuevos proveedores examinados mediante criterios sociales",
    question: "¿Incorpora el hotel criterios sociales —condiciones laborales, respeto a los derechos humanos fundamentales, no discriminación, libertad sindical, prohibición del trabajo infantil y forzoso, salud y seguridad— en el proceso de selección y calificación de nuevos proveedores, con metodologías de evaluación documentadas y ponderación de los criterios sociales en las decisiones de adjudicación de contratos?",
    metric: "% de nuevos proveedores examinados con criterios sociales en el año; % del valor de compras adjudicadas a proveedores que superaron la evaluación social; nº de proveedores nuevos rechazados o no seleccionados por incumplimiento de criterios sociales",
    evidence: "Política de compras responsables con criterios sociales, cuestionario de calificación de proveedores con sección social, resultados de la evaluación social de nuevos proveedores, criterios de adjudicación con peso de factores sociales, código de conducta para proveedores",
    hotelKPI: "New Suppliers Screened for Social Criteria (%) · Social Screening Coverage by Spend Value (%) · Suppliers Rejected for Social Non-Compliance (nº)",
    benchmark: "100% de nuevos contratos > 10.000€ con evaluación social del proveedor · Criterios sociales con peso ≥ 15% en la decisión de adjudicación · Código de conducta para proveedores firmado por 100% de proveedores estratégicos",
    compliance: 52,
    details: [
      {
        id: "414-1-a",
        label: "Criterios sociales en el proceso de calificación y selección de nuevos proveedores",
        description: "¿Ha integrado el hotel criterios sociales verificables en el cuestionario de calificación o en el proceso de evaluación de nuevos proveedores —incluyendo la evaluación de las condiciones laborales, el respeto a los derechos laborales fundamentales de la OIT, la política de no discriminación, la prohibición del trabajo infantil y forzoso, las condiciones de seguridad y salud en el trabajo, y la existencia de mecanismos de reclamación para los trabajadores— con ponderación explícita de estos criterios en la decisión final de selección?",
        guidance: "La evaluación social de los proveedores es el mecanismo por el cual el hotel extiende su compromiso con los derechos humanos laborales más allá de sus propias operaciones y hacia su cadena de suministro. El GRI 414-1 pide que se informe sobre el porcentaje de nuevos proveedores que han sido examinados con estos criterios sociales. Para un hotel, el proceso de calificación de proveedores suele incluir una fase de precalificación (verificación de la solvencia empresarial, los requisitos técnicos y la documentación básica) y una fase de evaluación (comparativa de ofertas). Los criterios sociales deben integrarse en ambas fases: en la precalificación, como criterios eliminatorios mínimos —un proveedor que no cumple la normativa laboral básica o que no puede acreditar el respeto a los Convenios fundamentales de la OIT no debe entrar en el proceso— y en la evaluación, como criterios de puntuación con un peso explícito en la decisión de adjudicación. El cuestionario de calificación de proveedores con sección social debe preguntar, como mínimo, sobre los siguientes elementos: si el proveedor cumple con la normativa laboral del país de operación (salario mínimo, jornada máxima, obligaciones de cotización), si tiene política de no discriminación y de igualdad de oportunidades, si prohíbe explícitamente el trabajo infantil y el trabajo forzoso, si ha implementado medidas de seguridad y salud en el trabajo conforme a la normativa aplicable, y si tiene mecanismos de reclamación para sus trabajadores. La Directiva de Diligencia Debida en Materia de Sostenibilidad Empresarial (CSDD, 2024/1760/UE) eleva este proceso de evaluación al nivel de obligación legal para las grandes empresas europeas.",
        weight: 0.40,
        compliance: 55,
        evidenceItems: [
          "Cuestionario de calificación de nuevos proveedores con sección social documentada (preguntas sobre condiciones laborales, derechos humanos, seguridad, no discriminación, trabajo infantil/forzoso)",
          "Criterios de adjudicación de contratos con ponderación explícita de los factores sociales (% de peso sobre la puntuación total de la evaluación)",
          "% de nuevos proveedores calificados en el último año que completaron la evaluación social, con desglose por categoría de compra (alimentos, textil, servicios, equipamiento)",
          "Registro de proveedores nuevos que no superaron la evaluación social o que fueron excluidos del proceso por incumplimiento de criterios sociales mínimos"
        ],
        regulation: "GRI 414-1 (2016) · Directiva CSDD 2024/1760/UE Art. 5 Política de Diligencia Debida · ESRS S2-1 Políticas Trabajadores Cadena de Valor · Ley 9/2017 Contratos Sector Público — Criterios Sociales · ISO 26000:2010 Cláusula 6.6 Prácticas Laborales · OIT Declaración sobre Principios Fundamentales y Derechos en el Trabajo"
      },
      {
        id: "414-1-b",
        label: "Código de conducta para proveedores: contenido, adopción y verificación",
        description: "¿Cuenta el hotel con un Código de Conducta para Proveedores que exprese de forma clara y verificable los estándares sociales mínimos que se exigen a todos los proveedores —laborales, de derechos humanos, de no discriminación, de seguridad y salud, de prohibición del trabajo infantil y forzoso, de libertad sindical— y dispone de mecanismos para verificar que los proveedores lo conocen, lo comprenden y lo cumplen en la práctica?",
        guidance: "El Código de Conducta para Proveedores (CCP) es el documento contractual central de la gestión social de la cadena de suministro: establece los compromisos mínimos que todos los proveedores deben cumplir como condición para ser y permanecer como proveedores del hotel. Para ser efectivo y no quedar en papel mojado, el CCP debe reunir varias características. Debe ser específico y operativo: no debe limitarse a declaraciones de principios genéricas sino especificar qué se exige exactamente en cada área (por ejemplo, en el área de trabajo infantil: prohibición de emplear a menores de la edad mínima legal aplicable en el país de operación, prohibición del trabajo nocturno y de las horas extraordinarias para trabajadores de entre 15 y 18 años). Debe tener mecanismos de aceptación verificables: no basta con enviarlo por correo electrónico, debe recibirse una declaración de aceptación firmada por el representante legal del proveedor, idealmente como condición del contrato. Debe ser auditado: el hotel debe reservarse el derecho a verificar el cumplimiento del CCP mediante auditorías documentales o in-situ, ya sea directamente o a través de una firma auditora especializada. Y debe tener consecuencias: el incumplimiento del CCP debe estar vinculado a consecuencias contractuales (plan de mejora, suspensión de la relación comercial, rescisión del contrato). Para los hoteles que forman parte de grupos hoteleros multinacionales, el CCP suele ser un documento corporativo que se aplica a todos los establecimientos y que incluye los estándares más exigentes aplicables en todos los países de operación, generalmente los Convenios fundamentales de la OIT y los Principios Rectores de las Naciones Unidas.",
        weight: 0.35,
        compliance: 50,
        evidenceItems: [
          "Código de Conducta para Proveedores aprobado y disponible en los idiomas relevantes para la cadena de suministro del hotel, con descripción de los estándares sociales mínimos exigidos",
          "% de proveedores activos que han firmado y aceptado el Código de Conducta para Proveedores, con desglose por categoría de compra y volumen de facturación",
          "Mecanismo de verificación del cumplimiento del CCP: descripción del proceso de verificación documental o de auditoría in-situ, frecuencia y alcance",
          "Registro de proveedores con incumplimientos del CCP identificados, tipo de incumplimiento, plan de acción acordado y estado de resolución"
        ],
        regulation: "GRI 414-1 (2016) · Directiva CSDD 2024/1760/UE · ESRS S2-1 · Ley 9/2017 LCSP Art. 202 Condiciones de Ejecución Sociales · SMETA Sedex Members Ethical Trade Audit · SA8000 Social Accountability International · Pacto Global ONU Principios 1-6 Derechos Humanos y Trabajo"
      },
      {
        id: "414-1-c",
        label: "Capacitación del equipo de compras en evaluación social y criterios ESG de proveedores",
        description: "¿Ha formado el hotel al equipo de compras y a los responsables de la selección de proveedores en la aplicación de criterios sociales y de derechos humanos en el proceso de evaluación, incluyendo la identificación de señales de alerta de prácticas laborales inadecuadas, el uso de herramientas de evaluación social (cuestionarios ECOVADIS, Sedex, SMETA) y el marco regulatorio de la Directiva CSDD?",
        guidance: "La evaluación social de los proveedores no es efectiva si los responsables de compras no tienen los conocimientos necesarios para aplicarla correctamente. El equipo de compras de un hotel suele estar formado en criterios de precio, calidad y servicio, pero raramente en la evaluación de los aspectos sociales y de derechos humanos de la cadena de suministro. El GRI 414-1 espera que la organización haya invertido en el desarrollo de esta capacidad interna. La formación del equipo de compras en evaluación social debe cubrir: los principios básicos de los derechos humanos laborales según los Convenios fundamentales de la OIT (trabajo infantil, trabajo forzoso, no discriminación, libertad sindical, condiciones de trabajo decentes), los riesgos sociales más relevantes en las principales categorías de compra del hotel (alimentos y bebidas, textil, amenities, servicios externalizados), las herramientas de evaluación social disponibles y su metodología —ECOVADIS evalúa la gestión ESG general del proveedor a través de un cuestionario online; Sedex/SMETA audita las condiciones de trabajo en la fábrica o instalación del proveedor—, el marco regulatorio europeo emergente de la CSDD y sus implicaciones para el proceso de compras, y los criterios de señales de alerta que deben generar una verificación adicional antes de adjudicar un contrato (precio anormalmente bajo que no puede explicarse por eficiencia, proveedor ubicado en un país con nivel 4-5 en el Índice ITUC, historial de incumplimientos laborales documentados). Esta formación puede complementarse con la participación en grupos de trabajo sectoriales de compras responsables, como los promovidos por SEDEX, la Red Española del Pacto Mundial o la Asociación Española de Responsables de Compras y Abastecimiento (AERCE).",
        weight: 0.25,
        compliance: 42,
        evidenceItems: [
          "Plan de formación en evaluación social y criterios ESG de proveedores para el equipo de compras: contenidos, participantes, duración y fecha de última actualización",
          "Evidencia de uso de herramientas de evaluación social de proveedores (ECOVADIS, Sedex, SMETA u otras) con descripción de la cobertura de proveedores evaluados",
          "Procedimiento documentado para la gestión de señales de alerta en la evaluación social de proveedores (criterios de alerta, proceso de verificación adicional, responsable de decisión)",
          "Participación del equipo de compras en grupos de trabajo de compras responsables o en iniciativas sectoriales de mejora de la cadena de suministro (Red Española Pacto Mundial, AERCE, SEDEX)"
        ],
        regulation: "GRI 414-1 (2016) · Directiva CSDD 2024/1760/UE Art. 7 Prevención · ESRS S2-2 · ECOVADIS Methodology · Sedex SMETA Best Practice Guidance · AERCE Guía de Compras Responsables · Red Española Pacto Mundial ONU"
      }
    ]
  },

  {
    code: "414-2", area: "S", topic: "Evaluación Social Proveedores", risk: "Medium", weight: 0.09,
    title: "Impactos sociales negativos en la cadena de suministro y medidas adoptadas",
    question: "¿Ha identificado el hotel los impactos sociales negativos reales y potenciales en su cadena de suministro mediante evaluaciones formales —auditorías sociales, revisiones documentales o cuestionarios de autoevaluación— y ha adoptado medidas concretas de mitigación, mejora y, cuando es necesario, de remediación para los trabajadores afectados por las prácticas inadecuadas de sus proveedores?",
    metric: "% de proveedores evaluados en los que se identificaron impactos sociales negativos reales o potenciales; % de esos proveedores con plan de mejora acordado y en seguimiento; nº de relaciones comerciales rescindidas por impactos sociales graves no resueltos; nº de trabajadores de proveedores beneficiados por medidas de remediación",
    evidence: "Resultados de auditorías sociales a proveedores (SMETA, SA8000, evaluaciones propias) con hallazgos clasificados por gravedad, planes de acción acordados, registros de seguimiento del cierre de hallazgos, registro de rescisiones de contratos por incumplimiento social, evidencia de medidas de remediación para trabajadores afectados",
    hotelKPI: "% Suppliers with Negative Social Impacts Identified · Supplier CAP Closure Rate (%) · Supply Chain Social Remediation Actions (nº)",
    benchmark: "Plan de acción (CAP) acordado con 100% de proveedores con hallazgos · Tasa de cierre de planes de acción > 80% en 12 meses · 0 proveedores con hallazgos críticos sin respuesta · Proceso de remediación definido para trabajadores afectados",
    compliance: 45,
    details: [
      {
        id: "414-2-a",
        label: "Evaluación de impactos sociales en la cadena de suministro: auditorías, hallazgos y clasificación por gravedad",
        description: "¿Realiza el hotel evaluaciones periódicas del impacto social de sus proveedores activos —mediante auditorías documentales, visitas in-situ, cuestionarios de autoevaluación ECOVADIS o auditorías de tercera parte SMETA— con clasificación de los hallazgos por gravedad (crítico, mayor, menor, buena práctica), y reporta qué porcentaje de los proveedores evaluados presentaron impactos sociales negativos reales o potenciales?",
        guidance: "La evaluación de los proveedores existentes —en contraposición con la evaluación de los nuevos proveedores que cubre el GRI 414-1— es el mecanismo de gestión continua del riesgo social en la cadena de suministro. El GRI 414-2 pide que la organización reporte cuántos de sus proveedores actuales presentan impactos sociales negativos identificados mediante evaluaciones formales. Para los hoteles, la priorización de qué proveedores evaluar debe basarse en una combinación de factores: el volumen de facturación (los proveedores que representan más del 80% del gasto de compras son los más relevantes), el nivel de riesgo social del sector y del país de origen (usando el Índice ITUC y el ILAB para la priorización geográfica y sectorial), y el tipo de trabajadores empleados (el riesgo de impactos sociales es mayor en proveedores con alto uso de trabajo migrante, trabajo estacional o trabajo subcontratado). La clasificación de los hallazgos de la evaluación social por gravedad es esencial para priorizar las respuestas: los hallazgos críticos —violación grave de derechos laborales fundamentales como el trabajo infantil, el trabajo forzoso, condiciones de seguridad que suponen riesgo vital para los trabajadores, o violencia y acoso— requieren una respuesta inmediata y pueden justificar la suspensión de la relación comercial mientras se toman las medidas correctivas; los hallazgos mayores —incumplimientos significativos de la normativa laboral, ausencia de medidas básicas de seguridad, discriminación sistemática— requieren un plan de mejora con plazos estrictos y seguimiento intensivo; y los hallazgos menores —debilidades en la documentación, oportunidades de mejora de buenas prácticas— pueden gestionarse con plazos más amplios.",
        weight: 0.35,
        compliance: 42,
        evidenceItems: [
          "Plan anual de evaluación social de proveedores con criterios de priorización (por volumen de compra, riesgo sectorial/geográfico), metodología de evaluación y cobertura prevista",
          "Resultados de las evaluaciones sociales realizadas en el último año con clasificación de hallazgos por gravedad (crítico, mayor, menor) y por tipo de impacto (condiciones laborales, seguridad, derechos humanos, discriminación)",
          "% de proveedores activos evaluados en el último año, con desglose por categoría de compra y por nivel de riesgo asignado en el mapeo previo",
          "Distribución de hallazgos por tipo de impacto social negativo identificado en los proveedores evaluados (por ejemplo: 15% condiciones salariales, 10% jornada excesiva, 8% ausencia medidas de seguridad, etc.)"
        ],
        regulation: "GRI 414-2 (2016) · Directiva CSDD 2024/1760/UE Art. 6 Identificación Impactos Adversos · ESRS S2-2 paras. 26-30 · SMETA Best Practice Guidance 6.1 · ECOVADIS Methodology Social Pillar · SA8000:2014 · PRNU Principio 17 Debida Diligencia"
      },
      {
        id: "414-2-b",
        label: "Planes de mejora y seguimiento de proveedores con impactos sociales negativos identificados",
        description: "¿Acuerda el hotel planes de acción correctiva (Corrective Action Plans, CAP) con todos los proveedores en los que se identifican impactos sociales negativos, con medidas específicas, responsables, plazos y criterios de cierre verificables, y hace un seguimiento activo de la implementación de esos planes con visitas de verificación o con la actualización del cuestionario de evaluación?",
        guidance: "El plan de acción correctiva (CAP) es el instrumento central de la gestión de los impactos sociales negativos en la cadena de suministro una vez que han sido identificados. Sin un CAP bien estructurado y un seguimiento activo, la evaluación social se convierte en un ejercicio de auditoría sin consecuencias, lo que —como han documentado ampliamente las investigaciones académicas sobre estándares de responsabilidad social voluntarios— no genera mejoras reales en las condiciones de trabajo de los trabajadores de los proveedores. Para los hoteles, la gestión de los CAPs requiere una decisión estratégica sobre el enfoque: el enfoque de 'audit and exit' (auditar y salir de la relación si hay hallazgos) tiene el atractivo de la simplicidad pero tiende a reducir la transparencia (los proveedores aprenden a ocultar los problemas en las auditorías) y puede empeorar la situación de los trabajadores (si el proveedor pierde el contrato, los trabajadores pierden el empleo). El enfoque de 'engage and improve' (identificar, acordar mejoras y acompañar el proceso de mejora) es más laborioso pero genera cambios reales y más duraderos. Para los hoteles, el enfoque de compromiso y mejora es especialmente apropiado para los proveedores locales con los que existe una relación comercial de largo plazo y para las categorías de compra con un mercado de proveedores limitado (donde 'salir' de la relación implicaría comprar a un proveedor alternativo con el mismo o peor nivel de gestión social). El enfoque de desvinculación rápida es apropiado para los proveedores con hallazgos críticos que no demuestren voluntad de mejora o capacidad para implementarla en plazos razonables.",
        weight: 0.35,
        compliance: 45,
        evidenceItems: [
          "Planes de acción correctiva (CAP) acordados con los proveedores con hallazgos significativos: descripción de las medidas, responsable del proveedor, plazos y criterios de verificación del cierre",
          "Tasa de cierre de los planes de acción en plazo (% de medidas acordadas implementadas antes de la fecha acordada) para el conjunto de proveedores con CAP activo",
          "Registro de visitas de verificación in-situ o de actualizaciones de evaluación realizadas para comprobar el avance de los planes de mejora de los proveedores",
          "Análisis de la evolución del perfil de riesgo social de los proveedores evaluados en sucesivos ciclos de evaluación (mejora, estancamiento o deterioro)"
        ],
        regulation: "GRI 414-2 (2016) · Directiva CSDD 2024/1760/UE Art. 7 Prevención y Art. 8 Eliminación de Impactos · ESRS S2-4 paras. 38-41 Acciones y Recursos Cadena de Valor · SMETA CAP Management · PRNU Principio 20 Seguimiento y Verificación · ISO 26000 Cláusula 6.6 Prácticas Laborales"
      },
      {
        id: "414-2-c",
        label: "Remediación para trabajadores afectados y política de desvinculación responsable de proveedores",
        description: "¿Cuenta el hotel con un proceso para asegurar que los trabajadores de sus proveedores que han sido afectados por impactos sociales negativos tienen acceso a vías de remediación adecuadas, y dispone de una política de desvinculación responsable que, cuando es necesario terminar una relación comercial por motivos sociales, minimice los impactos negativos sobre los trabajadores del proveedor afectado?",
        guidance: "La remediación para los trabajadores afectados por prácticas inadecuadas de los proveedores es el componente más avanzado y menos frecuente de la gestión social de la cadena de suministro. El GRI 414-2 introduce este elemento en línea con los Principios Rectores de las Naciones Unidas (Principio 22), que establecen que las empresas deben contribuir a la remediación de los impactos adversos sobre los derechos humanos que hayan causado o a los que hayan contribuido. Para un hotel, la remediación en la cadena de suministro puede tomar varias formas según la naturaleza del impacto identificado: si los trabajadores de un proveedor no recibieron los salarios correctos, la remediación implica que el proveedor devuelva los salarios no pagados; si los trabajadores fueron expuestos a condiciones de trabajo peligrosas que causaron lesiones, la remediación puede incluir la compensación médica y económica; si los trabajadores fueron discriminados en el proceso de contratación o promoción del proveedor, la remediación implica medidas de corrección de esas decisiones. La desvinculación responsable es el otro polo del proceso: cuando el hotel decide terminar una relación comercial por motivos sociales (incumplimiento grave del CCP sin voluntad de mejora), esa decisión puede tener un impacto significativo sobre los trabajadores del proveedor que dependen de ese contrato. Una política de desvinculación responsable —inspirada en los principios del Responsible Business Alliance (RBA) y del IFC— establece un período de transición suficiente, comunicación transparente con el proveedor y, en la medida de lo posible, apoyo a los trabajadores afectados para encontrar alternativas de empleo.",
        weight: 0.30,
        compliance: 38,
        evidenceItems: [
          "Proceso documentado para garantizar el acceso a remediación de los trabajadores de proveedores afectados por impactos sociales negativos identificados (tipo de remediación según el impacto, mecanismo de acceso, seguimiento)",
          "Política de desvinculación responsable de proveedores: período mínimo de preaviso, comunicación transparente, y medidas de apoyo a los trabajadores afectados cuando es posible",
          "Registro de casos de desvinculación de proveedores por motivos sociales en el último año, con descripción del motivo, el proceso seguido y las medidas adoptadas para proteger a los trabajadores afectados",
          "Participación en iniciativas sectoriales o multi-empresa de mejora de las condiciones laborales en la cadena de suministro hotelera (SEDEX, ECOVADIS Community, grupos de trabajo Pacto Mundial)"
        ],
        regulation: "GRI 414-2 (2016) · PRNU Principio 22 Remediación · Directiva CSDD 2024/1760/UE Art. 8 y 9 Remediación y Reclamación · ESRS S2-4 paras. 38-41 · Responsible Business Alliance (RBA) Code of Conduct · IFC Performance Standard 2 Trabajo y Condiciones Laborales · Pacto Global ONU Principio 6"
      }
    ]
  },

  {
    code: "416-1", area: "S", topic: "Seguridad Cliente", risk: "High", weight: 0.13,
    title: "Evaluación de los impactos en la salud y seguridad de los clientes",
    question: "¿Evalúa el hotel sistemáticamente los impactos en la salud y seguridad de los clientes para todas sus categorías de servicios significativas (habitaciones, F&B, SPA, piscinas, eventos)?",
    metric: "% de categorías de servicio con evaluación de salud y seguridad · nº evaluaciones/año · nº no conformidades identificadas y corregidas",
    evidence: "Plan de autoprotección, Plan APPCC, Certificado ISO 22000/HACCP, registros de inspecciones sanitarias, evaluaciones de riesgo de instalaciones acuáticas, análisis de legionelosis",
    hotelKPI: "H&S Assessment Coverage (%) · Non-Conformity Resolution Rate (%)",
    benchmark: "100% servicios significativos evaluados · APPCC certificado · 0 incidentes graves/año · NC resueltas en <30 días",
    compliance: 68,
    details: [
      {
        id: "416-1-a", label: "Evaluación de impactos en seguridad alimentaria (APPCC)",
        description: "¿Dispone el hotel de un sistema APPCC completo, vigente y auditado para todas sus operaciones de producción y servicio de alimentos, con registros de control y acciones correctivas documentadas?",
        guidance: "La seguridad alimentaria es el área de mayor riesgo para la salud del cliente en un hotel. El APPCC (Hazard Analysis and Critical Control Points) es exigido por el Reglamento CE 852/2004. Para hoteles el APPCC debe cubrir: (1) RECEPCIÓN: verificación de temperaturas y estado de envases, documentación de proveedor; (2) ALMACENAMIENTO: control de temperaturas en cámaras, separación de crudos y cocinados, rotación FIFO; (3) ELABORACIÓN: temperaturas de cocción (>65°C en el centro del producto), prevención de contaminación cruzada, higiene del personal; (4) SERVICIO: temperatura del buffet, tiempo máximo de exposición de alimentos, control de alérgenos (Reglamento UE 1169/2011 — 14 alérgenos de declaración obligatoria); (5) LIMPIEZA Y DESINFECCIÓN: programa con productos autorizados y verificación de eficacia. El sistema debe revisarse anualmente o cuando se introduzcan cambios significativos.",
        weight: 0.30, compliance: 72,
        evidenceItems: ["Plan APPCC actualizado con análisis de peligros y límites críticos por PCC", "Registros de temperaturas de cámaras y elaboraciones (diarios, 12 meses)", "Acciones correctivas documentadas ante desviaciones en PCCs", "Certificado de auditoría APPCC externa o informe de auditoría interna"],
        regulation: "GRI 416-1 (2016) · Reglamento CE 852/2004 · Reglamento UE 1169/2011 Alérgenos · ISO 22000:2018 · RD 3484/2000 España"
      },
      {
        id: "416-1-b", label: "Evaluación de seguridad en instalaciones acuáticas y spa",
        description: "¿Realiza el hotel evaluaciones de riesgo específicas para sus instalaciones acuáticas (piscinas, jacuzzis, hammam) incluyendo control de calidad del agua, riesgo de legionelosis, y para las instalaciones de spa?",
        guidance: "Las instalaciones acuáticas y de spa son áreas de alto riesgo. Para piscinas: (1) CALIDAD DEL AGUA: análisis de cloro libre (0,5-2 mg/L), pH (7,2-7,8), turbidez (<0,5 NTU), coliformes fecales (0 UFC/100 mL) conforme al RD 742/2013. Frecuencia mínima: diaria para cloro y pH, periódica para parámetros microbiológicos; (2) LEGIONELLA: los jacuzzis, spas de hidromasaje y sistemas de climatización son de alto riesgo. El RD 487/2022 exige un plan de vigilancia y control específico; (3) RIESGO DE AHOGAMIENTO: supervisión por socorristas titulados, señalización de profundidades, equipos de rescate disponibles. Para el spa: evaluación de riesgos de tratamientos (contraindicaciones), calidad y seguridad de los productos cosméticos (conformidad con Reglamento CE 1223/2009) y formación del personal en la identificación de contraindicaciones.",
        weight: 0.30, compliance: 65,
        evidenceItems: ["Registros diarios de análisis de agua de piscina y análisis microbiológicos", "Plan de Vigilancia y Control Legionelosis (RD 487/2022)", "Certificación de socorristas con titulación vigente", "Evaluación de riesgos de tratamientos de spa con protocolos de contraindicaciones"],
        regulation: "GRI 416-1 (2016) · RD 742/2013 Piscinas España · RD 487/2022 Legionelosis · Reglamento CE 1223/2009 Cosméticos · LPRL Art. 20"
      },
      {
        id: "416-1-c", label: "Plan de autoprotección y gestión de emergencias para huéspedes",
        description: "¿Dispone el hotel de un Plan de Autoprotección aprobado por la autoridad competente, con simulacros periódicos de evacuación, formación del personal y desfibriladores automáticos (DEA) instalados?",
        guidance: "El Plan de Autoprotección (PAU) es exigido por el RD 393/2007 para hoteles. El PAU debe contener: (1) EVALUACIÓN DEL RIESGO: identificación de los riesgos más relevantes (incendio en cocinas, fallo eléctrico, inundación, amenaza terrorista en hoteles de ciudad); (2) MEDIDAS DE PROTECCIÓN: sistemas de detección y extinción de incendios (rociadores automáticos, extintores, BIEs), señalización de vías de evacuación, puertas cortafuego; (3) PROCEDIMIENTOS DE ACTUACIÓN: protocolo de actuación ante incendio, emergencia médica y evacuación, con el papel de cada empleado (Jefe de Emergencia, Jefe de Intervención, Equipos de Primera Intervención y Evacuación); (4) SIMULACROS: al menos un simulacro de evacuación al año con análisis posterior. Los DEAs son obligatorios en establecimientos hoteleros a partir de cierta capacidad en muchas Comunidades Autónomas (Madrid, Cataluña, Valencia, Canarias).",
        weight: 0.40, compliance: 68,
        evidenceItems: ["Plan de Autoprotección aprobado por autoridad competente (con nº de inscripción)", "Registros de simulacros de evacuación del último año con análisis y mejoras", "Inventario de DEAs con revisiones periódicas y certificados de formación del personal", "Formación en primeros auxilios y RCP del personal (% plantilla y fecha)"],
        regulation: "GRI 416-1 (2016) · RD 393/2007 Plan Autoprotección · Normativas autonómicas DEA · LPRL Art. 20"
      }
    ]
  },

  {
    code: "416-2", area: "S", topic: "Seguridad Cliente", risk: "High", weight: 0.11,
    title: "Casos de incumplimiento relativos a la salud y seguridad de los clientes",
    question: "¿Registra y reporta el hotel los casos de incumplimiento de la normativa relativos a la salud y seguridad de los clientes, clasificados por tipo (multas/sanciones, advertencias, incumplimientos de códigos voluntarios)?",
    metric: "Nº total de casos de incumplimiento/año · nº multas en salud y seguridad · nº incidentes de clientes",
    evidence: "Registros de inspecciones de sanidad/turismo, expedientes sancionadores, libro de reclamaciones, actas de no conformidad, registros de incidentes de clientes",
    hotelKPI: "Regulatory Non-Compliance Rate · Customer Safety Incident Rate (por 1.000 estancias)",
    benchmark: "0 multas/sanciones en salud y seguridad · 0 intoxicaciones alimentarias · <2 incidentes/1.000 estancias",
    compliance: 78,
    details: [
      {
        id: "416-2-a", label: "Incumplimientos normativos con multa o sanción",
        description: "¿Registra el hotel todos los incumplimientos de la normativa de salud y seguridad de clientes que hayan derivado en multas o sanciones, con descripción del incumplimiento, la sanción y las acciones correctivas?",
        guidance: "El GRI 416-2 requiere divulgar los incumplimientos normativos, incluyendo los más graves. Para hoteles las principales normativas cuyo incumplimiento puede derivar en sanción son: (1) Normativa sanitaria alimentaria (Reglamento CE 852/2004): las inspecciones de salud pública pueden detectar deficiencias en el APPCC o contaminación microbiológica de alimentos, con sanciones de hasta 600.000€ en los casos más graves y publicidad de la sanción ('lista negra'); (2) Normativa de piscinas (RD 742/2013): análisis de agua fuera de parámetros, ausencia de socorristas; (3) Normativa de legionelosis (RD 487/2022): ausencia de plan de vigilancia, incumplimiento de análisis periódicos; (4) Normativa de prevención de incendios: deficiencias en el PAU o en los sistemas de detección/extinción. El GRI 416-2 clasifica los incumplimientos en tres categorías: con multa, con advertencia (sin multa pero con requerimiento de mejora), e incumplimientos de códigos voluntarios.",
        weight: 0.35, compliance: 80,
        evidenceItems: ["Registro de expedientes sancionadores en salud y seguridad del cliente", "Actas de inspección de sanidad con deficiencias detectadas y plazos de corrección", "Seguimiento del estado de corrección de las no conformidades", "Análisis de causas raíz con plan de prevención de recurrencia"],
        regulation: "GRI 416-2 (2016) · Reglamento CE 852/2004 · RD 742/2013 Piscinas · Ley 17/2011 Seguridad Alimentaria España"
      },
      {
        id: "416-2-b", label: "Incidentes de clientes y gestión de reclamaciones",
        description: "¿Registra y analiza el hotel todos los incidentes de seguridad y salud que afectan a clientes (accidentes en instalaciones, intoxicaciones, alergias, lesiones en spa) y dispone de un proceso de gestión de reclamaciones transparente?",
        guidance: "Para hoteles los incidentes más frecuentes de salud y seguridad del cliente son: (1) RESBALONES Y CAÍDAS: en piscinas, terrazas mojadas, baños, escaleras — principal causa de accidentes en hoteles; requiere inspección periódica del estado de los suelos y señalización adecuada; (2) INTOXICACIONES ALIMENTARIAS: los brotes colectivos pueden afectar a muchos huéspedes; su prevención se basa en el APPCC y en el control riguroso de temperaturas; (3) REACCIONES ALÉRGICAS: debidas a información incorrecta sobre alérgenos en el menú (Reglamento 1169/2011); el personal debe estar formado para responder a preguntas de huéspedes con alergias; (4) ACCIDENTES EN SPA Y FITNESS: lesiones por uso incorrecto de equipos, reacciones a tratamientos, quemaduras por solárium. El proceso de gestión de reclamaciones debe incluir: canal claro (libro de reclamaciones físico, formulario web), tiempo de respuesta comprometido (<24-48h para reclamaciones graves), y análisis de tendencias.",
        weight: 0.35, compliance: 75,
        evidenceItems: ["Registro de incidentes de clientes por tipo (accidentes, intoxicaciones, alergias)", "Tasa de incidentes por 1.000 estancias con evolución histórica", "Procedimiento documentado de gestión de reclamaciones con tiempos de respuesta", "Análisis anual de causas de reclamaciones y no conformidades en salud del cliente"],
        regulation: "GRI 416-2 (2016) · Reglamento UE 1169/2011 Alérgenos · Ley 7/2017 Resolución Alternativa de Conflictos · RD Libro de Reclamaciones"
      },
      {
        id: "416-2-c", label: "Tendencia histórica y objetivos de reducción de incidentes",
        description: "¿Presenta el hotel la evolución histórica de incidentes de salud y seguridad de clientes (mínimo 3 años), analiza tendencias y ha fijado objetivos de reducción?",
        guidance: "La tendencia histórica de incidentes es el indicador más revelador de la madurez del sistema de gestión de seguridad para huéspedes. Los KPIs más relevantes son: (1) Tasa de incidentes de clientes = nº incidentes × 1.000 / nº estancias — permite comparar entre períodos y con benchmarks sectoriales; (2) Tasa de reclamaciones sanitarias = nº reclamaciones × 1.000 / nº cubiertos servidos — especialmente relevante para restaurantes y catering de eventos; (3) Nº de intoxicaciones alimentarias — objetivo cero, con protocolo de comunicación y gestión cuando ocurren (incluyendo notificación a la autoridad sanitaria conforme a la Ley 17/2011); (4) Tiempo medio de resolución de reclamaciones de seguridad (objetivo <24h para incidentes graves). Un hotel que no tenga ningún incidente en un año debe comunicarlo explícitamente: 'no se han identificado incumplimientos de la normativa ni incidentes de seguridad del cliente en el período' — como exige el GRI 416-2-b.",
        weight: 0.30, compliance: 72,
        evidenceItems: ["Serie histórica de incidentes de seguridad de clientes (≥3 años) por categoría", "Comparativa de tasa de incidentes con benchmarks sectoriales", "Objetivo de reducción de incidentes con hitos anuales", "Declaración explícita de 0 incumplimientos normativos si aplica (GRI 416-2-b)"],
        regulation: "GRI 416-2 (2016) · HOTREC Safety Benchmarks · Ley 17/2011 Seguridad Alimentaria España · ODS 3.4"
      }
    ]
  },

  {
    code: "417-1", area: "G", topic: "Marketing y Etiquetado", risk: "Medium", weight: 0.09,
    title: "Requisitos de información sobre productos y servicios",
    question: "¿Dispone el hotel de procedimientos documentados para garantizar que la información proporcionada a los huéspedes y clientes sobre sus productos y servicios —incluyendo la composición de los platos y bebidas, los alérgenos, las características de sostenibilidad, los precios y condiciones de contratación, y las prestaciones de los servicios ofrecidos— es completa, veraz, no engañosa y conforme a la normativa aplicable (Reglamento 1169/2011, Ley de Defensa de los Consumidores, normativa de turismo)?",
    metric: "% de menús y cartas con información completa de alérgenos conforme al Reglamento 1169/2011; % de reclamaciones de clientes por información incorrecta o engañosa sobre productos o servicios; nº de incumplimientos normativos en materia de información al consumidor detectados en inspecciones",
    evidence: "Cartas y menús con información de alérgenos, procedimiento de gestión de alérgenos (APPCC), condiciones generales de contratación de los servicios hoteleros, tarifas y precios publicados en canales de distribución, fichas técnicas de los productos de amenities con composición, certificaciones de sostenibilidad verificadas",
    hotelKPI: "Allergen Information Compliance Rate (%) · Customer Complaints on Product Information (nº) · Sustainability Claims Verification Rate (%)",
    benchmark: "100% de platos con alérgenos identificados conforme al Reglamento 1169/2011 · 0 reclamaciones fundadas por información engañosa · 100% de claims de sostenibilidad verificados externamente · Precios publicados con todos los impuestos y tasas incluidos",
    compliance: 68,
    details: [
      {
        id: "417-1-a",
        label: "Información sobre alérgenos en alimentos y bebidas: cumplimiento del Reglamento 1169/2011 y protocolos de seguridad alimentaria",
        description: "¿Garantiza el hotel que todos los huéspedes y clientes de sus servicios de restauración tienen acceso a información completa, actualizada y comprensible sobre los 14 alérgenos de declaración obligatoria en todos los platos, bebidas y menús que oferta —conforme al Reglamento (UE) 1169/2011 y al Real Decreto 1245/2022— con procedimientos documentados de gestión de alérgenos en cocina para prevenir la contaminación cruzada y proteger a los clientes con alergias e intolerancias alimentarias?",
        guidance: "La información sobre alérgenos en los servicios de restauración hotelera es una obligación legal de primer orden en la Unión Europea desde la entrada en vigor del Reglamento 1169/2011 sobre la información alimentaria facilitada al consumidor, reforzado en España por el Real Decreto 1245/2022 sobre información alimentaria en establecimientos no envasados. Los 14 alérgenos de declaración obligatoria son: cereales con gluten (trigo, centeno, cebada, avena), crustáceos, huevos, pescado, cacahuetes, soja, leche (incluyendo lactosa), frutos de cáscara (almendras, avellanas, nueces, anacardos, pacanas, nueces de Brasil, pistachos, nueces de macadamia), apio, mostaza, semillas de sésamo, dióxido de azufre y sulfitos (>10 mg/kg o >10 mg/l), altramuces y moluscos. Para un hotel con oferta gastronómica compleja —múltiples restaurantes, servicio de banquetes y eventos, minibar, servicio de habitaciones, desayuno buffet— el cumplimiento del Reglamento 1169/2011 requiere un sistema riguroso de gestión de alérgenos integrado en el plan APPCC: fichas técnicas de todas las recetas con los alérgenos presentes, procedimientos de cocina para prevenir la contaminación cruzada (superficies, utensilios, aceites de fritura dedicados para celíacos), formación del personal de sala y de cocina para responder a las preguntas de los clientes con alergia, y un sistema de actualización de la información cuando cambian las recetas o los proveedores de ingredientes. El riesgo legal de un incumplimiento en esta área es significativo: una reacción alérgica grave en un cliente del hotel por información inadecuada sobre alérgenos puede generar una responsabilidad civil y penal de consecuencias muy serias para el establecimiento.",
        weight: 0.40,
        compliance: 72,
        evidenceItems: [
          "Fichas técnicas de todas las recetas con los 14 alérgenos identificados y actualizadas con los ingredientes de los proveedores actuales",
          "Cartas, menús y documentación del buffet con información de alérgenos disponible para los clientes (en papel, en pantalla o a solicitud del cliente con protocolo documentado)",
          "Procedimiento de gestión de alérgenos en cocina integrado en el APPCC: prevención de contaminación cruzada, utensilios dedicados, aceites separados, protocolo de comunicación cocinero-cliente",
          "Registro de formación en gestión de alérgenos de todo el personal de sala y cocina, con evaluación de conocimiento y periodicidad de actualización"
        ],
        regulation: "GRI 417-1 (2016) · Reglamento (UE) 1169/2011 Información Alimentaria Art. 21-44 · RD 1245/2022 Información Alérgenos España · Reglamento (CE) 178/2002 Seguridad Alimentaria · ESRS G1 · Ley 7/2022 Residuos · Guía AESAN Alérgenos en Hostelería · ISO 22000:2018 Seguridad Alimentaria"
      },
      {
        id: "417-1-b",
        label: "Veracidad de las comunicaciones de sostenibilidad y prevención del greenwashing en la oferta hotelera",
        description: "¿Verifica el hotel que todas las afirmaciones de sostenibilidad que utiliza en sus comunicaciones de marketing —tanto en las relativas a las características ambientales del establecimiento (energías renovables, gestión de residuos, biodiversidad) como en las relativas a las características sociales de su oferta (comercio justo, producto local, turismo responsable)— están respaldadas por evidencia verificable y son conformes con las directrices de la Directiva de Green Claims de la UE para prevenir el greenwashing?",
        guidance: "El greenwashing —la comunicación de atributos de sostenibilidad falsos, exagerados o sin respaldo— es uno de los riesgos reputacionales y legales más relevantes para el sector hotelero en el contexto del GRI 417-1. La Directiva europea de Green Claims (propuesta de la Comisión en 2023, en proceso de aprobación), que acompaña a la Directiva Empowering Consumers for the Green Transition (Directiva 2024/825/UE), establecerá en toda la UE requisitos estrictos de verificación y fundamentación para las afirmaciones ambientales utilizadas en el marketing: las empresas deberán acreditar que sus afirmaciones están basadas en evidencia científica sólida, que son verificadas por un tercero independiente antes de su publicación, y que no son comparativas sin base metodológica. Para un hotel, las afirmaciones de sostenibilidad más frecuentes —y más susceptibles de greenwashing— son las siguientes. La afirmación de usar '100% energía renovable': solo es verificable si el hotel puede acreditar mediante Garantías de Origen o un contrato PPA que toda su electricidad procede de fuentes renovables, no si simplemente compra GdOs del mercado spot sin verificar la adicionalidad. La afirmación de ser 'neutro en carbono' o 'carbon zero': requiere una metodología de cálculo verificada de las emisiones de Scope 1, 2 y 3, unas reducciones verificadas de esas emisiones, y la compensación de las emisiones residuales con créditos de carbono de alta calidad verificados por Gold Standard o VCS. La afirmación de usar 'productos locales': requiere una definición de 'local' con criterios geográficos verificables (distancia máxima, origen certificado). La afirmación de tener certificación sostenible: solo es válida si el certificado está vigente y emitido por un organismo acreditado reconocido (Green Key, Travelife, Biosphere).",
        weight: 0.35,
        compliance: 62,
        evidenceItems: [
          "Listado de todas las afirmaciones de sostenibilidad utilizadas en los materiales de marketing del hotel con la evidencia de respaldo de cada una (certificado, datos verificados, metodología de cálculo)",
          "Procedimiento interno de verificación de las afirmaciones de sostenibilidad antes de su publicación (quién valida, qué documentación se requiere, cómo se actualiza cuando cambia la situación)",
          "Certificaciones de sostenibilidad vigentes (Green Key, Travelife, Biosphere, ISO 14001, BREEAM, etc.) con fecha de expedición, organismo certificador y próxima fecha de auditoría de renovación",
          "Evidencia de que las afirmaciones sobre el origen de los productos (local, orgánico, comercio justo) están respaldadas por documentos verificables (facturas con origen, certificados de producto)"
        ],
        regulation: "GRI 417-1 (2016) · Directiva UE Green Claims (2024) · Directiva UE 2024/825 Empowering Consumers · Ley 7/2022 Residuos España (publicidad ambiental engañosa) · CNMC Guía Buenas Prácticas Publicidad Medioambiental · ESRS G1 · ISO 14021 Autodeclaraciones Medioambientales · Green Key Criteria · Travelife Gold Standard"
      },
      {
        id: "417-1-c",
        label: "Transparencia en los precios, condiciones de contratación y políticas de cancelación: cumplimiento de la normativa de consumidores y turismo",
        description: "¿Garantiza el hotel que los precios publicados en todos sus canales de distribución —web propia, OTAs, central de reservas, tarifas corporativas— incluyen todos los impuestos, tasas y recargos obligatorios, que las condiciones generales de contratación y las políticas de cancelación son claras, accesibles y conformes con la Ley General para la Defensa de los Consumidores (LGDCU) y la normativa turística autonómica, y que no utiliza prácticas de precios dinámicos que puedan considerarse engañosas o abusivas?",
        guidance: "La transparencia en los precios y las condiciones de contratación de los servicios hoteleros es una obligación legal y un elemento clave de la confianza del cliente en el sector turístico. Para un hotel, el cumplimiento de las obligaciones de información al consumidor en materia de precios requiere: la publicación de precios con todos los impuestos incluidos (IVA al 10% en España para servicios hoteleros, tasas turísticas municipales o autonómicas donde apliquen como en Baleares, Cataluña o Canarias, tasas de city tax en destinos europeos como Ámsterdam, París o Roma), la indicación clara del régimen de alojamiento incluido (solo alojamiento, AD, MP, PC, todo incluido) con descripción de lo que incluye cada régimen, las condiciones de cancelación expresadas en términos claros y con los plazos explícitos en días (no en conceptos ambiguos como 'con antelación suficiente'), el derecho de desistimiento en las contrataciones a distancia (reservas online) conforme a la Directiva 2011/83/UE sobre derechos de los consumidores, y la ausencia de cargos adicionales sorpresa (resort fees, spa fees, service charges) que no estén claramente indicados antes de la confirmación de la reserva. Las prácticas de dynamic pricing —precios que varían en tiempo real en función de la demanda, el momento de la búsqueda o el dispositivo utilizado— son legítimas si se publican de forma transparente, pero pueden ser consideradas prácticas engañosas si el hotel utiliza técnicas de urgencia artificial (falsa escasez de habitaciones, cuentas atrás con información incorrecta) que distorsionan la decisión del consumidor.",
        weight: 0.25,
        compliance: 72,
        evidenceItems: [
          "Verificación de que los precios publicados en la web propia del hotel incluyen IVA y tasas turísticas aplicables, con captura de pantalla o evidencia del último período de verificación",
          "Condiciones generales de contratación y política de cancelación publicadas en la web y en el motor de reservas, con verificación de su conformidad con la LGDCU y la normativa turística autonómica",
          "Procedimiento de verificación de la consistencia de precios y condiciones en todos los canales de distribución (web propia, Booking, Expedia, GDS), con frecuencia de revisión documentada",
          "Registro de reclamaciones de clientes por información incorrecta sobre precios o condiciones de contratación en el último año, con análisis de las causas y medidas adoptadas"
        ],
        regulation: "GRI 417-1 (2016) · LGDCU Real Decreto Legislativo 1/2007 · Directiva UE 2011/83 Derechos Consumidores (Derecho de Desistimiento) · Directiva UE 2005/29 Prácticas Comerciales Desleales · Decreto Turismo Autonómico (varía por CCAA) · Ley Turismo Balear, Ley Turismo Cataluña, etc. · CNMC Vigilancia Mercado Digital · ESRS G1"
      }
    ]
  },

  {
    code: "417-2", area: "G", topic: "Marketing y Etiquetado", risk: "Low", weight: 0.07,
    title: "Incidentes de incumplimiento relacionados con la información y el etiquetado de productos y servicios",
    question: "¿Registra y reporta el hotel los incidentes de incumplimiento de la normativa sobre información y etiquetado de sus productos y servicios —incluyendo las sanciones, advertencias y reclamaciones fundadas de organismos reguladores (AESAN, CNMC, agencias de consumo autonómicas) y de los propios clientes— con análisis de las causas y medidas correctivas implementadas para prevenir la recurrencia?",
    metric: "Nº de incidentes de incumplimiento de normativa de información/etiquetado detectados por inspecciones externas; nº de sanciones económicas por incumplimiento normativo en información al consumidor; nº de reclamaciones fundadas de clientes por información incorrecta o engañosa",
    evidence: "Actas de inspección de organismos reguladores (AESAN, agencias de consumo, inspección de turismo) con hallazgos de información, registro de sanciones económicas, registro de reclamaciones de clientes con código de causa 'información incorrecta', estadísticas del Libro de Reclamaciones o de la plataforma de ODR (Online Dispute Resolution)",
    hotelKPI: "Regulatory Non-Compliance Incidents (nº) · Fines for Labelling/Information Non-Compliance (€) · Founded Customer Claims on Information (nº)",
    benchmark: "0 sanciones por incumplimiento normativo en información al consumidor · <0.1% tasa de reclamaciones fundadas por información incorrecta sobre ventas totales · Plan de verificación de cumplimiento normativo de información realizado anualmente",
    compliance: 75,
    details: [
      {
        id: "417-2-a",
        label: "Registro y análisis de incidentes de incumplimiento normativo en información al consumidor",
        description: "¿Mantiene el hotel un registro sistemático de los incidentes de incumplimiento de la normativa de información y etiquetado detectados —tanto por los organismos reguladores externos (AESAN, agencias autonómicas de consumo, inspección de turismo) como por el sistema de control interno del hotel— con análisis de la causa raíz de cada incumplimiento y seguimiento de las medidas correctivas implementadas?",
        guidance: "El GRI 417-2 es un divulgador de transparencia sobre el desempeño real del hotel en materia de información al consumidor: exige reportar no solo los sistemas que se tienen para garantizar la información correcta (que es lo que cubre el GRI 417-1) sino los fallos concretos que se han producido. Para un hotel, los incidentes de incumplimiento normativo en información pueden generarse en múltiples frentes. En el ámbito de la seguridad alimentaria y los alérgenos, las inspecciones de la Agencia Española de Seguridad Alimentaria y Nutrición (AESAN) y de las autoridades sanitarias autonómicas pueden detectar ausencias de información sobre alérgenos en los menús, prácticas de cocina que generan contaminación cruzada con alérgenos, o fichas técnicas de recetas desactualizadas. En el ámbito del turismo, las inspecciones de las consejerías de turismo autonómicas pueden detectar incumplimientos en la publicación de precios, en las condiciones de cancelación, en la clasificación y categorización del establecimiento o en la información sobre los servicios ofertados. En el ámbito del marketing digital, la CNMC puede identificar prácticas de precios dinámicos engañosas, comunicaciones comerciales sin identificar correctamente su carácter publicitario o claims de sostenibilidad sin respaldo. Registrar todos estos incidentes —independientemente de si generaron sanción económica o solo un requerimiento de corrección— y analizarlos para identificar patrones sistémicos es la práctica de gestión más valiosa para prevenir recurrencias.",
        weight: 0.40,
        compliance: 78,
        evidenceItems: [
          "Registro de incidentes de incumplimiento normativo en información y etiquetado del último año: tipo de incumplimiento, fecha de detección, órgano detector (interno/externo), normativa infringida",
          "Resoluciones de organismos reguladores (AESAN, agencias de consumo, inspección turismo) recibidas en el último año, con descripción del incumplimiento y la medida exigida",
          "Registro de sanciones económicas por incumplimientos en información al consumidor en el último año, con importe, concepto y estado de la impugnación si aplica",
          "Análisis de causas raíz de los incumplimientos detectados y plan de corrección implementado con evidencia de su efectividad"
        ],
        regulation: "GRI 417-2 (2016) · Reglamento (UE) 1169/2011 · RD 1245/2022 · LGDCU · Ley 7/1996 Ordenación Comercio Minorista · Normativas de Turismo Autonómicas · Directiva 2005/29/CE Prácticas Comerciales Desleales · ESRS G1 paras. 60-68 · CNMC Procedimientos Sancionadores"
      },
      {
        id: "417-2-b",
        label: "Reclamaciones de clientes por información incorrecta o engañosa: análisis y mejora del sistema de información",
        description: "¿Analiza el hotel las reclamaciones de los clientes relacionadas con información incorrecta o engañosa sobre los productos y servicios ofertados —incluyendo las reclamaciones sobre la descripción de las habitaciones o instalaciones, las características de los servicios contratados, las condiciones de los paquetes turísticos, o la composición de los alimentos— como fuente de información para mejorar la calidad y precisión de sus comunicaciones?",
        guidance: "Las reclamaciones de los clientes por información incorrecta o engañosa son un indicador valioso del gap entre la comunicación del hotel y la experiencia real del cliente. Cuando un huésped reclama porque la habitación no tenía las vistas que se mostraban en las fotos de la web, o porque el restaurante tenía un plato con gluten etiquetado incorrectamente como sin gluten, o porque el precio final fue superior al publicado por la adición de tasas no indicadas, están señalando un fallo concreto en el sistema de información del hotel. El GRI 417-2 espera que la organización trate estas reclamaciones no solo como incidentes individuales a resolver, sino como señales sistémicas que revelan debilidades estructurales en los procesos de información al cliente. Para ello, el sistema de gestión de reclamaciones del hotel debe categorizar las reclamaciones por tipo (incluyendo la categoría 'información incorrecta o engañosa' como una categoría específica), analizar la frecuencia y los patrones de las reclamaciones de esta categoría, y hacer seguimiento de las acciones de mejora implementadas como resultado de los análisis. La plataforma de ODR (Online Dispute Resolution) de la Comisión Europea —accesible en ec.europa.eu/odr— y el Libro de Reclamaciones físico (obligatorio en los establecimientos turísticos en España) son las dos vías formales de reclamación que generan el registro más trazable. Las valoraciones en plataformas de reputación online (TripAdvisor, Booking, Google) no son reclamaciones formales pero contienen información valiosa sobre la percepción de la información del hotel por parte de los clientes.",
        weight: 0.35,
        compliance: 72,
        evidenceItems: [
          "Estadística de reclamaciones de clientes del último año con categorización por tipo, incluyendo la categoría específica de 'información incorrecta o engañosa sobre productos o servicios'",
          "Análisis semestral de las reclamaciones de información incorrecta con identificación de los productos, servicios o canales que generan más reclamaciones de este tipo",
          "Acciones de mejora del sistema de información implementadas como resultado del análisis de reclamaciones, con evidencia de reducción de la incidencia en los períodos siguientes",
          "Registro de casos tramitados a través del Libro de Reclamaciones físico y de la plataforma ODR de la UE en el último año, con estado de resolución"
        ],
        regulation: "GRI 417-2 (2016) · LGDCU Art. 21-35 Derecho a la Información · Plataforma ODR Comisión Europea ec.europa.eu/odr · RD 1203/2010 Libro de Reclamaciones Establecimientos Turísticos · ESRS G1 · ISO 10002:2018 Gestión de Reclamaciones de Clientes · Directiva 2013/11/UE Resolución Alternativa de Litigios"
      },
      {
        id: "417-2-c",
        label: "Programa de verificación proactiva del cumplimiento normativo en información y etiquetado",
        description: "¿Realiza el hotel verificaciones internas periódicas del cumplimiento de la normativa de información y etiquetado —incluyendo revisiones de los menús y cartas por alérgenos, verificaciones de la información publicada en los canales digitales, auditorías de las condiciones generales de contratación y políticas de cancelación— para identificar y corregir de forma proactiva los incumplimientos antes de que sean detectados por las autoridades o generen reclamaciones de clientes?",
        guidance: "La verificación proactiva del cumplimiento normativo en información y etiquetado es el nivel de madurez más alto en la gestión del GRI 417-2: en lugar de esperar a que los incumplimientos sean detectados por las inspecciones externas o por las reclamaciones de los clientes, el hotel los identifica y corrige internamente de forma sistemática. Para un hotel con oferta gastronómica, esta verificación proactiva debe incluir: la revisión periódica (al menos semestral, o cuando cambia un proveedor de ingredientes) de las fichas de alérgenos de todas las recetas para garantizar que están actualizadas con los ingredientes actuales; la verificación trimestral de que la información de alérgenos publicada en las cartas y menús coincide con las fichas técnicas de cocina; la verificación anual de las condiciones generales de contratación publicadas en la web para garantizar su conformidad con la normativa de consumidores vigente; y la revisión regular (al menos mensual) de los precios publicados en todos los canales de distribución para detectar discrepancias o la omisión de tasas obligatorias. Este programa de verificación proactiva es tanto más relevante cuanto más compleja es la oferta del hotel y cuanto más dinámicos son los canales de distribución utilizados. En el contexto de los algoritmos de Revenue Management que ajustan precios en tiempo real, la verificación de que los precios publicados son siempre con impuestos incluidos y sin cargos ocultos es especialmente relevante.",
        weight: 0.25,
        compliance: 65,
        evidenceItems: [
          "Plan de verificación interna del cumplimiento normativo en información y etiquetado con alcance (alérgenos, precios, condiciones, marketing), frecuencia y responsables",
          "Resultados de las verificaciones internas del último año con hallazgos identificados, medidas correctivas implementadas y fecha de corrección verificada",
          "Evidencia del proceso de actualización de la información de alérgenos en cartas y menús cuando hay cambio de proveedor o de receta (registro de las actualizaciones realizadas en el año)",
          "Calendario de revisión de las condiciones generales de contratación y de la política de cancelación, con fecha de la última revisión y del próximo vencimiento"
        ],
        regulation: "GRI 417-2 (2016) · Reglamento (UE) 1169/2011 · RD 1245/2022 · LGDCU · Directiva UE 2024/825 Empowering Consumers · ESRS G1 · ISO 22000:2018 · AESAN Guía APPCC Alérgenos · Decreto de precios turísticos por CCAA"
      }
    ]
  },

  {
    code: "417-3", area: "G", topic: "Marketing y Etiquetado", risk: "Low", weight: 0.07,
    title: "Incidentes de incumplimiento relacionados con las comunicaciones de marketing",
    question: "¿Registra y reporta el hotel los incidentes de incumplimiento de la normativa sobre comunicaciones de marketing —incluyendo la publicidad engañosa, el uso no consentido de datos de clientes para marketing directo, las prácticas de precios dinámicos consideradas desleales por la CNMC, y las comunicaciones de sostenibilidad (green claims) sin respaldo verificable— con análisis de causas y medidas correctivas adoptadas?",
    metric: "Nº de incidentes de incumplimiento en comunicaciones de marketing detectados por organismos reguladores (CNMC, AUTOCONTROL, AEPD) o por reclamaciones formales; nº de sanciones económicas por comunicaciones de marketing incumplidas; tasa de consentimiento de marketing por correo electrónico (opt-in) sobre base de contactos total",
    evidence: "Resoluciones de la CNMC o AUTOCONTROL sobre publicidad del hotel, sanciones de la AEPD por email marketing sin consentimiento, estadísticas del sistema de consentimiento de email marketing (tasa de opt-in y opt-out), resultados de auditorías de conformidad de comunicaciones de marketing con la normativa aplicable",
    hotelKPI: "Marketing Compliance Incidents (nº) · Email Consent Opt-In Rate (%) · Green Claim Substantiation Rate (%) · Marketing Fines (€)",
    benchmark: "0 sanciones por publicidad engañosa o marketing sin consentimiento · Tasa de opt-in en email marketing > 85% · 100% de green claims con evidencia verificable · Auditoría de conformidad de marketing realizada anualmente",
    compliance: 70,
    details: [
      {
        id: "417-3-a",
        label: "Cumplimiento del RGPD y la LSSI en marketing digital: consentimiento, gestión de cookies y opt-out",
        description: "¿Garantiza el hotel que todas sus comunicaciones de marketing digital —email marketing, SMS, notificaciones push, publicidad personalizada basada en cookies— se realizan con el consentimiento previo, explícito e informado de los destinatarios conforme al RGPD y a la Ley de Servicios de la Sociedad de la Información (LSSI), con sistemas de opt-out accesibles, registros de consentimiento auditables y un sistema de gestión de cookies conforme a la Guía de la AEPD de 2023?",
        guidance: "El marketing digital en el sector hotelero tiene una intensidad especialmente alta: los hoteles recopilan datos de contacto de sus clientes en el proceso de reserva y utilizan esos datos para enviar comunicaciones de marketing antes y después de la estancia (confirmaciones, upselling antes del check-in, encuestas de satisfacción, ofertas especiales para la próxima visita, newsletters del programa de fidelización). El marco regulatorio de este marketing digital está definido por el RGPD (para el tratamiento de datos personales con fines de marketing) y por la LSSI Art. 21 (para el envío de comunicaciones comerciales por vía electrónica). Los requisitos más relevantes son los siguientes. Para el email marketing: el consentimiento debe ser previo, explícito e inequívoco —no basta con incluir en las condiciones de contratación una cláusula de adhesión al newsletter— y debe poderse revocar en cualquier momento de forma sencilla mediante un enlace de baja visible en cada comunicación. El sistema de gestión de correo electrónico del hotel debe poder registrar cuándo dio cada cliente su consentimiento, mediante qué mecanismo y en qué canal, y cuándo lo revocó si es el caso. Para las cookies: la web del hotel debe implementar un sistema de consentimiento de cookies conforme a la Guía de Uso de las Cookies de la AEPD (2023), que requiere que el usuario pueda aceptar, rechazar o personalizar el uso de cookies antes de que se activen las cookies no estrictamente necesarias. El uso de cookies de marketing o de remarketing (para mostrar anuncios del hotel en otras webs a los usuarios que han visitado la web del hotel) requiere el consentimiento específico del usuario para ese fin.",
        weight: 0.35,
        compliance: 72,
        evidenceItems: [
          "Sistema de gestión del consentimiento de email marketing: plataforma utilizada, mecanismo de obtención del consentimiento, registro de opt-in/opt-out y tasa de consentimiento activo sobre la base total de contactos",
          "Banner de cookies de la web del hotel conforme a la Guía AEPD 2023: opciones de aceptar, rechazar y personalizar disponibles, y descripción de las cookies de marketing y su finalidad",
          "Política de privacidad publicada en la web del hotel con descripción clara del tratamiento de datos con fines de marketing, base jurídica del tratamiento y derechos del usuario",
          "Estadísticas de opt-out de email marketing del último año: tasa de bajas, tiempo medio de procesamiento de la solicitud de baja y evidencia de que no se vuelve a enviar comunicaciones a quienes se dieron de baja"
        ],
        regulation: "GRI 417-3 (2016) · RGPD Art. 6.1.a y Art. 7 Consentimiento · LSSI Art. 21 Comunicaciones Comerciales · Guía AEPD Uso de Cookies 2023 · Directiva ePrivacy 2002/58/CE · ESRS G1 · ISO 27001 Seguridad de la Información · CNMC Código de Conducta Publicidad Digital · AUTOCONTROL Código de Conducta Publicidad"
      },
      {
        id: "417-3-b",
        label: "Publicidad veraz y no engañosa: verificación de afirmaciones y prevención de prácticas desleales",
        description: "¿Verifica el hotel que sus materiales y comunicaciones publicitarias —en todos los canales y formatos, incluyendo la web, redes sociales, OTAs, materiales impresos y comunicaciones a prensa— son veraces, no engañosas y no omiten información material que pueda afectar a la decisión de compra del consumidor, conforme a la Ley de Competencia Desleal y a la Ley General de Publicidad, y dispone de un proceso de aprobación interna de contenidos con verificación de la veracidad de las afirmaciones?",
        guidance: "La publicidad del sector hotelero tiene características particulares que la hacen especialmente susceptible de incumplimientos normativos. La brecha entre la imagen publicitaria y la experiencia real del cliente es una fuente constante de decepción y reclamación: fotos de habitaciones que no corresponden al tamaño real, imágenes de vistas que están bloqueadas por edificios, descripciones de instalaciones que no existen o están en renovación. La Directiva 2005/29/CE sobre prácticas comerciales desleales —transpuesta en España en la Ley de Competencia Desleal y en la LGDCU— prohíbe tanto las prácticas engañosas (que contienen información falsa o que omiten información relevante) como las prácticas agresivas (que ejercen presión indebida sobre el consumidor, como los mensajes de urgencia artificial '¡Solo queda 1 habitación!'). Para el sector hotelero, los riesgos de incumplimiento más frecuentes en publicidad son: la presentación de habitaciones en fotos con ángulos o técnicas de fotografía que exageran el tamaño real, la omisión de información sobre obras en curso que afectan a las instalaciones o a las vistas, las técnicas de urgencia artificial en el motor de reservas que inflan artificialmente la percepción de escasez, los precios publicados sin impuestos o con tasas no indicadas hasta el final del proceso de reserva, y las afirmaciones de sostenibilidad sin verificación (greenwashing). La implementación de un proceso de aprobación interna de contenidos publicitarios —con revisión de la veracidad de las afirmaciones, consistencia entre los medios utilizados, y conformidad con la normativa aplicable— es la medida preventiva más efectiva.",
        weight: 0.35,
        compliance: 68,
        evidenceItems: [
          "Proceso documentado de aprobación interna de contenidos publicitarios: pasos de revisión, responsables, criterios de verificación de veracidad y conformidad normativa",
          "Evidencia de la actualización de los materiales publicitarios cuando cambian las instalaciones (obras, cambios de categoría, nuevos servicios): registro de actualizaciones de la web, OTAs y materiales impresos",
          "Análisis de las reclamaciones de clientes por brecha entre la publicidad y la experiencia real (descripción incorrecta de las instalaciones, fotos no representativas) con acciones correctivas",
          "Resultado de la última auditoría de conformidad de las comunicaciones de marketing con la normativa de publicidad y de la Directiva 2005/29/CE sobre prácticas comerciales desleales"
        ],
        regulation: "GRI 417-3 (2016) · Ley 3/1991 Competencia Desleal Arts. 5-7 Prácticas Engañosas · Ley 34/1988 General de Publicidad · Directiva 2005/29/CE Prácticas Comerciales Desleales · LGDCU Arts. 19-21 · AUTOCONTROL Código de Conducta · ESRS G1 · Directiva UE 2024/825 Empowering Consumers · CNMC Procedimientos Publicidad Engañosa"
      },
      {
        id: "417-3-c",
        label: "Comunicaciones en redes sociales e influencer marketing: transparencia e identificación de la publicidad",
        description: "¿Garantiza el hotel que sus comunicaciones en redes sociales y las realizadas a través de acuerdos de colaboración con influencers o creadores de contenido están correctamente identificadas como publicidad cuando existe una contraprestación económica o en especie, conforme a las directrices de la CNMC y al Código de Conducta de la Publicidad Sectorial, y dispone de un protocolo específico para las colaboraciones con influencers que incluya las obligaciones de transparencia en el contenido?",
        guidance: "El marketing de influencers en el sector hotelero es una práctica muy extendida: los hoteles ofrecen estancias gratuitas, descuentos o comisiones a creadores de contenido en redes sociales a cambio de publicaciones que visibilizan el establecimiento ante sus audiencias. Esta práctica es legalmente legítima pero está regulada: si existe una contraprestación (económica, en especie o de cualquier tipo), el contenido generado por el influencer para el hotel tiene naturaleza publicitaria y debe identificarse claramente como tal mediante etiquetas como #publicidad, #ad, #colaboraciónremunerada o similares. En España, la CNMC publicó en 2021 una Circular dirigida a los influencers y a las empresas que los contratan estableciendo las obligaciones de transparencia en el contenido patrocinado. El incumplimiento de estas obligaciones puede generar una denuncia ante la CNMC y una resolución que obligue al hotel a cesar en la práctica y, en casos reiterados, puede generar una sanción económica. Para el hotel, el riesgo de incumplimiento no es solo cuando paga directamente a un influencer, sino también cuando ofrece una estancia gratuita a un blogger de viajes a cambio de una reseña positiva, cuando proporciona contenido o material fotográfico a periodistas o agencias de viajes a cambio de publicaciones, o cuando sus propios empleados publican contenido positivo sobre el hotel sin identificar su relación laboral con el establecimiento (el FTC en EEUU y la CNMC en España han establecido que los empleados que publicitan a su empresa en redes sociales deben identificar esa relación). Un protocolo específico para las colaboraciones con influencers debe establecer la obligación contractual de identificar el contenido como publicidad, el tipo de identificación aceptada, la supervisión del cumplimiento por parte del hotel y las consecuencias ante el incumplimiento.",
        weight: 0.30,
        compliance: 60,
        evidenceItems: [
          "Protocolo de colaboraciones con influencers y creadores de contenido con cláusula de obligación de identificación del contenido patrocinado y tipo de identificación requerida",
          "Contratos de colaboración con influencers del último año con evidencia de la cláusula de transparencia y registro del cumplimiento (captura de las publicaciones con la identificación de publicidad)",
          "Política de comunicaciones en redes sociales para empleados con indicación de la obligación de identificar su relación laboral con el hotel cuando publican contenido sobre el establecimiento en sus perfiles personales",
          "Evidencia de verificación del cumplimiento de las obligaciones de transparencia en las publicaciones de influencers colaboradores del hotel en el último año (revisión de los posts publicados)"
        ],
        regulation: "GRI 417-3 (2016) · CNMC Circular 1/2021 Influencers · Ley 34/1988 General de Publicidad Art. 9 Publicidad Encubierta · Directiva 2005/29/CE Art. 7 Prácticas Engañosas por Omisión · Código de Conducta AUTOCONTROL Marketing Influencers · FTC Guidelines on Endorsements (referencia internacional) · ESRS G1 · IAB Spain Guía Comunicaciones Comerciales en Redes Sociales"
      }
    ]
  },

  {
    code: "418-1", area: "G", topic: "Privacy", risk: "High", weight: 0.15,
    title: "Reclamaciones fundamentadas sobre violaciones de la privacidad del cliente",
    question: "¿Dispone el hotel de un sistema de gestión de datos personales conforme al RGPD (DPO, registro de tratamientos, análisis de riesgos, gestión de brechas <72h) y cuantifica las reclamaciones recibidas, distinguiendo entre reclamaciones internas y externas?",
    metric: "Nº brechas datos/año (objetivo: 0); tiempo respuesta incidencia (<72h RGPD); % empleados formados en RGPD",
    evidence: "RGPD compliance report, nombramiento DPO, registro de actividades de tratamiento (RAT), EIPD para tratamientos de alto riesgo, auditoría de ciberseguridad, contratos de encargado de tratamiento",
    hotelKPI: "Data Breach Count · GDPR Compliance Score",
    benchmark: "0 brechas notificadas a AEPD · 100% empleados formados · DPO designado",
    compliance: 88,
    details: [
      {
        id: "418-1-a",
        label: "Registro de actividades de tratamiento y base jurídica",
        description: "¿Mantiene el hotel actualizado el Registro de Actividades de Tratamiento (RAT) con todos los tratamientos de datos personales, sus finalidades, bases jurídicas, categorías de datos y de destinatarios, plazos de conservación y medidas de seguridad, conforme al Art. 30 del RGPD?",
        guidance: "El Registro de Actividades de Tratamiento (RAT) es el documento central del cumplimiento RGPD. Para hoteles, los tratamientos de datos más relevantes son: (1) GESTIÓN DE RESERVAS: datos de contacto, preferencias, historial de estancias, datos de pago (tarjeta de crédito tokenizada) — base jurídica: ejecución de contrato; (2) PROGRAMAS DE FIDELIZACIÓN: perfil detallado del huésped, comportamiento de compra, preferencias personales — base jurídica: consentimiento o interés legítimo; (3) VIDEOVIGILANCIA: imágenes de cámaras en zonas comunes (recepción, parking, pasillos) — base jurídica: interés legítimo para seguridad. Requiere cartelería informativa y conservación máxima 30 días; (4) GESTIÓN DE PERSONAL: datos laborales, nóminas, absentismo, evaluaciones — base jurídica: ejecución de contrato laboral y obligación legal; (5) MARKETING DIGITAL: email marketing, segmentación de clientes, cookies de analytics — base jurídica: consentimiento explícito e inequívoco (cookies conforme a LSSI). El RAT debe actualizarse anualmente o cuando se implanten nuevos sistemas de información.",
        weight: 0.25,
        compliance: 90,
        evidenceItems: ["RAT actualizado con todos los tratamientos de datos (Art. 30 RGPD)", "Base jurídica documentada para cada tratamiento", "Plazos de conservación definidos y aplicados en sistemas", "Revisión anual del RAT documentada"],
        regulation: "RGPD Art. 30 · GRI 418-1 (2016) · LOPDGDD Ley Org. 3/2018 · ESRS G1 · AEPD Guía RAT"
      },
      {
        id: "418-1-b",
        label: "DPO, gobernanza de privacidad y formación del personal",
        description: "¿Ha designado el hotel un Delegado de Protección de Datos (DPO) con las cualificaciones requeridas, posición independiente y recursos suficientes, y ha formado a todos los empleados que tratan datos personales en sus obligaciones RGPD?",
        guidance: "El RGPD exige la designación de DPO cuando se realizan tratamientos a gran escala de datos de clientes o tratamiento sistemático de categorías especiales de datos. Los hoteles de cadena, por el volumen de datos de huéspedes gestionados, generalmente superan el umbral de la obligatoriedad. El DPO debe: (a) ser una persona con conocimientos especializados en derecho y práctica de protección de datos; (b) tener una posición de independencia (no puede recibir instrucciones en el ejercicio de sus funciones de DPO); (c) tener recursos suficientes (tiempo, acceso a información, presupuesto para formación y asesoramiento); (d) ser el punto de contacto con la AEPD. En cuanto a la formación: todos los empleados que tratan datos personales (virtualmente toda la plantilla en un hotel) deben recibir formación en sus obligaciones RGPD, adaptada a su función (el personal de recepción recibe diferente formación que el de IT o RR.HH.). La formación debe documentarse y renovarse periódicamente (cada 2 años como mínimo).",
        weight: 0.25,
        compliance: 88,
        evidenceItems: ["Nombramiento formal del DPO con CV y fecha de designación", "Comunicación del DPO a la AEPD (registro público de DPOs)", "Registro de formación RGPD impartida a empleados (horas, fecha, contenido)", "Plan de formación continua en privacidad para nuevas incorporaciones"],
        regulation: "RGPD Arts. 37-39 · GRI 418-1 (2016) · LOPDGDD Art. 34-37 · ESRS G1 · AEPD Directrices DPO"
      },
      {
        id: "418-1-c",
        label: "Gestión de brechas de seguridad y notificación a la AEPD",
        description: "¿Dispone el hotel de un procedimiento documentado de gestión de brechas de datos personales con detección, contención, evaluación de riesgo, notificación a la AEPD (<72h) y comunicación a los afectados cuando es necesario, con registro de todas las brechas ocurridas?",
        guidance: "El RGPD exige en su Art. 33 que el responsable del tratamiento notifique a la autoridad de control (AEPD en España) las brechas de seguridad que supongan un riesgo para los derechos y libertades de las personas físicas, en un plazo máximo de 72 horas desde que el responsable tenga conocimiento de la brecha. El procedimiento de gestión de brechas debe incluir: (1) DETECCIÓN: mecanismos para identificar brechas (sistema de monitoreo de seguridad, canal de comunicación interna para que empleados notifiquen incidentes); (2) CONTENCIÓN: medidas inmediatas para limitar el alcance de la brecha (cambio de contraseñas, bloqueo de accesos, aislamiento de sistemas afectados); (3) EVALUACIÓN: análisis de la gravedad de la brecha (tipo de datos afectados, número de personas afectadas, probabilidad de impacto en derechos y libertades); (4) NOTIFICACIÓN: si el riesgo es probable, notificación a la AEPD en 72h mediante la herramienta online de la AEPD; si el riesgo es alto, comunicación directa a los afectados; (5) REGISTRO: mantener un registro interno de todas las brechas, incluyendo las no notificadas, con la evaluación de riesgo y las medidas adoptadas. Este registro es auditado por la AEPD en caso de inspección.",
        weight: 0.25,
        compliance: 85,
        evidenceItems: ["Procedimiento de gestión de brechas documentado y aprobado", "Registro interno de brechas de datos (notificadas y no notificadas a AEPD)", "Notificaciones realizadas a AEPD en el período (con número de referencia)", "Informe de análisis de riesgo de las brechas ocurridas"],
        regulation: "RGPD Arts. 33-34 · GRI 418-1 (2016) · LOPDGDD · ESRS G1 · AEPD Herramienta Notificación Brechas"
      },
      {
        id: "418-1-d",
        label: "Auditoría de ciberseguridad y gestión de proveedores de datos",
        description: "¿Realiza el hotel auditorías periódicas de ciberseguridad de sus sistemas que tratan datos personales (PMS, CRM, plataformas de reservas), verifica la conformidad de sus encargados de tratamiento y tiene contratos de Encargado de Tratamiento (DPA) firmados con todos los proveedores que acceden a datos de huéspedes?",
        guidance: "La seguridad técnica es la base del cumplimiento RGPD (Art. 32: 'el responsable del tratamiento aplicará medidas técnicas y organizativas apropiadas para garantizar un nivel de seguridad adecuado al riesgo'). Para hoteles, los sistemas críticos son: (a) PMS (Property Management System): contiene datos completos de reservas, huéspedes y pagos; (b) CRM (Customer Relationship Management): perfil de cliente con historial de preferencias; (c) sistema de reservas online: punto de captura de datos de tarjetas de crédito, con obligación de cumplir el estándar PCI-DSS; (d) Wi-Fi de huéspedes: registro de usuarios con datos de acceso; (e) control de acceso (cerraduras de habitación): puede registrar datos de movimiento del huésped. Todos los proveedores que acceden a estos datos son encargados del tratamiento y deben firmar un contrato DPA (Data Processing Agreement) conforme al Art. 28 RGPD, que especifique qué datos tratan, con qué finalidades, durante cuánto tiempo y con qué medidas de seguridad. La auditoría de ciberseguridad debe realizarse al menos anualmente por un proveedor externo especializado (pentest, análisis de vulnerabilidades, revisión de configuración de sistemas).",
        weight: 0.25,
        compliance: 82,
        evidenceItems: ["Informe de auditoría de ciberseguridad (<12 meses) con hallazgos y plan de remediación", "Contratos DPA firmados con todos los encargados de tratamiento que acceden a datos de huéspedes", "Certificación PCI-DSS para procesamiento de pagos", "Listado de encargados de tratamiento con fecha de última revisión del DPA"],
        regulation: "RGPD Arts. 28, 32 · GRI 418-1 (2016) · PCI-DSS v4.0 · LOPDGDD · ESRS G1 · ENS Esquema Nacional Seguridad"
      }
    ]
  }

];

const DEFAULT_HOTEL = {
  id: "hotel-1",
  name: "Grand Palace Hotel Collection",
  legalName: "Grand Palace Hospitality S.A.",
  brand: "Grand Palace",
  properties: 12,
  rooms: 2840,
  stars: 5,
  currency: "EUR",
  country: "España",
  city: "Madrid",
  address: "Calle Gran Vía 45, 28013 Madrid",
  year: 2024,
  occupancy: 0.72,
  revenue: 48_500_000,
  ebitda: 14_200_000,
  wacc: 0.082,
  generalDirector: "Isabel Fuentes García",
  esgManager: "Carlos Ramírez López",
  hrDirector: "Marta Sánchez Torres",
  financeDirector: "Juan Pérez Díaz",
  employees: 1240,
  seasonalEmployees: 380,
  managementWomenPct: 42,
  restaurants: 28,
  meetingRooms: 64,
  spaProperties: 8,
  averageRoomRate: 285,
  guestNightsYear: 620000,
  renewableEnergyPct: 35,
  energyConsumption: 26200000,
  waterConsumption: 163000000,
  co2Scope1: 1820,
  co2Scope2: 5640,
  wasteTotal: 440000,
  wasteRecycledPct: 58,
  certifications: ["ISO 14001", "ISO 50001", "Biosphere Hotel"],
  website: "www.grandpalace.es",
  email: "esg@grandpalace.es",
  phone: "+34 91 555 0100",
};

const DEFAULT_APP_CONFIG = {
  theme: "dark",
  accentColor: "#c9a84c",
  esgWeightE: 40,
  esgWeightS: 35,
  esgWeightG: 25,
  complianceThresholdHigh: 75,
  complianceThresholdMed: 50,
  ratingScaleAAA: 90,
  ratingScaleAA: 80,
  ratingScaleA: 70,
  ratingScaleBBB: 60,
  ratingScaleBB: 50,
  ratingScaleB: 40,
  carbonPriceDefault: 65,
  currencySymbol: "€",
  showFinancialData: true,
  showBenchmarks: true,
  enableAIReports: true,
};

const ESG_RATINGS = [
  { rating: "AAA", label: "Líder ESG", min: 90, color: "#2dd4a0" },
  { rating: "AA",  label: "Avanzado",  min: 80, color: "#5b9cf6" },
  { rating: "A",   label: "Sólido",    min: 70, color: "#7c85f5" },
  { rating: "BBB", label: "Adecuado",  min: 60, color: "#c9a84c" },
  { rating: "BB",  label: "Limitado",  min: 50, color: "#f4a435" },
  { rating: "B",   label: "Débil",     min: 40, color: "#f05a5a" },
  { rating: "CCC", label: "Alto riesgo", min: 0, color: "#cc3333" },
];

// ─── HELPERS ─────────────────────────────────────────────────────────────────
function computeScore(disclosures) {
  let totalWeight = 0, weightedScore = 0;
  for (const d of disclosures) {
    const riskFactor = d.risk === "High" ? 1.3 : d.risk === "Medium" ? 1.0 : 0.7;
    const score = (d.compliance * d.weight * riskFactor) / 100;
    weightedScore += score;
    totalWeight += d.weight * riskFactor;
  }
  return Math.round((weightedScore / totalWeight) * 100);
}

function getRating(score) {
  for (const r of ESG_RATINGS) {
    if (score >= r.min) return r;
  }
  return ESG_RATINGS[ESG_RATINGS.length - 1];
}

function getAreaScore(disclosures, area) {
  const filtered = disclosures.filter(d => d.area === area);
  return computeScore(filtered);
}

function riskColor(risk) {
  return risk === "High" ? "var(--crimson)" : risk === "Medium" ? "var(--amber)" : "var(--emerald)";
}

function complianceColor(v) {
  if (v >= 75) return "var(--emerald)";
  if (v >= 55) return "var(--amber)";
  return "var(--crimson)";
}

function formatM(n) {
  return (n / 1_000_000).toFixed(2) + "M";
}

// ─── SVG RING ────────────────────────────────────────────────────────────────
function RingChart({ score, size = 120, strokeW = 8, color = "var(--gold)" }) {
  const r = (size - strokeW * 2) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ * (1 - score / 100);
  return (
    <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="var(--ink-mid)" strokeWidth={strokeW}/>
      <circle
        cx={size/2} cy={size/2} r={r} fill="none"
        stroke={color} strokeWidth={strokeW}
        strokeDasharray={circ} strokeDashoffset={offset}
        strokeLinecap="round"
        style={{ transition: "stroke-dashoffset 1s ease" }}
      />
    </svg>
  );
}

// ─── BAR CHART ───────────────────────────────────────────────────────────────
function BarChart({ data }) {
  const max = Math.max(...data.map(d => d.value));
  return (
    <div style={{ display: "flex", alignItems: "flex-end", gap: 6, height: 100 }}>
      {data.map((d, i) => (
        <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
          <div style={{ fontSize: 10, color: "var(--text-muted)", fontFamily: "DM Mono, monospace" }}>{d.value}</div>
          <div
            style={{
              width: "100%", background: d.color || "var(--gold)",
              borderRadius: "4px 4px 0 0", opacity: 0.85,
              height: `${(d.value / max) * 80}px`,
              transition: "height 0.8s cubic-bezier(0.34,1.56,0.64,1)",
              minHeight: 4,
            }}
          />
          <div style={{ fontSize: 9, color: "var(--text-dim)", textAlign: "center", lineHeight: 1.2 }}>{d.label}</div>
        </div>
      ))}
    </div>
  );
}

// ─── HEATMAP ─────────────────────────────────────────────────────────────────
function Heatmap({ disclosures }) {
  const cells = disclosures.map(d => {
    const bg = d.compliance >= 75
      ? "rgba(45,212,160,0.2)" : d.compliance >= 50
      ? "rgba(244,164,53,0.2)" : "rgba(240,90,90,0.2)";
    const color = d.compliance >= 75 ? "var(--emerald)"
      : d.compliance >= 50 ? "var(--amber)" : "var(--crimson)";
    return { ...d, bg, color };
  });

  return (
    <div className="heatmap-grid">
      {cells.map((c, i) => (
        <div key={i} className="heatmap-cell" style={{ background: c.bg, border: `1px solid ${c.color}22` }}>
          <div style={{ fontSize: 10, color: "var(--text-dim)", fontFamily: "DM Mono, monospace" }}>{c.code}</div>
          <div style={{ fontSize: 18, fontWeight: 700, color: c.color, fontFamily: "DM Serif Display, serif" }}>{c.compliance}%</div>
          <div style={{ fontSize: 9, color: "var(--text-muted)", textAlign: "center", lineHeight: 1.3 }}>{c.topic}</div>
        </div>
      ))}
    </div>
  );
}

// ─── FINANCIAL SIMULATOR ──────────────────────────────────────────────────────
function FinancialSim({ hotel, esgScore }) {
  const [carbonPrice, setCarbonPrice] = useState(65);
  const [energyIncrease, setEnergyIncrease] = useState(15);
  const [occupancyDelta, setOccupancyDelta] = useState(0);
  const [years] = useState(5);

  const ratingBonus = esgScore >= 80 ? 0.005 : esgScore >= 70 ? 0.002 : esgScore >= 60 ? 0 : -0.003;
  const adjWACC = hotel.wacc - ratingBonus;

  const estimatedEmissions = 1850; // tCO2e/year
  const carbonCost = (estimatedEmissions * carbonPrice) / 1e6;
  const energyCost = hotel.ebitda * 0.08 * (energyIncrease / 100);
  const revBonus = hotel.revenue * (occupancyDelta / 100) * hotel.occupancy;
  const adjEBITDA = hotel.ebitda - carbonCost * 1e6 - energyCost + revBonus;

  const terminalGrowth = 0.02;
  const fcfMargin = 0.22;
  let ev = 0;
  for (let t = 1; t <= years; t++) {
    const fcf = adjEBITDA * fcfMargin * Math.pow(1.03, t);
    ev += fcf / Math.pow(1 + adjWACC, t);
  }
  const tv = (adjEBITDA * fcfMargin * Math.pow(1.03, years) * (1 + terminalGrowth)) / (adjWACC - terminalGrowth);
  ev += tv / Math.pow(1 + adjWACC, years);
  const evM = (ev / 1e6).toFixed(1);
  const baseEV = (hotel.revenue * 3.2).toFixed(1);

  return (
    <div>
      <div className="grid-2 section-gap">
        <div className="scenario-card">
          <div className="card-title">Parámetros de Escenario</div>

          <div className="slider-row">
            <span className="slider-label">💨 Precio carbono (€/tCO₂e)</span>
            <input type="range" className="score-slider" style={{ flex: 1 }}
              min={25} max={200} value={carbonPrice}
              onChange={e => setCarbonPrice(+e.target.value)} />
            <span className="slider-val">{carbonPrice}€</span>
          </div>

          <div className="slider-row">
            <span className="slider-label">⚡ Incremento energético</span>
            <input type="range" className="score-slider" style={{ flex: 1 }}
              min={-10} max={40} value={energyIncrease}
              onChange={e => setEnergyIncrease(+e.target.value)} />
            <span className="slider-val">{energyIncrease > 0 ? "+" : ""}{energyIncrease}%</span>
          </div>

          <div className="slider-row">
            <span className="slider-label">🏨 Delta ocupación ESG</span>
            <input type="range" className="score-slider" style={{ flex: 1 }}
              min={-5} max={15} value={occupancyDelta}
              onChange={e => setOccupancyDelta(+e.target.value)} />
            <span className="slider-val">{occupancyDelta > 0 ? "+" : ""}{occupancyDelta}pp</span>
          </div>
        </div>

        <div className="scenario-card">
          <div className="card-title">Outputs Financieros</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {[
              { label: "WACC ajustado ESG", val: (adjWACC * 100).toFixed(2) + "%", delta: ratingBonus !== 0, deltaVal: (ratingBonus * 100).toFixed(1) + "pp", positive: ratingBonus > 0 },
              { label: "Coste carbono anual", val: "€" + (carbonCost * 1e6 / 1e3).toFixed(0) + "K", warn: carbonCost > 0.5 },
              { label: "Coste energía incremental", val: "€" + (energyCost / 1e3).toFixed(0) + "K", warn: energyCost > 200_000 },
              { label: "EBITDA ajustado", val: "€" + formatM(adjEBITDA) },
              { label: "Enterprise Value (DCF)", val: "€" + evM + "M", highlight: true },
              { label: "EV base (múltiplo 3.2x Rev)", val: "€" + formatM(+baseEV * 1e6), sub: true },
            ].map((item, i) => (
              <div key={i} style={{
                display: "flex", justifyContent: "space-between", alignItems: "center",
                padding: "8px 10px", borderRadius: 8,
                background: item.highlight ? "var(--gold-dim)" : "var(--ink-soft)",
                border: `1px solid ${item.highlight ? "rgba(201,168,76,0.3)" : "var(--border)"}`,
              }}>
                <span style={{ fontSize: 12, color: "var(--text-muted)" }}>{item.label}</span>
                <span style={{
                  fontFamily: "DM Mono, monospace", fontSize: 13, fontWeight: 600,
                  color: item.highlight ? "var(--gold)" : "var(--text)"
                }}>{item.val}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-title">Sensibilidad Enterprise Value (€M) — WACC × Carbon Price</div>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
            <thead>
              <tr>
                <th style={{ padding: "6px 10px", color: "var(--text-dim)", textAlign: "left", fontSize: 10 }}>WACC \ Carbon €</th>
                {[25, 50, 75, 100, 150, 200].map(c => (
                  <th key={c} style={{ padding: "6px 10px", color: "var(--gold)", fontFamily: "DM Mono, monospace", fontSize: 10 }}>{c}€</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[0.06, 0.07, 0.08, 0.09, 0.10, 0.11].map(w => (
                <tr key={w}>
                  <td style={{ padding: "6px 10px", color: "var(--text-muted)", fontFamily: "DM Mono, monospace" }}>{(w * 100).toFixed(0)}%</td>
                  {[25, 50, 75, 100, 150, 200].map(c => {
                    const cc = (estimatedEmissions * c) / 1e6;
                    const adjEB = hotel.ebitda - cc * 1e6;
                    let evv = 0;
                    for (let t = 1; t <= years; t++) {
                      evv += (adjEB * fcfMargin * Math.pow(1.03, t)) / Math.pow(1 + w, t);
                    }
                    const tvv = (adjEB * fcfMargin * Math.pow(1.03, years) * 1.02) / (w - 0.02);
                    evv += tvv / Math.pow(1 + w, years);
                    const evvM = (evv / 1e6).toFixed(0);
                    const highlight = Math.abs(w - adjWACC) < 0.005 && Math.abs(c - carbonPrice) < 15;
                    return (
                      <td key={c} style={{
                        padding: "6px 10px", textAlign: "center",
                        fontFamily: "DM Mono, monospace", fontSize: 11,
                        color: highlight ? "var(--gold)" : +evvM > 80 ? "var(--emerald)" : +evvM > 60 ? "var(--amber)" : "var(--crimson)",
                        background: highlight ? "var(--gold-dim)" : "transparent",
                        borderRadius: 4,
                      }}>{evvM}M</td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ─── ROADMAP ──────────────────────────────────────────────────────────────────
function Roadmap({ disclosures }) {
  const gaps = disclosures.filter(d => d.compliance < 60).sort((a, b) => a.compliance - b.compliance);

  const roadmap = {
    2025: [
      { icon: "⚡", text: "Implementar sistema de monitorización energética en tiempo real (BMS/SCADA) — ROI estimado 18 meses" },
      { icon: "📊", text: "Auditoría GHG Protocol completa Scope 1 y 2 con verificación tercera parte (ISO 14064)" },
      { icon: "🔐", text: "Designar DPO, actualizar registros RGPD y completar auditoría ciberseguridad" },
      { icon: "🎓", text: "Lanzar plataforma LMS de formación — objetivo 30h/empleado/año" },
    ],
    2026: [
      { icon: "☀️", text: "Instalación PPA solar on-site o contrato PPA renovable — reducción Scope 2 >80%" },
      { icon: "💧", text: "Sistema de reutilización aguas grises + pluviales — objetivo -20% consumo hídrico" },
      { icon: "🌍", text: "Mapeo Scope 3: encuesta proveedores y modelo emisiones viajes huéspedes (HCMI)" },
      { icon: "🏘️", text: "Programa de compras locales certificado — objetivo >40% proveedores locales" },
    ],
    2027: [
      { icon: "🏆", text: "Obtener certificación LEED Gold o BREEAM Excellent en al menos 3 propiedades" },
      { icon: "📋", text: "Primera memoria de sostenibilidad conforme GRI Standards con assurance limitada" },
      { icon: "💹", text: "Emisión de Bono Verde alineado con Green Bond Principles para refinanciación capex sostenible" },
      { icon: "🎯", text: "Objetivo Net Zero Scope 1+2 declarado con ciencia (SBTi Hotels sector pathway)" },
    ],
  };

  return (
    <div className="grid-2">
      <div>
        <div className="card-title" style={{ marginBottom: 16 }}>Principales Brechas Identificadas</div>
        {gaps.slice(0, 6).map((d, i) => (
          <div key={i} className="roadmap-item" style={{ borderLeft: `3px solid ${complianceColor(d.compliance)}` }}>
            <div>
              <div style={{ fontSize: 10, color: "var(--text-dim)", fontFamily: "DM Mono, monospace" }}>{d.code}</div>
              <div style={{ fontSize: 12, fontWeight: 600 }}>{d.title}</div>
              <div style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 2 }}>{d.metric}</div>
            </div>
            <div style={{ marginLeft: "auto", flexShrink: 0 }}>
              <span className="badge" style={{
                background: complianceColor(d.compliance) + "22",
                color: complianceColor(d.compliance),
                border: `1px solid ${complianceColor(d.compliance)}44`,
                fontSize: 12, fontFamily: "DM Serif Display, serif"
              }}>{d.compliance}%</span>
            </div>
          </div>
        ))}
      </div>

      <div className="scrollable">
        <div className="card-title" style={{ marginBottom: 16 }}>Roadmap de Mejora ESG 2025–2027</div>
        {Object.entries(roadmap).map(([year, items]) => (
          <div key={year} className="roadmap-year">
            <div className="roadmap-dot" />
            <div className="roadmap-year-label">{year}</div>
            {items.map((item, i) => (
              <div key={i} className="roadmap-item">
                <span style={{ fontSize: 16 }}>{item.icon}</span>
                <span style={{ fontSize: 11, color: "var(--text-muted)", lineHeight: 1.5 }}>{item.text}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── JSON REPORT ──────────────────────────────────────────────────────────────
function JsonReport({ disclosures, hotel, score, rating }) {
  const report = {
    metadata: {
      version: "2.1.0", framework: "GRI Standards 2021",
      generated: new Date().toISOString(),
      compatible: ["SASB", "TCFD", "ISSB", "EU Taxonomy"],
    },
    entity: hotel,
    esg_score: { overall: score, rating: rating.rating, label: rating.label },
    dimensions: {
      E: { score: getAreaScore(disclosures, "E"), topics: ["Energy", "Water", "Emissions", "Waste"] },
      S: { score: getAreaScore(disclosures, "S"), topics: ["OHS", "Training", "Community"] },
      G: { score: getAreaScore(disclosures, "G"), topics: ["Privacy", "Governance"] },
    },
    disclosures: disclosures.map(d => ({
      gri_code: d.code, title: d.title, area: d.area, topic: d.topic,
      risk_level: d.risk, weight: d.weight, compliance_level: d.compliance,
      hotel_kpi: d.hotelKPI, benchmark: d.benchmark,
      gap: d.compliance < 60 ? "high" : d.compliance < 75 ? "medium" : "low",
    })),
  };

  const json = JSON.stringify(report, null, 2);

  return (
    <div>
      <div style={{ display: "flex", gap: 10, marginBottom: 16 }}>
        <button className="btn btn-primary" onClick={() => {
          const blob = new Blob([json], { type: "application/json" });
          const a = document.createElement("a");
          a.href = URL.createObjectURL(blob);
          a.download = `gri-audit-${hotel.name.replace(/\s/g,"-").toLowerCase()}-${new Date().toISOString().slice(0,10)}.json`;
          a.click();
        }}>⬇ Exportar JSON</button>
        <span className="badge badge-emerald">API-Ready</span>
        <span className="badge badge-sky">ERP Compatible</span>
      </div>
      <div style={{
        background: "var(--ink-mid)", border: "1px solid var(--border)",
        borderRadius: 10, padding: 16, overflowX: "auto",
        maxHeight: 420,
        overflowY: "auto",
      }}>
        <pre style={{ fontFamily: "DM Mono, monospace", fontSize: 11, color: "var(--text-muted)", lineHeight: 1.7 }}>
          {json}
        </pre>
      </div>
    </div>
  );
}

// ─── HELPERS ──────────────────────────────────────────────────────────────────
const FILE_ICONS = { pdf: "📄", doc: "📝", docx: "📝", xls: "📊", xlsx: "📊", ppt: "📋", pptx: "📋", txt: "📃", csv: "📊" };
const getFileIcon = (name) => { const ext = name.split(".").pop().toLowerCase(); return FILE_ICONS[ext] || "📁"; };

// Build initial subCompliance map from all disclosures that have details
const buildInitialSubCompliance = () => {
  const map = {};
  GRI_DISCLOSURES.forEach(d => { if (d.details) d.details.forEach(s => { map[s.id] = s.compliance; }); });
  return map;
};

// Group disclosures by GRI standard number for selection UI
const GRI_STANDARD_GROUPS = (() => {
  const groups = {};
  GRI_DISCLOSURES.forEach(d => {
    const std = d.code.split('-')[0];
    if (!groups[std]) groups[std] = { codes: [], area: d.area, topic: d.topic };
    groups[std].codes.push(d.code);
  });
  return groups;
})();

// All codes enabled by default
const ALL_CODES = new Set(GRI_DISCLOSURES.map(d => d.code));

// Recompute parent compliance as weighted average of sub-compliances
const recomputeParent = (disclosures, subCompliance) => {
  return disclosures.map(d => {
    if (!d.details || d.details.length === 0) return d;
    const totalWeight = d.details.reduce((acc, s) => acc + s.weight, 0);
    const weighted = d.details.reduce((acc, s) => acc + (subCompliance[s.id] ?? s.compliance) * s.weight, 0);
    return { ...d, compliance: Math.round(weighted / totalWeight) };
  });
};

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState("dashboard");
  const [disclosures, setDisclosures] = useState(GRI_DISCLOSURES);
  const [expanded, setExpanded] = useState(null);
  const [auditTab, setAuditTab] = useState("E");
  const [showDot, setShowDot] = useState(true);

  // Sub-question compliance: { subId: 0-100 }
  const [subCompliance, setSubCompliance] = useState(buildInitialSubCompliance);
  // Uploaded files per sub-question: { subId: [{id, name, dataUrl, type, size}] }
  const [subFiles, setSubFiles] = useState({});
  // Auditor notes per sub-question: { subId: string }
  const [subNotes, setSubNotes] = useState({});
  // Preview modal
  const [preview, setPreview] = useState(null); // { name, dataUrl }
  // Active disclosures: Set of codes enabled for this audit
  const [activeCodes, setActiveCodes] = useState(ALL_CODES);
  const toggleCode = (code) => setActiveCodes(prev => {
    const next = new Set(prev); next.has(code) ? next.delete(code) : next.add(code); return next;
  });
  const toggleStandard = (std) => {
    const codes = GRI_STANDARD_GROUPS[std].codes;
    const allOn = codes.every(c => activeCodes.has(c));
    setActiveCodes(prev => {
      const next = new Set(prev);
      if (allOn) codes.forEach(c => next.delete(c)); else codes.forEach(c => next.add(c));
      return next;
    });
  };
  const selectAllCodes = () => setActiveCodes(new Set(ALL_CODES));
  const clearAllCodes = () => setActiveCodes(new Set());

  useEffect(() => {
    const t = setInterval(() => setShowDot(v => !v), 1500);
    return () => clearInterval(t);
  }, []);

  // Sync parent compliance whenever subCompliance changes
  useEffect(() => {
    setDisclosures(prev => recomputeParent(prev, subCompliance));
  }, [subCompliance]);

  // Filter disclosures to only active ones for scores and audit view
  const activeDisclosures = disclosures.filter(d => activeCodes.has(d.code));

  const score = computeScore(activeDisclosures);
  const rating = getRating(score);
  const scoreE = getAreaScore(activeDisclosures, "E");
  const scoreS = getAreaScore(activeDisclosures, "S");
  const scoreG = getAreaScore(activeDisclosures, "G");

  const updateCompliance = (code, val) => {
    setDisclosures(prev => prev.map(d => d.code === code ? { ...d, compliance: val } : d));
  };

  const updateSubComp = (subId, val) => {
    setSubCompliance(prev => ({ ...prev, [subId]: val }));
  };

  const handleFileUpload = (subId, files) => {
    Array.from(files).forEach(file => {
      const reader = new FileReader();
      reader.onload = (e) => {
        setSubFiles(prev => ({
          ...prev,
          [subId]: [...(prev[subId] || []), {
            id: Date.now() + Math.random(),
            name: file.name,
            dataUrl: e.target.result,
            type: file.type,
            size: file.size
          }]
        }));
      };
      reader.readAsDataURL(file);
    });
  };

  const removeFile = (subId, fileId) => {
    setSubFiles(prev => ({ ...prev, [subId]: (prev[subId] || []).filter(f => f.id !== fileId) }));
  };

  const updateNote = (subId, val) => {
    setSubNotes(prev => ({ ...prev, [subId]: val }));
  };

  // Which sub-requisitos are expanded (accordion within accordion)
  const [expandedSub, setExpandedSub] = useState({});
  const toggleSub = (subId, e) => {
    e && e.stopPropagation();
    setExpandedSub(prev => ({ ...prev, [subId]: !prev[subId] }));
  };

  // Mobile sidebar drawer
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [hotelList, setHotelList] = useState([DEFAULT_HOTEL]);
  const [activeHotelId, setActiveHotelId] = useState("hotel-1");
  const [appConfig, setAppConfig] = useState(DEFAULT_APP_CONFIG);
  const [configTab, setConfigTab] = useState("hotels");
  const [editingHotel, setEditingHotel] = useState(null);

  // AI Report generation states
  const hotelData = hotelList.find(h => h.id === activeHotelId) || hotelList[0];
  const [reportLanguage, setReportLanguage] = useState("es");
  const [generatingReport, setGeneratingReport] = useState(false);
  const [generatedReport, setGeneratedReport] = useState(null);
  const [reportError, setReportError] = useState(null);
  const [showReportModal, setShowReportModal] = useState(false);

  const LANGUAGES = [
    { code: "es", label: "🇪🇸 Español" },
    { code: "en", label: "🇬🇧 English" },
    { code: "fr", label: "🇫🇷 Français" },
    { code: "de", label: "🇩🇪 Deutsch" },
    { code: "pt", label: "🇵🇹 Português" },
    { code: "it", label: "🇮🇹 Italiano" },
    { code: "zh", label: "🇨🇳 中文" },
    { code: "ja", label: "🇯🇵 日本語" },
    { code: "ar", label: "🇸🇦 العربية" },
  ];

  const generateAIReport = async () => {
    setGeneratingReport(true);
    setReportError(null);
    setGeneratedReport(null);

    const langLabel = LANGUAGES.find(l => l.code === reportLanguage)?.label || "Español";

    const criticalGaps = activeDisclosures.filter(d => d.compliance < 50).map(d => ({
      code: d.code, title: d.title, compliance: d.compliance, risk: d.risk, topic: d.topic,
    }));
    const mediumGaps = activeDisclosures.filter(d => d.compliance >= 50 && d.compliance < 75).map(d => ({
      code: d.code, title: d.title, compliance: d.compliance, topic: d.topic,
    }));
    const strengths = activeDisclosures.filter(d => d.compliance >= 75).map(d => ({
      code: d.code, title: d.title, compliance: d.compliance, topic: d.topic,
    }));

    const auditContext = `
Hotel: ${hotelData.name}
Properties: ${hotelData.properties} | Rooms: ${hotelData.rooms} | Stars: ${hotelData.stars}★
Country: ${hotelData.country} | Year: ${hotelData.year}
Revenue: €${(hotelData.revenue/1e6).toFixed(1)}M | EBITDA: €${(hotelData.ebitda/1e6).toFixed(1)}M | Occupancy: ${(hotelData.occupancy*100).toFixed(0)}%

OVERALL ESG SCORE: ${score}/100 — Rating: ${rating.rating} (${rating.label})
Environmental (E): ${scoreE}/100
Social (S): ${scoreS}/100
Governance (G): ${scoreG}/100

CRITICAL GAPS (<50% compliance):
${criticalGaps.map(d => `- GRI ${d.code} [${d.topic}] ${d.title}: ${d.compliance}% (Risk: ${d.risk})`).join('\n')}

MEDIUM GAPS (50–74% compliance):
${mediumGaps.map(d => `- GRI ${d.code} [${d.topic}] ${d.title}: ${d.compliance}%`).join('\n')}

STRENGTHS (≥75% compliance):
${strengths.map(d => `- GRI ${d.code} [${d.topic}] ${d.title}: ${d.compliance}%`).join('\n')}

Total GRI disclosures evaluated: ${activeDisclosures.length}/${disclosures.length}
Compliant (≥75%): ${strengths.length} | Gaps: ${criticalGaps.length + mediumGaps.length}
`;

    try {
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 4000,
          messages: [{
            role: "user",
            content: `You are a senior ESG advisor specializing in the hospitality sector. Write a comprehensive, professional executive ESG report ENTIRELY in ${langLabel} language based on the following GRI audit data. This report is for board-level stakeholders and ESG investors.

AUDIT DATA:
${auditContext}

Structure the report with these sections (ALL IN ${langLabel}):

## 1. Resumen Ejecutivo / Executive Summary
(2–3 paragraphs: overall performance, key findings, strategic context)

## 2. Evaluación del Desempeño ESG Global
(Detailed analysis of the ${score}/100 score and ${rating.rating} rating, comparison with sector benchmarks)

## 3. Desempeño Ambiental (E: ${scoreE}/100)
(Analysis of energy, water, emissions, waste, biodiversity performance; key achievements and gaps)

## 4. Desempeño Social (S: ${scoreS}/100)
(Analysis of OHS, training, community engagement; workforce safety culture)

## 5. Gobierno Corporativo (G: ${scoreG}/100)
(Data privacy compliance, governance structures, stakeholder engagement)

## 6. Brechas Críticas y Acciones Prioritarias
(Top 5 gaps with specific, actionable recommendations and business impact)

## 7. Fortalezas y Buenas Prácticas
(Highlight top 3-4 areas of excellence and competitive advantage)

## 8. Recomendaciones Estratégicas 2025–2030
(Roadmap aligned with CSRD, SBTi, EU Taxonomy, GRI Standards)

## 9. Conclusión
(Forward-looking statement, commitment to continuous improvement)

Use professional ESG language. Be specific with data from the audit. Avoid generic statements. Include regulatory references (GRI, CSRD, SBTi) where relevant.`
          }]
        })
      });

      const data = await response.json();
      if (data.error) throw new Error(data.error.message);
      const text = data.content?.map(c => c.text || "").join("") || "";
      if (!text) throw new Error("Empty response from AI");
      setGeneratedReport(text);
      setShowReportModal(true);
    } catch (err) {
      setReportError(`Error: ${err.message}. Please try again.`);
    } finally {
      setGeneratingReport(false);
    }
  };

  const nav = [
    { id: "dashboard", icon: "◎", label: "Dashboard ESG",       bnIcon: "📊", bnLabel: "Dashboard" },
    { id: "audit",     icon: "✓", label: "Auditoría GRI",       bnIcon: "✅", bnLabel: "Auditoría" },
    { id: "kpis",      icon: "◈", label: "KPIs Hoteleros",      bnIcon: "📈", bnLabel: "KPIs" },
    { id: "heatmap",   icon: "⬛", label: "Mapa de Riesgo",     bnIcon: "🔥", bnLabel: "Riesgo" },
    { id: "financial", icon: "◆", label: "Simulación Financiera",bnIcon: "💶", bnLabel: "Finanzas" },
    { id: "roadmap",   icon: "➜", label: "Roadmap & Brechas",   bnIcon: "🗺️", bnLabel: "Roadmap" },
    { id: "export",    icon: "⬁", label: "Exportar Reporte",    bnIcon: "⬇", bnLabel: "Export" },
    { id: "config",    icon: "⚙", label: "Configuración",        bnIcon: "⚙", bnLabel: "Config" },
  ];

  const goTo = (id) => { setPage(id); setSidebarOpen(false); };

  return (
    <div className="app-shell">
      <GlobalStyles />
      <div className="bg-grid" />
      <div className="bg-glow" style={{ width: 600, height: 600, top: -200, right: -200, background: "var(--gold)" }} />
      <div className="bg-glow" style={{ width: 400, height: 400, bottom: 0, left: 100, background: "var(--emerald)" }} />

      {/* ── MOBILE TOP BAR ── */}
      <div className="mobile-topbar">
        <button className="hamburger" onClick={() => setSidebarOpen(v => !v)} aria-label="Menú">
          {sidebarOpen ? "✕" : "☰"}
        </button>
        <span className="topbar-logo">ESG·Audit</span>
        <span className="topbar-rating" style={{ color: rating.color }}>{rating.rating}</span>
        <span style={{ fontSize: 11, color: "var(--text-muted)", fontFamily: "DM Mono, monospace" }}>{score.toFixed(0)}%</span>
      </div>

      {/* ── SIDEBAR OVERLAY ── */}
      <div className={`sidebar-overlay ${sidebarOpen ? "open" : ""}`} onClick={() => setSidebarOpen(false)} />

      {/* ── SIDEBAR ── */}
      <nav className={`sidebar ${sidebarOpen ? "open" : ""}`}>
        <div className="sidebar-logo">
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div>
              <div className="logo-mark">ESG·Audit</div>
              <div className="logo-sub">GRI Standards · Hotel Edition</div>
            </div>
            <button className="hamburger" onClick={() => setSidebarOpen(false)} style={{ color: "var(--text-muted)", marginLeft: "auto" }}>✕</button>
          </div>
        </div>

        <div className="nav-section">
          <div className="nav-label">Módulos</div>
          {nav.map(n => (
            <div key={n.id} className={`nav-item ${page === n.id ? "active" : ""}`}
              onClick={() => goTo(n.id)}>
              <span className="nav-icon">{n.icon}</span>
              {n.label}
            </div>
          ))}
        </div>

        <div className="sidebar-footer">
          <div className="hotel-selector">
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div>
                <div className="hotel-name">{hotelData.name}</div>
                <div className="hotel-meta">{hotelData.properties} prop · {hotelData.rooms} hab · {hotelData.employees} emp</div>
              </div>
              <div style={{ fontSize: 14 }}>{"★".repeat(hotelData.stars)}</div>
            </div>
            <div style={{ marginTop: 6, display: "flex", gap: 6, flexWrap:"wrap" }}>
              <span className="badge badge-gold" style={{ fontSize: 10 }}>{hotelData.country}</span>
              <span className="badge" style={{ fontSize: 10, background: "var(--emerald-dim)", color: "var(--emerald)", border: "1px solid rgba(45,212,160,0.2)" }}>
                <span className={showDot ? "" : "pulse"} style={{ width: 5, height: 5, borderRadius: "50%", background: "var(--emerald)", display: "inline-block" }} />
                Live {hotelData.year}
              </span>
            </div>
            {hotelList.length > 1 && (
              <div style={{ marginTop:10 }}>
                <div style={{ fontSize:9, color:"var(--text-dim)", textTransform:"uppercase", letterSpacing:"0.12em", marginBottom:6 }}>Cambiar hotel</div>
                {hotelList.map(h => (
                  <div key={h.id}
                    onClick={() => { setActiveHotelId(h.id); setSidebarOpen(false); }}
                    style={{
                      padding:"6px 10px", borderRadius:6, cursor:"pointer", marginBottom:4,
                      background: activeHotelId===h.id ? "rgba(201,168,76,0.15)" : "transparent",
                      border: activeHotelId===h.id ? "1px solid rgba(201,168,76,0.3)" : "1px solid transparent",
                      fontSize:11, color: activeHotelId===h.id ? "var(--gold)" : "var(--text-muted)",
                    }}>
                    {"★".repeat(h.stars)} {h.name}
                  </div>
                ))}
              </div>
            )}
            <button className="btn btn-ghost" style={{ width:"100%", marginTop:10, fontSize:11, padding:"7px" }}
              onClick={() => { goTo("config"); setConfigTab("hotels"); }}>
              ⚙ Gestionar hoteles
            </button>
          </div>
        </div>
      </nav>

      {/* ── MAIN CONTENT ── */}
      <main className="main">

        {/* ── DASHBOARD ── */}
        {page === "dashboard" && (
          <div className="fade-up">
            <div className="page-header">
              <div>
                <div className="page-title">Performance ESG</div>
                <div className="page-subtitle">Rating consolidado · GRI Standards 2021 · Ejercicio {hotelData.year}</div>
              </div>
              <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
                <span className="badge badge-gold">Multi-site</span>
                <span className="badge badge-sky">TCFD</span>
                <span className="badge badge-sky">ISSB</span>
                <span className="badge badge-sky">EU Taxonomy</span>
              </div>
            </div>

            <div className="grid-4 section-gap">
              {/* ESG Score */}
              <div className="card col-span-2" style={{ background: "linear-gradient(135deg, var(--ink-soft), var(--ink-mid))" }}>
                <div className="card-title">Rating ESG Global</div>
                <div className="score-ring-wrap">
                  <div className="ring-container">
                    <RingChart score={score} color={rating.color} />
                    <div className="ring-label">
                      <div className="ring-rating" style={{ color: rating.color }}>{rating.rating}</div>
                      <div className="ring-score">{score}/100</div>
                    </div>
                  </div>
                  <div>
                    <div style={{ fontFamily: "DM Serif Display, serif", fontSize: 32, color: "var(--text)" }}>{rating.label}</div>
                    <div style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 4 }}>
                      Basado en {activeDisclosures.length} de {disclosures.length} disclosures GRI analizados
                    </div>
                    <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
                      {ESG_RATINGS.slice(0,7).map(r => (
                        <div key={r.rating} className="tooltip-wrap">
                          <div style={{
                            width: 28, height: 28, borderRadius: 6,
                            background: r.rating === rating.rating ? r.color : r.color + "22",
                            border: `1px solid ${r.color}44`,
                            display: "flex", alignItems: "center", justifyContent: "center",
                            fontSize: 9, fontWeight: 700, color: r.rating === rating.rating ? "var(--ink)" : r.color,
                            fontFamily: "DM Mono, monospace",
                          }}>{r.rating}</div>
                          <div className="tooltip">{r.label} ≥{r.min}pt</div>
                        </div>
                      ))}
                    </div>
                    <div style={{ display: "flex", gap: 16, marginTop: 14, flexWrap: "wrap" }}>
                      {[
                        { label: "Ambiental", val: scoreE, color: "var(--emerald)" },
                        { label: "Social", val: scoreS, color: "var(--sky)" },
                        { label: "Gobierno", val: scoreG, color: "var(--gold)" },
                      ].map(d => (
                        <div key={d.label}>
                          <div style={{ fontSize: 10, color: "var(--text-dim)", textTransform: "uppercase", letterSpacing: "0.1em" }}>{d.label}</div>
                          <div style={{ fontFamily: "DM Serif Display, serif", fontSize: 22, color: d.color }}>{d.val}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* KPIs */}
              {[
                { title: "Consumo Energético", val: "42.3", unit: "kWh/hab. ocupada", delta: "-8.2% vs 2023", deltaOk: true, icon: "⚡" },
                { title: "Consumo de Agua", val: "263", unit: "L/huésped/noche", delta: "-12% vs 2023", deltaOk: true, icon: "💧" },
              ].map((k, i) => (
                <div key={i} className="card">
                  <div className="card-title">{k.icon} {k.title}</div>
                  <div className="kpi-value" style={{ color: "var(--text)" }}>{k.val}</div>
                  <div className="kpi-unit">{k.unit}</div>
                  <div className="kpi-delta" style={{ color: k.deltaOk ? "var(--emerald)" : "var(--crimson)" }}>
                    {k.deltaOk ? "↓" : "↑"} {k.delta}
                  </div>
                </div>
              ))}
            </div>

            <div className="grid-3 section-gap">
              <div className="card">
                <div className="card-title">Emisiones GHG (tCO₂e)</div>
                <BarChart data={[
                  { label: "Scope 1", value: 420, color: "var(--crimson)" },
                  { label: "Scope 2", value: 1180, color: "var(--amber)" },
                  { label: "Scope 3", value: 3240, color: "var(--text-dim)" },
                  { label: "2022", value: 5100, color: "var(--sky)" },
                  { label: "2023", value: 4800, color: "var(--sky)" },
                  { label: "2024", value: 4840, color: "var(--emerald)" },
                ]} />
              </div>

              <div className="card">
                <div className="card-title">Compliance por Área GRI</div>
                {[
                  { label: "GRI 302 Energy", val: 58, color: "var(--amber)" },
                  { label: "GRI 303 Water", val: 72, color: "var(--sky)" },
                  { label: "GRI 305 Emissions", val: 42, color: "var(--crimson)" },
                  { label: "GRI 306 Waste", val: 67, color: "var(--amber)" },
                  { label: "GRI 403 OHS", val: 68, color: "var(--sky)" },
                  { label: "GRI 418 Privacy", val: 88, color: "var(--emerald)" },
                ].map((item, i) => (
                  <div key={i} style={{ marginBottom: 10 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, marginBottom: 4 }}>
                      <span style={{ color: "var(--text-muted)" }}>{item.label}</span>
                      <span className="mono" style={{ color: item.color, fontSize: 11 }}>{item.val}%</span>
                    </div>
                    <div className="progress-track">
                      <div className="progress-fill" style={{ width: `${item.val}%`, background: item.color }} />
                    </div>
                  </div>
                ))}
              </div>

              <div className="card">
                <div className="card-title">Benchmark Sectorial</div>
                {[
                  { label: "vs. Sector Lujo", delta: "+6pt", positive: true },
                  { label: "vs. Cadenas Internacionales", delta: "-3pt", positive: false },
                  { label: "vs. SASB Hospitality", delta: "+2pt", positive: true },
                  { label: "vs. EU Taxonomy Hotels", delta: "-8pt", positive: false },
                ].map((b, i) => (
                  <div key={i} style={{
                    display: "flex", justifyContent: "space-between",
                    padding: "10px 0", borderBottom: i < 3 ? "1px solid var(--border)" : "none",
                    alignItems: "center",
                  }}>
                    <span style={{ fontSize: 12, color: "var(--text-muted)" }}>{b.label}</span>
                    <span style={{
                      fontFamily: "DM Mono, monospace", fontSize: 13, fontWeight: 700,
                      color: b.positive ? "var(--emerald)" : "var(--crimson)"
                    }}>{b.delta}</span>
                  </div>
                ))}
                <div style={{ marginTop: 12, padding: 10, background: "var(--gold-dim)", borderRadius: 8, border: "1px solid rgba(201,168,76,0.2)" }}>
                  <div style={{ fontSize: 11, color: "var(--gold)" }}>⚠ Brecha crítica en Scope 3 y Compras Locales. Acción recomendada en Q1 2025.</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ── AUDITORÍA GRI ── */}
        {page === "audit" && (
          <div className="fade-up">
            <div className="page-header">
              <div>
                <div className="page-title">Auditoría GRI</div>
                <div className="page-subtitle">Cuestionario de cumplimiento por disclosure · {activeDisclosures.length}/{disclosures.length} normas activas</div>
              </div>
              <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
                <div className="badge badge-gold">{activeDisclosures.filter(d => d.compliance >= 75).length}/{activeDisclosures.length} Conformes</div>
                <button className="btn btn-ghost" style={{ fontSize: 11, padding: "6px 12px" }}
                  onClick={() => { goTo("config"); setConfigTab("normas"); }}>
                  📋 Seleccionar normas ({activeCodes.size}/{disclosures.length})
                </button>
              </div>
            </div>

            <div className="tabs" style={{ overflowX: "auto", WebkitOverflowScrolling: "touch", scrollbarWidth: "none" }}>
              {[
                { id: "E",   label: "🌱 Ambiental" },
                { id: "S",   label: "👥 Social" },
                { id: "G",   label: "⚖️ Gobierno" },
                { id: "bio", label: "🌿 Biodiversidad" },
                { id: "U",   label: "🌐 Universales" },
                { id: "all", label: "📋 Todos" },
              ].map(t => (
                <button key={t.id} className={`tab ${auditTab === t.id ? "active" : ""}`}
                  onClick={() => setAuditTab(t.id)} style={{ whiteSpace: "nowrap", flexShrink: 0 }}>{t.label}</button>
              ))}
            </div>

            <div className="audit-list">
              {disclosures
                .filter(d => activeCodes.has(d.code)).filter(d => auditTab === "all" || (auditTab === "bio" ? d.topic === "Biodiversidad" : auditTab === "U" ? d.area === "U" : (d.area === auditTab && d.topic !== "Biodiversidad" && d.area !== "U")))
                .map((d, i) => (
                  <div key={d.code}
                    className={`disclosure-row ${expanded === d.code ? "expanded" : ""}`}
                    onClick={() => setExpanded(expanded === d.code ? null : d.code)}
                    style={{ animationDelay: `${i * 0.04}s` }}
                  >
                    <div className="disclosure-header">
                      <span className="gri-code">{d.code}</span>
                      <span className="disclosure-title">{d.title}</span>
                      <div style={{ display: "flex", gap: 8, alignItems: "center", flexShrink: 0 }}>
                        <span style={{ fontSize: 11, fontFamily: "DM Mono, monospace", color: riskColor(d.risk) }}>{d.risk}</span>
                        <div style={{ width: 80 }}>
                          <div className="progress-track">
                            <div className="progress-fill" style={{ width: `${d.compliance}%`, background: complianceColor(d.compliance) }} />
                          </div>
                        </div>
                        <span style={{ fontFamily: "DM Mono, monospace", fontSize: 12, fontWeight: 700, color: complianceColor(d.compliance), width: 36, textAlign: "right" }}>{d.compliance}%</span>
                        <span style={{ fontSize: 14, color: "var(--text-dim)", transition: "transform 0.2s", transform: expanded === d.code ? "rotate(90deg)" : "" }}>▶</span>
                      </div>
                    </div>

                    {expanded === d.code && (
                      <div className="disclosure-detail" onClick={e => e.stopPropagation()}>
                        <div style={{ fontSize: 13, color: "var(--text-muted)", marginBottom: 12, lineHeight: 1.6 }}>
                          <strong style={{ color: "var(--text)", fontSize: 11, textTransform: "uppercase", letterSpacing: "0.1em" }}>Pregunta de Auditoría:</strong><br />
                          {d.question}
                        </div>
                        {/* ── METADATA GRID ── */}
                        <div className="detail-grid">
                          <div className="detail-item">
                            <div className="detail-label">Métrica Hotelera</div>
                            <div className="detail-val">{d.metric}</div>
                          </div>
                          <div className="detail-item">
                            <div className="detail-label">Evidencia Requerida</div>
                            <div className="detail-val">{d.evidence}</div>
                          </div>
                          <div className="detail-item">
                            <div className="detail-label">KPI Normalizado</div>
                            <div className="detail-val mono" style={{ color: "var(--gold)" }}>{d.hotelKPI}</div>
                          </div>
                          <div className="detail-item">
                            <div className="detail-label">Benchmark Sectorial</div>
                            <div className="detail-val mono" style={{ color: "var(--emerald)" }}>{d.benchmark}</div>
                          </div>
                        </div>

                        {/* ── SUB-REQUISITOS (disclosures con details – 101-x) ── */}
                        {d.details && d.details.length > 0 ? (
                          <div style={{ marginTop: 18 }}>
                            <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--gold)", marginBottom: 10, display: "flex", alignItems: "center", gap: 8 }}>
                              <span>🌿</span> Sub-requisitos
                              <span style={{ fontSize: 10, color: "var(--text-dim)", fontWeight: 400, textTransform: "none", letterSpacing: 0 }}>— clic para expandir · editar cumplimiento · adjuntar evidencias</span>
                            </div>

                            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                              {d.details.map((sub) => {
                                const subVal = subCompliance[sub.id] ?? sub.compliance;
                                const files = subFiles[sub.id] || [];
                                const note = subNotes[sub.id] || "";
                                const isOpen = !!expandedSub[sub.id];
                                return (
                                  <div key={sub.id}
                                    style={{ background: "var(--ink-soft)", border: `1px solid ${isOpen ? "rgba(201,168,76,0.35)" : "var(--border)"}`, borderLeft: `3px solid ${complianceColor(subVal)}`, borderRadius: 8, overflow: "hidden", transition: "border-color 0.2s" }}
                                    onDragOver={e => { e.preventDefault(); e.stopPropagation(); if(isOpen) e.currentTarget.querySelector(".upload-zone")?.classList.add("drag-over"); }}
                                    onDragLeave={e => { e.stopPropagation(); e.currentTarget.querySelector(".upload-zone")?.classList.remove("drag-over"); }}
                                    onDrop={e => { e.preventDefault(); e.stopPropagation(); e.currentTarget.querySelector(".upload-zone")?.classList.remove("drag-over"); if(isOpen) handleFileUpload(sub.id, e.dataTransfer.files); }}
                                  >
                                    {/* ── COLLAPSED HEADER (always visible) ── */}
                                    <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 14px", cursor: "pointer", userSelect: "none" }}
                                      onClick={e => toggleSub(sub.id, e)}>
                                      <span style={{ fontSize: 12, color: "var(--text-dim)", transition: "transform 0.2s", transform: isOpen ? "rotate(90deg)" : "" }}>▶</span>
                                      <span style={{ fontFamily: "DM Mono, monospace", fontSize: 10, color: "var(--sky)", background: "var(--sky-dim)", padding: "2px 6px", borderRadius: 3, flexShrink: 0 }}>{sub.id}</span>
                                      <span style={{ fontSize: 12, fontWeight: 600, color: "var(--text)", flex: 1 }}>{sub.label}</span>
                                      {/* Files badge */}
                                      {files.length > 0 && (
                                        <span style={{ fontSize: 10, padding: "1px 7px", borderRadius: 10, background: "rgba(45,212,160,0.12)", color: "var(--emerald)", border: "1px solid rgba(45,212,160,0.25)", flexShrink: 0 }}>
                                          📁 {files.length}
                                        </span>
                                      )}
                                      {note && (
                                        <span style={{ fontSize: 10, padding: "1px 7px", borderRadius: 10, background: "rgba(91,156,246,0.12)", color: "var(--sky)", border: "1px solid rgba(91,156,246,0.25)", flexShrink: 0 }}>
                                          📝
                                        </span>
                                      )}
                                      {/* Progress mini */}
                                      <div style={{ width: 60, flexShrink: 0 }}>
                                        <div style={{ height: 4, background: "rgba(255,255,255,0.08)", borderRadius: 2, overflow: "hidden" }}>
                                          <div style={{ height: "100%", width: `${subVal}%`, background: complianceColor(subVal), borderRadius: 2, transition: "width 0.3s" }} />
                                        </div>
                                      </div>
                                      <span style={{ fontFamily: "DM Mono, monospace", fontSize: 12, fontWeight: 700, color: complianceColor(subVal), width: 36, textAlign: "right", flexShrink: 0 }}>{subVal}%</span>
                                    </div>

                                    {/* ── EXPANDED BODY ── */}
                                    {isOpen && (
                                      <div style={{ padding: "0 14px 14px", borderTop: "1px solid var(--border)" }}>

                                        {/* Requerimiento */}
                                        <div style={{ margin: "12px 0 8px", padding: "9px 11px", background: "rgba(91,156,246,0.06)", border: "1px solid rgba(91,156,246,0.15)", borderRadius: 6 }}>
                                          <div style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--sky)", marginBottom: 4, fontWeight: 600 }}>📋 Requerimiento</div>
                                          <div style={{ fontSize: 11, color: "var(--text)", lineHeight: 1.65, fontStyle: "italic" }}>{sub.description}</div>
                                        </div>

                                        {/* Orientación */}
                                        {sub.guidance && (
                                          <div style={{ marginBottom: 10, padding: "9px 11px", background: "rgba(201,168,76,0.05)", border: "1px solid rgba(201,168,76,0.12)", borderRadius: 6 }}>
                                            <div style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--gold)", marginBottom: 4, fontWeight: 600 }}>💡 Orientación GRI</div>
                                            <div style={{ fontSize: 11, color: "var(--text-muted)", lineHeight: 1.7 }}>{sub.guidance}</div>
                                          </div>
                                        )}

                                        {/* Evidencias requeridas tags */}
                                        <div style={{ display: "flex", flexWrap: "wrap", gap: 5, marginBottom: 12 }}>
                                          {sub.evidenceItems.map((ev, ei) => (
                                            <span key={ei} style={{ fontSize: 10, padding: "2px 8px", borderRadius: 4, background: "rgba(201,168,76,0.08)", color: "var(--gold)", border: "1px solid rgba(201,168,76,0.2)" }}>📎 {ev}</span>
                                          ))}
                                        </div>

                                        {/* ── COMPLIANCE SLIDER ── */}
                                        <div style={{ background: "rgba(255,255,255,0.03)", borderRadius: 7, padding: "11px 13px", marginBottom: 12 }}>
                                          <div style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--text-dim)", marginBottom: 8, fontWeight: 600, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                                            <span>✏️ Nivel de Cumplimiento</span>
                                            <span style={{ fontFamily: "DM Mono, monospace", fontSize: 16, fontWeight: 700, color: complianceColor(subVal) }}>{subVal}%</span>
                                          </div>
                                          <input type="range" className="score-slider" style={{ width: "100%", marginBottom: 8 }}
                                            min={0} max={100} value={subVal}
                                            onChange={e => updateSubComp(sub.id, +e.target.value)}
                                            onClick={e => e.stopPropagation()} />
                                          <div style={{ display: "flex", gap: 5, flexWrap: "wrap" }}>
                                            {[
                                              { v: 0, label: "0% Sin evidencia" },
                                              { v: 25, label: "25% Incipiente" },
                                              { v: 50, label: "50% Parcial" },
                                              { v: 75, label: "75% Avanzado" },
                                              { v: 100, label: "100% Conforme" }
                                            ].map(({ v, label }) => (
                                              <button key={v} className="sub-quick-btn"
                                                style={subVal === v ? { borderColor: "var(--gold)", color: "var(--gold)", background: "var(--gold-dim)" } : {}}
                                                onClick={e => { e.stopPropagation(); updateSubComp(sub.id, v); }}>
                                                {label}
                                              </button>
                                            ))}
                                          </div>
                                        </div>

                                        {/* ── ARCHIVOS ADJUNTOS ── */}
                                        <div style={{ marginBottom: 10 }}>
                                          <div style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--text-dim)", marginBottom: 8, fontWeight: 600, display: "flex", alignItems: "center", gap: 6 }}>
                                            📁 Documentos e Imágenes
                                            {files.length > 0 && <span style={{ color: "var(--emerald)", textTransform: "none", fontSize: 10 }}>{files.length} adjunto{files.length > 1 ? "s" : ""}</span>}
                                          </div>
                                          {files.length > 0 && (
                                            <div className="file-grid" style={{ marginBottom: 8 }}>
                                              {files.map(f => (
                                                <div key={f.id} className="file-thumb" onClick={e => { e.stopPropagation(); setPreview(f); }}>
                                                  {f.type.startsWith("image/")
                                                    ? <img src={f.dataUrl} className="file-thumb-img" alt={f.name} />
                                                    : <span className="file-thumb-icon">{getFileIcon(f.name)}</span>}
                                                  <span className="file-thumb-name">{f.name}</span>
                                                  <button className="file-thumb-del" onClick={e => { e.stopPropagation(); removeFile(sub.id, f.id); }}>✕</button>
                                                </div>
                                              ))}
                                            </div>
                                          )}
                                          <label className="upload-zone" onClick={e => e.stopPropagation()}>
                                            <input type="file" multiple accept="image/*,.pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt,.csv"
                                              onChange={e => { handleFileUpload(sub.id, e.target.files); e.target.value = ""; }} />
                                            <div style={{ fontSize: 22, marginBottom: 4 }}>⬆️</div>
                                            <div style={{ fontSize: 11, color: "var(--gold)", fontWeight: 600 }}>Arrastra o haz clic para adjuntar</div>
                                            <div style={{ fontSize: 10, color: "var(--text-dim)", marginTop: 2 }}>Imágenes, PDF, Word, Excel, PowerPoint, CSV</div>
                                          </label>
                                        </div>

                                        {/* ── NOTAS DEL AUDITOR ── */}
                                        <div>
                                          <div style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--text-dim)", marginBottom: 4, fontWeight: 600 }}>📝 Notas del Auditor</div>
                                          <textarea className="notes-area"
                                            placeholder="Hallazgos, observaciones, página de referencia en el informe, plan de acción…"
                                            value={note}
                                            onClick={e => e.stopPropagation()}
                                            onChange={e => { e.stopPropagation(); updateNote(sub.id, e.target.value); }} />
                                        </div>

                                        <div style={{ fontSize: 10, color: "var(--text-dim)", fontFamily: "DM Mono, monospace", marginTop: 10 }}>⚖️ {sub.regulation}</div>
                                      </div>
                                    )}
                                  </div>
                                );
                              })}
                            </div>

                            {/* Marco regulatorio */}
                            <div style={{ marginTop: 12, padding: "10px 14px", background: "rgba(45,212,160,0.05)", border: "1px solid rgba(45,212,160,0.15)", borderRadius: 8 }}>
                              <div style={{ fontSize: 11, color: "var(--emerald)", fontWeight: 600, marginBottom: 4 }}>🌍 Marco Regulatorio</div>
                              <div style={{ fontSize: 11, color: "var(--text-muted)", lineHeight: 1.7 }}>
                                <strong style={{ color: "var(--text)" }}>GRI 101 (2023)</strong> · <strong style={{ color: "var(--text)" }}>TNFD v1.0</strong> · <strong style={{ color: "var(--text)" }}>ESRS E4</strong> (CSRD) · <strong style={{ color: "var(--text)" }}>SBTN v1.1</strong> · CDB Kunming-Montreal · EU Biodiversity Strategy 2030 · ISO 14001
                              </div>
                            </div>

                            {/* Score breakdown */}
                            <div style={{ marginTop: 10, padding: "9px 12px", background: "rgba(255,255,255,0.03)", borderRadius: 7, display: "flex", alignItems: "center", gap: 10 }}>
                              <span style={{ fontSize: 11, color: "var(--text-muted)", flex: 1 }}>Cumplimiento global (media ponderada sub-requisitos)</span>
                              <span style={{ fontFamily: "DM Mono, monospace", fontSize: 16, fontWeight: 700, color: complianceColor(d.compliance) }}>{d.compliance}%</span>
                            </div>
                          </div>

                        ) : (
                          /* ── DISCLOSURES SIN SUB-REQUISITOS (302, 303, 305…) ── */
                          <div style={{ marginTop: 14 }}>
                            {/* Compliance slider */}
                            <div style={{ background: "rgba(255,255,255,0.03)", borderRadius: 7, padding: "11px 13px", marginBottom: 12 }}>
                              <div style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--text-dim)", marginBottom: 8, fontWeight: 600, display: "flex", justifyContent: "space-between" }}>
                                <span>✏️ Nivel de Cumplimiento</span>
                                <span style={{ fontFamily: "DM Mono, monospace", fontSize: 16, fontWeight: 700, color: complianceColor(d.compliance) }}>{d.compliance}%</span>
                              </div>
                              <input type="range" className="score-slider" style={{ width: "100%", marginBottom: 8 }}
                                min={0} max={100} value={d.compliance}
                                onChange={e => updateCompliance(d.code, +e.target.value)} />
                              <div style={{ display: "flex", gap: 5, flexWrap: "wrap" }}>
                                {[
                                  { v: 0, label: "0% Sin evidencia" },
                                  { v: 25, label: "25% Incipiente" },
                                  { v: 50, label: "50% Parcial" },
                                  { v: 75, label: "75% Avanzado" },
                                  { v: 100, label: "100% Conforme" }
                                ].map(({ v, label }) => (
                                  <button key={v} className="sub-quick-btn"
                                    style={d.compliance === v ? { borderColor: "var(--gold)", color: "var(--gold)", background: "var(--gold-dim)" } : {}}
                                    onClick={e => { e.stopPropagation(); updateCompliance(d.code, v); }}>
                                    {label}
                                  </button>
                                ))}
                              </div>
                            </div>

                            {/* File upload para disclosures sin sub-requisitos */}
                            <div style={{ marginBottom: 10 }}
                              onDragOver={e => { e.preventDefault(); e.currentTarget.querySelector(".upload-zone")?.classList.add("drag-over"); }}
                              onDragLeave={e => e.currentTarget.querySelector(".upload-zone")?.classList.remove("drag-over")}
                              onDrop={e => { e.preventDefault(); e.currentTarget.querySelector(".upload-zone")?.classList.remove("drag-over"); handleFileUpload(d.code, e.dataTransfer.files); }}
                            >
                              <div style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--text-dim)", marginBottom: 8, fontWeight: 600, display: "flex", alignItems: "center", gap: 6 }}>
                                📁 Documentos e Imágenes
                                {(subFiles[d.code] || []).length > 0 && <span style={{ color: "var(--emerald)", textTransform: "none", fontSize: 10 }}>{subFiles[d.code].length} adjunto{subFiles[d.code].length > 1 ? "s" : ""}</span>}
                              </div>
                              {(subFiles[d.code] || []).length > 0 && (
                                <div className="file-grid" style={{ marginBottom: 8 }}>
                                  {(subFiles[d.code] || []).map(f => (
                                    <div key={f.id} className="file-thumb" onClick={e => { e.stopPropagation(); setPreview(f); }}>
                                      {f.type.startsWith("image/")
                                        ? <img src={f.dataUrl} className="file-thumb-img" alt={f.name} />
                                        : <span className="file-thumb-icon">{getFileIcon(f.name)}</span>}
                                      <span className="file-thumb-name">{f.name}</span>
                                      <button className="file-thumb-del" onClick={e => { e.stopPropagation(); removeFile(d.code, f.id); }}>✕</button>
                                    </div>
                                  ))}
                                </div>
                              )}
                              <label className="upload-zone" onClick={e => e.stopPropagation()}>
                                <input type="file" multiple accept="image/*,.pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt,.csv"
                                  onChange={e => { handleFileUpload(d.code, e.target.files); e.target.value = ""; }} />
                                <div style={{ fontSize: 22, marginBottom: 4 }}>⬆️</div>
                                <div style={{ fontSize: 11, color: "var(--gold)", fontWeight: 600 }}>📎 Toca o arrastra para adjuntar</div>
                                <div style={{ fontSize: 10, color: "var(--text-dim)", marginTop: 2 }}>Imágenes, PDF, Word, Excel, PowerPoint, CSV</div>
                              </label>
                            </div>

                            {/* Notas del auditor */}
                            <div>
                              <div style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--text-dim)", marginBottom: 4, fontWeight: 600 }}>📝 Notas del Auditor</div>
                              <textarea className="notes-area"
                                placeholder="Hallazgos, observaciones, referencias al informe, plan de acción…"
                                value={subNotes[d.code] || ""}
                                onClick={e => e.stopPropagation()}
                                onChange={e => { e.stopPropagation(); updateNote(d.code, e.target.value); }} />
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                ))}
            </div>
          </div>
        )}

        {/* ── KPIs HOTELEROS ── */}
        {page === "kpis" && (
          <div className="fade-up">
            <div className="page-header">
              <div>
                <div className="page-title">KPIs Hoteleros</div>
                <div className="page-subtitle">Indicadores adaptados al sector · Benchmarks GRI + HCMI + Travelife</div>
              </div>
            </div>

            <div className="grid-3 section-gap">
              {[
                { icon: "⚡", title: "Energía", unit: "kWh/hab. ocupada", current: 42.3, target: 35, benchmark: "45", trend: [52, 48, 45, 44, 42.3], color: "var(--amber)" },
                { icon: "💧", title: "Agua", unit: "L/huésped/noche", current: 263, target: 200, benchmark: "280", trend: [310, 295, 285, 275, 263], color: "var(--sky)" },
                { icon: "🗑️", title: "Residuos", unit: "kg/estancia", current: 0.71, target: 0.50, benchmark: "0.65", trend: [0.92, 0.85, 0.78, 0.74, 0.71], color: "var(--emerald)" },
                { icon: "💨", title: "CO₂ Scope 1+2", unit: "kg CO₂e/noche", current: 22.1, target: 12, benchmark: "22.2", trend: [28, 26, 24, 23, 22.1], color: "var(--crimson)" },
                { icon: "🦺", title: "Accidentes", unit: "LTIFR Housekeeping", current: 14.2, target: 8, benchmark: "12", trend: [22, 19, 17, 15.5, 14.2], color: "var(--amber)" },
                { icon: "🏘️", title: "Compras Locales", unit: "% sobre total compras", current: 28, target: 40, benchmark: "35", trend: [18, 21, 24, 26, 28], color: "var(--gold)" },
              ].map((kpi, i) => (
                <div key={i} className="card">
                  <div className="card-title">{kpi.icon} {kpi.title}</div>
                  <div style={{ display: "flex", alignItems: "flex-end", gap: 12, marginBottom: 12 }}>
                    <div>
                      <div style={{ fontFamily: "DM Serif Display, serif", fontSize: 36, color: "var(--text)", lineHeight: 1 }}>{kpi.current}</div>
                      <div style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 2 }}>{kpi.unit}</div>
                    </div>
                    <div style={{ marginBottom: 6 }}>
                      <div style={{ fontSize: 10, color: "var(--text-dim)" }}>Target: <span style={{ color: "var(--emerald)" }}>{kpi.target}</span></div>
                      <div style={{ fontSize: 10, color: "var(--text-dim)" }}>Benchmark: <span style={{ color: "var(--gold)" }}>{kpi.benchmark}</span></div>
                    </div>
                  </div>

                  <div style={{ display: "flex", alignItems: "flex-end", gap: 3, height: 40, marginBottom: 8 }}>
                    {kpi.trend.map((v, idx) => {
                      const minV = Math.min(...kpi.trend), maxV = Math.max(...kpi.trend);
                      const h = ((v - minV) / (maxV - minV || 1)) * 30 + 8;
                      const isLast = idx === kpi.trend.length - 1;
                      return (
                        <div key={idx} style={{
                          flex: 1, height: h, borderRadius: 3,
                          background: isLast ? kpi.color : kpi.color + "44",
                          transition: `height 0.6s ease ${idx * 0.1}s`,
                        }} />
                      );
                    })}
                  </div>
                  <div style={{ fontSize: 9, color: "var(--text-dim)", textAlign: "center" }}>Evolución 2020–2024</div>

                  <div style={{ marginTop: 10 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4, fontSize: 10 }}>
                      <span style={{ color: "var(--text-muted)" }}>Progreso hacia target</span>
                      <span className="mono" style={{ color: kpi.color }}>
                        {Math.round(Math.abs((kpi.current - kpi.target) / (kpi.benchmark - kpi.target)) * 100)}%
                      </span>
                    </div>
                    <div className="progress-track">
                      <div className="progress-fill" style={{
                        width: `${Math.min(100, Math.abs((kpi.current - kpi.target) / (kpi.benchmark - kpi.target + 0.001)) * 100)}%`,
                        background: kpi.color
                      }} />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="card">
              <div className="card-title">Matriz de Materialidad ESG — Sector Hotelero</div>
              <div style={{ position: "relative", width: "100%", height: 280, background: "var(--ink-mid)", borderRadius: 10, overflow: "hidden" }}>
                {/* Axes */}
                <div style={{ position: "absolute", bottom: 20, left: 0, right: 0, borderTop: "1px solid var(--border)" }} />
                <div style={{ position: "absolute", left: 60, top: 0, bottom: 0, borderLeft: "1px solid var(--border)" }} />
                <div style={{ position: "absolute", bottom: 4, left: "50%", transform: "translateX(-50%)", fontSize: 9, color: "var(--text-dim)", letterSpacing: "0.1em", textTransform: "uppercase" }}>Importancia para stakeholders →</div>
                <div style={{ position: "absolute", left: 4, top: "50%", transform: "translateY(-50%) rotate(-90deg)", fontSize: 9, color: "var(--text-dim)", letterSpacing: "0.1em", textTransform: "uppercase", whiteSpace: "nowrap" }}>Impacto financiero →</div>

                {[
                  { label: "Emisiones CO₂", x: 72, y: 20, size: 22, color: "var(--crimson)" },
                  { label: "Energía", x: 65, y: 35, size: 18, color: "var(--amber)" },
                  { label: "Agua", x: 58, y: 50, size: 16, color: "var(--sky)" },
                  { label: "SST", x: 80, y: 40, size: 16, color: "var(--emerald)" },
                  { label: "Privacidad", x: 85, y: 25, size: 14, color: "var(--gold)" },
                  { label: "Residuos", x: 45, y: 65, size: 12, color: "var(--sky)" },
                  { label: "Comunidad", x: 35, y: 75, size: 10, color: "var(--emerald)" },
                  { label: "Formación", x: 55, y: 68, size: 10, color: "var(--text-muted)" },
                ].map((item, i) => (
                  <div key={i} className="tooltip-wrap" style={{
                    position: "absolute",
                    left: `${item.x}%`,
                    top: `${item.y}%`,
                    transform: "translate(-50%, -50%)",
                  }}>
                    <div style={{
                      width: item.size, height: item.size, borderRadius: "50%",
                      background: item.color + "33", border: `2px solid ${item.color}`,
                      cursor: "pointer", transition: "transform 0.2s",
                    }} onMouseEnter={e => e.currentTarget.style.transform = "scale(1.3)"}
                      onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"} />
                    <div style={{ position: "absolute", top: "100%", left: "50%", transform: "translateX(-50%)", fontSize: 9, color: item.color, whiteSpace: "nowrap", marginTop: 2 }}>{item.label}</div>
                    <div className="tooltip">{item.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ── HEATMAP ── */}
        {page === "heatmap" && (
          <div className="fade-up">
            <div className="page-header">
              <div>
                <div className="page-title">Mapa de Riesgo ESG</div>
                <div className="page-subtitle">Heatmap de compliance por disclosure GRI</div>
              </div>
            </div>
            <div className="card section-gap">
              <div className="card-title">Compliance por Indicador GRI — Escala de Calor</div>
              <div style={{ display: "flex", gap: 16, marginBottom: 12, flexWrap: "wrap" }}>
                {[["var(--emerald)", "Alta conformidad (≥75%)"], ["var(--amber)", "Conformidad media (50–74%)"], ["var(--crimson)", "Brecha crítica (<50%)"]].map(([c, l]) => (
                  <div key={l} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 11, color: "var(--text-muted)" }}>
                    <div style={{ width: 12, height: 12, borderRadius: 3, background: c + "33", border: `1px solid ${c}` }} />
                    {l}
                  </div>
                ))}
              </div>
              <Heatmap disclosures={activeDisclosures} />
            </div>

            <div className="card">
              <div className="card-title">Análisis de Riesgo Reputacional y Regulatorio</div>
              <table className="audit-table">
                <thead>
                  <tr>
                    <th>GRI</th><th>Tema</th><th>Riesgo Reputacional</th><th>Riesgo Regulatorio</th><th>Probabilidad Sanción</th><th>Nivel Cumplimiento</th>
                  </tr>
                </thead>
                <tbody>
                  {disclosures.filter(d => d.compliance < 65).map(d => {
                    const reputRisk = d.risk === "High" && d.compliance < 50 ? "Crítico" : d.compliance < 60 ? "Alto" : "Medio";
                    const regRisk = d.area === "G" && d.compliance < 70 ? "RGPD/CSRD" : d.area === "E" ? "SFDR/Taxonomía UE" : "Sector laboral";
                    const sanctionProb = d.compliance < 40 ? ">45%" : d.compliance < 55 ? "20–35%" : "<15%";
                    return (
                      <tr key={d.code}>
                        <td data-label="GRI"><span className="gri-code">{d.code}</span></td>
                        <td data-label="Tema" style={{ fontWeight: 500 }}>{d.topic}</td>
                        <td data-label="Riesgo Rep."><span className="badge" style={{ background: reputRisk === "Crítico" ? "var(--crimson-dim)" : "var(--amber-dim)", color: reputRisk === "Crítico" ? "var(--crimson)" : "var(--amber)", border: `1px solid ${reputRisk === "Crítico" ? "var(--crimson)" : "var(--amber)"}33`, fontSize: 10 }}>{reputRisk}</span></td>
                        <td data-label="Riesgo Reg." style={{ fontSize: 11, color: "var(--text-muted)" }}>{regRisk}</td>
                        <td data-label="Sanción" style={{ fontFamily: "DM Mono, monospace", fontSize: 12, color: d.compliance < 40 ? "var(--crimson)" : "var(--amber)" }}>{sanctionProb}</td>
                        <td data-label="Cumplimiento">
                          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                            <div className="progress-track" style={{ flex: 1 }}>
                              <div className="progress-fill" style={{ width: `${d.compliance}%`, background: complianceColor(d.compliance) }} />
                            </div>
                            <span className="mono" style={{ fontSize: 11, color: complianceColor(d.compliance) }}>{d.compliance}%</span>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ── FINANCIAL ── */}
        {page === "financial" && (
          <div className="fade-up">
            <div className="page-header">
              <div>
                <div className="page-title">Simulación Financiera ESG</div>
                <div className="page-subtitle">Modelo DCF con ajuste ESG · Sensibilidad WACC × Carbon Price × Ocupación</div>
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <span className="badge badge-gold">TCFD Aligned</span>
                <span className="badge badge-sky">ISSB S2</span>
              </div>
            </div>
            <FinancialSim hotel={hotelData} esgScore={score} />
          </div>
        )}

        {/* ── ROADMAP ── */}
        {page === "roadmap" && (
          <div className="fade-up">
            <div className="page-header">
              <div>
                <div className="page-title">Roadmap & Brechas</div>
                <div className="page-subtitle">Plan de mejora ESG 2025–2027 basado en análisis de gaps GRI</div>
              </div>
            </div>
            <div className="card">
              <Roadmap disclosures={activeDisclosures} />
            </div>
          </div>
        )}

        {/* ── EXPORT ── */}
        {page === "export" && (
          <div className="fade-up">
            <style>{`
              @media print {
                body * { visibility: hidden !important; }
                .rpt-print-area, .rpt-print-area * { visibility: visible !important; }
                .rpt-print-area { position: fixed; inset: 0; z-index: 99999; background: #fff; padding: 40px 60px; overflow: auto; }
                .rpt-h2 { font-size: 18px; font-weight: 700; color: #0a0f1e; border-bottom: 2px solid #c9a84c; padding-bottom: 6px; margin: 28px 0 12px; }
                .rpt-h3 { font-size: 15px; font-weight: 600; color: #1e2840; margin: 16px 0 8px; }
                .rpt-p { font-size: 13px; line-height: 1.8; color: #2d3748; margin: 8px 0; }
                .rpt-ul { margin: 8px 0 8px 20px; }
                .rpt-ul li { font-size: 13px; color: #2d3748; line-height: 1.7; margin-bottom: 4px; }
              }
              .rpt-h2 { font-family: 'DM Serif Display', serif; font-size: 18px; color: var(--gold); border-bottom: 1px solid rgba(201,168,76,0.3); padding-bottom: 6px; margin: 24px 0 10px; }
              .rpt-h3 { font-size: 14px; font-weight: 700; color: var(--text); margin: 16px 0 8px; }
              .rpt-p { font-size: 13px; line-height: 1.8; color: var(--text-muted); margin: 8px 0; }
              .rpt-ul { margin: 8px 0 8px 20px; list-style: disc; }
              .rpt-ul li { font-size: 13px; color: var(--text-muted); line-height: 1.7; margin-bottom: 4px; }
              .lang-btn { padding: 7px 14px; border-radius: 8px; cursor: pointer; font-size: 12px; font-weight: 600; border: 1px solid var(--border); background: transparent; color: var(--text-muted); font-family: 'Outfit', sans-serif; transition: all 0.2s; }
              .lang-btn:hover { border-color: var(--border-bright); color: var(--text); }
              .lang-btn.lang-active { background: var(--gold-dim); color: var(--gold); border-color: rgba(201,168,76,0.4); }
              .spin { animation: spin 1s linear infinite; display: inline-block; }
              @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
            `}</style>

            <div className="page-header">
              <div>
                <div className="page-title">Exportar Reporte</div>
                <div className="page-subtitle">Reporte ejecutivo ESG generado con IA · GRI, SASB, TCFD, ISSB, Taxonomía UE</div>
              </div>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                <span className="badge badge-gold">IA Powered</span>
                <span className="badge badge-sky">Multi-idioma</span>
              </div>
            </div>

            {/* ── AI REPORT GENERATOR ── */}
            <div className="card section-gap" style={{ borderColor: "rgba(201,168,76,0.4)", background: "linear-gradient(135deg, var(--ink-soft), #1a1408)" }}>
              <div className="card-title">🤖 Generador de Reporte Ejecutivo con IA</div>
              <div style={{ fontSize: 12, color: "var(--text-muted)", marginBottom: 16, lineHeight: 1.6 }}>
                Genera un reporte ejecutivo ESG completo basado en los {disclosures.length} indicadores GRI auditados. La IA analiza el desempeño, brechas y fortalezas, y elabora un documento profesional listo para el Consejo de Administración o inversores ESG.
              </div>

              {/* Language Selector */}
              <div style={{ marginBottom: 18 }}>
                <div style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: "0.15em", color: "var(--text-dim)", marginBottom: 10, fontWeight: 600 }}>
                  🌍 Idioma del Reporte
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                  {LANGUAGES.map(lang => (
                    <button
                      key={lang.code}
                      className={`lang-btn ${reportLanguage === lang.code ? "lang-active" : ""}`}
                      onClick={() => { setReportLanguage(lang.code); setGeneratedReport(null); setReportError(null); }}
                    >
                      {lang.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Audit snapshot */}
              <div style={{ background: "rgba(255,255,255,0.03)", borderRadius: 10, padding: 14, marginBottom: 18, display: "flex", flexWrap: "wrap", gap: 16 }}>
                {[
                  { label: "Rating ESG", val: `${rating.rating}`, sub: `${score}/100`, color: rating.color },
                  { label: "Ambiental", val: `${scoreE}`, sub: "/100", color: "var(--emerald)" },
                  { label: "Social", val: `${scoreS}`, sub: "/100", color: "var(--sky)" },
                  { label: "Gobierno", val: `${scoreG}`, sub: "/100", color: "var(--gold)" },
                  { label: "Brechas críticas", val: `${disclosures.filter(d => d.compliance < 50).length}`, sub: "disclosures", color: "var(--crimson)" },
                  { label: "Conformes", val: `${disclosures.filter(d => d.compliance >= 75).length}`, sub: `/ ${disclosures.length}`, color: "var(--emerald)" },
                ].map((item, i) => (
                  <div key={i} style={{ textAlign: "center", minWidth: 70 }}>
                    <div style={{ fontFamily: "DM Serif Display, serif", fontSize: 26, color: item.color, lineHeight: 1 }}>{item.val}<span style={{ fontSize: 13, color: "var(--text-dim)" }}>{item.sub}</span></div>
                    <div style={{ fontSize: 9, color: "var(--text-dim)", textTransform: "uppercase", letterSpacing: "0.1em", marginTop: 3 }}>{item.label}</div>
                  </div>
                ))}
              </div>

              {/* Error message */}
              {reportError && (
                <div style={{ padding: "10px 14px", background: "var(--crimson-dim)", border: "1px solid rgba(240,90,90,0.3)", borderRadius: 8, marginBottom: 12, fontSize: 12, color: "var(--crimson)" }}>
                  ⚠️ {reportError}
                </div>
              )}

              {/* Generate button */}
              <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                <button
                  className="btn btn-primary"
                  style={{ flex: 1, minWidth: 200, fontSize: 14, padding: "12px 24px", opacity: generatingReport ? 0.7 : 1, cursor: generatingReport ? "not-allowed" : "pointer" }}
                  onClick={generateAIReport}
                  disabled={generatingReport}
                >
                  {generatingReport ? (
                    <><span className="spin">⚙️</span> Generando con IA…</>
                  ) : (
                    <>🤖 Generar Reporte Ejecutivo con IA</>
                  )}
                </button>
                {generatedReport && (
                  <button
                    className="btn btn-ghost"
                    onClick={() => setShowReportModal(true)}
                  >
                    📄 Ver Reporte
                  </button>
                )}
              </div>

              {generatingReport && (
                <div style={{ marginTop: 14, padding: "10px 14px", background: "var(--gold-dim)", border: "1px solid rgba(201,168,76,0.25)", borderRadius: 8, fontSize: 12, color: "var(--gold)" }}>
                  ✨ La IA está analizando {disclosures.length} indicadores GRI y elaborando el reporte ejecutivo en {LANGUAGES.find(l => l.code === reportLanguage)?.label}…
                </div>
              )}
            </div>

            <div className="grid-2 section-gap">
              <div className="card">
                <div className="card-title">📊 Resumen de Auditoría</div>
                <div style={{ marginBottom: 16 }}>
                  {[
                    { label: "Rating ESG Global", val: `${rating.rating} — ${score}/100`, color: "var(--gold)" },
                    { label: "Propiedades analizadas", val: `${hotelData.properties} hoteles` },
                    { label: "Indicadores GRI evaluados", val: `${disclosures.length} disclosures` },
                    { label: "Conformes (≥75%)", val: `${disclosures.filter(d => d.compliance >= 75).length} indicadores`, color: "var(--emerald)" },
                    { label: "Brechas críticas (<50%)", val: `${disclosures.filter(d => d.compliance < 50).length} indicadores`, color: "var(--crimson)" },
                    { label: "Compatibilidades", val: "SASB / TCFD / ISSB / EU Taxonomy" },
                  ].map((item, i) => (
                    <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: i < 5 ? "1px solid var(--border)" : "none" }}>
                      <span style={{ fontSize: 12, color: "var(--text-muted)" }}>{item.label}</span>
                      <span style={{ fontSize: 12, fontWeight: 600, color: item.color || "var(--text)" }}>{item.val}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="card">
                <div className="card-title">📊 Exportación JSON / API</div>
                <div style={{ marginBottom: 12 }}>
                  {[
                    { label: "Versión Schema", val: "2.1.0" },
                    { label: "Framework", val: "GRI Standards 2021" },
                    { label: "Endpoint", val: "/api/v2/esg-audit/report" },
                    { label: "Auth", val: "Bearer Token + API Key" },
                    { label: "Formato", val: "JSON:API Spec 1.0" },
                  ].map((item, i) => (
                    <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: i < 4 ? "1px solid var(--border)" : "none" }}>
                      <span style={{ fontSize: 12, color: "var(--text-muted)" }}>{item.label}</span>
                      <span style={{ fontFamily: "DM Mono, monospace", fontSize: 11, color: "var(--sky)" }}>{item.val}</span>
                    </div>
                  ))}
                </div>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  <span className="badge badge-emerald">ERP Ready</span>
                  <span className="badge badge-sky">REST API</span>
                  <span className="badge badge-gold">Webhook</span>
                </div>
              </div>
            </div>

            <div className="card">
              <div className="card-title">📊 JSON Estructurado — Compatible ERP / API</div>
              <JsonReport disclosures={activeDisclosures} hotel={hotelData} score={score} rating={rating} />
            </div>
          </div>
        )}


        {/* ── CONFIGURACIÓN ── */}
        {page === "config" && (
          <div className="fade-up">
            <div className="page-header">
              <div>
                <div className="page-title">⚙ Configuración</div>
                <div className="page-subtitle">Gestión de hoteles auditados · Parámetros ESG · Ajustes de la aplicación</div>
              </div>
            </div>

            {/* Tab selector */}
            <div style={{ display:"flex", gap:8, marginBottom:24, flexWrap:"wrap" }}>
              {[
                { id:"normas", icon:"📋", label:"Normas Aplicables" },
                { id:"hotels", icon:"🏨", label:"Hoteles Auditados" },
                { id:"esg", icon:"⚖️", label:"Parámetros ESG" },
                { id:"ratings", icon:"🏅", label:"Escala de Ratings" },
                { id:"app", icon:"🎛️", label:"Aplicación" },
              ].map(t => (
                <button key={t.id}
                  className={configTab === t.id ? "btn btn-primary" : "btn btn-ghost"}
                  style={{ fontSize:12, padding:"8px 16px" }}
                  onClick={() => setConfigTab(t.id)}>
                  {t.icon} {t.label}
                </button>
              ))}
            </div>

            {/* ── TAB: NORMAS APLICABLES ── */}
            {configTab === "normas" && (
              <div className="fade-up">
                <div className="card" style={{ marginBottom: 16 }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
                    <div>
                      <div className="card-title">📋 Selección de Normas GRI Aplicables</div>
                      <div style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 4 }}>
                        Activa solo las divulgaciones relevantes para esta empresa. El score ESG y la auditoría se recalculan automáticamente.
                      </div>
                    </div>
                    <div style={{ display: "flex", gap: 8, flexShrink: 0 }}>
                      <span className="badge badge-gold" style={{ fontSize: 11 }}>
                        {activeCodes.size}/{disclosures.length} activas
                      </span>
                      <button className="btn btn-ghost" style={{ fontSize: 11, padding: "6px 12px" }}
                        onClick={selectAllCodes}>✓ Todas</button>
                      <button className="btn btn-ghost" style={{ fontSize: 11, padding: "6px 12px", color: "var(--crimson)" }}
                        onClick={clearAllCodes}>✗ Ninguna</button>
                    </div>
                  </div>

                  {/* Quick presets */}
                  <div style={{ marginTop: 16, padding: "12px 14px", background: "var(--ink-mid)", borderRadius: 10, border: "1px solid var(--border)" }}>
                    <div style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: "0.12em", color: "var(--gold)", marginBottom: 10, fontWeight: 700 }}>⚡ Perfiles Predefinidos</div>
                    <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                      {[
                        { label: "🌿 Solo Ambiental (E)", codes: disclosures.filter(d => d.area === "E").map(d => d.code) },
                        { label: "👥 Solo Social (S)", codes: disclosures.filter(d => d.area === "S").map(d => d.code) },
                        { label: "⚖️ Solo Gobierno (G)", codes: disclosures.filter(d => d.area === "G").map(d => d.code) },
                        { label: "🔴 Solo Riesgo Alto", codes: disclosures.filter(d => d.risk === "High").map(d => d.code) },
                        { label: "🏢 CSRD Mínimo", codes: disclosures.filter(d => ["302-1","303-1","305-1","305-2","401-1","403-1","405-1","418-1"].includes(d.code)).map(d => d.code) },
                        { label: "🌐 GRI Universales", codes: disclosures.filter(d => d.area === "U" || ["2-9","2-22","2-29","3-1","3-2","3-3"].includes(d.code)).map(d => d.code) },
                      ].map((preset, i) => (
                        <button key={i} className="btn btn-ghost" style={{ fontSize: 11, padding: "6px 12px" }}
                          onClick={() => setActiveCodes(new Set(preset.codes))}>
                          {preset.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Standards grouped by area */}
                {["E", "S", "G", "U"].map(area => {
                  const areaLabel = { E: "🌱 Ambiental", S: "👥 Social", G: "⚖️ Gobierno", U: "🌐 Universales" }[area];
                  const areaColor = { E: "var(--emerald)", S: "var(--sky)", G: "var(--gold)", U: "var(--text-muted)" }[area];
                  const stdsInArea = Object.entries(GRI_STANDARD_GROUPS).filter(([, v]) => v.area === area);
                  if (stdsInArea.length === 0) return null;
                  return (
                    <div key={area} className="card" style={{ marginBottom: 16 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
                        <div style={{ fontFamily: "DM Serif Display, serif", fontSize: 16, color: areaColor }}>{areaLabel}</div>
                        <div style={{ fontSize: 11, color: "var(--text-dim)" }}>
                          {stdsInArea.flatMap(([, v]) => v.codes).filter(c => activeCodes.has(c)).length}/{stdsInArea.flatMap(([, v]) => v.codes).length} activas
                        </div>
                      </div>
                      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 10 }}>
                        {stdsInArea.map(([std, info]) => {
                          const allOn = info.codes.every(c => activeCodes.has(c));
                          const someOn = info.codes.some(c => activeCodes.has(c));
                          const topicDisc = disclosures.find(d => d.code === info.codes[0]);
                          return (
                            <div key={std} style={{
                              background: allOn ? "rgba(201,168,76,0.06)" : someOn ? "rgba(201,168,76,0.03)" : "var(--ink-mid)",
                              border: `1px solid ${allOn ? "rgba(201,168,76,0.3)" : someOn ? "rgba(201,168,76,0.15)" : "var(--border)"}`,
                              borderRadius: 10, padding: "12px 14px",
                              opacity: allOn || someOn ? 1 : 0.55,
                              transition: "all 0.2s",
                            }}>
                              {/* Standard header */}
                              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
                                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                                  <div style={{
                                    background: allOn ? "var(--gold-dim)" : "var(--ink-soft)",
                                    border: `1px solid ${allOn ? "rgba(201,168,76,0.4)" : "var(--border)"}`,
                                    borderRadius: 6, padding: "3px 8px",
                                    fontFamily: "DM Mono, monospace", fontSize: 12, fontWeight: 700,
                                    color: allOn ? "var(--gold)" : "var(--text-muted)",
                                  }}>GRI {std}</div>
                                  <div style={{ fontSize: 11, color: allOn ? "var(--text)" : "var(--text-muted)" }}>
                                    {topicDisc?.topic || info.topic}
                                  </div>
                                </div>
                                {/* Toggle whole standard */}
                                <button
                                  onClick={() => toggleStandard(std)}
                                  style={{
                                    background: allOn ? "var(--gold-dim)" : someOn ? "rgba(244,164,53,0.1)" : "var(--ink-soft)",
                                    border: `1px solid ${allOn ? "rgba(201,168,76,0.4)" : someOn ? "rgba(244,164,53,0.3)" : "var(--border)"}`,
                                    color: allOn ? "var(--gold)" : someOn ? "var(--amber)" : "var(--text-dim)",
                                    borderRadius: 6, padding: "3px 10px", fontSize: 10, cursor: "pointer",
                                    fontWeight: 600, transition: "all 0.15s",
                                  }}>
                                  {allOn ? "✓ Activo" : someOn ? "◑ Parcial" : "○ Inactivo"}
                                </button>
                              </div>
                              {/* Individual codes */}
                              <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
                                {info.codes.map(code => {
                                  const on = activeCodes.has(code);
                                  const disc = disclosures.find(d => d.code === code);
                                  return (
                                    <button key={code}
                                      onClick={() => toggleCode(code)}
                                      title={disc?.title || code}
                                      style={{
                                        background: on ? complianceColor(disc?.compliance || 0) + "22" : "var(--ink-soft)",
                                        border: `1px solid ${on ? complianceColor(disc?.compliance || 0) + "55" : "var(--border)"}`,
                                        color: on ? complianceColor(disc?.compliance || 0) : "var(--text-dim)",
                                        borderRadius: 5, padding: "3px 8px",
                                        fontFamily: "DM Mono, monospace", fontSize: 10, fontWeight: 600,
                                        cursor: "pointer", transition: "all 0.15s",
                                      }}>
                                      {code}
                                      {on && disc && <span style={{ marginLeft: 4, fontSize: 9 }}>{disc.compliance}%</span>}
                                    </button>
                                  );
                                })}
                              </div>
                              {/* Short description */}
                              {topicDisc && (
                                <div style={{ marginTop: 8, fontSize: 10, color: "var(--text-dim)", lineHeight: 1.4 }}>
                                  {info.codes.length} divulgador{info.codes.length > 1 ? "es" : ""}
                                  {" · "}{topicDisc.risk === "High" ? "🔴" : topicDisc.risk === "Medium" ? "🟡" : "🟢"} Riesgo {topicDisc.risk}
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}

                {/* Summary panel */}
                <div className="card" style={{ background: "linear-gradient(135deg, var(--ink-soft), var(--ink-mid))" }}>
                  <div className="card-title">📊 Resumen de Selección Actual</div>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))", gap: 10, marginTop: 12 }}>
                    {[
                      { label: "Total activas", val: activeCodes.size, color: "var(--gold)" },
                      { label: "Ambiental (E)", val: disclosures.filter(d => d.area === "E" && activeCodes.has(d.code)).length, color: "var(--emerald)" },
                      { label: "Social (S)", val: disclosures.filter(d => d.area === "S" && activeCodes.has(d.code)).length, color: "var(--sky)" },
                      { label: "Gobierno (G)", val: disclosures.filter(d => d.area === "G" && activeCodes.has(d.code)).length, color: "var(--gold)" },
                      { label: "Riesgo Alto", val: activeDisclosures.filter(d => d.risk === "High").length, color: "var(--crimson)" },
                      { label: "≥75% Conforme", val: activeDisclosures.filter(d => d.compliance >= 75).length, color: "var(--emerald)" },
                    ].map((s, i) => (
                      <div key={i} style={{ background: "var(--ink-soft)", borderRadius: 8, padding: "12px 14px", border: "1px solid var(--border)" }}>
                        <div style={{ fontFamily: "DM Mono, monospace", fontSize: 22, fontWeight: 700, color: s.color }}>{s.val}</div>
                        <div style={{ fontSize: 10, color: "var(--text-dim)", marginTop: 2 }}>{s.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* ── TAB: HOTELS ── */}
            {configTab === "hotels" && (
              <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
                {/* Hotel list */}
                <div className="card">
                  <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:16 }}>
                    <div className="card-title">🏨 Hoteles Auditados ({hotelList.length})</div>
                    <button className="btn btn-primary" style={{ fontSize:12 }}
                      onClick={() => {
                        const newH = { ...DEFAULT_HOTEL, id:"hotel-"+Date.now(), name:"Nuevo Hotel", properties:1, rooms:100 };
                        setHotelList(prev => [...prev, newH]);
                        setEditingHotel(newH.id);
                        setActiveHotelId(newH.id);
                      }}>
                      + Nuevo Hotel
                    </button>
                  </div>
                  <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
                    {hotelList.map(h => (
                      <div key={h.id} style={{
                        background: activeHotelId === h.id ? "rgba(201,168,76,0.1)" : "var(--ink-mid)",
                        border: `1px solid ${activeHotelId === h.id ? "rgba(201,168,76,0.4)" : "var(--border)"}`,
                        borderRadius:10, padding:"14px 16px",
                        display:"flex", alignItems:"center", gap:14, flexWrap:"wrap",
                      }}>
                        <div style={{ flex:1, minWidth:200 }}>
                          <div style={{ fontFamily:"DM Serif Display,serif", fontSize:16, color: activeHotelId === h.id ? "var(--gold)" : "var(--text)" }}>
                            {"★".repeat(h.stars)} {h.name}
                          </div>
                          <div style={{ fontSize:11, color:"var(--text-muted)", marginTop:3 }}>
                            {h.city}, {h.country} · {h.properties} propiedades · {h.rooms} hab · Dir: {h.generalDirector}
                          </div>
                          <div style={{ fontSize:10, color:"var(--text-dim)", marginTop:2 }}>
                            {h.employees} empleados · Rev: {h.currency} {(h.revenue/1e6).toFixed(1)}M · Ocup: {Math.round(h.occupancy*100)}%
                          </div>
                        </div>
                        <div style={{ display:"flex", gap:8, flexShrink:0 }}>
                          {activeHotelId !== h.id && (
                            <button className="btn btn-ghost" style={{ fontSize:11, padding:"6px 12px" }}
                              onClick={() => setActiveHotelId(h.id)}>
                              ◉ Activar
                            </button>
                          )}
                          {activeHotelId === h.id && (
                            <span className="badge badge-gold" style={{ fontSize:10 }}>● Activo</span>
                          )}
                          <button className="btn btn-ghost" style={{ fontSize:11, padding:"6px 12px" }}
                            onClick={() => setEditingHotel(editingHotel === h.id ? null : h.id)}>
                            ✏ Editar
                          </button>
                          {hotelList.length > 1 && (
                            <button className="btn btn-ghost" style={{ fontSize:11, padding:"6px 12px", color:"var(--crimson)" }}
                              onClick={() => {
                                setHotelList(prev => prev.filter(x => x.id !== h.id));
                                if (activeHotelId === h.id) setActiveHotelId(hotelList.find(x=>x.id!==h.id)?.id);
                              }}>
                              🗑
                            </button>
                          )}
                        </div>

                        {/* Inline editor */}
                        {editingHotel === h.id && (
                          <div style={{ width:"100%", marginTop:16, display:"flex", flexDirection:"column", gap:16 }}>
                            {/* Section: Identificación */}
                            <div style={{ background:"var(--ink-deep)", borderRadius:10, padding:"16px", border:"1px solid var(--border)" }}>
                              <div style={{ fontSize:10, textTransform:"uppercase", letterSpacing:"0.15em", color:"var(--gold)", fontWeight:700, marginBottom:12 }}>🏷 Identificación</div>
                              <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(200px,1fr))", gap:10 }}>
                                {[
                                  { key:"name", label:"Nombre comercial", type:"text" },
                                  { key:"legalName", label:"Razón social", type:"text" },
                                  { key:"brand", label:"Marca / Cadena", type:"text" },
                                  { key:"country", label:"País", type:"text" },
                                  { key:"city", label:"Ciudad sede", type:"text" },
                                  { key:"address", label:"Dirección", type:"text" },
                                  { key:"year", label:"Año fiscal", type:"number" },
                                  { key:"website", label:"Web", type:"text" },
                                  { key:"email", label:"Email ESG", type:"email" },
                                  { key:"phone", label:"Teléfono", type:"tel" },
                                ].map(f => (
                                  <div key={f.key}>
                                    <div style={{ fontSize:10, color:"var(--text-muted)", marginBottom:4 }}>{f.label}</div>
                                    <input type={f.type} value={h[f.key] || ""} onChange={e => {
                                      const val = f.type==="number" ? Number(e.target.value) : e.target.value;
                                      setHotelList(prev => prev.map(x => x.id===h.id ? {...x, [f.key]: val} : x));
                                    }} style={{
                                      width:"100%", background:"var(--ink-mid)", border:"1px solid var(--border)",
                                      borderRadius:6, padding:"7px 10px", color:"var(--text)", fontSize:12,
                                      outline:"none",
                                    }}/>
                                  </div>
                                ))}
                              </div>
                              <div style={{ display:"flex", alignItems:"center", gap:12, marginTop:10 }}>
                                <div style={{ flex:1 }}>
                                  <div style={{ fontSize:10, color:"var(--text-muted)", marginBottom:4 }}>Categoría (estrellas)</div>
                                  <div style={{ display:"flex", gap:6 }}>
                                    {[1,2,3,4,5].map(s => (
                                      <button key={s} onClick={() => setHotelList(prev => prev.map(x=>x.id===h.id?{...x,stars:s}:x))}
                                        style={{ fontSize:18, cursor:"pointer", background:"none", border:"none", color: s<=h.stars ? "#f4a435" : "var(--border)", padding:"2px 4px" }}>★</button>
                                    ))}
                                  </div>
                                </div>
                              </div>
                            </div>

                            {/* Section: Dimensión física */}
                            <div style={{ background:"var(--ink-deep)", borderRadius:10, padding:"16px", border:"1px solid var(--border)" }}>
                              <div style={{ fontSize:10, textTransform:"uppercase", letterSpacing:"0.15em", color:"var(--sky)", fontWeight:700, marginBottom:12 }}>🏗 Dimensión Física</div>
                              <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(180px,1fr))", gap:10 }}>
                                {[
                                  { key:"properties", label:"Nº propiedades", type:"number" },
                                  { key:"rooms", label:"Total habitaciones", type:"number" },
                                  { key:"restaurants", label:"Restaurantes", type:"number" },
                                  { key:"meetingRooms", label:"Salas de reuniones", type:"number" },
                                  { key:"spaProperties", label:"Spas / Wellness", type:"number" },
                                ].map(f => (
                                  <div key={f.key}>
                                    <div style={{ fontSize:10, color:"var(--text-muted)", marginBottom:4 }}>{f.label}</div>
                                    <input type="number" value={h[f.key] || 0} onChange={e => {
                                      setHotelList(prev => prev.map(x => x.id===h.id ? {...x, [f.key]: Number(e.target.value)} : x));
                                    }} style={{ width:"100%", background:"var(--ink-mid)", border:"1px solid var(--border)", borderRadius:6, padding:"7px 10px", color:"var(--text)", fontSize:12, outline:"none" }}/>
                                  </div>
                                ))}
                              </div>
                            </div>

                            {/* Section: Dirección & RRHH */}
                            <div style={{ background:"var(--ink-deep)", borderRadius:10, padding:"16px", border:"1px solid var(--border)" }}>
                              <div style={{ fontSize:10, textTransform:"uppercase", letterSpacing:"0.15em", color:"var(--emerald)", fontWeight:700, marginBottom:12 }}>👥 Dirección & Recursos Humanos</div>
                              <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(200px,1fr))", gap:10 }}>
                                {[
                                  { key:"generalDirector", label:"Director/a General" },
                                  { key:"esgManager", label:"Responsable ESG / Sostenibilidad" },
                                  { key:"hrDirector", label:"Director/a RRHH" },
                                  { key:"financeDirector", label:"Director/a Financiero/a" },
                                ].map(f => (
                                  <div key={f.key}>
                                    <div style={{ fontSize:10, color:"var(--text-muted)", marginBottom:4 }}>{f.label}</div>
                                    <input type="text" value={h[f.key] || ""} onChange={e => {
                                      setHotelList(prev => prev.map(x => x.id===h.id ? {...x, [f.key]: e.target.value} : x));
                                    }} style={{ width:"100%", background:"var(--ink-mid)", border:"1px solid var(--border)", borderRadius:6, padding:"7px 10px", color:"var(--text)", fontSize:12, outline:"none" }}/>
                                  </div>
                                ))}
                                {[
                                  { key:"employees", label:"Empleados fijos", type:"number" },
                                  { key:"seasonalEmployees", label:"Empleados estacionales", type:"number" },
                                  { key:"managementWomenPct", label:"Mujeres en directivos (%)", type:"number" },
                                ].map(f => (
                                  <div key={f.key}>
                                    <div style={{ fontSize:10, color:"var(--text-muted)", marginBottom:4 }}>{f.label}</div>
                                    <input type="number" value={h[f.key] || 0} onChange={e => {
                                      setHotelList(prev => prev.map(x => x.id===h.id ? {...x, [f.key]: Number(e.target.value)} : x));
                                    }} style={{ width:"100%", background:"var(--ink-mid)", border:"1px solid var(--border)", borderRadius:6, padding:"7px 10px", color:"var(--text)", fontSize:12, outline:"none" }}/>
                                  </div>
                                ))}
                              </div>
                            </div>

                            {/* Section: Financiero */}
                            <div style={{ background:"var(--ink-deep)", borderRadius:10, padding:"16px", border:"1px solid var(--border)" }}>
                              <div style={{ fontSize:10, textTransform:"uppercase", letterSpacing:"0.15em", color:"var(--gold)", fontWeight:700, marginBottom:12 }}>💶 Datos Financieros</div>
                              <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(180px,1fr))", gap:10 }}>
                                {[
                                  { key:"revenue", label:"Revenue anual (€)", type:"number" },
                                  { key:"ebitda", label:"EBITDA anual (€)", type:"number" },
                                  { key:"wacc", label:"WACC (%)", type:"number", mult:100, decimals:1 },
                                  { key:"occupancy", label:"Ocupación media (%)", type:"number", mult:100, decimals:0 },
                                  { key:"averageRoomRate", label:"ADR — Tarifa media (€)", type:"number" },
                                  { key:"guestNightsYear", label:"Pernoctaciones/año", type:"number" },
                                ].map(f => (
                                  <div key={f.key}>
                                    <div style={{ fontSize:10, color:"var(--text-muted)", marginBottom:4 }}>{f.label}</div>
                                    <input type="number"
                                      value={f.mult ? (h[f.key]*f.mult).toFixed(f.decimals||0) : h[f.key] || 0}
                                      onChange={e => {
                                        const v = f.mult ? Number(e.target.value)/f.mult : Number(e.target.value);
                                        setHotelList(prev => prev.map(x => x.id===h.id ? {...x, [f.key]: v} : x));
                                      }}
                                      style={{ width:"100%", background:"var(--ink-mid)", border:"1px solid var(--border)", borderRadius:6, padding:"7px 10px", color:"var(--text)", fontSize:12, outline:"none" }}/>
                                  </div>
                                ))}
                              </div>
                            </div>

                            {/* Section: Sostenibilidad */}
                            <div style={{ background:"var(--ink-deep)", borderRadius:10, padding:"16px", border:"1px solid var(--border)" }}>
                              <div style={{ fontSize:10, textTransform:"uppercase", letterSpacing:"0.15em", color:"#2dd4a0", fontWeight:700, marginBottom:12 }}>🌱 Datos de Sostenibilidad</div>
                              <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(200px,1fr))", gap:10 }}>
                                {[
                                  { key:"renewableEnergyPct", label:"Energía renovable (%)", type:"number" },
                                  { key:"energyConsumption", label:"Consumo energético (kWh/año)", type:"number" },
                                  { key:"waterConsumption", label:"Consumo agua (L/año)", type:"number" },
                                  { key:"co2Scope1", label:"CO₂ Alcance 1 (tCO₂e)", type:"number" },
                                  { key:"co2Scope2", label:"CO₂ Alcance 2 (tCO₂e)", type:"number" },
                                  { key:"wasteTotal", label:"Residuos totales (kg/año)", type:"number" },
                                  { key:"wasteRecycledPct", label:"% Residuos reciclados", type:"number" },
                                ].map(f => (
                                  <div key={f.key}>
                                    <div style={{ fontSize:10, color:"var(--text-muted)", marginBottom:4 }}>{f.label}</div>
                                    <input type="number" value={h[f.key] || 0} onChange={e => {
                                      setHotelList(prev => prev.map(x => x.id===h.id ? {...x, [f.key]: Number(e.target.value)} : x));
                                    }} style={{ width:"100%", background:"var(--ink-mid)", border:"1px solid var(--border)", borderRadius:6, padding:"7px 10px", color:"var(--text)", fontSize:12, outline:"none" }}/>
                                  </div>
                                ))}
                              </div>
                              {/* Certifications */}
                              <div style={{ marginTop:14 }}>
                                <div style={{ fontSize:10, color:"var(--text-muted)", marginBottom:8 }}>Certificaciones (separadas por coma)</div>
                                <input type="text"
                                  value={(h.certifications||[]).join(", ")}
                                  onChange={e => setHotelList(prev => prev.map(x => x.id===h.id ? {...x, certifications: e.target.value.split(",").map(s=>s.trim()).filter(Boolean)} : x))}
                                  style={{ width:"100%", background:"var(--ink-mid)", border:"1px solid var(--border)", borderRadius:6, padding:"7px 10px", color:"var(--text)", fontSize:12, outline:"none" }}/>
                                <div style={{ display:"flex", gap:6, marginTop:8, flexWrap:"wrap" }}>
                                  {(h.certifications||[]).map((c,i)=>(
                                    <span key={i} className="badge badge-gold" style={{ fontSize:10 }}>{c}</span>
                                  ))}
                                </div>
                              </div>
                            </div>

                            {/* Save button */}
                            <div style={{ display:"flex", gap:10 }}>
                              <button className="btn btn-primary" onClick={() => setEditingHotel(null)}>✓ Guardar cambios</button>
                              <button className="btn btn-ghost" onClick={() => setEditingHotel(null)}>Cancelar</button>
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* ── TAB: ESG CONFIG ── */}
            {configTab === "esg" && (
              <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(300px,1fr))", gap:16 }}>
                {/* Weight config */}
                <div className="card">
                  <div className="card-title">⚖️ Ponderación ESG</div>
                  <div style={{ fontSize:11, color:"var(--text-muted)", marginBottom:16 }}>Los tres pesos deben sumar 100. Se aplican al cálculo del Score ESG global.</div>
                  {[
                    { key:"esgWeightE", label:"Ambiental (E)", color:"var(--emerald)" },
                    { key:"esgWeightS", label:"Social (S)", color:"var(--sky)" },
                    { key:"esgWeightG", label:"Gobierno (G)", color:"var(--gold)" },
                  ].map(w => (
                    <div key={w.key} style={{ marginBottom:16 }}>
                      <div style={{ display:"flex", justifyContent:"space-between", fontSize:12, marginBottom:6 }}>
                        <span style={{ color:w.color, fontWeight:600 }}>{w.label}</span>
                        <span style={{ fontFamily:"DM Mono,monospace", color:w.color }}>{appConfig[w.key]}%</span>
                      </div>
                      <input type="range" min="0" max="100" value={appConfig[w.key]}
                        onChange={e => setAppConfig(prev => ({...prev, [w.key]: Number(e.target.value)}))}
                        style={{ width:"100%", accentColor:w.color }}/>
                      <div style={{ height:6, background:"var(--ink-mid)", borderRadius:3, overflow:"hidden", marginTop:4 }}>
                        <div style={{ height:"100%", width:`${appConfig[w.key]}%`, background:w.color, borderRadius:3 }}/>
                      </div>
                    </div>
                  ))}
                  <div style={{ background: Math.abs(appConfig.esgWeightE+appConfig.esgWeightS+appConfig.esgWeightG-100)<1 ? "rgba(45,212,160,0.1)" : "rgba(240,90,90,0.1)",
                    border:`1px solid ${Math.abs(appConfig.esgWeightE+appConfig.esgWeightS+appConfig.esgWeightG-100)<1 ? "rgba(45,212,160,0.3)" : "rgba(240,90,90,0.3)"}`,
                    borderRadius:8, padding:"10px 14px", fontSize:12, fontFamily:"DM Mono,monospace",
                    color: Math.abs(appConfig.esgWeightE+appConfig.esgWeightS+appConfig.esgWeightG-100)<1 ? "var(--emerald)" : "var(--crimson)" }}>
                    Suma total: {appConfig.esgWeightE+appConfig.esgWeightS+appConfig.esgWeightG}% {Math.abs(appConfig.esgWeightE+appConfig.esgWeightS+appConfig.esgWeightG-100)<1 ? "✓" : "⚠ debe ser 100"}
                  </div>
                </div>

                {/* Compliance thresholds */}
                <div className="card">
                  <div className="card-title">📊 Umbrales de Cumplimiento</div>
                  <div style={{ fontSize:11, color:"var(--text-muted)", marginBottom:16 }}>Define qué % de cumplimiento clasifica un indicador GRI como conforme, en progreso o con brecha crítica.</div>
                  {[
                    { key:"complianceThresholdHigh", label:"Umbral Alto (Conforme ≥)", color:"#2dd4a0" },
                    { key:"complianceThresholdMed", label:"Umbral Medio (En progreso ≥)", color:"#f4a435" },
                  ].map(t => (
                    <div key={t.key} style={{ marginBottom:16 }}>
                      <div style={{ display:"flex", justifyContent:"space-between", fontSize:12, marginBottom:6 }}>
                        <span style={{ color:t.color, fontWeight:600 }}>{t.label}</span>
                        <span style={{ fontFamily:"DM Mono,monospace", color:t.color }}>{appConfig[t.key]}%</span>
                      </div>
                      <input type="range" min="0" max="100" value={appConfig[t.key]}
                        onChange={e => setAppConfig(prev => ({...prev, [t.key]: Number(e.target.value)}))}
                        style={{ width:"100%", accentColor:t.color }}/>
                    </div>
                  ))}
                  <div style={{ marginTop:8, padding:"12px 14px", background:"var(--ink-deep)", borderRadius:8, fontSize:11 }}>
                    <div style={{ color:"#2dd4a0", marginBottom:4 }}>✅ Conforme: ≥ {appConfig.complianceThresholdHigh}%</div>
                    <div style={{ color:"#f4a435", marginBottom:4 }}>⚠️ En progreso: {appConfig.complianceThresholdMed}% – {appConfig.complianceThresholdHigh-1}%</div>
                    <div style={{ color:"#f05a5a" }}>🚨 Brecha crítica: &lt; {appConfig.complianceThresholdMed}%</div>
                  </div>
                </div>

                {/* Financial config */}
                <div className="card">
                  <div className="card-title">💶 Parámetros Financieros</div>
                  {[
                    { key:"carbonPriceDefault", label:"Precio carbono por defecto (€/tCO₂e)", min:0, max:200 },
                  ].map(f => (
                    <div key={f.key} style={{ marginBottom:14 }}>
                      <div style={{ fontSize:11, color:"var(--text-muted)", marginBottom:6 }}>{f.label}</div>
                      <div style={{ display:"flex", gap:8 }}>
                        <input type="range" min={f.min} max={f.max} value={appConfig[f.key]}
                          onChange={e => setAppConfig(prev => ({...prev, [f.key]: Number(e.target.value)}))}
                          style={{ flex:1, accentColor:"var(--gold)" }}/>
                        <span style={{ fontFamily:"DM Mono,monospace", fontSize:13, color:"var(--gold)", width:48, textAlign:"right" }}>{appConfig[f.key]}€</span>
                      </div>
                    </div>
                  ))}
                  <div style={{ marginTop:6 }}>
                    <div style={{ fontSize:11, color:"var(--text-muted)", marginBottom:6 }}>Símbolo de moneda</div>
                    <div style={{ display:"flex", gap:8 }}>
                      {["€","$","£","¥","CHF"].map(s => (
                        <button key={s} onClick={() => setAppConfig(prev=>({...prev,currencySymbol:s}))}
                          className={appConfig.currencySymbol===s?"btn btn-primary":"btn btn-ghost"}
                          style={{ fontSize:13, padding:"6px 12px" }}>{s}</button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ── TAB: RATINGS ── */}
            {configTab === "ratings" && (
              <div className="card">
                <div className="card-title">🏅 Escala de Ratings ESG</div>
                <div style={{ fontSize:11, color:"var(--text-muted)", marginBottom:16 }}>Ajusta los umbrales de puntuación para cada categoría de rating. Los cambios afectan al rating mostrado en toda la aplicación.</div>
                <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
                  {[
                    { key:"ratingScaleAAA", rating:"AAA", label:"Líder ESG", color:"#2dd4a0" },
                    { key:"ratingScaleAA", rating:"AA", label:"Avanzado", color:"#5b9cf6" },
                    { key:"ratingScaleA", rating:"A", label:"Sólido", color:"#7c85f5" },
                    { key:"ratingScaleBBB", rating:"BBB", label:"Adecuado", color:"#c9a84c" },
                    { key:"ratingScaleBB", rating:"BB", label:"Limitado", color:"#f4a435" },
                    { key:"ratingScaleB", rating:"B", label:"Débil", color:"#f05a5a" },
                  ].map(r => (
                    <div key={r.key} style={{ display:"flex", alignItems:"center", gap:14, padding:"10px 14px", background:"var(--ink-mid)", borderRadius:10, border:`1px solid ${r.color}22` }}>
                      <div style={{ fontFamily:"DM Serif Display,serif", fontSize:22, color:r.color, width:40, textAlign:"center" }}>{r.rating}</div>
                      <div style={{ fontSize:11, color:"var(--text-muted)", width:80 }}>{r.label}</div>
                      <div style={{ flex:1, display:"flex", alignItems:"center", gap:10 }}>
                        <span style={{ fontSize:10, color:"var(--text-dim)" }}>Score mínimo:</span>
                        <input type="range" min="0" max="100" value={appConfig[r.key]}
                          onChange={e => setAppConfig(prev=>({...prev,[r.key]:Number(e.target.value)}))}
                          style={{ flex:1, accentColor:r.color }}/>
                        <span style={{ fontFamily:"DM Mono,monospace", fontSize:13, color:r.color, width:36 }}>{appConfig[r.key]}</span>
                      </div>
                      <div style={{ height:20, width:120, background:"var(--ink-deep)", borderRadius:4, overflow:"hidden" }}>
                        <div style={{ height:"100%", width:`${appConfig[r.key]}%`, background:`linear-gradient(90deg,${r.color}55,${r.color})`, borderRadius:4 }}/>
                      </div>
                    </div>
                  ))}
                  <div style={{ padding:"10px 14px", background:"rgba(255,255,255,0.03)", borderRadius:8, fontSize:11, color:"var(--text-dim)" }}>
                    CCC — Alto Riesgo: cualquier score por debajo de {appConfig.ratingScaleB}
                  </div>
                </div>
              </div>
            )}

            {/* ── TAB: APP ── */}
            {configTab === "app" && (
              <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(300px,1fr))", gap:16 }}>
                <div className="card">
                  <div className="card-title">🎛️ Opciones de la Aplicación</div>
                  <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
                    {[
                      { key:"showFinancialData", label:"Mostrar datos financieros", desc:"Activa/desactiva el módulo de Simulación Financiera" },
                      { key:"showBenchmarks", label:"Mostrar benchmarks del sector", desc:"Muestra líneas de referencia del sector hotelero" },
                      { key:"enableAIReports", label:"Habilitar reportes con IA", desc:"Permite generar reportes ejecutivos con Anthropic Claude" },
                    ].map(opt => (
                      <div key={opt.key} style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", padding:"12px 14px", background:"var(--ink-mid)", borderRadius:10, border:"1px solid var(--border)" }}>
                        <div>
                          <div style={{ fontSize:13, color:"var(--text)", fontWeight:600 }}>{opt.label}</div>
                          <div style={{ fontSize:11, color:"var(--text-muted)", marginTop:2 }}>{opt.desc}</div>
                        </div>
                        <button
                          onClick={() => setAppConfig(prev=>({...prev,[opt.key]:!prev[opt.key]}))}
                          style={{
                            width:44, height:24, borderRadius:12, border:"none", cursor:"pointer",
                            background: appConfig[opt.key] ? "var(--emerald)" : "var(--border)",
                            position:"relative", transition:"background 0.2s", flexShrink:0, marginLeft:12,
                          }}>
                          <div style={{
                            position:"absolute", top:2, left: appConfig[opt.key] ? 22 : 2,
                            width:20, height:20, borderRadius:"50%", background:"#fff",
                            transition:"left 0.2s", boxShadow:"0 1px 4px rgba(0,0,0,0.3)",
                          }}/>
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="card">
                  <div className="card-title">🎨 Apariencia</div>
                  <div style={{ marginBottom:14 }}>
                    <div style={{ fontSize:11, color:"var(--text-muted)", marginBottom:8 }}>Color de acento</div>
                    <div style={{ display:"flex", gap:8, flexWrap:"wrap" }}>
                      {["#c9a84c","#2dd4a0","#5b9cf6","#f05a5a","#f4a435","#7c85f5","#e879f9"].map(c=>(
                        <button key={c} onClick={() => setAppConfig(prev=>({...prev,accentColor:c}))}
                          style={{ width:28, height:28, borderRadius:"50%", background:c, border: appConfig.accentColor===c ? `3px solid #fff` : "3px solid transparent", cursor:"pointer" }}/>
                      ))}
                    </div>
                  </div>
                  <div>
                    <div style={{ fontSize:11, color:"var(--text-muted)", marginBottom:8 }}>Formato de fecha</div>
                    <div style={{ display:"flex", gap:8 }}>
                      {["DD/MM/YYYY","MM/DD/YYYY","YYYY-MM-DD"].map(f=>(
                        <button key={f} onClick={() => setAppConfig(prev=>({...prev,dateFormat:f}))}
                          className={appConfig.dateFormat===f?"btn btn-primary":"btn btn-ghost"}
                          style={{ fontSize:10, padding:"5px 10px" }}>{f}</button>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="card">
                  <div className="card-title">ℹ️ Acerca de la Aplicación</div>
                  <div style={{ fontSize:12, color:"var(--text-muted)", lineHeight:1.8 }}>
                    <div><strong style={{ color:"var(--text)" }}>ESG·Audit Hotel</strong> — v3.0.0</div>
                    <div>GRI Standards 2021 · CSRD/ESRS · TCFD · ISSB S1/S2</div>
                    <div style={{ marginTop:8 }}>Módulos activos:</div>
                    <div>✓ Dashboard ESG · Auditoría GRI · KPIs Hoteleros</div>
                    <div>✓ Mapa de Riesgo · Simulación Financiera · Roadmap</div>
                    <div>✓ Exportación · Reportes IA · Configuración</div>
                    <div style={{ marginTop:8, padding:"10px 12px", background:"var(--ink-mid)", borderRadius:8, fontFamily:"DM Mono,monospace", fontSize:10 }}>
                      <div>Hotels cargados: {hotelList.length}</div>
                      <div>Hotel activo: {hotelData.name}</div>
                      <div>Indicadores GRI activos: {activeDisclosures.length}/{disclosures.length}</div>
                      <div>Score ESG: {score}/100 — {rating.rating}</div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ── REPORT MODAL ── */}
        {showReportModal && generatedReport && (
          <div style={{
            position: "fixed", inset: 0, background: "rgba(0,0,0,0.88)", zIndex: 9998,
            display: "flex", alignItems: "center", justifyContent: "center", padding: 16,
          }} onClick={() => setShowReportModal(false)}>
            <div style={{
              background: "var(--ink-soft)", border: "1px solid var(--border-bright)",
              borderRadius: 16, width: "100%", maxWidth: 860,
              maxHeight: "92dvh", display: "flex", flexDirection: "column",
              overflow: "hidden",
            }} onClick={e => e.stopPropagation()}>

              {/* Modal header */}
              <div style={{
                padding: "16px 20px", borderBottom: "1px solid var(--border)",
                display: "flex", alignItems: "center", justifyContent: "space-between",
                flexShrink: 0,
              }}>
                <div>
                  <div style={{ fontFamily: "DM Serif Display, serif", fontSize: 18, color: "var(--gold)" }}>
                    📄 Reporte Ejecutivo ESG
                  </div>
                  <div style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 2 }}>
                    {hotelData.name} · {LANGUAGES.find(l => l.code === reportLanguage)?.label} · GRI Standards 2021
                  </div>
                </div>
                <div style={{ display: "flex", gap: 8 }}>
                  <button
                    className="btn btn-primary"
                    style={{ fontSize: 12, padding: "8px 16px" }}
                    onClick={() => {
                      const printWin = window.open('', '_blank');
                      const lang = LANGUAGES.find(l => l.code === reportLanguage)?.label || "Español";
                      const dir = reportLanguage === 'ar' ? 'rtl' : 'ltr';

                      // Build topic bar chart data
                      const topicMap = {};
                      activeDisclosures.forEach(d => {
                        if (!topicMap[d.topic]) topicMap[d.topic] = { vals:[], area:d.area };
                        topicMap[d.topic].vals.push(d.compliance);
                      });
                      const topics = Object.entries(topicMap).map(([k,v])=>({ topic:k, area:v.area, avg:Math.round(v.vals.reduce((a,b)=>a+b,0)/v.vals.length), count:v.vals.length })).sort((a,b)=>b.avg-a.avg);

                      const hi=activeDisclosures.filter(d=>d.compliance>=75).length;
                      const mid=activeDisclosures.filter(d=>d.compliance>=50&&d.compliance<75).length;
                      const lo=activeDisclosures.filter(d=>d.compliance<50).length;
                      const total=activeDisclosures.length;

                      // SVG ring helper
                      const ring = (val, color, label) => {
                        const sz=80,sw=6,r=(sz-sw*2)/2,circ=2*Math.PI*r,off=circ*(1-val/100);
                        return `<div style="text-align:center;padding:12px 6px;background:#f8f5ef;border:1px solid ${color}33;border-radius:10px">
                          <svg width="${sz}" height="${sz}" style="transform:rotate(-90deg)">
                            <circle cx="${sz/2}" cy="${sz/2}" r="${r}" fill="none" stroke="#e2d9c8" stroke-width="${sw}"/>
                            <circle cx="${sz/2}" cy="${sz/2}" r="${r}" fill="none" stroke="${color}" stroke-width="${sw}" stroke-dasharray="${circ}" stroke-dashoffset="${off}" stroke-linecap="round"/>
                          </svg>
                          <div style="font-family:Georgia;font-size:22px;font-weight:700;color:${color};margin-top:-4px">${val}</div>
                          <div style="font-size:9px;color:#718096;text-transform:uppercase;letter-spacing:0.1em">${label}</div>
                        </div>`;
                      };

                      const barsHTML = topics.map(t => {
                        const c=t.avg>=75?"#276749":t.avg>=50?"#c05621":"#c53030";
                        const bg=t.avg>=75?"#c6f6d5":t.avg>=50?"#feebc8":"#fed7d7";
                        return `<div style="display:flex;align-items:center;gap:8px;margin-bottom:5px">
                          <div style="width:90px;font-size:11px;font-weight:600;text-align:right;flex-shrink:0">${t.topic}</div>
                          <div style="flex:1;height:16px;background:#f0e8d8;border-radius:3px;overflow:hidden">
                            <div style="height:100%;width:${t.avg}%;background:${bg};display:flex;align-items:center;justify-content:flex-end;padding-right:4px">
                              <span style="font-size:9px;font-family:monospace;font-weight:700;color:${c}">${t.avg}%</span>
                            </div>
                          </div>
                          <div style="font-size:9px;color:#718096;width:16px">${t.area}</div>
                        </div>`;
                      }).join('');

                      const heatHTML = activeDisclosures.map(d => {
                        const c=d.compliance>=75?"#276749":d.compliance>=50?"#c05621":"#c53030";
                        const bg=d.compliance>=75?"#f0fff4":d.compliance>=50?"#fffaf0":"#fff5f5";
                        const border=d.compliance>=75?"#9ae6b4":d.compliance>=50?"#fbd38d":"#fed7d7";
                        return `<div style="background:${bg};border:1px solid ${border};border-radius:6px;padding:6px 4px;text-align:center">
                          <div style="font-size:8px;font-family:monospace;color:#718096">${d.code}</div>
                          <div style="font-family:Georgia;font-size:14px;font-weight:700;color:${c}">${d.compliance}%</div>
                          <div style="font-size:7px;color:#718096;line-height:1.2">${d.topic}</div>
                        </div>`;
                      }).join('');

                      const gapsRows = disclosures.filter(d=>d.compliance<50).sort((a,b)=>a.compliance-b.compliance)
                        .map(d=>`<tr style="border-bottom:1px solid #f0e8d8">
                          <td style="padding:6px 10px;font-family:monospace;font-size:10px;color:#c9a84c">${d.code}</td>
                          <td style="padding:6px 10px;font-size:11px">${d.title}</td>
                          <td style="padding:6px 10px;font-size:10px">${d.area}</td>
                          <td style="padding:6px 10px;font-size:10px;color:${d.risk==="High"?"#c53030":"#c05621"}">${d.risk}</td>
                          <td style="padding:6px 10px;font-family:monospace;font-size:12px;font-weight:700;color:#c53030">${d.compliance}%</td>
                          <td style="padding:6px 10px;font-family:monospace;font-size:11px;color:#c05621">–${100-d.compliance}pp</td>
                        </tr>`).join('');

                      const strengthHTML = disclosures.filter(d=>d.compliance>=75).sort((a,b)=>b.compliance-a.compliance)
                        .map(d=>`<div style="background:#f0fff4;border:1px solid #9ae6b4;border-radius:8px;padding:8px 12px;display:flex;align-items:center;gap:10px">
                          <div><div style="font-family:monospace;font-size:10px;color:#276749;background:#c6f6d5;padding:2px 6px;border-radius:3px">${d.code}</div>
                          <div style="font-family:Georgia;font-size:18px;color:#276749">${d.compliance}%</div></div>
                          <div><div style="font-size:11px;font-weight:600">${d.title}</div><div style="font-size:9px;color:#718096">${d.topic}</div></div>
                        </div>`).join('');

                      const aiHTML = generatedReport
                        .replace(/^## (.+)$/gm,'<h2 style="font-size:16px;font-weight:700;color:#0a0f1e;border-bottom:2px solid #c9a84c;padding-bottom:5px;margin:24px 0 10px;font-family:Georgia">$1</h2>')
                        .replace(/^### (.+)$/gm,'<h3 style="font-size:13px;font-weight:700;color:#1e2840;margin:14px 0 6px">$1</h3>')
                        .replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>')
                        .replace(/\*(.+?)\*/g,'<em>$1</em>')
                        .replace(/^- (.+)$/gm,'<li style="margin-bottom:3px;font-size:12px">$1</li>')
                        .replace(/(<li[^>]*>[\s\S]*?<\/li>\n?)+/g,m=>`<ul style="margin:8px 0 8px 20px">${m}</ul>`)
                        .split('\n\n').map(p=>p.startsWith('<h')||p.startsWith('<ul')?p:`<p style="margin:8px 0;line-height:1.8;color:#2d3748;font-size:12px">${p}</p>`).join('');

                      printWin.document.write(`<!DOCTYPE html><html dir="${dir}"><head>
                        <meta charset="UTF-8"><title>ESG Report — ${hotelData.name}</title>
                        <style>
                          *{box-sizing:border-box;margin:0;padding:0}
                          body{font-family:Georgia,'Times New Roman',serif;max-width:920px;margin:0 auto;padding:32px 48px;color:#1a202c;background:#fff;direction:${dir};font-size:12px}
                          .cover{background:linear-gradient(135deg,#0f1520,#1a1408);color:#fff;padding:24px 28px;border-radius:12px;margin-bottom:24px;display:flex;justify-content:space-between;align-items:flex-start;gap:16px}
                          .sec{font-size:9px;text-transform:uppercase;letter-spacing:0.2em;font-weight:700;margin:22px 0 10px;display:flex;align-items:center;gap:8px}
                          .sec hr{flex:1;border:none;border-top:1px solid currentColor;opacity:0.3}
                          .rings{display:grid;grid-template-columns:repeat(4,1fr);gap:10px}
                          .tbl{width:100%;border-collapse:collapse;font-size:11px}
                          .tbl th{padding:7px 10px;font-size:9px;text-transform:uppercase;color:#718096;background:#f8f5ef;border-bottom:2px solid #c9a84c;text-align:left;font-weight:600}
                          .tbl td{padding:7px 10px;border-bottom:1px solid #f0e8d8;vertical-align:middle}
                          .str{display:grid;grid-template-columns:1fr 1fr;gap:8px}
                          .heat{display:grid;grid-template-columns:repeat(auto-fill,minmax(65px,1fr));gap:5px}
                          .dist-bar{height:10px;background:#f0e8d8;border-radius:5px;overflow:hidden;margin:3px 0}
                          .ai-box{background:#f0f4ff;border:1px solid #bee3f8;border-radius:10px;padding:18px 20px}
                          .pill-row{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px}
                          .pill{background:#f8f5ef;border:1px solid #c9a84c33;border-radius:6px;padding:6px 12px;text-align:center;min-width:70px}
                          .pill-val{font-size:20px;font-weight:700;font-family:Georgia}
                          .pill-lbl{font-size:9px;text-transform:uppercase;color:#718096}
                          @media print{body{padding:16px 24px}@page{margin:1.2cm}section{page-break-inside:avoid}}
                        </style>
                      </head><body>

                      <div class="cover">
                        <div>
                          <h1 style="font-size:22px;color:#c9a84c;margin-bottom:6px">Reporte Ejecutivo ESG</h1>
                          <p style="font-size:12px;color:#7a8499">${hotelData.name} · ${hotelData.properties} propiedades · ${hotelData.rooms} habitaciones · ${hotelData.stars}★</p>
                          <p style="font-size:11px;color:#4a526a;margin-top:3px">GRI Standards 2021 · CSRD/ESRS · ${hotelData.year} · ${lang}</p>
                          <p style="font-size:10px;color:#4a526a;margin-top:4px">Generado: ${new Date().toLocaleString()}</p>
                          <div class="pill-row">
                            <div class="pill"><div class="pill-val" style="color:${rating.color}">${rating.rating}</div><div class="pill-lbl">Rating ESG</div></div>
                            <div class="pill"><div class="pill-val" style="color:#1a202c">${score}</div><div class="pill-lbl">Score/100</div></div>
                            <div class="pill"><div class="pill-val" style="color:#276749">${scoreE}</div><div class="pill-lbl">Ambiental</div></div>
                            <div class="pill"><div class="pill-val" style="color:#2c5282">${scoreS}</div><div class="pill-lbl">Social</div></div>
                            <div class="pill"><div class="pill-val" style="color:#975a16">${scoreG}</div><div class="pill-lbl">Gobierno</div></div>
                            <div class="pill"><div class="pill-val" style="color:#276749;font-size:16px">${hi}/${total}</div><div class="pill-lbl">✅ Conformes</div></div>
                            <div class="pill"><div class="pill-val" style="color:#c53030;font-size:16px">${lo}</div><div class="pill-lbl">🚨 Críticas</div></div>
                          </div>
                        </div>
                        <div style="text-align:right;flex-shrink:0">
                          <div style="font-family:Georgia;font-size:56px;font-weight:700;color:${rating.color};line-height:1">${rating.rating}</div>
                          <div style="font-size:12px;color:${rating.color}">${rating.label}</div>
                          <div style="font-size:11px;color:#7a8499;margin-top:4px">${score}/100 pts</div>
                        </div>
                      </div>

                      <section>
                        <div class="sec" style="color:#c9a84c"><hr>01 · PERFORMANCE GLOBAL — RINGS ESG<hr></div>
                        <div class="rings">${ring(score,rating.color,"Global ESG")}${ring(scoreE,"#2dd4a0","Ambiental")}${ring(scoreS,"#5b9cf6","Social")}${ring(scoreG,"#c9a84c","Gobierno")}</div>
                      </section>

                      <section>
                        <div class="sec" style="color:#c9a84c"><hr>02 · CUMPLIMIENTO POR ÁREA GRI<hr></div>
                        ${barsHTML}
                      </section>

                      <section>
                        <div class="sec" style="color:#c9a84c"><hr>03 · MAPA DE CALOR DE INDICADORES GRI<hr></div>
                        <div class="heat">${heatHTML}</div>
                        <div style="display:flex;gap:14px;margin-top:8px;font-size:9px;color:#718096">
                          <span>🟢 ≥75% Conforme</span><span>🟡 50–74% Brecha media</span><span>🔴 &lt;50% Brecha crítica</span>
                        </div>
                      </section>

                      ${lo>0?`<section>
                        <div class="sec" style="color:#c53030"><hr>04 · BRECHAS CRÍTICAS — ACCIÓN PRIORITARIA<hr></div>
                        <table class="tbl">
                          <thead><tr><th>GRI</th><th>Indicador</th><th>Área</th><th>Riesgo</th><th>Cumplimiento</th><th>Gap</th></tr></thead>
                          <tbody>${gapsRows}</tbody>
                        </table>
                      </section>`:''}

                      ${hi>0?`<section>
                        <div class="sec" style="color:#276749"><hr>05 · FORTALEZAS — MEJORES PRÁCTICAS<hr></div>
                        <div class="str">${strengthHTML}</div>
                      </section>`:''}

                      <section>
                        <div class="sec" style="color:#c9a84c"><hr>06 · DISTRIBUCIÓN DE RIESGO ESG<hr></div>
                        <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px">
                          <div style="background:#f8f5ef;border-radius:10px;padding:14px">
                            <div style="font-size:11px;font-weight:600;margin-bottom:10px;color:#718096">Por Nivel de Cumplimiento</div>
                            ${[{label:"✅ Alta conformidad (≥75%)",n:hi,color:"#276749"},{label:"⚠️ Brecha media (50–74%)",n:mid,color:"#c05621"},{label:"🚨 Brecha crítica (<50%)",n:lo,color:"#c53030"}].map(({label,n,color})=>`
                              <div style="margin-bottom:8px">
                                <div style="display:flex;justify-content:space-between;font-size:11px;margin-bottom:3px"><span>${label}</span><strong style="color:${color}">${n} (${Math.round(n/total*100)}%)</strong></div>
                                <div class="dist-bar"><div style="height:100%;width:${Math.round(n/total*100)}%;background:${color};border-radius:5px"></div></div>
                              </div>`).join('')}
                          </div>
                          <div style="background:#f8f5ef;border-radius:10px;padding:14px">
                            <div style="font-size:11px;font-weight:600;margin-bottom:10px;color:#718096">Score vs. Objetivo AAA (90)</div>
                            ${[{label:"E — Ambiental",v:scoreE,c:"#276749"},{label:"S — Social",v:scoreS,c:"#2c5282"},{label:"G — Gobierno",v:scoreG,c:"#975a16"},{label:"Global ESG",v:score,c:rating.color}].map(r=>`
                              <div style="margin-bottom:8px">
                                <div style="display:flex;justify-content:space-between;font-size:11px;margin-bottom:3px"><span>${r.label}</span><strong style="color:${r.c}">${r.v}/100</strong></div>
                                <div style="position:relative"><div class="dist-bar"><div style="height:100%;width:${r.v}%;background:${r.c};border-radius:5px"></div></div>
                                <div style="position:absolute;top:0;bottom:0;left:90%;width:2px;background:#c9a84c"></div></div>
                              </div>`).join('')}
                            <div style="font-size:9px;color:#718096">│ Línea dorada = objetivo AAA (90 pts)</div>
                          </div>
                        </div>
                      </section>

                      <section>
                        <div class="sec" style="color:#2c5282"><hr>07 · ANÁLISIS EJECUTIVO — GENERADO CON IA<hr></div>
                        <div class="ai-box">${aiHTML}</div>
                      </section>

                      <div style="margin-top:24px;padding-top:12px;border-top:1px solid #e2d9c8;display:flex;justify-content:space-between;font-size:9px;color:#718096">
                        <span>${hotelData.name} · GRI Standards 2021 · CSRD/ESRS · TCFD · ISSB · SBTi</span>
                        <span>${new Date().toLocaleString()} · Score: ${score}/100 · ${rating.rating}</span>
                      </div>

                      </body></html>`);
                      printWin.document.close();
                      setTimeout(() => printWin.print(), 500);
                    }}
                  >
                    🖨️ Imprimir / PDF
                  </button>
                  <button className="btn btn-ghost" style={{ fontSize: 12, padding: "8px 14px" }}
                    onClick={() => {
                      const blob = new Blob([generatedReport], { type: "text/plain;charset=utf-8" });
                      const a = document.createElement("a");
                      a.href = URL.createObjectURL(blob);
                      a.download = `ESG-Report-${hotelData.name.replace(/\s/g,"-")}-${new Date().toISOString().slice(0,10)}.txt`;
                      a.click();
                    }}
                  >
                    ⬇ .txt
                  </button>
                  <button className="btn btn-ghost" style={{ fontSize: 12, padding: "8px 12px" }}
                    onClick={() => setShowReportModal(false)}>✕</button>
                </div>
              </div>

              {/* Report content - full data dashboard */}
              <div style={{ overflowY: "auto", flex: 1 }}>

                {/* ── COVER STRIP ── */}
                <div style={{ background: "linear-gradient(135deg,#0f1520 0%,#1a1408 100%)", borderBottom: "3px solid #c9a84c", padding: "24px 28px 20px" }}>
                  <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", flexWrap: "wrap", gap: 16 }}>
                    <div>
                      <div style={{ fontFamily: "DM Serif Display,serif", fontSize: 22, color: "#c9a84c", letterSpacing: "0.03em" }}>Reporte Ejecutivo ESG</div>
                      <div style={{ fontSize: 13, color: "#7a8499", marginTop: 4 }}>{hotelData.name} · {hotelData.properties} propiedades · {hotelData.rooms} habitaciones · {hotelData.stars}★</div>
                      <div style={{ fontSize: 11, color: "#4a526a", marginTop: 3 }}>GRI Standards 2021 · CSRD/ESRS · {hotelData.year} · {LANGUAGES.find(l=>l.code===reportLanguage)?.label}</div>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <div style={{ fontFamily: "DM Serif Display,serif", fontSize: 44, color: rating.color, lineHeight: 1 }}>{rating.rating}</div>
                      <div style={{ fontSize: 11, color: rating.color, opacity: 0.8 }}>{rating.label}</div>
                      <div style={{ fontFamily: "DM Mono,monospace", fontSize: 13, color: "#7a8499", marginTop: 2 }}>{score}/100 pts</div>
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: 10, marginTop: 18, flexWrap: "wrap" }}>
                    {[
                      { label: "🌱 Ambiental", val: scoreE, color: "#2dd4a0", bg: "rgba(45,212,160,0.12)" },
                      { label: "👥 Social", val: scoreS, color: "#5b9cf6", bg: "rgba(91,156,246,0.12)" },
                      { label: "⚖️ Gobierno", val: scoreG, color: "#c9a84c", bg: "rgba(201,168,76,0.12)" },
                      { label: "✅ Conformes ≥75%", val: disclosures.filter(d=>d.compliance>=75).length, color: "#2dd4a0", bg: "rgba(45,212,160,0.08)", suffix: `/${disclosures.length}` },
                      { label: "🚨 Brechas <50%", val: disclosures.filter(d=>d.compliance<50).length, color: "#f05a5a", bg: "rgba(240,90,90,0.08)", suffix: " críticas" },
                      { label: "📅 Generado", val: new Date().toLocaleDateString("es-ES",{day:"2-digit",month:"short",year:"numeric"}), color: "#7a8499", bg: "rgba(255,255,255,0.05)", isStr: true },
                    ].map((p,i) => (
                      <div key={i} style={{ background: p.bg, border: `1px solid ${p.color}33`, borderRadius: 8, padding: "6px 14px", display: "flex", flexDirection: "column", gap: 2, minWidth: 80 }}>
                        <div style={{ fontSize: 9, color: "#4a526a", textTransform: "uppercase", letterSpacing: "0.12em" }}>{p.label}</div>
                        <div style={{ fontFamily: "DM Mono,monospace", fontSize: p.isStr ? 10 : 18, fontWeight: 700, color: p.color, lineHeight: 1 }}>{p.val}{p.suffix||""}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div style={{ padding: "24px 28px" }}>

                  {/* ── 01 ESG SCORE RINGS ── */}
                  <div style={{ marginBottom: 28 }}>
                    <div style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: "0.2em", color: "#c9a84c", fontWeight: 700, marginBottom: 14, display: "flex", alignItems: "center", gap: 8 }}>
                      <span style={{ flex: 1, height: 1, background: "rgba(201,168,76,0.3)", display: "inline-block" }}/>
                      01 · Performance Global
                      <span style={{ flex: 1, height: 1, background: "rgba(201,168,76,0.3)", display: "inline-block" }}/>
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 12 }}>
                      {[
                        { label: "ESG Global", val: score, color: rating.color, sub: rating.label },
                        { label: "Ambiental (E)", val: scoreE, color: "#2dd4a0", sub: "Environmental" },
                        { label: "Social (S)", val: scoreS, color: "#5b9cf6", sub: "Social" },
                        { label: "Gobierno (G)", val: scoreG, color: "#c9a84c", sub: "Governance" },
                      ].map((r,i) => {
                        const sz=90,sw=7,radius=(sz-sw*2)/2,circ=2*Math.PI*radius,offset=circ*(1-r.val/100);
                        return (
                          <div key={i} style={{ background: "var(--ink-mid)", border: `1px solid ${r.color}22`, borderRadius: 12, padding: "16px 10px", display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
                            <div style={{ position: "relative", width: sz, height: sz }}>
                              <svg width={sz} height={sz} style={{ transform: "rotate(-90deg)" }}>
                                <circle cx={sz/2} cy={sz/2} r={radius} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth={sw}/>
                                <circle cx={sz/2} cy={sz/2} r={radius} fill="none" stroke={r.color} strokeWidth={sw} strokeDasharray={circ} strokeDashoffset={offset} strokeLinecap="round"/>
                              </svg>
                              <div style={{ position:"absolute",inset:0,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center" }}>
                                <div style={{ fontFamily:"DM Serif Display,serif",fontSize:22,color:r.color,lineHeight:1 }}>{r.val}</div>
                                <div style={{ fontSize:9,color:"#4a526a" }}>/100</div>
                              </div>
                            </div>
                            <div style={{ textAlign:"center" }}>
                              <div style={{ fontSize:11,fontWeight:700,color:"#e8ecf4" }}>{r.label}</div>
                              <div style={{ fontSize:9,color:"#4a526a" }}>{r.sub}</div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* ── 02 BAR CHART BY TOPIC ── */}
                  <div style={{ marginBottom: 28 }}>
                    <div style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: "0.2em", color: "#c9a84c", fontWeight: 700, marginBottom: 14, display: "flex", alignItems: "center", gap: 8 }}>
                      <span style={{ flex: 1, height: 1, background: "rgba(201,168,76,0.3)", display: "inline-block" }}/>
                      02 · Cumplimiento por Área GRI
                      <span style={{ flex: 1, height: 1, background: "rgba(201,168,76,0.3)", display: "inline-block" }}/>
                    </div>
                    {(() => {
                      const topicMap = {};
                      disclosures.forEach(d => {
                        if (!topicMap[d.topic]) topicMap[d.topic] = { vals:[], area:d.area };
                        topicMap[d.topic].vals.push(d.compliance);
                      });
                      const topics = Object.entries(topicMap).map(([k,v])=>({
                        topic:k, area:v.area,
                        avg:Math.round(v.vals.reduce((a,b)=>a+b,0)/v.vals.length),
                        count:v.vals.length,
                      })).sort((a,b)=>b.avg-a.avg);
                      const areaColor = {E:"#2dd4a0",S:"#5b9cf6",G:"#c9a84c",U:"#f4a435"};
                      return (
                        <div style={{ display:"flex",flexDirection:"column",gap:7 }}>
                          {topics.map((t,i)=>{
                            const c = t.avg>=75?"#2dd4a0":t.avg>=50?"#f4a435":"#f05a5a";
                            const ac = areaColor[t.area]||"#7a8499";
                            return (
                              <div key={i} style={{ display:"flex",alignItems:"center",gap:10 }}>
                                <div style={{ width:100,fontSize:11,color:"#e8ecf4",fontWeight:600,flexShrink:0,textAlign:"right" }}>{t.topic}</div>
                                <div style={{ fontSize:9,color:ac,background:ac+"18",border:`1px solid ${ac}33`,padding:"2px 6px",borderRadius:4,flexShrink:0,width:20,textAlign:"center" }}>{t.area}</div>
                                <div style={{ flex:1,height:20,background:"rgba(255,255,255,0.05)",borderRadius:4,overflow:"hidden" }}>
                                  <div style={{ height:"100%",width:`${t.avg}%`,background:`linear-gradient(90deg,${c}88,${c})`,borderRadius:4,display:"flex",alignItems:"center",justifyContent:"flex-end",paddingRight:6 }}>
                                    <span style={{ fontSize:10,fontFamily:"DM Mono,monospace",fontWeight:700,color:"#fff" }}>{t.avg}%</span>
                                  </div>
                                </div>
                                <div style={{ fontSize:9,color:"#4a526a",width:44,flexShrink:0 }}>{t.count} ind.</div>
                              </div>
                            );
                          })}
                        </div>
                      );
                    })()}
                  </div>

                  {/* ── 03 HEATMAP ── */}
                  <div style={{ marginBottom: 28 }}>
                    <div style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: "0.2em", color: "#c9a84c", fontWeight: 700, marginBottom: 14, display: "flex", alignItems: "center", gap: 8 }}>
                      <span style={{ flex: 1, height: 1, background: "rgba(201,168,76,0.3)", display: "inline-block" }}/>
                      03 · Mapa de Calor de Cumplimiento GRI
                      <span style={{ flex: 1, height: 1, background: "rgba(201,168,76,0.3)", display: "inline-block" }}/>
                    </div>
                    <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(72px,1fr))",gap:6 }}>
                      {disclosures.map((d,i)=>{
                        const c = d.compliance>=75?"#2dd4a0":d.compliance>=50?"#f4a435":"#f05a5a";
                        return (
                          <div key={i} style={{ background:`${c}14`,border:`1px solid ${c}33`,borderRadius:8,padding:"8px 4px",display:"flex",flexDirection:"column",alignItems:"center",gap:3 }}>
                            <div style={{ fontSize:9,color:"#4a526a",fontFamily:"DM Mono,monospace" }}>{d.code}</div>
                            <div style={{ fontFamily:"DM Serif Display,serif",fontSize:16,fontWeight:700,color:c }}>{d.compliance}%</div>
                            <div style={{ fontSize:8,color:"#4a526a",textAlign:"center",lineHeight:1.2 }}>{d.topic}</div>
                          </div>
                        );
                      })}
                    </div>
                    <div style={{ display:"flex",gap:16,marginTop:10,flexWrap:"wrap" }}>
                      {[["#2dd4a0","≥75% Conforme"],["#f4a435","50–74% Brecha media"],["#f05a5a","<50% Brecha crítica"]].map(([c,l])=>(
                        <div key={l} style={{ display:"flex",alignItems:"center",gap:5,fontSize:10,color:"#7a8499" }}>
                          <div style={{ width:10,height:10,borderRadius:2,background:c+"22",border:`1px solid ${c}` }}/>{l}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* ── 04 CRITICAL GAPS TABLE ── */}
                  {disclosures.filter(d=>d.compliance<50).length > 0 && (
                    <div style={{ marginBottom: 28 }}>
                      <div style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: "0.2em", color: "#f05a5a", fontWeight: 700, marginBottom: 14, display: "flex", alignItems: "center", gap: 8 }}>
                        <span style={{ flex: 1, height: 1, background: "rgba(240,90,90,0.3)", display: "inline-block" }}/>
                        04 · Brechas Críticas — Acción Prioritaria
                        <span style={{ flex: 1, height: 1, background: "rgba(240,90,90,0.3)", display: "inline-block" }}/>
                      </div>
                      <div style={{ borderRadius:10,overflow:"hidden",border:"1px solid rgba(240,90,90,0.2)" }}>
                        <table style={{ width:"100%",borderCollapse:"collapse" }}>
                          <thead>
                            <tr style={{ background:"rgba(240,90,90,0.08)" }}>
                              {["GRI","Indicador","Área","Riesgo","Cumplimiento","Gap"].map(h=>(
                                <th key={h} style={{ padding:"8px 12px",fontSize:9,textTransform:"uppercase",letterSpacing:"0.12em",color:"#4a526a",textAlign:"left",borderBottom:"1px solid rgba(255,255,255,0.06)",fontWeight:600 }}>{h}</th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            {disclosures.filter(d=>d.compliance<50).sort((a,b)=>a.compliance-b.compliance).map((d,i)=>(
                              <tr key={i} style={{ borderBottom:"1px solid rgba(255,255,255,0.04)",background:i%2===0?"rgba(0,0,0,0.1)":"transparent" }}>
                                <td style={{ padding:"8px 12px" }}><span style={{ fontFamily:"DM Mono,monospace",fontSize:10,color:"#f05a5a",background:"rgba(240,90,90,0.1)",padding:"2px 7px",borderRadius:4 }}>{d.code}</span></td>
                                <td style={{ padding:"8px 12px",fontSize:11,color:"#e8ecf4",maxWidth:160 }}>{d.title}</td>
                                <td style={{ padding:"8px 12px",fontSize:10,color:"#7a8499" }}>{d.area}</td>
                                <td style={{ padding:"8px 12px" }}><span style={{ fontSize:10,padding:"2px 7px",borderRadius:4,background:d.risk==="High"?"rgba(240,90,90,0.15)":"rgba(244,164,53,0.15)",color:d.risk==="High"?"#f05a5a":"#f4a435",border:`1px solid ${d.risk==="High"?"#f05a5a":"#f4a435"}33` }}>{d.risk}</span></td>
                                <td style={{ padding:"8px 12px" }}>
                                  <div style={{ display:"flex",alignItems:"center",gap:6 }}>
                                    <div style={{ width:60,height:5,background:"rgba(255,255,255,0.06)",borderRadius:3,overflow:"hidden" }}>
                                      <div style={{ height:"100%",width:`${d.compliance}%`,background:"#f05a5a",borderRadius:3 }}/>
                                    </div>
                                    <span style={{ fontFamily:"DM Mono,monospace",fontSize:11,fontWeight:700,color:"#f05a5a" }}>{d.compliance}%</span>
                                  </div>
                                </td>
                                <td style={{ padding:"8px 12px",fontFamily:"DM Mono,monospace",fontSize:11,color:"#f4a435" }}>–{100-d.compliance}pp</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}

                  {/* ── 05 STRENGTHS GRID ── */}
                  {disclosures.filter(d=>d.compliance>=75).length > 0 && (
                    <div style={{ marginBottom: 28 }}>
                      <div style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: "0.2em", color: "#2dd4a0", fontWeight: 700, marginBottom: 14, display: "flex", alignItems: "center", gap: 8 }}>
                        <span style={{ flex: 1, height: 1, background: "rgba(45,212,160,0.3)", display: "inline-block" }}/>
                        05 · Fortalezas — Mejores Prácticas
                        <span style={{ flex: 1, height: 1, background: "rgba(45,212,160,0.3)", display: "inline-block" }}/>
                      </div>
                      <div style={{ display:"grid",gridTemplateColumns:"repeat(2,1fr)",gap:8 }}>
                        {disclosures.filter(d=>d.compliance>=75).sort((a,b)=>b.compliance-a.compliance).map((d,i)=>(
                          <div key={i} style={{ background:"rgba(45,212,160,0.06)",border:"1px solid rgba(45,212,160,0.18)",borderRadius:8,padding:"10px 14px",display:"flex",alignItems:"center",gap:10 }}>
                            <div style={{ flexShrink:0 }}>
                              <div style={{ fontFamily:"DM Mono,monospace",fontSize:10,color:"#2dd4a0",background:"rgba(45,212,160,0.12)",padding:"2px 7px",borderRadius:4,marginBottom:3 }}>{d.code}</div>
                              <div style={{ fontFamily:"DM Serif Display,serif",fontSize:20,color:"#2dd4a0",textAlign:"center" }}>{d.compliance}%</div>
                            </div>
                            <div>
                              <div style={{ fontSize:11,fontWeight:600,color:"#e8ecf4",lineHeight:1.3 }}>{d.title}</div>
                              <div style={{ fontSize:9,color:"#4a526a",marginTop:2 }}>{d.topic} · {d.area}</div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* ── 06 DISTRIBUTION CHARTS ── */}
                  <div style={{ marginBottom: 28 }}>
                    <div style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: "0.2em", color: "#c9a84c", fontWeight: 700, marginBottom: 14, display: "flex", alignItems: "center", gap: 8 }}>
                      <span style={{ flex: 1, height: 1, background: "rgba(201,168,76,0.3)", display: "inline-block" }}/>
                      06 · Distribución de Riesgo ESG
                      <span style={{ flex: 1, height: 1, background: "rgba(201,168,76,0.3)", display: "inline-block" }}/>
                    </div>
                    <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:14 }}>
                      {/* Distribution bars */}
                      <div style={{ background:"var(--ink-mid)",borderRadius:12,padding:"16px",border:"1px solid rgba(255,255,255,0.06)" }}>
                        <div style={{ fontSize:11,color:"#7a8499",marginBottom:12,fontWeight:600 }}>Distribución por Nivel de Cumplimiento</div>
                        {(() => {
                          const hi=disclosures.filter(d=>d.compliance>=75).length;
                          const mid=disclosures.filter(d=>d.compliance>=50&&d.compliance<75).length;
                          const lo=disclosures.filter(d=>d.compliance<50).length;
                          const total=disclosures.length;
                          return [
                            {label:"✅ Alta conformidad (≥75%)",n:hi,color:"#2dd4a0"},
                            {label:"⚠️ Brecha media (50–74%)",n:mid,color:"#f4a435"},
                            {label:"🚨 Brecha crítica (<50%)",n:lo,color:"#f05a5a"},
                          ].map(({label,n,color})=>(
                            <div key={label} style={{ marginBottom:12 }}>
                              <div style={{ display:"flex",justifyContent:"space-between",fontSize:11,marginBottom:4 }}>
                                <span style={{ color:"#7a8499" }}>{label}</span>
                                <span style={{ fontFamily:"DM Mono,monospace",color,fontWeight:700 }}>{n} ({Math.round(n/total*100)}%)</span>
                              </div>
                              <div style={{ height:10,background:"rgba(255,255,255,0.05)",borderRadius:5,overflow:"hidden" }}>
                                <div style={{ height:"100%",width:`${Math.round(n/total*100)}%`,background:`linear-gradient(90deg,${color}66,${color})`,borderRadius:5 }}/>
                              </div>
                            </div>
                          ));
                        })()}
                      </div>
                      {/* Score vs AAA */}
                      <div style={{ background:"var(--ink-mid)",borderRadius:12,padding:"16px",border:"1px solid rgba(255,255,255,0.06)" }}>
                        <div style={{ fontSize:11,color:"#7a8499",marginBottom:12,fontWeight:600 }}>Score por Dimensión vs. Objetivo AAA (90)</div>
                        {[
                          {label:"E — Ambiental",val:scoreE,color:"#2dd4a0",codes:"302·303·305·306"},
                          {label:"S — Social",val:scoreS,color:"#5b9cf6",codes:"403·404·413·416"},
                          {label:"G — Gobierno",val:scoreG,color:"#c9a84c",codes:"204·418·2-9·2-22"},
                          {label:"Global ESG",val:score,color:rating.color,codes:"All GRI Standards"},
                        ].map((r,i)=>(
                          <div key={i} style={{ marginBottom:10 }}>
                            <div style={{ display:"flex",justifyContent:"space-between",fontSize:10,marginBottom:3 }}>
                              <span style={{ color:"#7a8499" }}>{r.label}</span>
                              <span style={{ fontFamily:"DM Mono,monospace",color:r.color,fontWeight:700 }}>{r.val}/100</span>
                            </div>
                            <div style={{ position:"relative",height:12,background:"rgba(255,255,255,0.05)",borderRadius:6,overflow:"hidden" }}>
                              <div style={{ height:"100%",width:`${r.val}%`,background:`linear-gradient(90deg,${r.color}55,${r.color})`,borderRadius:6 }}/>
                              <div style={{ position:"absolute",top:0,bottom:0,left:"90%",width:2,background:"rgba(201,168,76,0.6)" }}/>
                            </div>
                            <div style={{ fontSize:8,color:"#4a526a",marginTop:1 }}>{r.codes}</div>
                          </div>
                        ))}
                        <div style={{ fontSize:9,color:"#4a526a",display:"flex",alignItems:"center",gap:5,marginTop:4 }}>
                          <div style={{ width:2,height:10,background:"rgba(201,168,76,0.6)" }}/>Línea dorada = objetivo AAA (90 pts)
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* ── 07 AI NARRATIVE ── */}
                  <div>
                    <div style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: "0.2em", color: "#5b9cf6", fontWeight: 700, marginBottom: 14, display: "flex", alignItems: "center", gap: 8 }}>
                      <span style={{ flex: 1, height: 1, background: "rgba(91,156,246,0.3)", display: "inline-block" }}/>
                      07 · Análisis Ejecutivo — Generado con IA
                      <span style={{ flex: 1, height: 1, background: "rgba(91,156,246,0.3)", display: "inline-block" }}/>
                    </div>
                    <div style={{ background:"rgba(91,156,246,0.04)",border:"1px solid rgba(91,156,246,0.15)",borderRadius:12,padding:"20px 22px",direction:reportLanguage==="ar"?"rtl":"ltr" }}
                      dangerouslySetInnerHTML={{
                        __html: generatedReport
                          .replace(/^## (.+)$/gm,'<h2 class="rpt-h2">$1</h2>')
                          .replace(/^### (.+)$/gm,'<h3 class="rpt-h3">$1</h3>')
                          .replace(/\*\*(.+?)\*\*/g,'<strong style="color:#e8ecf4">$1</strong>')
                          .replace(/\*(.+?)\*/g,'<em>$1</em>')
                          .replace(/^- (.+)$/gm,'<li>$1</li>')
                          .replace(/(<li>[\s\S]*?<\/li>\n?)+/g,m=>`<ul class="rpt-ul">${m}</ul>`)
                          .split('\n\n').map(p=>{if(p.startsWith('<h')||p.startsWith('<ul'))return p;return`<p class="rpt-p">${p}</p>`;}).join('')
                      }}
                    />
                  </div>

                  {/* Footer */}
                  <div style={{ marginTop:32,paddingTop:16,borderTop:"1px solid rgba(255,255,255,0.06)",display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:8 }}>
                    <div style={{ fontSize:10,color:"#4a526a" }}>{hotelData.name} · GRI Standards 2021 · CSRD/ESRS · TCFD · ISSB</div>
                    <div style={{ fontSize:10,color:"#4a526a",fontFamily:"DM Mono,monospace" }}>{new Date().toLocaleString()} · Score: {score}/100 · {rating.rating}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* ── PREVIEW MODAL ── */}
      {preview && (
        <div className="preview-backdrop" onClick={() => setPreview(null)}>
          <div className="preview-modal" onClick={e => e.stopPropagation()}>
            <button className="preview-close" onClick={() => setPreview(null)}>✕ Cerrar</button>
            <div style={{ fontSize: 13, fontWeight: 600, color: "var(--text)", marginBottom: 12, paddingRight: 60 }}>
              {getFileIcon(preview.name)} {preview.name}
              <span style={{ fontSize: 11, color: "var(--text-muted)", fontWeight: 400, marginLeft: 8 }}>
                {(preview.size / 1024).toFixed(1)} KB
              </span>
            </div>
            {preview.type.startsWith("image/")
              ? <img src={preview.dataUrl} alt={preview.name} />
              : preview.type === "application/pdf"
                ? <iframe src={preview.dataUrl} style={{ width: "100%", height: "70vh", border: "none", borderRadius: 6 }} title={preview.name} />
                : (
                  <div style={{ padding: "40px", textAlign: "center" }}>
                    <div style={{ fontSize: 64 }}>{getFileIcon(preview.name)}</div>
                    <div style={{ fontSize: 14, color: "var(--text-muted)", marginTop: 12 }}>Vista previa no disponible para este tipo de archivo</div>
                    <a href={preview.dataUrl} download={preview.name}
                      style={{ display: "inline-block", marginTop: 16, padding: "8px 20px", background: "var(--gold-dim)", color: "var(--gold)", borderRadius: 6, textDecoration: "none", fontSize: 13, border: "1px solid rgba(201,168,76,0.3)" }}>
                      ⬇️ Descargar archivo
                    </a>
                  </div>
                )
            }
            <div style={{ marginTop: 12, display: "flex", justifyContent: "flex-end" }}>
              <a href={preview.dataUrl} download={preview.name}
                style={{ padding: "6px 16px", background: "var(--gold-dim)", color: "var(--gold)", borderRadius: 6, textDecoration: "none", fontSize: 12, border: "1px solid rgba(201,168,76,0.3)" }}>
                ⬇️ Descargar
              </a>
            </div>
          </div>
        </div>
      )}

      {/* ── BOTTOM NAV (mobile) ── */}
      <nav className="bottom-nav">
        {nav.filter(n => ["dashboard","audit","heatmap","financial","config"].includes(n.id)).map(n => (
          <div key={n.id}
            className={`bottom-nav-item ${page === n.id ? "active" : ""}`}
            onClick={() => goTo(n.id)}
          >
            <span className="bn-icon">{n.bnIcon}</span>
            <span>{n.bnLabel}</span>
          </div>
        ))}
        <div
          className={`bottom-nav-item ${["kpis","export"].includes(page) ? "active" : ""}`}
          onClick={() => setSidebarOpen(true)}
        >
          <span className="bn-icon">☰</span>
          <span>Más</span>
        </div>
      </nav>

    </div>
  );
}
