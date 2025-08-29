// --- Mock de datos (podés editarlo para probar) ---
const DATA = {
  clientes: [
    {
      dni: "12345678",
      nombre: "María",
      apellido: "Pérez",
      pedidos: [
        {
          codigoProducto: "ART-2025-001",
          detalleProducto: "Cartera de cuero Roma Bordó",
          estado: "En camino al local",
          vendedora: "Laura G.",
          fechaCompra: "2025-08-12"
        }
      ],
      reparaciones: [
        {
          codigoProducto: "VAL-XL-009",
          detalleProducto: "Valija rígida 28'' Negro",
          estado: "En servicio técnico",
          fechaToma: "2025-08-10",
          fechaEstimada: "2025-08-28",
          vendedora: "Sofía M."
        }
      ]
    }
  ]
};

// --- UI: mostrar/ocultar vistas ---
function mostrarVista(tipo) {
  document.querySelectorAll(".vista").forEach(v => (v.style.display = "none"));
  const vista = document.getElementById("vista-" + tipo);
  if (vista) vista.style.display = "block";

  // foco en input
  const inputId = tipo === "pedidos" ? "dniPedidos" : "dniReparaciones";
  const input = document.getElementById(inputId);
  if (input) input.focus();
}

// --- Búsqueda por DNI (tipo = 'pedido' | 'reparacion') ---
function buscarPorDNI(tipo) {
  const inputId = tipo === "pedido" ? "dniPedidos" : "dniReparaciones";
  const outId   = tipo === "pedido" ? "resultadosPedidos" : "resultadosReparaciones";

  const dni = (document.getElementById(inputId).value || "").trim();
  const contenedor = document.getElementById(outId);
  contenedor.innerHTML = "";

  if (!/^\d+$/.test(dni)) {
    contenedor.innerHTML = `<p>Ingresá un DNI válido (solo números).</p>`;
    return;
  }

  const cliente = DATA.clientes.find(c => (c.dni || "").trim() === dni);
  if (!cliente) {
    contenedor.innerHTML = `<p>No encontramos datos para ese DNI.</p>`;
    return;
  }

  const lista = cliente[tipo + "s"] || []; // pedidos o reparaciones
  if (!lista.length) {
    contenedor.innerHTML = `<p>No hay registros.</p>`;
    return;
  }

  lista.forEach(item => {
    const div = document.createElement("div");
    div.className = "tarjeta";
    div.innerHTML = `
      <p><strong>Cliente:</strong> ${cliente.nombre} ${cliente.apellido}</p>
      <p><strong>Código:</strong> ${item.codigoProducto || "-"}</p>
      <p><strong>Detalle:</strong> ${item.detalleProducto || "-"}</p>
      <p><strong>Estado:</strong> ${item.estado || "-"}</p>
      ${item.vendedora ? `<p><strong>Vendedora:</strong> ${item.vendedora}</p>` : ""}
      ${item.fechaCompra ? `<p><strong>Fecha compra:</strong> ${item.fechaCompra}</p>` : ""}
      ${item.fechaToma ? `<p><strong>Fecha toma:</strong> ${item.fechaToma}</p>` : ""}
      ${item.fechaEstimada ? `<p><strong>Fecha estimada:</strong> ${item.fechaEstimada}</p>` : ""}
    `;
    contenedor.appendChild(div);
  });
}

// Enter para buscar
document.addEventListener("keydown", (e) => {
  if (e.key !== "Enter") return;
  const pedidosVisible = document.getElementById("vista-pedidos").style.display === "block";
  if (pedidosVisible) buscarPorDNI("pedido"); else buscarPorDNI("reparacion");
});

// Al cargar, mostrar Home (sin vistas) o la de Pedidos por defecto
window.addEventListener("DOMContentLoaded", () => {
  // mostrás una u otra según prefieras:
  // mostrarVista('pedidos');
});