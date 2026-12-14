// Applies the saved theme before first paint (external file so a strict CSP can block inline scripts).
try {
  if (localStorage.getItem('theme') === 'light') document.documentElement.classList.remove('dark')
} catch (e) {}
