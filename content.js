// MathClip v0.1: click a MathJax/TeX formula to copy its LaTeX source.
document.addEventListener('click', async (e) => {
  const el = e.target.closest('math, .MathJax, mjx-container, [data-latex]');
  if (!el) return;
  let tex = el.getAttribute('data-latex') || el.getAttribute('aria-label') || '';
  const ann = el.querySelector('annotation[encoding="application/x-tex"]');
  if (ann) tex = ann.textContent.trim();
  if (!tex) return;
  await navigator.clipboard.writeText(tex);
  const clips = (await chrome.storage.local.get('clips')).clips || [];
  clips.unshift({tex, url: location.href, at: Date.now()});
  await chrome.storage.local.set({clips: clips.slice(0, 200)});
  el.style.outline = '2px solid #22c55e'; setTimeout(() => el.style.outline = '', 600);
});
