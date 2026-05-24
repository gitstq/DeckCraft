import type { Slide } from '../types';
import { themes } from './themes';

/**
 * Generate a self-contained HTML file from slides and a theme.
 * The exported HTML includes all styles and scripts inline so it can
 * be opened independently in any browser.
 */
export function exportToHTML(
  slides: Slide[],
  themeId: string,
): string {
  const theme = themes.find((t) => t.id === themeId) || themes[0];

  const slidesHTML = slides
    .map(
      (slide, i) => `
    <section class="slide ${i === 0 ? 'active' : ''}" data-index="${i}">
      ${slide.html}
    </section>`,
    )
    .join('\n');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>DeckCraft Presentation</title>
  <style>
    ${getExportStyles(theme.className)}
  </style>
</head>
<body class="${theme.className}">
  <div id="presentation">
    ${slidesHTML}
    <div class="progress-bar"><div class="progress-fill" id="progress"></div></div>
    <div class="slide-counter" id="counter">1 / ${slides.length}</div>
  </div>
  <script>
    ${getExportScript(slides.length)}
  </script>
</body>
</html>`;
}

/**
 * Trigger PDF export by opening a print dialog.
 * The caller should call this after applying print-friendly styles.
 */
export function exportToPDF(): void {
  window.print();
}

/**
 * Get the CSS styles for the exported HTML file.
 */
function getExportStyles(themeClass: string): string {
  return `
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      overflow: hidden;
      background: #1a1a2e;
    }
    #presentation {
      width: 100vw;
      height: 100vh;
      position: relative;
    }
    .slide {
      position: absolute;
      top: 0; left: 0;
      width: 100%; height: 100%;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      padding: 60px 80px;
      opacity: 0;
      transition: opacity 0.3s ease;
      overflow-y: auto;
    }
    .slide.active { opacity: 1; }
    .slide h1 { font-size: 3em; margin-bottom: 0.5em; }
    .slide h2 { font-size: 2.2em; margin-bottom: 0.4em; }
    .slide h3 { font-size: 1.6em; margin-bottom: 0.3em; }
    .slide p { font-size: 1.3em; line-height: 1.6; max-width: 800px; }
    .slide ul, .slide ol { font-size: 1.2em; line-height: 1.8; max-width: 700px; }
    .slide pre { background: rgba(0,0,0,0.3); padding: 20px; border-radius: 8px; max-width: 900px; overflow-x: auto; }
    .slide code { font-family: 'Fira Code', monospace; font-size: 0.9em; }
    .slide blockquote { border-left: 4px solid; padding-left: 20px; font-style: italic; font-size: 1.2em; }
    .slide table { border-collapse: collapse; font-size: 1.1em; }
    .slide th, .slide td { border: 1px solid rgba(255,255,255,0.2); padding: 10px 20px; }
    .slide th { font-weight: bold; }
    .slide img { max-width: 80%; max-height: 60vh; border-radius: 8px; }
    .slide hr { width: 60%; margin: 1em auto; }
    .progress-bar {
      position: fixed; bottom: 0; left: 0; width: 100%; height: 4px;
      background: rgba(255,255,255,0.1);
    }
    .progress-fill { height: 100%; background: #6c63ff; transition: width 0.3s ease; }
    .slide-counter {
      position: fixed; bottom: 16px; right: 24px;
      color: rgba(255,255,255,0.5); font-size: 14px;
    }

    /* Theme: Default */
    body.theme-default { background: #ffffff; }
    body.theme-default .slide { color: #2d3436; }
    body.theme-default .slide h1, body.theme-default .slide h2 { color: #6c63ff; }
    body.theme-default .slide pre { background: #f8f9fa; }
    body.theme-default .slide blockquote { border-color: #6c63ff; color: #636e72; }
    body.theme-default .slide th { background: #6c63ff; color: white; }
    body.theme-default .slide td { border-color: #dfe6e9; }
    body.theme-default .slide hr { border-color: #dfe6e9; }
    body.theme-default .progress-fill { background: #6c63ff; }
    body.theme-default .slide-counter { color: #636e72; }

    /* Theme: Dark */
    body.theme-dark { background: #1a1a2e; }
    body.theme-dark .slide { color: #e0e0e0; }
    body.theme-dark .slide h1, body.theme-dark .slide h2 { color: #e94560; }
    body.theme-dark .slide pre { background: rgba(0,0,0,0.4); }
    body.theme-dark .slide blockquote { border-color: #e94560; color: #a0a0a0; }
    body.theme-dark .slide th { background: #e94560; color: white; }
    body.theme-dark .slide td { border-color: rgba(255,255,255,0.1); }
    body.theme-dark .slide hr { border-color: rgba(255,255,255,0.1); }
    body.theme-dark .progress-fill { background: #e94560; }
    body.theme-dark .slide-counter { color: rgba(255,255,255,0.4); }

    /* Theme: Ocean */
    body.theme-ocean { background: #0a1628; }
    body.theme-ocean .slide { color: #c8d6e5; }
    body.theme-ocean .slide h1, body.theme-ocean .slide h2 { color: #48dbfb; }
    body.theme-ocean .slide pre { background: rgba(0,0,0,0.3); }
    body.theme-ocean .slide blockquote { border-color: #48dbfb; color: #8395a7; }
    body.theme-ocean .slide th { background: #48dbfb; color: #0a1628; }
    body.theme-ocean .slide td { border-color: rgba(72,219,251,0.2); }
    body.theme-ocean .slide hr { border-color: rgba(72,219,251,0.2); }
    body.theme-ocean .progress-fill { background: #48dbfb; }
    body.theme-ocean .slide-counter { color: rgba(200,214,229,0.4); }

    /* Theme: Forest */
    body.theme-forest { background: #1b2a1b; }
    body.theme-forest .slide { color: #d4e7c5; }
    body.theme-forest .slide h1, body.theme-forest .slide h2 { color: #7bc67e; }
    body.theme-forest .slide pre { background: rgba(0,0,0,0.3); }
    body.theme-forest .slide blockquote { border-color: #7bc67e; color: #a3b899; }
    body.theme-forest .slide th { background: #7bc67e; color: #1b2a1b; }
    body.theme-forest .slide td { border-color: rgba(123,198,126,0.2); }
    body.theme-forest .slide hr { border-color: rgba(123,198,126,0.2); }
    body.theme-forest .progress-fill { background: #7bc67e; }
    body.theme-forest .slide-counter { color: rgba(212,231,197,0.4); }

    /* Theme: Sunset */
    body.theme-sunset { background: #2d1b2e; }
    body.theme-sunset .slide { color: #f0d9da; }
    body.theme-sunset .slide h1, body.theme-sunset .slide h2 { color: #ff6b6b; }
    body.theme-sunset .slide pre { background: rgba(0,0,0,0.3); }
    body.theme-sunset .slide blockquote { border-color: #ff6b6b; color: #c4a0a1; }
    body.theme-sunset .slide th { background: #ff6b6b; color: #2d1b2e; }
    body.theme-sunset .slide td { border-color: rgba(255,107,107,0.2); }
    body.theme-sunset .slide hr { border-color: rgba(255,107,107,0.2); }
    body.theme-sunset .progress-fill { background: #ff6b6b; }
    body.theme-sunset .slide-counter { color: rgba(240,217,218,0.4); }

    @media print {
      .slide { position: relative !important; opacity: 1 !important; page-break-after: always; height: 100vh; }
      .progress-bar, .slide-counter { display: none; }
    }
  `;
}

/**
 * Get the JavaScript for the exported HTML file.
 */
function getExportScript(totalSlides: number): string {
  return `
    let current = 0;
    const slides = document.querySelectorAll('.slide');
    const progress = document.getElementById('progress');
    const counter = document.getElementById('counter');

    function showSlide(index) {
      slides.forEach((s, i) => s.classList.toggle('active', i === index));
      const pct = ((index + 1) / ${totalSlides}) * 100;
      progress.style.width = pct + '%';
      counter.textContent = (index + 1) + ' / ${totalSlides}';
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        if (current < ${totalSlides - 1}) { current++; showSlide(current); }
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        if (current > 0) { current--; showSlide(current); }
      } else if (e.key === 'Escape') {
        window.close();
      }
    });

    showSlide(0);
  `;
}
