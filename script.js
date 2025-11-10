$(document).ready(function () {
  // Inicializar el modal de Bootstrap
  const modal = new bootstrap.Modal($('#modalReserva'));

  // Al hacer clic en cualquier botón "Reservar"
  $('.reservar-btn').click(function () {
    // Obtener el nombre de la película desde la card
    const pelicula = $(this).closest('.card').find('.card-title').text();
    // Insertar el nombre en el campo del formulario
    $('#pelicula').val(pelicula);
    // Mostrar el modal
    modal.show();
  });

  // Al enviar el formulario
  $('#formReserva').submit(function (e) {
    e.preventDefault();
    const nombre = $('#pelicula').val();
    alert('¡Reserva confirmada para "' + nombre + '"!');
    modal.hide();
    this.reset();
  });
});
