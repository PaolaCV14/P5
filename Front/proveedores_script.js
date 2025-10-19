document.querySelectorAll('.toggle-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const details = btn.closest('.provider-card').querySelector('.provider-details');
    details.style.display = details.style.display === 'block' ? 'none' : 'block';
    btn.textContent = details.style.display === 'block' ? 'Ocultar detalles ▲' : 'Ver detalles ▼';
  });
});

const params = new URLSearchParams(window.location.search);
const serviceName = params.get('tipo') || 'Limpieza';
document.getElementById('service-name').textContent = serviceName;
