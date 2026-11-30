(() => {
  'use strict';

  const $ = id => document.getElementById(id);
  const LEAN_SERVER = ''; // No servidor local en la edición pública.
  const LEAN_PROJECT = "mathlib-stable";
  const demoPanels = new Map();
  window.addEventListener('message', event => {
    if (event.origin !== LEAN_SERVER || event.data?.type !== 'charla-lean-mode-applied') return;
    for (const demo of demoPanels.values()) {
      if (event.source !== demo.frame.contentWindow || typeof event.data.inline !== 'boolean') continue;
      if (demo.embeddedMode === event.data.inline) return;
      demo.embeddedMode = event.data.inline;
      scheduleInlineDemos();
      return;
    }
  });
  const slideChapters = new Map();
  const copyTimers = new WeakMap();
  const inlineDemoHosts = new Map();
  const staticDemos = new Set();
  const offlineDemos = new Set();
  const offlineButtons = new Map();
  const inlineControlKeys = new Set();
  let inlineLayoutRequest = 0;
  let slides = [];
  let mainSlides = [];
  let numberedSlides = [];
  let appendixSlides = [];
  let activeDemo = null;
  let demoReturnFocus = null;
  let indexReturnFocus = null;
  let notesReturnFocus = null;
  let sorryVisible = false;
  let sorryReturnFocus = null;
  let sorryInertState = [];
  let started = false;
  let printing = false;
  let hadPrintClass = false;
  const closingInvitationOnLoad = document.documentElement.dataset.closingInvitation === 'true'
    || /^#\/?natural-number-game$/.test(window.location.hash);

  window.addEventListener('beforeprint', () => {
    if (!printing) hadPrintClass = document.documentElement.classList.contains('print-pdf');
    printing = true;
    document.documentElement.classList.add('print-pdf');
    scheduleInlineDemos();
  });
  window.addEventListener('afterprint', () => {
    if (!hadPrintClass) document.documentElement.classList.remove('print-pdf');
    printing = false;
    scheduleInlineDemos();
  });

  const slideTitle = slide => (slide.querySelector('h1, h2')?.textContent || slide.id || 'Diapositiva').trim();
  const currentIndex = () => Math.max(0, slides.indexOf(Reveal.getCurrentSlide()));
  const isAppendixDivider = slide => slide.classList.contains('appendix-divider');
  const isAppendix = slide => slide.classList.contains('appendix-slide') || isAppendixDivider(slide);
  const isReference = slide => slide.matches('.reference-slide, .reference-divider');
  const isChapter = slide => slide.classList.contains('chapter-slide');
  const isSeparator = slide => isChapter(slide) || isAppendixDivider(slide);
  const isQuietSlide = () => Reveal.getCurrentSlide()?.matches('.pause-slide, .sorry-slide');
  const quietControlsHidden = () => isQuietSlide() && !document.body.classList.contains('quiet-controls-visible');
  const slideLabel = slide => isSeparator(slide) ? '' : isAppendix(slide)
    ? slide.dataset.slideLabel
    : String(numberedSlides.indexOf(slide));
  const restoreFocus = element => {
    if (element?.isConnected && !element.closest('[hidden], [inert]')) element.focus({ preventScroll: true });
  };
  const durationSeconds = value => {
    const match = String(value || '').match(/^(\d+):([0-5]\d)$/);
    return match ? Number(match[1]) * 60 + Number(match[2]) : 0;
  };
  const durationLabel = seconds => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;

  function setIcon(element, icon, label, tooltip = label) {
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('class', 'talk-icon');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    const use = document.createElementNS(ns, 'use');
    use.setAttribute('href', '#talk-icon-' + icon);
    svg.appendChild(use);
    element.replaceChildren(svg);
    element.classList.add('icon-button');
    element.dataset.uiIcon = icon;
    element.setAttribute('aria-label', label);
    element.title = tooltip;
  }

  function actionLabel(element) {
    if (element.dataset.originalLabel) return element.dataset.originalLabel;
    const copy = element.cloneNode(true);
    copy.querySelectorAll('[aria-hidden="true"]').forEach(node => node.remove());
    const label = element.getAttribute('aria-label') || copy.textContent.trim().replace(/\s+/g, ' ');
    element.dataset.originalLabel = label || 'Abrir recurso';
    return element.dataset.originalLabel;
  }

  function demoIcon(key) {
    if (key === 'tao') return 'book';
    if (key === 'tao-exercise') return 'exercise';
    if (key === 'stacks') return 'graph';
    if (key === 'nng') return 'game';
    if (key === 'games') return 'grid';
    return 'code';
  }

  function prepareActionIcons() {
    document.querySelectorAll('.slides button.button, .slides a.button').forEach(element => {
      const label = actionLabel(element);
      let icon = element.dataset.uiIcon || 'external';
      if (element.dataset.openDemo) icon = element.dataset.uiIcon || demoIcon(element.dataset.openDemo);
      else if (element.dataset.copyDemo) icon = 'copy';
      else if (element.dataset.toggleTarget) icon = 'idea';
      else if (element.tagName === 'A' && /\.lean(?:[?#]|$)/.test(element.getAttribute('href') || '')) icon = 'code';
      setIcon(element, icon, label);
    });
  }

  function syncFullscreenButton() {
    const full = Boolean(document.fullscreenElement);
    const label = full ? 'Salir de pantalla completa' : 'Pantalla completa';
    setIcon($('fullscreen'), full ? 'collapse' : 'expand', label, label + ' · F');
    $('fullscreen').setAttribute('aria-pressed', String(full));
  }

  function closeIndex(restore = true) {
    $('index-panel').hidden = true;
    $('toggle-index').setAttribute('aria-expanded', 'false');
    if (restore) restoreFocus(indexReturnFocus);
    scheduleInlineDemos();
  }

  function closeNotes(restore = true) {
    $('notes-panel').hidden = true;
    $('toggle-notes').setAttribute('aria-expanded', 'false');
    if (restore) restoreFocus(notesReturnFocus);
    scheduleInlineDemos();
  }

  function toggleIndex() {
    if (!$('index-panel').hidden) { closeIndex(); return; }
    indexReturnFocus = document.activeElement?.closest('.talk-panel') ? $('toggle-index') : document.activeElement;
    closeNotes(false);
    $('index-panel').hidden = false;
    $('toggle-index').setAttribute('aria-expanded', 'true');
    const selected = $('index-content').querySelector('[aria-current="step"]');
    (selected || $('close-index')).focus({ preventScroll: true });
    selected?.scrollIntoView({ block: 'nearest' });
    scheduleInlineDemos();
  }

  function toggleNotes() {
    if (!$('notes-panel').hidden) { closeNotes(); return; }
    notesReturnFocus = document.activeElement?.closest('.talk-panel') ? $('toggle-notes') : document.activeElement;
    closeIndex(false);
    $('notes-panel').hidden = false;
    $('toggle-notes').setAttribute('aria-expanded', 'true');
    $('close-notes').focus({ preventScroll: true });
    scheduleInlineDemos();
  }

  function toggleFullscreen() {
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    else document.documentElement.requestFullscreen?.().catch(() => {});
  }

  function focusStage() {
    const stage = document.querySelector('.reveal');
    if (!stage.hasAttribute('tabindex')) stage.tabIndex = -1;
    stage.focus({ preventScroll: true });
  }

  function layoutSorry() {
    if (!sorryVisible) return;
    const overlay = $('sorry-overlay');
    const code = overlay.querySelector('.sorry-code');
    const lineHeight = parseFloat(getComputedStyle(code.firstElementChild).lineHeight);
    const availableLines = Math.max(1, Math.floor(overlay.clientHeight / lineHeight));
    // An odd count keeps the code on the middle row; the grid fills the viewport.
    const lineCount = availableLines % 2 ? availableLines : availableLines - 1;
    code.style.setProperty('--sorry-line-count', lineCount);
    if (code.children.length === lineCount) return;
    const word = $('sorry-overlay-word');
    const rows = document.createDocumentFragment();
    for (let number = 1; number <= lineCount; number += 1) {
      const row = document.createElement('div');
      row.className = 'sorry-code-line';
      const gutter = document.createElement('span');
      gutter.className = 'sorry-line-number';
      gutter.setAttribute('aria-hidden', 'true');
      gutter.textContent = number;
      row.append(gutter);
      if (number === (lineCount + 1) / 2) row.append(word);
      rows.append(row);
    }
    code.replaceChildren(rows);
  }

  function openSorry(trigger) {
    if (sorryVisible || printing || isQuietSlide()) return;
    sorryReturnFocus = trigger || document.activeElement;
    // Preserve the current panels and iframe. Only suspend their interaction.
    sorryInertState = Array.from(document.querySelectorAll('.reveal, .deckbar, .deck-controls, .talk-panel, .demo-panel'), element => [element, element.inert]);
    sorryInertState.forEach(([element]) => { element.inert = true; });
    sorryVisible = true;
    $('sorry-overlay').hidden = false;
    layoutSorry();
    document.querySelectorAll('[data-show-sorry]').forEach(button => button.setAttribute('aria-expanded', 'true'));
    $('sorry-overlay').focus({ preventScroll: true });
  }

  function closeSorry() {
    if (!sorryVisible) return;
    $('sorry-overlay').hidden = true;
    sorryVisible = false;
    sorryInertState.forEach(([element, inert]) => { if (element.isConnected) element.inert = inert; });
    sorryInertState = [];
    document.querySelectorAll('[data-show-sorry]').forEach(button => button.setAttribute('aria-expanded', 'false'));
    restoreFocus(sorryReturnFocus);
    sorryReturnFocus = null;
    scheduleInlineDemos();
  }

  function navigate(index) {
    closeIndex(false);
    Reveal.slide(Math.max(0, Math.min(slides.length - 1, index)));
  }

  function syncSlide() {
    const index = currentIndex();
    const slide = slides[index];
    if (!slide) return;
    document.body.classList.toggle('cover-slide-active', slide.classList.contains('cover-slide'));
    document.body.classList.toggle('quiet-slide-active', isQuietSlide());
    document.body.classList.remove('quiet-controls-visible');
    if (isQuietSlide()) {
      closeIndex(false);
      closeNotes(false);
      focusStage();
    }
    $('previous-slide').disabled = index === 0;
    $('next-slide').disabled = index === slides.length - 1;
    const nextSlide = slides[index + 1];
    const nextLabel = nextSlide && isAppendixDivider(nextSlide)
      ? (isReference(nextSlide) ? 'Ver referencias' : 'Ver diapositivas de respaldo')
      : 'Diapositiva siguiente';
    setIcon($('next-slide'), 'next', nextLabel, nextLabel + ' · →');
    $('slide-counter').hidden = isSeparator(slide);
    $('slide-counter').textContent = isSeparator(slide) ? '' : isAppendix(slide)
      ? `${slideLabel(slide)} · ${isReference(slide) ? 'referencia' : 'respaldo'}`
      : `${slideLabel(slide)} / ${numberedSlides.length - 1}`;
    $('slide-section').textContent = slideChapters.get(slide) || slide.dataset.block || (isAppendix(slide) ? (isReference(slide) ? 'Referencias' : 'Respaldos') : slideTitle(slide));
    $('index-content').querySelectorAll('[data-slide]').forEach(button => {
      if (Number(button.dataset.slide) === index) button.setAttribute('aria-current', 'step');
      else button.removeAttribute('aria-current');
    });
    const notes = slide.querySelector('aside.notes, .notes');
    $('notes-content').innerHTML = notes ? notes.innerHTML : '<p>Esta diapositiva no tiene notas.</p>';
    $('notes-content').scrollTop = 0;
    const time = slide.dataset.time;
    const notesLabel = isChapter(slide) ? `Parte ${slide.dataset.chapter}`
      : isAppendixDivider(slide) ? 'Separador' : slideLabel(slide);
    $('notes-slide-label').textContent = `${notesLabel} · ${slideTitle(slide)}${time ? ` · ${time}` : ''}`;
    syncInlineDemos();
  }

  function buildIndex() {
    const container = $('index-content');
    const archiveCover = slides.find(slide => slide.classList.contains('archive-cover'));
    const backupCount = appendixSlides.filter(slide => !isReference(slide)).length;
    const referenceCount = appendixSlides.filter(isReference).length;
    const totalSeconds = mainSlides.reduce((sum, slide) => sum + durationSeconds(slide.dataset.time), 0);
    const candidates = mainSlides.filter(slide => slide.classList.contains('candidate-slide'));
    const separatorCount = slides.filter(isSeparator).length;
    $('index-summary').textContent = archiveCover
      ? `${backupCount} respaldos · ${referenceCount} láminas de referencias · archivo completo de consulta`
      : `Portada + ${numberedSlides.length - 1} diapositivas${separatorCount ? ` · ${separatorCount} separadores` : ''}${candidates.length ? ` · ${candidates.length} candidata${candidates.length > 1 ? 's' : ''}` : ''}${totalSeconds ? ` · ${durationLabel(totalSeconds)} de exposición` : ''} · 5 min de preguntas`;
    const groups = [{ title: archiveCover ? 'Archivo completo' : 'Portada', entries: archiveCover ? [archiveCover] : [] }];
    if (archiveCover) $('index-title').textContent = 'Índice de respaldos y referencias';
    const explanation = document.querySelector('#index-panel .panel-explanation');
    const collectionLink = document.createElement('a');
    collectionLink.href = archiveCover ? 'charla_lean4.html#/cierre' : 'respaldos_lean4.html';
    collectionLink.textContent = archiveCover ? 'Volver a la charla' : 'Abrir el archivo completo de respaldos';
    collectionLink.target = '_blank';
    collectionLink.rel = 'noopener';
    if (archiveCover) {
      explanation.replaceChildren(collectionLink);
    } else {
      explanation.replaceChildren();
      explanation.hidden = true;
    }
    let chapterTitle = '';
    for (const slide of mainSlides) {
      const groupTitle = isChapter(slide)
        ? `Parte ${slide.dataset.chapter} · ${slideTitle(slide)}`
        : slide.dataset.indexGroup;
      if (groupTitle) {
        chapterTitle = groupTitle;
        groups.push({ title: chapterTitle, entries: [] });
      }
      groups[groups.length - 1].entries.push(slide);
      if (chapterTitle) slideChapters.set(slide, chapterTitle);
    }
    groups.push({ title: 'Referencias', entries: slides.filter(slide => isAppendix(slide) && isReference(slide)) });
    groups.push({ title: 'Respaldos', entries: slides.filter(slide => isAppendix(slide) && !isReference(slide) && slide !== archiveCover) });
    for (const group of groups) {
      if (!group.entries.length) continue;
      const heading = document.createElement('h3');
      heading.textContent = group.title;
      container.appendChild(heading);
      const list = document.createElement('ol');
      list.className = 'index-list';
      for (const slide of group.entries) {
        const item = document.createElement('li');
        const button = document.createElement('button');
        button.type = 'button';
        button.dataset.slide = String(slides.indexOf(slide));
        const number = document.createElement('span');
        number.className = 'index-number';
        number.textContent = slideLabel(slide);
        const title = document.createElement('span');
        title.className = 'index-slide-title';
        title.textContent = slideTitle(slide) + (slide.classList.contains('candidate-slide') ? ' · candidata' : '');
        const time = document.createElement('span');
        time.className = 'index-time';
        time.textContent = durationSeconds(slide.dataset.time) ? slide.dataset.time : (isSeparator(slide) ? '—' : '');
        if (isSeparator(slide)) button.classList.add('index-chapter');
        else button.appendChild(number);
        button.append(title, time);
        button.addEventListener('click', () => {
          navigate(Number(button.dataset.slide));
          restoreFocus($('toggle-index'));
        });
        item.appendChild(button);
        list.appendChild(item);
      }
      container.appendChild(list);
    }
    container.addEventListener('keydown', event => {
      const button = event.target.closest('button[data-slide]');
      if (!button || !['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) return;
      const buttons = Array.from(container.querySelectorAll('button[data-slide]'));
      let index = buttons.indexOf(button);
      if (event.key === 'ArrowDown') index = Math.min(index + 1, buttons.length - 1);
      if (event.key === 'ArrowUp') index = Math.max(index - 1, 0);
      if (event.key === 'Home') index = 0;
      if (event.key === 'End') index = buttons.length - 1;
      event.preventDefault();
      event.stopPropagation();
      buttons[index].focus();
    });
  }

  function getDemo(key) {
    const demos = window.LEAN_TALK_DEMOS || {};
    return Object.prototype.hasOwnProperty.call(demos, key) ? demos[key] : null;
  }

  function demoUrl(config) {
    if (config.url) return config.url;
    if (typeof config.code === 'string') {
      // Entorno local congelado: Lean 4.36.0 y commits de lean_local/lake-manifest.json.
      // Tener Mathlib instalada no la importa en los ejemplos iniciales.
      const project = config.project || LEAN_PROJECT;
      const initialView = ''; // La preferencia Infoview local no existe en el servicio público.
      return window.LEAN_TALK_PUBLIC.server + '/' + initialView + '#project=' + encodeURIComponent(project)
        + '&code=' + encodeURIComponent(config.code);
    }
    return null;
  }

  function registerOfflineButton(key, button) {
    if (!offlineButtons.has(key)) offlineButtons.set(key, []);
    offlineButtons.get(key).push(button);
    button.type = 'button';
    button.setAttribute('aria-controls', 'local-code-' + key);
    button.addEventListener('click', () => {
      if (offlineDemos.has(key)) offlineDemos.delete(key);
      else offlineDemos.add(key);
      const demo = demoPanels.get(key);
      if (demo) syncDemoMode(key, demo);
      syncOfflineButtons(key);
      scheduleInlineDemos();
    });
    syncOfflineButtons(key);
  }

  function syncOfflineButtons(key) {
    const offline = offlineDemos.has(key);
    for (const button of offlineButtons.get(key) || []) {
      const label = offline ? 'Ejecutar en Lean online' : 'Mostrar código de lectura';
      setIcon(button, offline ? 'next' : 'code', label, offline
        ? 'Ejecutar el ejemplo en Lean online (requiere conexión); conserva el editor al volver'
        : 'Mostrar el ejemplo inicial guardado en el HTML; no ejecuta Lean ni copia las ediciones del visor');
      button.setAttribute('aria-pressed', String(offline));
    }
  }

  function createLocalCode(key, config) {
    const pane = document.createElement('div');
    pane.id = 'local-code-' + key;
    pane.className = 'demo-local-code';
    pane.hidden = true;
    const note = document.createElement('div');
    note.className = 'demo-local-note';
    note.textContent = 'Código de lectura · pulsa ▶ para ejecutar en Lean online';
    const scroll = document.createElement('div');
    scroll.className = 'demo-local-scroll';
    scroll.tabIndex = 0;
    scroll.setAttribute('role', 'region');
    scroll.setAttribute('aria-label', 'Código sin conexión: ' + config.title);
    const numbers = document.createElement('pre');
    numbers.className = 'demo-local-numbers';
    numbers.setAttribute('aria-hidden', 'true');
    numbers.textContent = config.code.split('\n').map((_, i) => i + 1).join('\n');
    const pre = document.createElement('pre');
    pre.className = 'demo-local-source';
    const code = document.createElement('code');
    // Display-only colouring, with text nodes: never interpret Lean as HTML.
    // The exact prepared code stays embedded; no CDN, fetch or Lean server.
    const tokens = /--[^\n]*|\/-[\s\S]*?-\/|"(?:\\.|[^"\\])*"|#[A-Za-z_?]+|\b(?:import|namespace|end|section|variable|def|abbrev|structure|where|theorem|lemma|example|by|fun|if|then|else|intro|exact|rw|constructor|rfl|have|apply|refine|simp|norm_num|sorry)\b|:=|=>|→|∀|∃|←|⟨|⟩/g;
    let last = 0;
    for (const match of config.code.matchAll(tokens)) {
      code.appendChild(document.createTextNode(config.code.slice(last, match.index)));
      const token = document.createElement('span');
      const value = match[0];
      token.className = value.startsWith('--') || value.startsWith('/-') ? 'lean-comment'
        : value.startsWith('"') ? 'lean-string' : value === 'sorry' ? 'lean-sorry'
        : /^(?:[:=→∀∃←⟨⟩])/.test(value) ? 'lean-symbol' : 'lean-keyword';
      token.textContent = value;
      code.appendChild(token);
      last = match.index + value.length;
    }
    code.appendChild(document.createTextNode(config.code.slice(last)));
    pre.appendChild(code);
    scroll.append(numbers, pre);
    pane.append(note, scroll);
    return pane;
  }

  function positionLocalCode(demo) {
    const anchor = demo.config.offlineFocus;
    if (!anchor || !demo.localCode) return;
    const lines = demo.config.code.split('\n');
    const first = lines.findIndex(line => line.startsWith(anchor));
    const scroll = demo.localCode.querySelector('.demo-local-scroll');
    if (first < 0 || !scroll.clientHeight) return;
    const source = scroll.querySelector('.demo-local-source');
    const style = getComputedStyle(source);
    const lineHeight = parseFloat(style.lineHeight);
    const blockHeight = (lines.length - first) * lineHeight;
    // Leave room below the final block so it can be centred without omitting
    // any earlier code. Reopening the view keeps the user's scroll position.
    const endSpace = Math.max(parseFloat(style.paddingTop), (scroll.clientHeight - blockHeight) / 2);
    scroll.style.setProperty('--local-code-end-space', `${endSpace}px`);
    if (demo.localCode.dataset.positioned) return;
    scroll.scrollTop = parseFloat(style.paddingTop) + first * lineHeight
      + blockHeight / 2 - scroll.clientHeight / 2;
    demo.localCode.dataset.positioned = 'true';
  }

  function syncDemoMode(key, demo) {
    const offline = offlineDemos.has(key) && typeof demo.config.code === 'string';
    if (offline && !demo.localCode) {
      demo.localCode = createLocalCode(key, demo.config);
      demo.panel.appendChild(demo.localCode);
    }
    demo.panel.classList.toggle('demo-offline', offline);
    demo.frame.hidden = offline;
    if (demo.localCode) demo.localCode.hidden = !offline;
    if (demo.restart) demo.restart.hidden = offline;
    demo.subtitle.textContent = offline ? 'Código de lectura · sin ejecución · ▶ activa Lean online' : demo.config.subtitle || 'Página externa · requiere conexión';
    demo.help.textContent = offline
      ? 'Ejemplo preparado, de solo lectura. ▶ lo ejecuta en Lean online; ↗ lo abre en otra pestaña. El servicio público puede actualizar sus versiones. La copia de lectura no incluye las ediciones del editor.'
      : demo.config.help || 'Usa el botón superior para volver a la presentación. Si la página no carga, ábrela en una pestaña.';
    // Hiding a live iframe preserves its document, edits and cursor. Only load
    // it when the online view is requested; an offline-first visit needs no network.
    if (!offline && !demo.frame.hasAttribute('src') && !demo.frame.hasAttribute('srcdoc') && !demo.loadPending) {
      // Commit dimensions while visible before the first navigation. Stacks
      // chooses whether to create its Home graph from its initial viewport.
      demo.loadPending = true;
      requestAnimationFrame(() => {
        demo.loadPending = false;
        if (!demo.panel.hidden && !demo.frame.hidden && !demo.frame.hasAttribute('src') && !demo.frame.hasAttribute('srcdoc')) {
          demo.frame.getBoundingClientRect();
          if (demo.config.embeddedPdf) {
            const resource = $('embedded-pdf-' + demo.config.embeddedPdf);
            const bytes = Uint8Array.from(atob(resource.textContent.trim()), char => char.charCodeAt(0));
            // Load once, just like remote panels; hiding preserves the reader's scroll.
            demo.frame.srcdoc = new TextDecoder().decode(bytes);
          } else {
            demo.frame.src = demo.config.iframeUrl || demo.url;
          }
        }
      });
    }
    if (offline) positionLocalCode(demo);
    window.LEAN_TALK_PUBLIC.syncLabels(key, offline);
  }

  function setupOfflineDemos() {
    for (const [key, config] of Object.entries(window.LEAN_TALK_DEMOS || {})) {
      if (typeof config.code !== 'string') continue;
      staticDemos.delete(key);
      // La ejecución local sigue disponible aunque no haya conexión a Internet.
      if (!navigator.onLine) offlineDemos.add(key); // Lean online por defecto; lectura si se inicia sin conexión.
    }
    document.querySelectorAll('.slides .proof-inline-open[data-open-demo], .slides .basic-types-open[data-open-demo]').forEach(expand => {
      const key = expand.dataset.openDemo;
      if (!getDemo(key) || !inlineDemoHosts.has(key)) return;
      inlineControlKeys.add(key);
      for (const host of inlineDemoHosts.get(key)) {
        const labels = host.previousElementSibling?.classList.contains('lean-screen-labels')
          ? host.previousElementSibling : null;
        // The labelled introduction shares its header row with the controls.
        if (labels) continue;
        const anchor = host;
        if (anchor.previousElementSibling?.classList.contains('inline-controls-space')) continue;
        const space = document.createElement('div');
        space.className = 'inline-controls-space';
        space.setAttribute('aria-hidden', 'true');
        anchor.before(space);
      }
      // Controls belong to the persistent panel above the iframe, not Reveal's
      // slide layer underneath it. Keep any explanatory text in the old footer.
      const actions = expand.closest('.inline-demo-actions');
      expand.remove();
      if (actions && !actions.textContent.trim() && !actions.querySelector('button, a')) actions.remove();
    });
  }

  function setDemoBackgroundInert(inert) {
    document.querySelectorAll('.reveal, .deckbar, .deck-controls, .talk-panel').forEach(element => { element.inert = inert; });
  }

  function setDemoInline(demo, inline) {
    demo.panel.classList.toggle('demo-inline', inline);
    demo.panel.setAttribute('role', inline ? 'region' : 'dialog');
    if (inline) demo.panel.removeAttribute('aria-modal');
    else demo.panel.setAttribute('aria-modal', 'true');
    sendLeanMode(demo);
  }

  function sendLeanMode(demo, force = false) {
    if (new URL(demo.url, window.location.href).origin !== LEAN_SERVER) return;
    const inline = demo.panel.classList.contains('demo-inline');
    if (!force && demo.requestedMode === inline) return;
    demo.requestedMode = inline;
    demo.frame.contentWindow?.postMessage({ type: 'charla-lean-mode', inline }, LEAN_SERVER);
  }

  function scheduleInlineDemos() {
    if (inlineLayoutRequest) return;
    inlineLayoutRequest = requestAnimationFrame(() => {
      inlineLayoutRequest = 0;
      syncInlineDemos();
    });
  }

  function syncInlineDemos() {
    if (!started || sorryVisible) return;
    for (const [key, hosts] of inlineDemoHosts) {
      if (activeDemo === key) continue;
      // A persistent editor can appear on several slides or comparison views.
      // Select only its visible placeholder; never recreate or reload the iframe.
      const host = hosts.find(candidate =>
        candidate.closest('section.slide') === Reveal.getCurrentSlide()
        && !candidate.closest('[hidden]')
        && candidate.getBoundingClientRect().height > 0);
      const show = !!host && activeDemo === null && !printing
        && !document.documentElement.classList.contains('print-pdf')
        && !staticDemos.has(key);
      hosts.forEach(candidate => candidate.classList.toggle('inline-demo-active', show && candidate === host));
      let demo = demoPanels.get(key);
      if (!show) {
        if (demo) demo.panel.hidden = true;
        continue;
      }
      const config = getDemo(key);
      if (!config) continue;
      demo = demo || createDemoPanel(key, config);
      if (!demo) continue;
      // Position the existing panel over its slide placeholder. Never move or
      // recreate the iframe: its camera, selection and application state survive.
      const rect = host.getBoundingClientRect();
      const caption = host.querySelector('.city-caption');
      const bottom = caption ? caption.getBoundingClientRect().top : rect.bottom;
      const height = Math.max(1, bottom - rect.top);
      setDemoInline(demo, true);
      demo.panel.style.setProperty('--inline-left', `${rect.left}px`);
      demo.panel.style.setProperty('--inline-top', `${rect.top}px`);
      demo.panel.style.setProperty('--inline-width', `${rect.width}px`);
      demo.panel.style.setProperty('--inline-height', `${height}px`);
      const beforeHost = host.previousElementSibling;
      if (beforeHost?.classList.contains('lean-screen-labels')) {
        const title = beforeHost.getBoundingClientRect();
        const button = demo.panel.querySelector('.demo-inline-actions button');
        const buttonHeight = parseFloat(getComputedStyle(button).height);
        demo.panel.style.setProperty('--inline-controls-top', `${title.top + (title.height - buttonHeight) / 2}px`);
      } else if (beforeHost?.classList.contains('inline-controls-space')) {
        demo.panel.style.setProperty('--inline-controls-top', `${beforeHost.getBoundingClientRect().top}px`);
      }
      // An editor can follow the slide scale; Stacks retains its minimum canvas height.
      const editorScale = Number(host.dataset.inlineScale);
      const scale = editorScale > 0
        ? editorScale * rect.width / host.offsetWidth
        : Math.min(.75, height / 600);
      demo.panel.style.setProperty('--inline-scale', String(scale));
      let toolbarHeight = 0;
      if (demo.panel.classList.contains('demo-lean')) {
        // Local Lean hides its own navbar after the embed handshake. Keep a
        // crop for older installations and externally hosted Lean editors.
        const localLean = new URL(demo.url, window.location.href).origin === LEAN_SERVER;
        toolbarHeight = localLean && demo.embeddedMode === true ? 0
          : localLean ? 40 : (rect.width / scale < 960 ? 78 : 40);
      }
      const frameWidth = rect.width / scale;
      const frameHeight = height / scale + toolbarHeight;
      demo.panel.style.setProperty('--inline-frame-width', `${frameWidth}px`);
      demo.panel.style.setProperty('--inline-frame-height', `${frameHeight}px`);
      demo.panel.style.setProperty('--inline-frame-top', `${-toolbarHeight * scale}px`);
      // Attributes supply a real initial viewport even before CSS layout.
      demo.frame.width = String(Math.ceil(frameWidth));
      demo.frame.height = String(Math.ceil(frameHeight));
      demo.panel.inert = !$('index-panel').hidden || !$('notes-panel').hidden;
      demo.panel.hidden = false;
      syncDemoMode(key, demo);
    }
  }

  function createDemoPanel(key, config) {
    const url = demoUrl(config);
    if (!url) return null;
    const panel = document.createElement('section');
    panel.id = 'demo-' + key;
    panel.className = 'demo-panel';
    panel.classList.toggle('demo-lean', typeof config.code === 'string');
    panel.hidden = true;
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-modal', 'true');
    panel.setAttribute('aria-labelledby', 'title-' + key);
    const toolbar = document.createElement('div');
    toolbar.className = 'demo-toolbar';
    const heading = document.createElement('div');
    heading.className = 'demo-heading';
    const title = document.createElement('strong');
    title.id = 'title-' + key;
    title.textContent = config.title || 'Demostración';
    const subtitle = document.createElement('span');
    subtitle.textContent = config.subtitle || 'Página externa · requiere conexión';
    heading.append(title, subtitle);
    toolbar.appendChild(heading);
    const frame = document.createElement('iframe');
    frame.id = 'frame-' + key;
    frame.className = 'demo-frame';
    frame.title = config.title || 'Demostración externa';
    frame.setAttribute('allow', 'fullscreen; clipboard-write');
    frame.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
    let restart = null;
    if (typeof config.code === 'string') {
      const offline = document.createElement('button');
      offline.className = 'demo-offline-toggle';
      toolbar.appendChild(offline);
      registerOfflineButton(key, offline);
      restart = document.createElement('button');
      restart.type = 'button';
      restart.className = 'restart-button';
      restart.dataset.restart = key;
      setIcon(restart, 'restart', 'Restablecer ejemplo', 'Restablecer ejemplo: descarta las ediciones y carga el original');
      restart.addEventListener('click', () => {
        frame.removeAttribute('src');
        requestAnimationFrame(() => { frame.src = url; });
      });
      toolbar.appendChild(restart);
    }
    const external = document.createElement('a');
    external.dataset.external = key;
    external.href = config.url || url;
    external.target = '_blank';
    external.rel = 'noopener noreferrer';
    setIcon(external, 'external', 'Abrir en una pestaña', typeof config.code === 'string'
      ? 'Abrir el ejemplo inicial en una pestaña; no copia las ediciones de este panel'
      : 'Abrir esta página en una pestaña');
    const close = document.createElement('button');
    close.type = 'button';
    close.className = 'return-button';
    close.dataset.closeDemo = key;
    setIcon(close, 'return', 'Volver a las diapositivas', 'Volver a las diapositivas · Escape');
    close.addEventListener('click', closeDemo);
    const sorry = document.createElement('button');
    sorry.type = 'button';
    sorry.className = 'sorry-control sorry-button';
    sorry.dataset.showSorry = '';
    sorry.setAttribute('aria-expanded', 'false');
    sorry.setAttribute('aria-controls', 'sorry-overlay');
    sorry.setAttribute('aria-keyshortcuts', 'S');
    setIcon(sorry, 'question', 'Mostrar sorry', 'Mostrar sorry · S');
    sorry.addEventListener('click', () => openSorry(sorry));
    toolbar.append(external, sorry, close);
    const help = document.createElement('div');
    help.className = 'demo-help';
    help.textContent = config.help || 'Usa el botón superior para volver a la presentación. Si la página no carga, ábrela en una pestaña.';
    panel.append(toolbar, help, frame);
    if (inlineControlKeys.has(key)) {
      const controls = document.createElement('div');
      controls.className = 'demo-inline-actions';
      controls.setAttribute('role', 'group');
      controls.setAttribute('aria-label', 'Controles del visor');
      if (typeof config.code === 'string') {
        const offline = document.createElement('button');
        offline.dataset.offlineDemo = key;
        controls.appendChild(offline);
        registerOfflineButton(key, offline);
      }
      const expand = document.createElement('button');
      expand.type = 'button';
      expand.dataset.openDemo = key;
      setIcon(expand, 'expand', 'Ampliar', 'Ampliar el mismo visor; conserva su estado');
      expand.addEventListener('click', () => openDemo(key, expand));
      controls.appendChild(expand);
      panel.appendChild(controls);
    }
    // Keep every iframe outside Reveal's managed slide tree, including while hidden.
    document.body.appendChild(panel);
    const result = { panel, frame, close, url, config, subtitle, help, restart, localCode: null };
    frame.addEventListener('load', () => sendLeanMode(result, true));
    demoPanels.set(key, result);
    return result;
  }

  function openDemo(key, trigger) {
    const config = getDemo(key);
    if (!config) return;
    const demo = demoPanels.get(key) || createDemoPanel(key, config);
    if (!demo) return;
    demoReturnFocus = trigger || document.activeElement;
    closeNotes(false);
    closeIndex(false);
    for (const existing of demoPanels.values()) existing.panel.hidden = true;
    activeDemo = key;
    setDemoInline(demo, false);
    demo.panel.inert = false;
    demo.panel.hidden = false;
    syncDemoMode(key, demo);
    setDemoBackgroundInert(true);
    demo.close.focus({ preventScroll: true });
  }

  function closeDemo() {
    if (activeDemo === null) return;
    demoPanels.get(activeDemo).panel.hidden = true;
    activeDemo = null;
    setDemoBackgroundInert(false);
    syncInlineDemos();
    restoreFocus(demoReturnFocus);
  }

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      try { await navigator.clipboard.writeText(text); return; } catch { /* Use the local-file fallback below. */ }
    }
    const previous = document.activeElement;
    const area = document.createElement('textarea');
    area.value = text;
    area.style.cssText = 'position:fixed;left:0;top:0;opacity:0;';
    document.body.appendChild(area);
    try {
      area.focus();
      area.select();
      if (!document.execCommand('copy')) throw new Error('Clipboard unavailable');
    } finally {
      area.remove();
      restoreFocus(previous);
    }
  }

  async function copyDemo(key, button) {
    const config = getDemo(key);
    if (!config || typeof config.code !== 'string') return;
    const original = button.dataset.originalCopyLabel || actionLabel(button);
    button.dataset.originalCopyLabel = original;
    const status = button.closest('.action-row')?.querySelector('[data-copy-status], .copy-status') || $('interaction-status');
    try {
      await copyText(config.code);
      setIcon(button, 'check', 'Ejemplo copiado', 'Ejemplo copiado');
      status.textContent = 'Ejemplo copiado.';
    } catch {
      setIcon(button, 'warning', 'Copia manual: selecciona el código', 'Selecciona el código de la diapositiva para copiarlo');
      status.textContent = 'Selecciona el código de la diapositiva para copiarlo.';
    }
    clearTimeout(copyTimers.get(button));
    copyTimers.set(button, setTimeout(() => { setIcon(button, 'copy', original); }, 1800));
  }

  function handleKeyboard(event) {
    if (event.ctrlKey || event.metaKey || event.altKey || !(event.target instanceof Element)) return;
    const target = event.target;
    const key = event.key.toLowerCase();
    if (sorryVisible) {
      if (key === 's' || event.key === 'Escape') {
        event.preventDefault();
        event.stopPropagation();
        if (!event.repeat) closeSorry();
      } else if (event.key === 'Tab') {
        event.preventDefault();
        $('sorry-overlay').focus({ preventScroll: true });
      } else if (['ArrowRight', 'ArrowLeft', 'ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End', ' ', 'Enter'].includes(event.key)) {
        event.preventDefault();
        event.stopPropagation();
      }
      return;
    }
    const editable = target.closest('input, textarea, select, [contenteditable="true"]') || target.isContentEditable;
    const externalFocus = target.closest('iframe') || document.activeElement?.tagName === 'IFRAME';
    if (key === 's' && !editable && !externalFocus && !isQuietSlide()) {
      event.preventDefault();
      if (!event.repeat) openSorry();
      return;
    }
    if (activeDemo !== null) {
      if (event.key === 'Escape') { event.preventDefault(); closeDemo(); }
      // A cross-origin editor handles its own keys. The visible return button is always available.
      if (event.key === 'Tab') {
        const panel = demoPanels.get(activeDemo).panel;
        const focusable = Array.from(panel.querySelectorAll('button:not([disabled]), a[href], iframe, [tabindex="0"]'))
          .filter(element => !element.closest('[hidden]') && element.getClientRects().length > 0);
        if (event.shiftKey && document.activeElement === focusable[0]) {
          event.preventDefault();
          focusable[focusable.length - 1].focus();
        } else if (!event.shiftKey && document.activeElement === focusable[focusable.length - 1]) {
          event.preventDefault();
          focusable[0].focus();
        }
      }
      return;
    }
    if (event.key === 'Escape') {
      if (!$('index-panel').hidden) closeIndex();
      else if (!$('notes-panel').hidden) closeNotes();
      else if (isQuietSlide()) {
        event.preventDefault();
        const show = document.body.classList.toggle('quiet-controls-visible');
        if (show) $('toggle-index').focus({ preventScroll: true });
        else focusStage();
      }
      return;
    }
    if (editable) return;
    // Let the local code scroll without advancing the slide behind it.
    if (target.closest('.demo-local-scroll') && ['ArrowRight', 'ArrowLeft', 'ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End', ' '].includes(event.key)) return;
    if ([' ', 'Enter'].includes(event.key) && target.closest('button, a')) return;
    if (quietControlsHidden() && ['i', 'n'].includes(key)) return;
    if (key === 'i') { event.preventDefault(); toggleIndex(); return; }
    if (key === 'n') { event.preventDefault(); toggleNotes(); return; }
    if (key === 'f') { event.preventDefault(); toggleFullscreen(); return; }
    // Arrow, Space and Home/End keys within a side panel must not move the slides behind it.
    if (!$('index-panel').hidden || !$('notes-panel').hidden) return;
    if (['ArrowRight', 'PageDown', ' '].includes(event.key)) { event.preventDefault(); navigate(currentIndex() + 1); }
    if (['ArrowLeft', 'PageUp'].includes(event.key)) { event.preventDefault(); navigate(currentIndex() - 1); }
    if (event.key === 'Home') { event.preventDefault(); navigate(0); }
    if (event.key === 'End') { event.preventDefault(); navigate(slides.length - 1); }
  }

  function setupClosing() {
    const slide = $('cierre');
    const button = $('toggle-closing');
    if (!slide || !button) return;
    const showInvitation = show => {
      slide.classList.toggle('closing-invitation-visible', show);
      slide.querySelectorAll('[data-closing-view]').forEach(element => {
        const visible = (element.dataset.closingView === 'invitation') === show;
        element.setAttribute('aria-hidden', String(!visible));
        element.inert = !visible;
      });
      button.setAttribute('aria-expanded', String(show));
      button.setAttribute('aria-label', show
        ? 'Volver a la figura de Pitágoras'
        : 'Transformar la figura de Pitágoras en el código QR');
      button.title = show
        ? 'Volver a la figura y a la demostración de Pitágoras'
        : 'Transformar la figura en el QR y mostrar Gracias.';
    };
    button.addEventListener('click', () => {
      showInvitation(!slide.classList.contains('closing-invitation-visible'));
    });
    // Preserve the former slide link and the chosen view during ordinary navigation.
    const isInvitationHash = () => /^#\/?natural-number-game$/.test(window.location.hash);
    window.addEventListener('hashchange', () => {
      if (isInvitationHash()) showInvitation(true);
    });
    showInvitation(closingInvitationOnLoad || isInvitationHash());
  }

  function start() {
    if (started) return;
    started = true;
    Reveal.configure({ keyboard: false, touch: false });
    slides = Array.from(document.querySelectorAll('.reveal .slides section.slide'));
    mainSlides = slides.filter(slide => !isAppendix(slide));
    numberedSlides = mainSlides.filter(slide => !isChapter(slide));
    appendixSlides = slides.filter(slide => isAppendix(slide) && !isSeparator(slide));
    document.querySelectorAll('.slides img[data-src]').forEach(image => {
      if (!image.getAttribute('src')) image.src = image.dataset.src;
    });
    prepareActionIcons();
    setupClosing();
    syncFullscreenButton();
    buildIndex();
    $('previous-slide').addEventListener('click', () => navigate(currentIndex() - 1));
    $('next-slide').addEventListener('click', () => navigate(currentIndex() + 1));
    $('toggle-index').addEventListener('click', toggleIndex);
    $('close-index').addEventListener('click', () => closeIndex());
    $('toggle-notes').addEventListener('click', toggleNotes);
    $('close-notes').addEventListener('click', () => closeNotes());
    $('toggle-sorry').addEventListener('click', event => openSorry(event.currentTarget));
    $('sorry-overlay').addEventListener('click', event => {
      event.preventDefault();
      event.stopPropagation();
      closeSorry();
    });
    $('fullscreen').addEventListener('click', toggleFullscreen);
    document.addEventListener('fullscreenchange', syncFullscreenButton);
    document.addEventListener('fullscreenchange', scheduleInlineDemos);
    document.querySelectorAll('[data-inline-demo]').forEach(host => {
      const key = host.dataset.inlineDemo;
      if (!inlineDemoHosts.has(key)) inlineDemoHosts.set(key, []);
      inlineDemoHosts.get(key).push(host);
      if (!navigator.onLine) staticDemos.add(key);
    });
    document.querySelectorAll('[data-toggle-inline-demo]').forEach(button => {
      const key = button.dataset.toggleInlineDemo;
      const update = () => {
        const image = staticDemos.has(key);
        setIcon(button, image ? 'graph' : 'hide',
          image ? 'Mostrar diagrama interactivo' : 'Mostrar imagen de respaldo');
        button.setAttribute('aria-pressed', String(image));
      };
      update();
      button.addEventListener('click', () => {
        if (staticDemos.has(key)) staticDemos.delete(key);
        else staticDemos.add(key);
        update();
        syncInlineDemos();
      });
    });
    window.addEventListener('resize', scheduleInlineDemos);
    window.addEventListener('resize', layoutSorry);
    document.addEventListener('fullscreenchange', layoutSorry);
    new ResizeObserver(scheduleInlineDemos).observe(document.querySelector('.reveal'));
    Reveal.on('resize', scheduleInlineDemos);
    document.querySelectorAll('a.lean-online[data-open-demo]').forEach(link => {
      const config = getDemo(link.dataset.openDemo);
      if (!config) return;
      // The Quarto filter loads the source file into this link at render time.
      config.url = link.href;
      config.code = new URLSearchParams(new URL(link.href).hash.slice(1)).get('code');
    });
    setupOfflineDemos();
    document.querySelectorAll('[data-open-demo]').forEach(button => {
      button.addEventListener('click', event => {
        // Keep modified link clicks available for opening a separate tab.
        if (button.tagName === 'A' && (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey)) return;
        event.preventDefault();
        openDemo(button.dataset.openDemo, button);
      });
    });
    // Las notas se copian al panel al navegar; sus enlaces necesitan delegación.
    $('notes-content').addEventListener('click', event => {
      const link = event.target.closest('a[data-open-demo]');
      if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      openDemo(link.dataset.openDemo, $('toggle-notes'));
    });
    document.querySelectorAll('[data-copy-demo]').forEach(button => {
      button.addEventListener('click', () => copyDemo(button.dataset.copyDemo, button));
    });
    document.querySelectorAll('[data-inline-views]').forEach(group => {
      const tabs = Array.from(group.querySelectorAll('[role="tab"]'));
      const select = selected => {
        tabs.forEach(tab => {
          const active = tab === selected;
          tab.setAttribute('aria-selected', String(active));
          tab.tabIndex = active ? 0 : -1;
          $(tab.getAttribute('aria-controls')).hidden = !active;
        });
        // Reuse the persistent panels; switching tabs never changes iframe.src.
        scheduleInlineDemos();
      };
      tabs.forEach((tab, index) => {
        tab.addEventListener('click', () => select(tab));
        tab.addEventListener('keydown', event => {
          let next;
          if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
          if (event.key === 'ArrowLeft') next = (index + tabs.length - 1) % tabs.length;
          if (event.key === 'Home') next = 0;
          if (event.key === 'End') next = tabs.length - 1;
          if (next === undefined) return;
          event.preventDefault();
          event.stopPropagation();
          select(tabs[next]);
          tabs[next].focus({ preventScroll: true });
        });
      });
    });
    document.querySelectorAll('[data-toggle-target]').forEach(button => {
      const target = $(button.dataset.toggleTarget);
      if (!target) return;
      const initialLabel = actionLabel(button);
      button.setAttribute('aria-controls', target.id);
      button.setAttribute('aria-expanded', String(!target.hidden));
      button.addEventListener('click', () => {
        const show = target.hidden;
        target.hidden = !show;
        button.setAttribute('aria-expanded', String(show));
        const label = show
          ? (button.dataset.labelClose || 'Ocultar la idea')
          : (button.dataset.labelOpen || initialLabel);
        setIcon(button, show ? 'hide' : 'idea', label);
        scheduleInlineDemos();
      });
    });
    document.addEventListener('keydown', handleKeyboard);
    // Capture the current slide before a navigation button handles this click.
    // This prevents the click that enters the pause from advancing past it too.
    document.addEventListener('click', event => {
      if (sorryVisible || activeDemo !== null || !isQuietSlide() || !(event.target instanceof Element)) return;
      if (event.target.closest('button, a, input, textarea, select, [contenteditable], .deckbar, .deck-controls, .talk-panel, .demo-panel')) return;
      event.preventDefault();
      navigate(currentIndex() + 1);
    }, true);
    Reveal.on('slidechanged', syncSlide);
    syncSlide();
    window.__prototypeReady = true;
    window.__talkReady = true;
  }

  function ready() {
    if (!window.Reveal) { window.setTimeout(ready, 50); return; }
    if (Reveal.isReady()) start();
    else Reveal.on('ready', start);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ready);
  else ready();
})();
