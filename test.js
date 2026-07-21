const {
  generarPaginaPrincipal,
  indiceContenidos,
  indexJSON,
  obtenerRutas,
  obtenerRutaPorId,
  obtenerRutasPorDificultad,
  mostrarIndice
} = require('./index.js');

// Mostrar índice en consola
mostrarIndice();

console.log("\n==========================================");
console.log("🔍 RUTAS POR DIFICULTAD - BAJA:");
console.log(obtenerRutasPorDificultad("Baja"));

console.log("\n==========================================");
console.log("📍 RUTA CON ID 1:");
console.log(obtenerRutaPorId(1));

console.log("\n==========================================");
console.log("📋 TODAS LAS RUTAS:");
console.log(obtenerRutas());