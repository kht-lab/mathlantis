window.MXS = (() => {
  'use strict';
  
  const SECRET_TAPS = 7;                         
  const BOOT_MIN = 2000, LORE_MS = 4500;         
  const TOP_N = 10;                              
  const PREVIEW_COINS = 5000;                    
  
  
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const esc = t => String(t == null ? '' : t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const MINUS = '−', OL = '#0A1726';
  const APP = window.MX_APP || null;              // the new site (GitHub): sign-in, links and the server live here
  const API = !!(APP && APP.api) || !!(window.google && google.script && google.script.run);
  const BOOT = window.MX_BOOT || {};
  let OPTS = {}, ME = null, FINN = null, finnWaiters = [], SCENE = null, sceneWaiters = [], screen = '';

   
  const SETKEY = 'mathlantis-settings';
  const prefs = (() => { try { return JSON.parse(localStorage.getItem(SETKEY) || '{}') || {}; } catch (e) { return {}; } })();
  const savePrefs = () => { try { localStorage.setItem(SETKEY, JSON.stringify(prefs)); } catch (e) { } };
  const applyPrefs = () => document.documentElement.classList.toggle('calm', !!prefs.calm);
  applyPrefs();
