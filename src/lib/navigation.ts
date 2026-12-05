/**
 * Whether this document has navigated on the client yet. The first load plays each page's own
 * entrance (masked headings rising); after a client navigation the view transition is the
 * entrance, so those mount animations stand down instead of running twice. A click on any
 * same-origin link, or browser back/forward, counts. Loaded once by MotionProvider.
 */
let softNav = false

export const isSoftNav = () => softNav

if (typeof window !== 'undefined') {
  const mark = () => {
    softNav = true
  }
  window.addEventListener('popstate', mark)
  document.addEventListener(
    'click',
    (e) => {
      const a = (e.target as Element | null)?.closest?.('a[href]')
      if (a instanceof HTMLAnchorElement && a.origin === location.origin && !a.target) mark()
    },
    true,
  )
}
