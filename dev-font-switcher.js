// Dev-only font fitting bar. Loaded exclusively by a DEV-guarded script tag
// in index.astro; present in the repo but never referenced by a build.
(function () {
  var link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = 'https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@500;600;700&family=Archivo:wght@500;600;700&family=Rajdhani:wght@500;600;700&display=swap';
  document.head.appendChild(link);
  var fonts = [['current', null], ['chakra petch', 'Chakra Petch'], ['archivo', 'Archivo'], ['rajdhani', 'Rajdhani']];
  var bar = document.createElement('div');
  bar.id = 'font-switcher';
  bar.style.cssText = 'position:fixed;left:16px;bottom:52px;z-index:99999;display:flex;gap:6px;align-items:center;background:#13151c;border:1px solid #3c4354;padding:8px 10px;font-family:JetBrains Mono,monospace;font-size:11px;color:#9aa0ad';
  bar.innerHTML = '<span style="color:#7d8494">font:</span>' + fonts.map(function (f, i) {
    return '<button data-i="' + i + '" style="font:inherit;background:none;border:1px solid #3c4354;color:#9aa0ad;padding:3px 8px;cursor:pointer">' + f[0] + '</button>';
  }).join('');
  bar.addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (!b) return;
    var fam = fonts[+b.dataset.i][1];
    var prev = document.getElementById('font-test');
    if (prev) prev.remove();
    if (fam) {
      var st = document.createElement('style');
      st.id = 'font-test';
      st.textContent = "h1,h2,.feature h3,.card-body h3,.found h3,.brand{font-family:'" + fam + "',sans-serif !important}";
      document.head.appendChild(st);
    }
    bar.querySelectorAll('button').forEach(function (btn) { btn.style.color = btn === b ? '#9fd8ff' : '#9aa0ad'; });
  });
  document.body.appendChild(bar);
})();
