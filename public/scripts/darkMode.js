document.documentElement.classList.toggle(
  'dark',
  localStorage.getItem('sakshamDarkMode') === 'dark' ||
  (!('sakshamDarkMode' in localStorage) &&
    window.matchMedia('(prefers-color-scheme: dark)').matches),
);
