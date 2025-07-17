// Asignar servicio al abrir modal (reservaModal)
const reservaModal = document.getElementById('reservaModal');
if (reservaModal) {
  reservaModal.addEventListener('show.bs.modal', function (event) {
    const button = event.relatedTarget;
    const servicio = button.getAttribute('data-service');
    const inputServicio = reservaModal.querySelector('#servicio');
    inputServicio.value = servicio;
  });
}

// Mostrar popup de promoción al cargar
window.addEventListener('load', () => {
  const promoModal = new bootstrap.Modal(document.getElementById('promoModal'));
  promoModal.show();
  iniciarCountdown();
});

// Contador regresivo al 31 de julio
function iniciarCountdown() {
  const endDate = new Date('2025-07-31T23:59:59').getTime();
  const countdown = document.getElementById('countdown');

  const interval = setInterval(() => {
    const now = new Date().getTime();
    const distance = endDate - now;

    if (distance <= 0) {
      countdown.innerHTML = "¡La promoción terminó!";
      clearInterval(interval);
      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((distance / (1000 * 60)) % 60);
    const seconds = Math.floor((distance / 1000) % 60);

    countdown.innerHTML = `${days}d ${hours}h ${minutes}m ${seconds}s`;
  }, 1000);
}
// Confirmar reserva con mensaje de éxito
document.addEventListener('DOMContentLoaded', () => {
  const reservaForm = document.querySelector('#reservaModal form');
  if (reservaForm) {
    reservaForm.addEventListener('submit', function (e) {
      e.preventDefault();

      const nombre = document.getElementById('nombre').value;
      const telefono = document.getElementById('telefono').value;
      const fecha = document.getElementById('fecha').value;
      const servicio = document.getElementById('servicio').value;

      // Cerrar modal de reserva
      const reservaModalInstance = bootstrap.Modal.getInstance(document.getElementById('reservaModal'));
      reservaModalInstance.hide();

      // Mostrar mensaje de éxito
      mostrarAlerta('✅ Reserva hecha correctamente');

      // Mostrar boleto QR
      mostrarBoletoQR(nombre, telefono, fecha, servicio);

      // Limpiar formulario
      reservaForm.reset();
    });
  }
});

function mostrarAlerta(mensaje) {
  const alerta = document.createElement('div');
  alerta.className = 'alert alert-success alert-dismissible fade show position-fixed top-0 start-50 translate-middle-x mt-3 shadow';
  alerta.role = 'alert';
  alerta.style.zIndex = '1055';
  alerta.innerHTML = `
    ${mensaje}
    <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Cerrar"></button>
  `;
  document.body.appendChild(alerta);

  setTimeout(() => {
    alerta.classList.remove('show');
    alerta.classList.add('hide');
    setTimeout(() => alerta.remove(), 500);
  }, 3000);
}

function mostrarBoletoQR(nombre, telefono, fecha, servicio) {
  const detalle = `
    <strong>Nombre:</strong> ${nombre}<br>
    <strong>Teléfono:</strong> ${telefono}<br>
    <strong>Servicio:</strong> ${servicio}<br>
    <strong>Fecha:</strong> ${fecha}<br>
    <strong>Recuerda tomar captura al qr y mostrar al llegar a la barberia</strong>
  `;

  document.getElementById('boletoDetalle').innerHTML = detalle;

  // Generar QR con los datos
  const qr = new QRious({
    element: document.createElement('canvas'),
    value: `Reserva: ${nombre}, ${servicio}, ${fecha}, Tel: ${telefono}`,
    size: 200
  });

  const container = document.getElementById('qrCodeContainer');
  container.innerHTML = '';
  container.appendChild(qr.element);

  // Mostrar el modal del boleto
  const boletoModal = new bootstrap.Modal(document.getElementById('boletoModal'));
  boletoModal.show();
}




