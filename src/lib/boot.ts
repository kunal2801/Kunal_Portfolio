/**
 * Inline script that runs before first paint (rendered in <head> by the root layout).
 * - `js`: JavaScript is running.
 * - `motion`: motion is allowed, so reveal elements may start hidden (see globals.css).
 * - `data-theme`: the saved manual theme choice, if any.
 * - `is-preloading`: first visit in this tab, so the preloader shows (never with reduced motion).
 * Safety net: if the motion runtime hasn't reported ready after 4s, everything is forced visible.
 */
export const bootScript = `(function(){var d=document.documentElement;d.classList.add('js');var rm=false;try{rm=matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){}if(!rm)d.classList.add('motion');try{var t=localStorage.getItem('theme');if(t==='light'||t==='dark')d.setAttribute('data-theme',t)}catch(e){}try{if(!rm&&!sessionStorage.getItem('kv'))d.classList.add('is-preloading')}catch(e){}setTimeout(function(){if(!window.__motionReady){d.classList.add('motion-fallback');d.classList.remove('is-preloading')}},4000)})();`

declare global {
  interface Window {
    __motionReady?: boolean
  }
}
