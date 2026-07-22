const factura = {
  numero: 648276,
  fecha: "22/7/2026",
  cliente: "adriana",
  cedula: "1754050274",
  email: "encaladaadriana@gmail.com",
  rutas: [
    {
      nombre: "Reserva Ecológica El Ángel",
      precio: 40
    }
  ],
  total: 40,
  ruc: "1790123456001"
};

function calcularFactura(factura) {
  factura.subtotal = factura.rutas.reduce((sum, ruta) => sum + ruta.precio, 0);
  factura.iva = +(factura.subtotal * 0.15).toFixed(2);
  factura.total = +(factura.subtotal + factura.iva).toFixed(2);
  return factura;
}

function renderFactura(factura) {
  const contenedor = document.getElementById("factura-detalles");
  if (!contenedor) return;

  contenedor.innerHTML = `
    <h2>Factura #${factura.numero}</h2>
    <p>Fecha: ${factura.fecha}</p>
    <p>Cliente: ${factura.cliente}</p>
    <p>Cédula: ${factura.cedula}</p>
    <p>Email: ${factura.email}</p>
    <p>RUC: ${factura.ruc}</p>

    <h3>Rutas compradas</h3>
    <ul>
      ${factura.rutas.map(ruta => `
        <li>${ruta.nombre} - $${ruta.precio.toFixed(2)}</li>
      `).join("")}
    </ul>

    <p>Subtotal: $${factura.subtotal.toFixed(2)}</p>
    <p>IVA 15%: $${factura.iva.toFixed(2)}</p>
    <p><strong>Total: $${factura.total.toFixed(2)}</strong></p>
  `;
}

document.addEventListener("DOMContentLoaded", () => {
  const facturaCalculada = calcularFactura(factura);
  renderFactura(facturaCalculada);
});