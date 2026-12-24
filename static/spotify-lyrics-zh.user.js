// ==UserScript==
// @name         Spotify 歌词中文翻译
// @namespace    marshmallow
// @version      1.1
// @description  在 Spotify 网页版歌词下方逐行显示中文翻译
// @match        https://open.spotify.com/*
// @grant        none
// ==/UserScript==
(function () {
  'use strict';
  const cache = new Map();
  async function viaGoogle(text) {
    const r = await fetch('https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=zh-CN&dt=t&q=' + encodeURIComponent(text));
    const j = await r.json();
    return (j[0] || []).map(s => s[0]).join('');
  }
  async function viaMyMemory(text) {
    const r = await fetch('https://api.mymemory.translated.net/get?q=' + encodeURIComponent(text) + '&langpair=autodetect|zh-CN');
    const j = await r.json();
    const t = (j.responseData && j.responseData.translatedText) || '';
    return /MYMEMORY WARNING/.test(t) ? '' : t;
  }
  async function translate(text) {
    if (cache.has(text)) return cache.get(text);
    if (text.trim().length < 4) { cache.set(text, ''); return ''; }
    let out = '';
    try { out = await viaGoogle(text); } catch (e) {}
    if (!out) { try { out = await viaMyMemory(text); } catch (e) {} }
    if (out && out.toLowerCase() === text.toLowerCase()) out = '';
    cache.set(text, out);
    return out;
  }
  function processLine(el) {
    if (el.dataset.zhDone) return;
    const text = el.textContent.trim();
    if (!text || text === '♪') return;
    el.dataset.zhDone = '1';
    translate(text).then(zh => {
      if (!zh) return;
      const d = document.createElement('div');
      d.textContent = zh;
      d.style.cssText = 'font-size:0.55em;opacity:0.65;line-height:1.4;margin-top:2px;font-weight:400;';
      el.appendChild(d);
    });
  }
  function scan() {
    document.querySelectorAll('[data-testid="lyrics-line"]').forEach(processLine);
  }
  new MutationObserver(() => scan()).observe(document.body, { childList: true, subtree: true });
  setInterval(scan, 1500);
  console.log('[歌词翻译] 已启动');
})();
