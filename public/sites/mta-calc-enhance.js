(function(){
  'use strict';
  const $=id=>document.getElementById(id);
  function toast(msg){ let el=document.getElementById('mtaToast'); if(!el){ el=document.createElement('div'); el.id='mtaToast'; el.style.cssText='position:fixed;bottom:24px;right:24px;background:var(--card2,#1c2240);border:1px solid rgba(59,130,246,.35);color:var(--txt,#f1f5f9);padding:.8rem 1.2rem;border-radius:8px;font:600 .88rem/1.4 Inter,system-ui,sans-serif;box-shadow:0 8px 30px rgba(0,0,0,.45);z-index:9999;opacity:0;transform:translateY(20px);transition:all .2s'; document.body.appendChild(el);} el.textContent=msg; el.style.opacity='1'; el.style.transform='translateY(0)'; clearTimeout(el._t); el._t=setTimeout(()=>{el.style.opacity='0';el.style.transform='translateY(20px)';},2200); }
  const slug = (location.pathname.split('/').pop()||'calc').replace('.html','');
  const I18N = window.MTA_I18N || {ar:{btnRestart:'ابدأ من جديد',btnCopyLink:'انسخ رابط بالحالة',btnShare:'شارك النتيجة',btnSave:'حفظ',btnPdf:'تصدير PDF',copied:'تم نسخ الرابط!',saved:'تم الحفظ!',resetDone:'تمت إعادة الضبط'},en:{btnRestart:'Start over',btnCopyLink:'Copy link with values',btnShare:'Share result',btnSave:'Save',btnPdf:'Export PDF',copied:'Link copied!',saved:'Saved!',resetDone:'Reset done'}};
  let curLang = localStorage.getItem('mta-lang-'+slug) || (document.documentElement.lang==='ar'?'ar':'en');
  function t(k){ return (I18N[curLang]&&I18N[curLang][k]) || (I18N.en&&I18N.en[k]) || k; }
  function applyLang(lang){ curLang=lang; try{localStorage.setItem('mta-lang-'+slug,lang)}catch(e){} document.documentElement.lang=lang; document.documentElement.dir=lang==='ar'?'rtl':'ltr'; document.querySelectorAll('[data-i18n]').forEach(el=>{const k=el.getAttribute('data-i18n'); const v=(I18N[lang]&&I18N[lang][k]); if(v!==undefined) el.textContent=v;}); document.querySelectorAll('[data-i18n-html]').forEach(el=>{const k=el.getAttribute('data-i18n-html'); const v=(I18N[lang]&&I18N[lang][k]); if(v!==undefined) el.innerHTML=v;}); const lbl=document.getElementById('langLabel'); if(lbl) lbl.textContent=lang==='ar'?'English':'العربية'; }
  function inputs(){ return Array.from(document.querySelectorAll('input[id],select[id],textarea[id]')).filter(el=>!['langLabel'].includes(el.id) && !el.closest('.mta-bar') && !el.closest('.mta-foot') && el.type!=='file'); }
  function buildUrl(){ const p=new URLSearchParams(); inputs().forEach(el=>{ if(el.type==='checkbox' || el.type==='radio'){ if(el.checked) p.set(el.id, el.value||'1'); } else { p.set(el.id, el.value); } }); p.set('lang',curLang); return location.origin+location.pathname+'?'+p.toString(); }
  function restore(){ const p=new URLSearchParams(location.search); let any=false; inputs().forEach(el=>{ if(p.has(el.id)){ any=true; const v=p.get(el.id); if(el.type==='checkbox' || el.type==='radio') el.checked=(v==='1'||v==='true'||v===el.value); else el.value=v; el.dispatchEvent(new Event('input',{bubbles:true})); el.dispatchEvent(new Event('change',{bubbles:true})); } }); if(p.get('lang')==='ar'||p.get('lang')==='en') curLang=p.get('lang'); return any; }
  function copyLink(){ navigator.clipboard.writeText(buildUrl()).then(()=>toast(t('copied'))).catch(()=>{prompt('Copy:',buildUrl());}); }
  function shareResult(){ const url=buildUrl(); const title=document.title; if(navigator.share){ navigator.share({title:title,text:title,url:url}).catch(()=>{});} else copyLink(); }
  function saveCalc(){ try{ const key='mta-save-'+slug; const arr=JSON.parse(localStorage.getItem(key)||'[]'); arr.unshift({ts:new Date().toLocaleString(),url:buildUrl()}); localStorage.setItem(key,JSON.stringify(arr.slice(0,20))); toast(t('saved')); }catch(e){ toast(t('saved')); } }
  function resetDefaults(){ const defs=window.MTA_DEFAULTS; if(defs){ Object.keys(defs).forEach(k=>{const el=document.getElementById(k); if(!el) return; if(el.type==='checkbox') el.checked=!!defs[k]; else el.value=defs[k]; el.dispatchEvent(new Event('input',{bubbles:true})); el.dispatchEvent(new Event('change',{bubbles:true})); }); }
    else { inputs().forEach(el=>{ if(el.dataset.default!==undefined){ if(el.type==='checkbox') el.checked=el.dataset.default==='1'; else el.value=el.dataset.default; el.dispatchEvent(new Event('input',{bubbles:true})); el.dispatchEvent(new Event('change',{bubbles:true})); }}); }
    try{history.replaceState(null,'',location.pathname);}catch(e){} toast(t('resetDone'));
    if(typeof window.MTA_onReset==='function') window.MTA_onReset(); }
  document.addEventListener('DOMContentLoaded', function(){
    const had = restore(); applyLang(curLang);
    const bR=$('btnResetDefaults'); if(bR) bR.addEventListener('click', resetDefaults);
    const bC=$('btnCopyLink'); if(bC) bC.addEventListener('click', copyLink);
    const bS=$('btnShareResult'); if(bS) bS.addEventListener('click', shareResult);
    const bSv=$('btnSaveCalc'); if(bSv && !window.MTA_SKIP_SAVE) bSv.addEventListener('click', saveCalc);
    const bP=$('btnPrintPdf'); if(bP && !window.MTA_SKIP_PRINT) bP.addEventListener('click', ()=>window.print());
    const bL=$('btnLangToggle'); if(bL) bL.addEventListener('click', ()=>{ applyLang(curLang==='ar'?'en':'ar'); });
    if(had){ /* values already dispatched */ }
  });
})();