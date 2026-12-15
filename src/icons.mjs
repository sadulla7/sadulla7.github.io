const icons = {
  moon: '<path d="M20.7 14.3A9 9 0 0 1 9.6 3.2a9 9 0 1 0 11.1 11.1Z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 1v4m0 14v4M1 12h4m14 0h4M4 4l3 3m10 10 3 3M4 20l3-3M17 7l3-3"/>',
  arrow: '<path d="M4 12h16m-7-7 7 7-7 7"/>',
  upRight: '<path d="M5 19 19 5M6 5h13v13"/>',
  down: '<path d="M12 3v18M4 13l8 8 8-8"/>',
  menu: '<path d="M2 8h20M2 16h20"/>',
  close: '<path d="M5 5l14 14m0-14L5 19"/>',
  reset:
    '<circle cx="12" cy="12" r="7.7"/><path d="M12 1v5m0 12v5M1 12h5m12 0h5"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/>',
  location:
    '<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.8"/>',
  pause: '<path stroke-width="3.8" d="M8 5v14m8-14v14"/>',
  play: '<path fill="currentColor" d="M7 4 19 12 7 20Z"/>',
  drag: '<path d="M18 18c-2.4 1-4.9 1.6-7.5 1.4C5 19 2 16 2 12s4-7 10-7 10 3 10 7c0 1.8-.4 2.6-1 3.4M16 13l3.5 4.5L15 21"/>',
  gallery:
    '<path fill="currentColor" stroke="none" d="M2 2h8.5v8.5H2zm11.5 0H22v8.5h-8.5zM2 13.5h8.5V22H2zm11.5 0H22V22h-8.5z"/>',
  list: '<path d="M2 5h20M2 12h20M2 19h20" stroke-width="2.3"/>',
  GitHub:
    '<path stroke="none" fill="currentColor" d="M12 .9a11.35 11.35 0 0 0-3.6 22.12c.57.11.78-.24.78-.55l-.01-2.1c-3.14.69-3.81-1.34-3.81-1.34-.51-1.31-1.26-1.65-1.26-1.65-1.03-.7.08-.69.08-.69 1.13.08 1.73 1.16 1.73 1.16 1.01 1.73 2.66 1.23 3.3.94.1-.73.4-1.23.72-1.51-2.51-.28-5.15-1.26-5.15-5.6 0-1.24.44-2.25 1.16-3.05-.12-.28-.51-1.44.11-3 0 0 .95-.3 3.12 1.16a11 11 0 0 1 5.68 0c2.16-1.46 3.11-1.16 3.11-1.16.62 1.56.23 2.72.11 3a4.4 4.4 0 0 1 1.16 3.05c0 4.35-2.65 5.31-5.17 5.59.41.35.77 1.04.77 2.1l-.01 3.1c0 .31.21.66.78.55A11.35 11.35 0 0 0 12 .9Z"/>',
  LinkedIn:
    '<path stroke="none" fill="currentColor" fill-rule="evenodd" d="M3.5 1.5h17a2 2 0 0 1 2 2v17a2 2 0 0 1-2 2h-17a2 2 0 0 1-2-2v-17a2 2 0 0 1 2-2ZM5 9h3v10H5zm1.5-5A1.75 1.75 0 1 0 6.5 7.5 1.75 1.75 0 1 0 6.5 4Zm4 5h2.9v1.4c.52-.97 1.6-1.65 3-1.65 3.1 0 3.6 2 3.6 4.66V19h-3v-5c0-1.19-.04-2.58-1.63-2.58-1.64 0-1.87 1.22-1.87 2.5V19h-3Z"/>',
};
export const icon = (name) =>
  `<svg class="icon i-${name}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">${icons[name]}</svg>`;
export const mark = `<svg viewBox="0 0 78 40" aria-hidden="true" class="mark"><g fill="currentColor" transform="translate(7 2) skewX(-11)"><path d="M31 0H11Q0 0 0 11q0 10 10 10h9q3 0 3 3t-3 3H1v9h19q11 0 11-11T21 14h-9q-3 0-3-2.5T12 9h19Z"/><path d="M33 0h10v14L55 0h12L51 17l14 19H53L43 22v14H33Z"/></g><path fill="#ff481e" d="M67 29h10v9H67z"/></svg>`;
