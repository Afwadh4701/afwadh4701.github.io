// Small interface symbols share one stroke and respond to text colour.
const paths={
  chat:'M5 3h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-8l-6 4v-4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2M8 8h8M8 12h5',
  pin:'M19 10c0 5-7 12-7 12S5 15 5 10a7 7 0 1 1 14 0M15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
  pdf:'M5 2h9l5 5v15H5zM14 2v6h5M9 12h6M9 16h5',
  copy:'M9 9h12v12H9zM5 15H3V3h12v2',
  menu:'M3 8h18M3 16h18', close:'M5 5l14 14M5 19 19 5',
  search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6',
  linkedin:'M3 3h18v18H3zM7.5 10v7m0-10v.1m4 9.9v-7m0 3a3 3 0 0 1 6 0v4',
  github:'M9 21v-3c0-.8.2-1.5.6-2-3.7-.5-6.1-2-6.1-6 0-1.1.4-2.4 1.4-3.4C4.6 5.7 4.4 4.7 5 3c1.9 0 3.1 1.1 4 1.5a11 11 0 0 1 6 0C16 4 17.3 3 19 3c.6 1.7.4 2.7.1 3.6 1 1 1.4 2.3 1.4 3.4 0 4-2.4 5.5-6.1 6 .4.5.6 1.2.6 2v3M9 19c-5 1-4-2-7-3',
  grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  rover:'M3 15V9h18v6M8 16h8M8 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0M22 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0M10 9V5h4v4',
  terrain:'M2 17l6-11 4 7 4-5 6 9H2zM9 17l3-4',
  results:'M3 4h18v16H3ZM3 9h18M3 14h18M10 4v16',
  vision:'M3 8V3h5M16 3h5v5M21 16v5h-5M8 21H3v-5M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0',
  fan:'M12 9c-5-1-5-7 0-7q5 0 2 7M15 12c1-5 7-5 7 0q0 5-7 2M12 15c5 1 5 7 0 7q-5 0-2-7M9 12c-1 5-7 5-7 0q0-5 7-2M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
  shape:'M9 2h6v7h7v6h-7v7H9v-7H2V9h7z', epuck:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M3 9h4v6H3M21 9h-4v6h4M10 7l2-2 2 2M10 19h4',
  food:'M3 4v16M3 20h18M6 14h3v3H6zM10 9h3v3h-3zM16 4h3v3h-3zM16 13h3v3h-3z',
  gantry:'M2 20h20M4 20V4h16v16M4 7h16M12 7v5m-3 3v-3h6v3M8 20v-3h8v3'
};
module.exports = key => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"><path d="${paths[key]}"/></svg>`;
