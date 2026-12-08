const saludar = (nombre) => `Hola ${nombre}, bienvenido a la materia de INF - 460.`;
console.log("1.", saludar("Carlos"));

const sumar = (a, b) => a + b;
const restar = (a, b) => a - b;
const multiplicar = (a, b) => a * b;
const dividir = (a, b) => (b !== 0 ? a / b : "No se puede dividir entre 0");

console.log("2. Suma:", sumar(10, 5));
console.log("2. Resta:", restar(10, 5));
console.log("2. Multiplicación:", multiplicar(10, 5));
console.log("2. División:", dividir(10, 5));

const esPar = (numero) => numero % 2 === 0;
console.log("3. 4 es par:", esPar(4));
console.log("3. 7 es par:", esPar(7));
console.log("3. 0 es par:", esPar(0));
console.log("3. 15 es par:", esPar(15));
console.log("3. 22 es par:", esPar(22));

const numerosEj4 = [2, 4, 6, 8, 10];
const porSiete = numerosEj4.map((n) => n * 7);
console.log("4. Multiplicados por 7:", porSiete);

const nombres = ["ana", "carlos", "maria", "juan", "lucia"];
const enMayusculas = nombres.map((nombre) => nombre.toUpperCase());
console.log("5. Nombres en mayúsculas:", enMayusculas);

const numerosEj6 = [5, 12, 8, 20, 3, 15, 30, 7];
const mayoresA10 = numerosEj6.filter((n) => n > 10);
console.log("6. Mayores que 10:", mayoresA10);

const estudiantes = [
  { nombre: "Ana", nota: 85 },
  { nombre: "Luis", nota: 45 },
  { nombre: "Carlos", nota: 70 },
  { nombre: "María", nota: 55 },
  { nombre: "Juan", nota: 90 }
];
const aprobados = estudiantes.filter((est) => est.nota >= 51);
console.log("7. Estudiantes aprobados:", aprobados);

const productosEj8 = [
  { id: 1, nombre: "Teclado", precio: 150 },
  { id: 2, nombre: "Mouse", precio: 80 },
  { id: 3, nombre: "Monitor", precio: 1200 },
  { id: 4, nombre: "Audífonos", precio: 250 }
];
const productoId3 = productosEj8.find((prod) => prod.id === 3);
console.log("8. Producto con id 3:", productoId3);

const estudianteCarlos = estudiantes.find((est) => est.nombre === "Carlos");
console.log("9. Estudiante Carlos:", estudianteCarlos);

const edades = [15, 17, 19, 21, 16];
const hayMayorEdad = edades.some((edad) => edad >= 18);
console.log("10. Hay al menos un mayor de edad:", hayMayorEdad);

const notas = [65, 70, 80, 90, 55];
const todosAprobaron = notas.every((nota) => nota >= 51);
console.log("11. Todos aprobaron (original):", todosAprobaron);

notas[1] = 40;
const todosAprobaronModificado = notas.every((nota) => nota >= 51);
console.log("11. Todos aprobaron (con nota modificada):", todosAprobaronModificado);

const lenguajes = ["HTML", "CSS", "JavaScript"];
console.log("12. Lenguajes antes:", [...lenguajes]);
lenguajes.push("React", "Vue", "Angular");
console.log("12. Lenguajes después:", lenguajes);

const tecnologias = ["HTML", "CSS", "JavaScript", "React", "Node.js"];
console.log("13. Tecnologías original:", [...tecnologias]);
const eliminado1 = tecnologias.pop();
console.log("13. Primer elemento eliminado:", eliminado1);
const eliminado2 = tecnologias.pop();
console.log("13. Segundo elemento eliminado:", eliminado2);
console.log("13. Tecnologías final:", tecnologias);

const precios = [100, 250, 50, 300, 150];
const sumaTotalPrecios = precios.reduce((acum, precio) => acum + precio, 0);
console.log("14. Suma total de precios:", sumaTotalPrecios);

const productosInventario = [
  { nombre: "Teclado", precio: 150, stock: 10 },
  { nombre: "Mouse", precio: 80, stock: 0 },
  { nombre: "Monitor", precio: 1200, stock: 5 },
  { nombre: "Audífonos", precio: 250, stock: 8 },
  { nombre: "Webcam", precio: 300, stock: 0 }
];

const conStock = productosInventario.filter((p) => p.stock > 0);
console.log("15a. Productos con stock:", conStock);

const nombresConStock = conStock.map((p) => p.nombre);
console.log("15b. Nombres de productos disponibles:", nombresConStock);

const prodMonitor = productosInventario.find((p) => p.nombre === "Monitor");
console.log("15c. Producto Monitor:", prodMonitor);

const haySinStock = productosInventario.some((p) => p.stock === 0);
console.log("15d. Existe algún producto sin stock:", haySinStock);

const todosConStock = productosInventario.every((p) => p.stock > 0);
console.log("15e. Todos los productos tienen stock:", todosConStock);

const valorTotalInventario = productosInventario.reduce((total, p) => total + (p.precio * p.stock), 0);
console.log("15f. Valor total del inventario:", valorTotalInventario);