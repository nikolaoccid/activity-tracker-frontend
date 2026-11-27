// In-page layout audit shared by the mobile and dense runs. It is serialised into the page, so it must stay self-contained.
/** Runs inside the page. Returns human-readable layout problems for what is currently visible. */
export function audit() {
  const found = [];
  const vw = document.documentElement.clientWidth;
  const label = (el) =>
    `${el.tagName.toLowerCase()}${
      el.className && typeof el.className === 'string' ? '.' + el.className.split(' ')[0] : ''
    }[${(el.innerText || el.getAttribute('aria-label') || '').trim().slice(0, 24)}]`;
  const visible = (el) => {
    const r = el.getBoundingClientRect();
    const s = getComputedStyle(el);
    return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && s.display !== 'none';
  };
  const scrollableAncestor = (el) => {
    for (let p = el.parentElement; p; p = p.parentElement) {
      const o = getComputedStyle(p).overflowX;
      if ((o === 'auto' || o === 'scroll') && p.scrollWidth > p.clientWidth) return true;
    }
    return false;
  };
  const fixedAncestor = (el) => {
    for (let p = el; p; p = p.parentElement) if (getComputedStyle(p).position === 'fixed') return true;
    return false;
  };
  if (document.documentElement.scrollWidth > vw + 1)
    found.push(`page scrolls sideways (${document.documentElement.scrollWidth} > ${vw})`);
  const seen = new Set();
  const add = (kind, el, extra = '') => {
    const key = kind + label(el);
    if (!seen.has(key)) seen.add(key), found.push(`${kind}: ${label(el)} ${extra}`.trim());
  };
  // With a sheet open only the sheet counts: the page behind it is covered and not reachable.
  const dialog = document.querySelector('[role=dialog]:not(.recharts-tooltip-wrapper)');
  const scope = dialog ?? document.body;
  for (const el of scope.querySelectorAll('*')) {
    if (!visible(el) || el.closest('svg') || el.closest('[aria-hidden="true"]')) continue;
    const r = el.getBoundingClientRect();
    const s = getComputedStyle(el);
    if ((r.right > vw + 1 || r.left < -1) && !scrollableAncestor(el) && !fixedAncestor(el))
      add('outside viewport', el, `${Math.round(r.left)}..${Math.round(r.right)}`);
    const clipBox = el.closest('[data-sheet-body]')?.getBoundingClientRect();
    if (clipBox && !scrollableAncestor(el) && (r.right > clipBox.right + 1 || r.left < clipBox.left - 1))
      add('clipped by the sheet', el, `${Math.round(r.left)}..${Math.round(r.right)}`);
    const hasText = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
    if (hasText) {
      if (parseFloat(s.fontSize) < 12) add('tiny text', el, s.fontSize);
      if (
        el.scrollWidth > el.clientWidth + 1 &&
        s.overflowX !== 'visible' &&
        s.overflowX !== 'auto' &&
        s.overflowX !== 'scroll'
      )
        add('clipped text', el);
    }
    if (
      el.matches('input:not([type=checkbox]):not([type=radio]):not([type=hidden]), select, textarea') &&
      parseFloat(s.fontSize) < 16
    )
      add('input font < 16px', el, s.fontSize);
    if (
      el.matches('button, a[href], input:not([type=hidden]), select, textarea, [role=button]') &&
      !el.closest('[hidden]')
    ) {
      const inline = el.matches('a') && getComputedStyle(el).display === 'inline';
      if (!inline && (r.height < 43.5 || r.width < 43.5))
        add('small tap target', el, `${Math.round(r.width)}x${Math.round(r.height)}`);
    }
  }
  // Sibling boxes must not intersect (out-of-flow and inline boxes are skipped).
  for (const parent of scope.querySelectorAll('*')) {
    if (parent.closest('svg') || !visible(parent)) continue;
    const kids = [...parent.children].filter((k) => {
      const ks = getComputedStyle(k);
      return (
        visible(k) &&
        !['absolute', 'fixed'].includes(ks.position) &&
        !ks.display.startsWith('inline') &&
        !ks.display.startsWith('table')
      );
    });
    for (let i = 0; i < kids.length; i++)
      for (let j = i + 1; j < kids.length; j++) {
        const a = kids[i].getBoundingClientRect();
        const b = kids[j].getBoundingClientRect();
        if (
          Math.min(a.right, b.right) - Math.max(a.left, b.left) > 2 &&
          Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 2
        )
          add('overlapping boxes', kids[i], `with ${label(kids[j])}`);
      }
  }
  // A table is either stacked or fits its container.
  for (const table of scope.querySelectorAll('table')) {
    const box = table.parentElement;
    if (
      visible(table) &&
      getComputedStyle(table).display === 'table' &&
      table.scrollWidth > box.clientWidth + 1 &&
      !box.hasAttribute('tabindex')
    )
      add('table neither stacked nor fitting', table, `${table.scrollWidth} > ${box.clientWidth}`);
  }
  // Sticky bars pinned to the top may take at most a quarter of the viewport height.
  const vh = document.documentElement.clientHeight;
  let stuck = 0;
  for (const el of document.querySelectorAll('nav, header, main > *')) {
    const es = getComputedStyle(el);
    if (
      es.position === 'sticky' &&
      parseFloat(es.top) <= 60 &&
      el.getBoundingClientRect().width > vw * 0.9 &&
      visible(el)
    )
      stuck += el.getBoundingClientRect().height;
  }
  if (stuck > vh * 0.3) found.push(`sticky stack ${Math.round(stuck)}px is more than 30% of ${vh}px`);

  // --- clipping, full height, fixed corners, column width, title lines -------------------------------------
  const spills = 'header, nav, h1, h2, h3, button, [role=tab], label, a[href]';
  for (const el of scope.querySelectorAll(spills)) {
    if (!visible(el) || el.closest('svg') || el.closest('[aria-hidden="true"]')) continue;
    const s = getComputedStyle(el);
    if (s.display === 'inline' || ['auto', 'scroll'].includes(s.overflowY)) continue;
    if (!el.matches('nav') && el.scrollHeight > el.clientHeight + 1)
      add('content taller than its box', el, `${el.scrollHeight} > ${el.clientHeight}`);
    if (!['auto', 'scroll'].includes(s.overflowX) && el.scrollWidth > el.clientWidth + 1)
      add('content wider than its box', el, `${el.scrollWidth} > ${el.clientWidth}`);
  }
  const clipAncestor = (node) => {
    for (let p = node.parentElement; p; p = p.parentElement) {
      const ps = getComputedStyle(p);
      if (ps.overflowX !== 'visible' || ps.overflowY !== 'visible') return p;
    }
    return null;
  };
  const walker = document.createTreeWalker(scope, NodeFilter.SHOW_TEXT);
  for (let n = walker.nextNode(); n; n = walker.nextNode()) {
    if (
      !n.textContent.trim() ||
      !visible(n.parentElement) ||
      n.parentElement.closest('svg, .recharts-wrapper, [aria-hidden="true"], option, script, style, [style*="clip"]')
    )
      continue;
    const range = document.createRange();
    range.selectNodeContents(n);
    const r = range.getBoundingClientRect();
    if (!r.width || !r.height) continue;
    const box = clipAncestor(n)?.getBoundingClientRect();
    const sticky = (() => {
      for (let p = n.parentElement; p; p = p.parentElement) if (getComputedStyle(p).position === 'fixed') return true;
      return false;
    })();
    if (
      box &&
      (r.top < box.top - 1 || r.bottom > box.bottom + 1) &&
      !scrollableAncestor(n.parentElement) &&
      !(
        getComputedStyle(clipAncestor(n)).overflowY === 'auto' ||
        getComputedStyle(clipAncestor(n)).overflowY === 'scroll'
      )
    )
      add(
        'text outside its clipping box',
        n.parentElement,
        `${Math.round(r.top)}..${Math.round(r.bottom)} vs ${Math.round(box.top)}..${Math.round(box.bottom)}`,
      );
    if (!sticky && r.top < -1 && window.scrollY === 0 && !n.parentElement.closest('[data-sheet-body]'))
      add('text above the viewport top', n.parentElement, `${Math.round(r.top)}`);
  }
  // Heroes, sidebar and sheets reach the bottom of the viewport.
  const nav = document.querySelector('nav');
  const sidebar =
    nav && visible(nav) && nav.getBoundingClientRect().width < vw * 0.6 && nav.getBoundingClientRect().height > 200
      ? nav
      : null;
  const fullHeight = [...document.querySelectorAll('body *')].filter(
    (el) => visible(el) && /hero/.test(getComputedStyle(el).backgroundImage) && el.getBoundingClientRect().height > 200,
  );
  for (const el of [...(sidebar ? [sidebar] : []), ...fullHeight, ...(dialog ? [dialog] : [])]) {
    if (el.getBoundingClientRect().bottom < vh - 1 && window.scrollY === 0)
      add('does not reach the bottom of the screen', el, `${Math.round(el.getBoundingClientRect().bottom)} < ${vh}`);
  }
  // Fixed controls sit in a corner of the viewport; the language switch is never part of the page flow.
  for (const el of document.querySelectorAll('button, a, div')) {
    if (el.closest('[role=dialog]') || !visible(el)) continue;
    const s = getComputedStyle(el);
    const r = el.getBoundingClientRect();
    const isSwitch = el.tagName === 'BUTTON' && /^\s*EN\s*HR\s*$/.test(el.innerText || '');
    if (isSwitch && s.position !== 'fixed') add('language switch in the page flow', el);
    if (
      s.position === 'fixed' &&
      r.width < vw * 0.9 &&
      !el.matches('[role=status], [class*=Toastify]') &&
      !el.closest('[class*=Toastify]')
    ) {
      const inside = r.left >= -1 && r.right <= vw + 1 && r.top >= -1 && r.bottom <= vh + 1;
      const corner = (r.left <= 32 || vw - r.right <= 32) && (r.top <= 32 || vh - r.bottom <= 32);
      if (!inside || !corner)
        add(
          'fixed element not in a viewport corner',
          el,
          `${Math.round(r.left)},${Math.round(r.top)} ${Math.round(r.width)}x${Math.round(r.height)}`,
        );
    }
  }
  // With a sidebar the content keeps at least 55% of the width.
  const main = document.querySelector('main');
  if (sidebar && main && !dialog) {
    const mw = main.getBoundingClientRect().width;
    if (mw < vw * 0.55) found.push(`content column ${Math.round(mw)}px is under 55% of ${vw}px`);
  }
  // Titles take at most two lines.
  for (const title of scope.querySelectorAll('h1, h2')) {
    if (title.textContent.length > 40 || !visible(title) || title.closest('[aria-hidden="true"]')) continue;
    const range = document.createRange();
    range.selectNodeContents(title);
    const lines = new Set([...range.getClientRects()].map((q) => Math.round(q.top / 4))).size;
    if (lines > 2) add('title wraps onto more than two lines', title, `${lines} lines`);
  }
  const body = document.querySelector('[data-sheet-body]');
  if (body && body.scrollWidth > body.clientWidth + 1)
    found.push(`sheet body scrolls sideways (${body.scrollWidth} > ${body.clientWidth})`);
  return found;
}
