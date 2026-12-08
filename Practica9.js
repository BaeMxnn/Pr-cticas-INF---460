const usuariosEj1 = [
  { nombre: "Ana", activo: true },
  { nombre: "Luis", activo: false },
  { nombre: "Carlos", activo: true },
  { nombre: "María", activo: true },
  { nombre: "Pedro", activo: false }
];

const usuariosActivosEj1 = usuariosEj1.filter((u) => u.activo);
console.log("1. Usuarios activos:", usuariosActivosEj1);

const nombresUsuariosEj2 = usuariosEj1.map((u) => u.nombre);
console.log("2. Nombres de usuarios:", nombresUsuariosEj2);

const productosEj3 = [
  { nombre: "Laptop", precio: 4500 },
  { nombre: "Mouse", precio: 80 },
  { nombre: "Teclado", precio: 180 },
  { nombre: "Monitor", precio: 1500 },
  { nombre: "USB", precio: 60 }
];

const productosMenorIgual200 = productosEj3.filter((p) => p.precio <= 200);
console.log("3. Productos <= 200:", productosMenorIgual200);

const productosConDescuento = productosEj3.map((p) => ({
  nombre: p.nombre,
  precioOriginal: p.precio,
  precioConDescuento: p.precio * 0.9
}));
console.log("4. Productos con 10% de descuento:", productosConDescuento);

const monitorEncontrado = productosConDescuento.find((p) => p.nombre === "Monitor");
console.log("5. Monitor:", {
  nombre: monitorEncontrado.nombre,
  precioOriginal: monitorEncontrado.precioOriginal,
  precioConDescuento: monitorEncontrado.precioConDescuento
});

const carritoEj6 = [
  { producto: "Teclado", precio: 180, cantidad: 2 },
  { producto: "Mouse", precio: 80, cantidad: 1 },
  { producto: "Audífonos", precio: 250, cantidad: 3 }
];

const totalCarrito = carritoEj6.reduce((acc, item) => acc + (item.precio * item.cantidad), 0);
console.log("6. Costo total del carrito:", totalCarrito);

const inventario = [
  { nombre: "Laptop", stock: 5 },
  { nombre: "Mouse", stock: 0 },
  { nombre: "Teclado", stock: 10 },
  { nombre: "Monitor", stock: 0 },
  { nombre: "Webcam", stock: 3 }
];

const agotados = inventario.filter((item) => item.stock === 0);
console.log("7. Productos agotados:", agotados);

const hayAgotados = inventario.some((item) => item.stock === 0);
console.log("8.", hayAgotados ? "Existen productos agotados." : "Todos los productos tienen stock.");

const todosConStockEj9 = inventario.every((item) => item.stock >= 1);
console.log("9. Todos tienen al menos 1 unidad:", todosConStockEj9);

const estudiantes = [
  { nombre: "Ana", nota: 85 },
  { nombre: "Luis", nota: 48 },
  { nombre: "Carlos", nota: 72 },
  { nombre: "María", nota: 39 },
  { nombre: "Pedro", nota: 91 }
];

const aprobados = estudiantes.filter((est) => est.nota >= 51);
const nombresAprobados = aprobados.map((est) => est.nombre);
const pedro = estudiantes.find((est) => est.nombre === "Pedro");
console.log("10a. Estudiantes aprobados:", aprobados);
console.log("10b. Nombres de aprobados:", nombresAprobados);
console.log("10c. Buscar a Pedro:", pedro);

const sumaNotas = estudiantes.reduce((acc, est) => acc + est.nota, 0);
const promedioNotas = sumaNotas / estudiantes.length;
console.log("11. Suma total:", sumaNotas);
console.log("11. Promedio:", promedioNotas);

const carritoNombres = ["Mouse", "Teclado"];
carritoNombres.push("Monitor");
console.log("12. Carrito tras agregar Monitor:", [...carritoNombres]);
carritoNombres.push("Webcam");
console.log("12. Carrito tras agregar Webcam:", [...carritoNombres]);
carritoNombres.push("Audífonos");
console.log("12. Carrito tras agregar Audífonos:", [...carritoNombres]);

const retirado1 = carritoNombres.pop();
console.log("13. Primer producto retirado:", retirado1);
const retirado2 = carritoNombres.pop();
console.log("13. Segundo producto retirado:", retirado2);
console.log("13. Carrito final:", carritoNombres);

const usuariosEj14 = [
  { nombre: "Ana", edad: 22, activo: true },
  { nombre: "Luis", edad: 17, activo: true },
  { nombre: "Carlos", edad: 25, activo: false },
  { nombre: "María", edad: 30, activo: true }
];

const activosEj14 = usuariosEj14.filter((u) => u.activo);
const mayoresEdadEj14 = usuariosEj14.filter((u) => u.edad >= 18);
const carlosEj14 = usuariosEj14.find((u) => u.nombre === "Carlos");
const hayMenorEdad = usuariosEj14.some((u) => u.edad < 18);
const todosMayoresEdad = usuariosEj14.every((u) => u.edad >= 18);
const listaNombresEj14 = usuariosEj14.map((u) => u.nombre);

console.log("14a. Usuarios activos:", activosEj14);
console.log("14b. Usuarios mayores de edad:", mayoresEdadEj14);
console.log("14c. Usuario Carlos:", carlosEj14);
console.log("14d. Existe algún menor de edad:", hayMenorEdad);
console.log("14e. Todos son mayores de edad:", todosMayoresEdad);
console.log("14f. Lista de nombres:", listaNombresEj14);

const productosTienda = [
  { id: 1, nombre: "Laptop", categoria: "Computación", precio: 4500, stock: 5 },
  { id: 2, nombre: "Mouse", categoria: "Accesorios", precio: 80, stock: 12 },
  { id: 3, nombre: "Teclado", categoria: "Accesorios", precio: 180, stock: 0 },
  { id: 4, nombre: "Monitor", categoria: "Computación", precio: 1500, stock: 4 },
  { id: 5, nombre: "Webcam", categoria: "Accesorios", precio: 300, stock: 7 }
];

const disponiblesTienda = productosTienda.filter((p) => p.stock > 0);
const listaInterfaz = productosTienda.map((p) => ({ nombre: p.nombre, precio: p.precio }));
const productoId4 = productosTienda.find((p) => p.id === 4);
const algunSinStockTienda = productosTienda.some((p) => p.stock === 0);
const todosConStockTienda = productosTienda.every((p) => p.stock > 0);
const valorTotalTienda = productosTienda.reduce((acc, p) => acc + (p.precio * p.stock), 0);

let carritoTienda = [];
carritoTienda.push(productosTienda[0], productosTienda[1], productosTienda[3]);
const carritoAntesPop = carritoTienda.map((p) => p.nombre);
const productoQuitado = carritoTienda.pop();
const carritoDespuesPop = carritoTienda.map((p) => p.nombre);

const filtrarPorCategoria = (lista, categoria) => lista.filter((p) => p.categoria === categoria);
const aplicarCuponDescuento = (lista, porcentaje) => lista.map((p) => ({
  ...p,
  precioFinal: p.precio - (p.precio * porcentaje) / 100
}));

console.log("15A. Productos disponibles:", disponiblesTienda);
console.log("15B. Lista para interfaz:", listaInterfaz);
console.log("15C. Producto con id 4:", productoId4);
console.log("15D. Hay algún producto sin stock:", algunSinStockTienda);
console.log("15E. Todos tienen stock:", todosConStockTienda);
console.log("15F. Valor total del inventario:", valorTotalTienda);
console.log("15H. Carrito antes de pop:", carritoAntesPop);
console.log("15H. Producto quitado:", productoQuitado);
console.log("15H. Carrito después de pop:", carritoDespuesPop);
console.log("15I. Categoría Computación:", filtrarPorCategoria(productosTienda, "Computación"));
console.log("15I. Con 15% de descuento:", aplicarCuponDescuento(disponiblesTienda, 15));