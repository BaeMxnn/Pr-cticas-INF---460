class Persona
{
  constructor(nombre, edad, profesion)
  {
    this.nombre = nombre;
    this.edad = edad;
    this.profesion = profesion;
  }
}

const p1 = new Persona("Andrea", 20, "Estudiante de Informática");
const p2 = new Persona("Carlos", 24, "Desarrollador Web");
const p3 = new Persona("Lucía", 22, "Diseñadora UI");
console.log("1. Personas:", p1, p2, p3);

class Estudiante
{
  constructor(nombre, carrera, notaFinal)
  {
    this.nombre = nombre;
    this.carrera = carrera;
    this.notaFinal = notaFinal;
  }

  mostrarInformacion()
  {
    console.log(`2. Estudiante: ${this.nombre} | Carrera: ${this.carrera} | Nota final: ${this.notaFinal}`);
  }
}

const est1 = new Estudiante("Ana", "Ingeniería Informática", 85);
est1.mostrarInformacion();

class Producto
{
  constructor(nombre, precio, stock)
  {
    this.nombre = nombre;
    this.precio = precio;
    this.stock = stock;
  }

  mostrarProducto()
  {
    console.log(`3. Producto: ${this.nombre} | Precio: Bs ${this.precio} | Stock: ${this.stock}`);
  }

  actualizarPrecio(nuevoPrecio)
  {
    this.precio = nuevoPrecio;
  }

  actualizarStock(nuevoStock)
  {
    this.stock = nuevoStock;
  }
}

const prod1 = new Producto("Teclado mecánico", 220, 15);
prod1.mostrarProducto();
prod1.actualizarPrecio(195);
prod1.actualizarStock(12);
prod1.mostrarProducto();

class Vehiculo
{
  constructor(marca, modelo, anio)
  {
    this.marca = marca;
    this.modelo = modelo;
    this.anio = anio;
  }

  mostrarCaracteristicas()
  {
    console.log(`4. Vehículo: ${this.marca} ${this.modelo} (${this.anio})`);
  }
}

const v1 = new Vehiculo("Toyota", "Corolla", 2021);
const v2 = new Vehiculo("Hyundai", "Tucson", 2023);
const v3 = new Vehiculo("Nissan", "Sentra", 2020);
const v4 = new Vehiculo("Mazda", "CX-5", 2024);
v1.mostrarCaracteristicas();
v2.mostrarCaracteristicas();
v3.mostrarCaracteristicas();
v4.mostrarCaracteristicas();

class Rectangulo
{
  constructor(base, altura)
  {
    this.base = base;
    this.altura = altura;
  }

  calcularArea()
  {
    return this.base * this.altura;
  }

  calcularPerimetro()
  {
    return 2 * (this.base + this.altura);
  }
}

const rect = new Rectangulo(8, 5);
console.log("5. Área del rectángulo:", rect.calcularArea());
console.log("5. Perímetro del rectángulo:", rect.calcularPerimetro());

class CuentaBancaria
{
  constructor(titular, saldo = 0)
  {
    this.titular = titular;
    this.saldo = saldo;
  }

  depositar(monto)
  {
    if (monto <= 0)
    {
      console.log("6. Depósito inválido: el monto debe ser mayor a cero.");
      return;
    }
    this.saldo += monto;
    console.log(`6. Depósito de Bs ${monto} realizado. Nuevo saldo: Bs ${this.saldo}`);
  }

  retirar(monto)
  {
    if (monto <= 0)
    {
      console.log("6. Retiro inválido: el monto debe ser mayor a cero.");
      return;
    }
    if (monto > this.saldo)
    {
      console.log("6. Fondos insuficientes para retirar ese monto.");
      return;
    }
    this.saldo -= monto;
    console.log(`6. Retiro de Bs ${monto} realizado. Nuevo saldo: Bs ${this.saldo}`);
  }

  consultarSaldo()
  {
    console.log(`6. Titular: ${this.titular} | Saldo actual: Bs ${this.saldo}`);
    return this.saldo;
  }
}

const cuenta = new CuentaBancaria("Andrea", 500);
cuenta.consultarSaldo();
cuenta.depositar(250);
cuenta.retirar(900);
cuenta.retirar(200);
cuenta.consultarSaldo();

class Libro
{
  constructor(titulo, autor, disponible = true)
  {
    this.titulo = titulo;
    this.autor = autor;
    this.disponible = disponible;
  }

  prestar()
  {
    if (!this.disponible)
    {
      console.log(`7. "${this.titulo}" ya está prestado.`);
      return;
    }
    this.disponible = false;
    console.log(`7. Prestaste "${this.titulo}". Disponible: ${this.disponible}`);
  }

  devolver()
  {
    this.disponible = true;
    console.log(`7. Devolviste "${this.titulo}". Disponible: ${this.disponible}`);
  }
}

const libro1 = new Libro("JavaScript Eloquent", "Marijn Haverbeke");
libro1.prestar();
libro1.prestar();
libro1.devolver();
libro1.prestar();

class Calculadora
{
  sumar(a, b)
  {
    return a + b;
  }

  restar(a, b)
  {
    return a - b;
  }

  multiplicar(a, b)
  {
    return a * b;
  }

  dividir(a, b)
  {
    if (b === 0)
    {
      return "Error: no se puede dividir entre cero";
    }
    return a / b;
  }
}

const calc = new Calculadora();
console.log("8. Suma:", calc.sumar(12, 8));
console.log("8. Resta:", calc.restar(12, 8));
console.log("8. Multiplicación:", calc.multiplicar(12, 8));
console.log("8. División válida:", calc.dividir(12, 4));
console.log("8. División entre cero:", calc.dividir(12, 0));

class Empleado
{
  constructor(nombre, cargo, salario)
  {
    this.nombre = nombre;
    this.cargo = cargo;
    this.salario = salario;
  }

  mostrarInformacion()
  {
    console.log(`9. Empleado: ${this.nombre} | Cargo: ${this.cargo} | Salario mensual: Bs ${this.salario}`);
  }

  calcularSalarioAnual()
  {
    return this.salario * 12;
  }
}

const emp = new Empleado("María", "Analista de Sistemas", 4200);
emp.mostrarInformacion();
console.log("9. Salario anual:", emp.calcularSalarioAnual());

class Alumno
{
  constructor(nombre, notas)
  {
    this.nombre = nombre;
    this.notas = notas;
  }

  calcularPromedio()
  {
    const suma = this.notas.reduce((acc, nota) => acc + nota, 0);
    return suma / this.notas.length;
  }

  aprobo()
  {
    return this.calcularPromedio() >= 51;
  }
}

const alumno1 = new Alumno("Pedro", [65, 70, 58, 75]);
console.log("10. Promedio de Pedro:", alumno1.calcularPromedio());
console.log("10. Pedro aprobó:", alumno1.aprobo());

class CarritoCompras
{
  constructor()
  {
    this.productos = [];
  }

  agregarProducto(producto)
  {
    this.productos.push(producto);
  }

  eliminarProducto(nombreProducto)
  {
    this.productos = this.productos.filter((item) => item.nombre !== nombreProducto);
  }

  calcularTotal()
  {
    return this.productos.reduce((total, item) => total + item.precio * (item.cantidad || 1), 0);
  }
}

const carrito = new CarritoCompras();
carrito.agregarProducto({ nombre: "Mouse", precio: 80, cantidad: 1 });
carrito.agregarProducto({ nombre: "Audífonos", precio: 150, cantidad: 2 });
carrito.agregarProducto({ nombre: "Funda", precio: 45, cantidad: 1 });
console.log("11. Carrito con 3 productos:", carrito.productos, "Total:", carrito.calcularTotal());
carrito.eliminarProducto("Funda");
console.log("11. Carrito tras eliminar Funda:", carrito.productos, "Total:", carrito.calcularTotal());

class Pelicula
{
  constructor(titulo, genero, duracion)
  {
    this.titulo = titulo;
    this.genero = genero;
    this.duracion = duracion;
  }
}

const peliculas = [
  new Pelicula("Interestelar", "Ciencia ficción", 169),
  new Pelicula("Coraline", "Animación", 100),
  new Pelicula("El Padrino", "Drama", 175),
  new Pelicula("Amélie", "Romance", 122),
  new Pelicula("Ratatouille", "Animación", 111)
];

const peliculasLargas = peliculas.filter((peli) => peli.duracion > 120);
console.log("12. Películas de más de 120 minutos:", peliculasLargas);

class EquipoComputacion
{
  constructor(marca, procesador, memoriaRAM, precio)
  {
    this.marca = marca;
    this.procesador = procesador;
    this.memoriaRAM = memoriaRAM;
    this.precio = precio;
  }

  tieneMinimo16GB()
  {
    return this.memoriaRAM >= 16;
  }
}

const equipo1 = new EquipoComputacion("Asus", "Ryzen 7", 16, 6200);
const equipo2 = new EquipoComputacion("Lenovo", "Core i5", 8, 4100);
console.log("13. Equipo 1 tiene >= 16GB RAM:", equipo1.tieneMinimo16GB());
console.log("13. Equipo 2 tiene >= 16GB RAM:", equipo2.tieneMinimo16GB());

class Reserva
{
  constructor(cliente, fecha, estado = "pendiente")
  {
    this.cliente = cliente;
    this.fecha = fecha;
    this.estado = estado;
  }

  confirmar()
  {
    if (this.estado === "cancelada")
    {
      console.log(`14. No se puede confirmar la reserva de ${this.cliente} porque ya está cancelada.`);
      return;
    }
    this.estado = "confirmada";
    console.log(`14. Reserva confirmada para ${this.cliente} el ${this.fecha}.`);
  }

  cancelar()
  {
    this.estado = "cancelada";
    console.log(`14. Reserva cancelada para ${this.cliente}.`);
  }
}

const reserva1 = new Reserva("Valeria", "2026-12-15");
reserva1.cancelar();
reserva1.confirmar();

const reserva2 = new Reserva("Mateo", "2026-12-20");
reserva2.confirmar();

class EstudianteRegistro
{
  constructor(nombre, ru, carrera)
  {
    this.nombre = nombre;
    this.ru = ru;
    this.carrera = carrera;
  }
}

class SistemaEstudiantes
{
  constructor()
  {
    this.estudiantes = [];
  }

  registrar(nombre, ru, carrera)
  {
    const nuevo = new EstudianteRegistro(nombre, ru, carrera);
    this.estudiantes.push(nuevo);
  }

  mostrarTodos()
  {
    console.log("15. Estudiantes registrados:", this.estudiantes);
  }

  buscarPorRU(ru)
  {
    return this.estudiantes.find((est) => est.ru === ru) || null;
  }

  eliminarPorRU(ru)
  {
    this.estudiantes = this.estudiantes.filter((est) => est.ru !== ru);
  }
}

const sistema = new SistemaEstudiantes();
sistema.registrar("Andrea", "RU-101", "Ingeniería Informática");
sistema.registrar("Luis", "RU-102", "Ingeniería Informática");
sistema.registrar("Sofía", "RU-103", "Ingeniería Civil");
sistema.registrar("Diego", "RU-104", "Arquitectura");
sistema.registrar("Camila", "RU-105", "Ingeniería Informática");

sistema.mostrarTodos();
console.log("15. Buscar RU-103:", sistema.buscarPorRU("RU-103"));
sistema.eliminarPorRU("RU-102");
console.log("15. Después de eliminar RU-102:", sistema.estudiantes);