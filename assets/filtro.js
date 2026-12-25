function filtrar(t) {
  t = t.toLowerCase();
  document.querySelectorAll('tbody tr').forEach(tr => {
    tr.style.display = tr.textContent.toLowerCase().includes(t) ? '' : 'none';
  });
}

document.getElementById('busca').addEventListener('input', function (e) {
  filtrar(e.target.value);
});
