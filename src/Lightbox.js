import React, { useState, useRef, useEffect, useCallback } from 'react';

// Afbeelding in een blogpost die je kunt aanklikken. De foto vliegt vanuit de
// tekst naar het midden van het scherm (FLIP-animatie), de achtergrond vervaagt.
// In de lightbox zoomt een klik in op het punt waar je klikt; met de muis
// (of je vinger) schuif je daarna over de afbeelding. Esc of klik ernaast sluit.

const CSS = `
.zi-thumb{position:relative;display:block;margin:1.5rem 0;padding:0;border:0;background:none;cursor:zoom-in;max-width:100%;border-radius:8px}
.zi-thumb img{display:block;max-width:100%;border-radius:8px;border:1px solid var(--zi-border);box-shadow:0 4px 12px rgba(0,0,0,.08);transition:transform .35s cubic-bezier(.2,.8,.2,1),box-shadow .35s}
.zi-thumb:hover img,.zi-thumb:focus-visible img{transform:translateY(-3px);box-shadow:0 14px 32px rgba(15,23,42,.16)}
.zi-thumb:focus-visible{outline:2px solid #2563eb;outline-offset:4px}
.zi-badge{position:absolute;left:12px;bottom:12px;display:flex;align-items:center;gap:6px;padding:6px 11px;border-radius:999px;background:rgba(15,23,42,.78);color:#fff;font:500 12px/1 Inter,system-ui,sans-serif;letter-spacing:.01em;opacity:0;transform:translateY(6px);transition:opacity .25s,transform .25s;pointer-events:none;backdrop-filter:blur(4px)}
.zi-thumb:hover .zi-badge,.zi-thumb:focus-visible .zi-badge{opacity:1;transform:none}
@media (hover:none){.zi-badge{opacity:.9;transform:none}}
.zi-overlay{position:fixed;inset:0;z-index:1000;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:4vh 4vw;background:rgba(15,23,42,0);backdrop-filter:blur(0);transition:background .35s ease,backdrop-filter .35s ease}
.zi-overlay.open{background:rgba(15,23,42,.86);backdrop-filter:blur(6px)}
.zi-stage{position:relative;max-width:100%;max-height:calc(100% - 70px);overflow:hidden;border-radius:10px;box-shadow:0 30px 80px rgba(0,0,0,.45);cursor:zoom-in;touch-action:none}
.zi-stage.zoomed{cursor:zoom-out}
.zi-stage img{display:block;max-width:92vw;max-height:calc(92vh - 70px);transition:transform .45s cubic-bezier(.2,.8,.2,1);user-select:none;-webkit-user-drag:none;background:#fff}
.zi-stage.panning img{transition:transform .12s linear}
.zi-caption{margin-top:16px;max-width:760px;color:rgba(255,255,255,.85);font:400 14px/1.5 Inter,system-ui,sans-serif;text-align:center;opacity:0;transform:translateY(8px);transition:opacity .35s .15s,transform .35s .15s}
.zi-overlay.open .zi-caption{opacity:1;transform:none}
.zi-hint{display:block;margin-top:4px;color:rgba(255,255,255,.5);font-size:12px}
.zi-close{position:absolute;top:18px;right:18px;width:42px;height:42px;border-radius:50%;border:1px solid rgba(255,255,255,.25);background:rgba(255,255,255,.08);color:#fff;font-size:22px;line-height:1;cursor:pointer;opacity:0;transform:scale(.8) rotate(-90deg);transition:opacity .3s .1s,transform .4s .1s cubic-bezier(.2,.8,.2,1),background .2s}
.zi-overlay.open .zi-close{opacity:1;transform:none}
.zi-close:hover{background:rgba(255,255,255,.2)}
@media (prefers-reduced-motion:reduce){.zi-thumb img,.zi-overlay,.zi-stage img,.zi-caption,.zi-close{transition:none}}
`;

let cssInjected = false;
function useCss() {
  useEffect(() => {
    if (cssInjected) return;
    cssInjected = true;
    const el = document.createElement('style');
    el.textContent = CSS;
    document.head.appendChild(el);
  }, []);
}

const reduced = () => window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function Overlay({ src, alt, fromRect, onClose }) {
  const [open, setOpen] = useState(false);
  const [zoom, setZoom] = useState(null); // {scale, ox, oy} of null
  const [panning, setPanning] = useState(false);
  const imgRef = useRef(null);
  const stageRef = useRef(null);
  const closing = useRef(false);

  // Vlieg van de plek in de tekst naar het midden.
  const flyIn = useCallback(() => {
    const img = imgRef.current;
    if (!img || !fromRect || reduced() || !img.animate) return;
    const to = img.getBoundingClientRect();
    const dx = fromRect.left + fromRect.width / 2 - (to.left + to.width / 2);
    const dy = fromRect.top + fromRect.height / 2 - (to.top + to.height / 2);
    const s = fromRect.width / to.width;
    stageRef.current.animate(
      [{ transform: `translate(${dx}px,${dy}px) scale(${s})`, opacity: 0.35 }, { transform: 'none', opacity: 1 }],
      { duration: 480, easing: 'cubic-bezier(.2,.8,.2,1)' }
    );
  }, [fromRect]);

  useEffect(() => {
    requestAnimationFrame(() => setOpen(true));
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = prev; };
  }, []);

  const close = useCallback(() => {
    if (closing.current) return;
    closing.current = true;
    // Haal de extra geschiedenisstap weg die we bij het openen toevoegden,
    // zodat de terugknop daarna gewoon naar de vorige pagina gaat.
    if (window.history.state && window.history.state.zi) window.history.back();
    setZoom(null);
    setOpen(false);
    const stage = stageRef.current;
    const img = imgRef.current;
    if (!stage || !fromRect || reduced() || !stage.animate) { onClose(); return; }
    const to = img.getBoundingClientRect();
    const dx = fromRect.left + fromRect.width / 2 - (to.left + to.width / 2);
    const dy = fromRect.top + fromRect.height / 2 - (to.top + to.height / 2);
    const s = fromRect.width / to.width;
    const a = stage.animate(
      [{ transform: 'none' }, { transform: `translate(${dx}px,${dy}px) scale(${s})`, opacity: 0 }],
      { duration: 380, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'forwards' }
    );
    a.onfinish = onClose;
  }, [fromRect, onClose]);

  // Terugknop (ook op je telefoon), Esc en scrollen sluiten de lightbox,
  // zodat je altijd direct terug bent in de blog.
  const closeRef = useRef(close);
  closeRef.current = close;
  useEffect(() => {
    if (!(window.history.state && window.history.state.zi)) {
      window.history.pushState({ ...(window.history.state || {}), zi: true }, '');
    }
    const onPop = () => closeRef.current();
    const onKey = (e) => { if (e.key === 'Escape') closeRef.current(); };
    window.addEventListener('popstate', onPop);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('popstate', onPop);
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  const onWheel = () => { if (!zoom) close(); };

  const origin = (e) => {
    const r = imgRef.current.getBoundingClientRect();
    const p = e.touches ? e.touches[0] : e;
    return {
      ox: Math.min(100, Math.max(0, ((p.clientX - r.left) / r.width) * 100)),
      oy: Math.min(100, Math.max(0, ((p.clientY - r.top) / r.height) * 100)),
    };
  };

  const toggleZoom = (e) => {
    e.stopPropagation();
    if (zoom) { setZoom(null); setPanning(false); return; }
    const img = imgRef.current;
    const natural = img.naturalWidth / img.clientWidth;
    const scale = Math.min(6, Math.max(2, natural));
    setZoom({ scale, ...origin(e) });
    setTimeout(() => setPanning(true), 450);
  };

  const pan = (e) => {
    if (!zoom || !panning) return;
    setZoom(z => ({ ...z, ...origin(e) }));
  };

  return (
    <div className={`zi-overlay${open ? ' open' : ''}`} onClick={close} onWheel={onWheel} role="dialog" aria-modal="true" aria-label={alt}>
      <button className="zi-close" onClick={(e) => { e.stopPropagation(); close(); }} aria-label="Sluiten">×</button>
      <div
        ref={stageRef}
        className={`zi-stage${zoom ? ' zoomed' : ''}${panning ? ' panning' : ''}`}
        onClick={toggleZoom}
        onMouseMove={pan}
        onTouchMove={pan}
      >
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          onLoad={flyIn}
          draggable={false}
          style={zoom ? { transform: `scale(${zoom.scale})`, transformOrigin: `${zoom.ox}% ${zoom.oy}%` } : undefined}
        />
      </div>
      {alt && (
        <div className="zi-caption" onClick={(e) => e.stopPropagation()}>
          {alt.replace(/, klik voor de volledige screenshot$/, '')}
          <span className="zi-hint">{zoom ? 'Beweeg om te verschuiven · klik om uit te zoomen · klik ernaast om terug te gaan' : 'Klik op de afbeelding om in te zoomen · klik ernaast of scroll om terug te gaan'}</span>
        </div>
      )}
    </div>
  );
}

export default function ZoomImage({ src, alt, zoomSrc, borderColor }) {
  useCss();
  const [rect, setRect] = useState(null);
  const thumb = useRef(null);
  const openBox = () => {
    const img = thumb.current.querySelector('img');
    setRect(img.getBoundingClientRect());
  };
  return (
    <>
      <button ref={thumb} type="button" className="zi-thumb" onClick={openBox} style={{ '--zi-border': borderColor }} aria-label={`${alt}, vergroot afbeelding`}>
        <img src={src} alt={alt} style={{ visibility: rect ? 'hidden' : 'visible' }} />
        <span className="zi-badge" aria-hidden="true">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><circle cx="11" cy="11" r="7" /><path d="M21 21l-4.5-4.5M11 8v6M8 11h6" /></svg>
          Vergroot
        </span>
      </button>
      {rect && <Overlay src={zoomSrc || src} alt={alt} fromRect={rect} onClose={() => setRect(null)} />}
    </>
  );
}
