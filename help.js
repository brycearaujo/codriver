const base = `${location.host}${location.pathname.replace(/help\.html$/, '')}`;
document.getElementById('uri').textContent = `${location.protocol}//${base}`;
document.getElementById('app').textContent = `webapp://${base}`;
document.getElementById('web').textContent = `${location.protocol}//${base}`;
// From the Home Screen app this page opens in iPhone's small browser, which cannot download. The app says so in the address, and the files then open in Safari.
if (location.hash.startsWith('#app-') || navigator.standalone) { document.querySelectorAll('a[download]').forEach((a) => { a.href = `x-safari-${a.href}`; a.removeAttribute('download'); }); if (location.hash.startsWith('#app-')) location.replace(location.hash.replace('app-', '')); }
