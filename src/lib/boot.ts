/**
 * Inline script that runs before first paint (rendered in <head> by the root layout).
 * - `js`: JavaScript is running.
 * - `motion`: motion is allowed (respecting prefers-reduced-motion).
 * - `intro-pending`: first visit in this tab with motion allowed (shows editorial preloader).
 * - `data-theme`: the saved manual theme choice, if any.
 * Note: content is never hidden at opacity 0 on load, so there is no blank-content risk.
 */
export const bootScript = `(function(){var d=document.documentElement;d.classList.add('js');var rm=false;try{rm=matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){}if(!rm){d.classList.add('motion');try{if(!sessionStorage.getItem('kunal_intro_seen'))d.classList.add('intro-pending')}catch(e){}}try{var t=localStorage.getItem('theme');if(t==='light'||t==='dark')d.setAttribute('data-theme',t)}catch(e){}})();`
