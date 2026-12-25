const base = `${location.host}${location.pathname.replace(/help\.html$/, '')}`;
document.getElementById('uri').textContent = `${location.protocol}//${base}`;
document.getElementById('app').textContent = `webapp://${base}`;
document.getElementById('web').textContent = `${location.protocol}//${base}`;
