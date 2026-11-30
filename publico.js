(() => {
  'use strict';
  const settings = {"owner": "raimundo-briceno", "repository": "intro-lean", "quarto_version": "1.11.9", "lean_server": "https://live.lean-lang.org", "lean_project": "mathlib-stable", "lean_checked_version": "4.36.0", "lean_checked_date": "2026-11-27"};
  const labels = new Map();
  window.LEAN_TALK_PUBLIC = {
    server: settings.lean_server,
    syncLabels(key, offline) {
      document.querySelectorAll('[data-inline-demo]').forEach(host => {
        if (host.dataset.inlineDemo !== key) return;
        const header = host.previousElementSibling;
        if (!header?.classList.contains('lean-screen-labels')) return;
        if (!labels.has(header)) labels.set(header, header.innerHTML);
        header.innerHTML = offline
          ? '<span><strong>Código</strong> · ejemplo preparado</span><span><strong>Lean online</strong> · pulsa ▶</span>'
          : labels.get(header);
      });
    },
  };
  for (const [key, demo] of Object.entries(window.LEAN_TALK_DEMOS)) {
    if (typeof demo.code !== 'string' && key !== 'sharkovsky3' && key !== 'sharkovsky4') continue;
    const mathlib = /(^|\n)import Mathlib\b/.test(demo.code || '') || key === 'sharkovsky4';
    demo.project = settings.lean_project;
    demo.subtitle = `Lean online · Stable Release · ${mathlib ? 'con Mathlib' : 'sin importar Mathlib'}`;
    demo.help = 'Servicio público de Lean; puede actualizar sus versiones. Si no carga, usa </> para leer el código o ↗ para abrir otra pestaña. Cerrar y reabrir conserva las ediciones; Restablecer recupera el ejemplo inicial.';
    if (key === 'fermat-statement') demo.help += ' Este intento falla deliberadamente: los ceros no satisfacen la positividad. Consulta el error en All Messages o sitúa el cursor en la última línea.';
    if (key === 'sharkovsky3') {
      demo.subtitle = 'Original de Lean 3 · incompatible con Lean 4';
      demo.help += ' Abrir este archivo en Lean 4 produce errores por incompatibilidad; no refuta el teorema.';
    }
    if (key === 'sharkovsky4') demo.help += ' La etiqueta 4.34.0 identifica el proyecto original. La copia fue comprobada localmente con Lean 4.36.0 y dependencias fijadas.';
  }
  const paper = window.LEAN_TALK_DEMOS['mehta-paper'];
  delete paper.embeddedPdf;
  paper.iframeUrl = 'assets/mehta_sharkovsky_cpp2023.html';
  paper.help = 'El artículo se carga al abrirlo. Cerrar conserva la lectura; ↗ abre la publicación oficial en ACM.';
})();
