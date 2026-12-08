class Persona
{
  constructor(nombre, edad)
  {
    this.nombre = nombre;
    this.edad = edad;
  }
}

class Estudiante extends Persona
{
  constructor(nombre, edad, carrera)
  {
    super(nombre, edad);
    this.carrera = carrera;
  }

  mostrarInfo()
  {
    console.log(`1. Estudiante: ${this.nombre} | Edad: ${this.edad} | Carrera: ${this.carrera}`);
  }
}

const est1 = new Estudiante("Sofía", 20, "Ingeniería Informática");
const est2 = new Estudiante("Luis", 21, "Ingeniería Informática");
const est3 = new Estudiante("Camila", 19, "Ingeniería Civil");
est1.mostrarInfo();
est2.mostrarInfo();
est3.mostrarInfo();

class PersonaCI
{
  constructor(nombre, ci)
  {
    this.nombre = nombre;
    this.ci = ci;
  }
}

class Docente extends PersonaCI
{
  constructor(nombre, ci, esp, salario)
  {
    super(nombre, ci);
    this.esp = esp;
    this.salario = salario;
  }

  mostrarDatos()
  {
    console.log(`2. Docente: ${this.nombre} | CI: ${this.ci} | Esp: ${this.esp} | Salario: Bs ${this.salario}`);
  }
}

const doc1 = new Docente("Carlos Mendoza", "7894512 PT", "Desarrollo Web", 5500);
doc1.mostrarDatos();

class Vehiculo
{
  constructor(marca, modelo, vel)
  {
    this.marca = marca;
    this.modelo = modelo;
    this.vel = vel;
  }
}

class Auto extends Vehiculo
{
  constructor(marca, modelo, vel, puertas)
  {
    super(marca, modelo, vel);
    this.puertas = puertas;
  }

  mostrarCarac()
  {
    console.log(`3. Automóvil: ${this.marca} ${this.modelo} | Vel: ${this.vel} km/h | Puertas: ${this.puertas}`);
  }
}

class Moto extends Vehiculo
{
  constructor(marca, modelo, vel, cil)
  {
    super(marca, modelo, vel);
    this.cil = cil;
  }

  mostrarCarac()
  {
    console.log(`3. Motocicleta: ${this.marca} ${this.modelo} | Vel: ${this.vel} km/h | Cilindrada: ${this.cil} cc`);
  }
}

const auto1 = new Auto("Toyota", "Yaris", 180, 4);
const moto1 = new Moto("Yamaha", "MT-03", 170, 321);
auto1.mostrarCarac();
moto1.mostrarCarac();

class Animal
{
  constructor(nombre, edad)
  {
    this.nombre = nombre;
    this.edad = edad;
  }

  hacerSonido()
  {
    console.log("4. El animal hace un sonido.");
  }
}

class Perro extends Animal
{
  hacerSonido()
  {
    console.log(`4. ${this.nombre} (${this.edad} años) dice: ¡Guau guau!`);
  }
}

class Gato extends Animal
{
  hacerSonido()
  {
    console.log(`4. ${this.nombre} (${this.edad} años) dice: ¡Miau!`);
  }
}

const perro1 = new Perro("Rocky", 3);
const gato1 = new Gato("Michi", 2);
perro1.hacerSonido();
gato1.hacerSonido();

class Empleado
{
  constructor(nombre, salBase)
  {
    this.nombre = nombre;
    this.salBase = salBase;
  }
}

class Gerente extends Empleado
{
  constructor(nombre, salBase, bono)
  {
    super(nombre, salBase);
    this.bono = bono;
  }

  calcSalTotal()
  {
    return this.salBase + this.bono;
  }
}

const ger1 = new Gerente("Valeria", 4800, 1200);
console.log(`5. Gerente ${ger1.nombre} - Salario total: Bs ${ger1.calcSalTotal()}`);

class Producto
{
  constructor(nombre, precio)
  {
    this.nombre = nombre;
    this.precio = precio;
  }
}

class ProdElec extends Producto
{
  constructor(nombre, precio, garMeses)
  {
    super(nombre, precio);
    this.garMeses = garMeses;
  }

  mostrarInfo()
  {
    console.log(`6. Producto: ${this.nombre} | Precio: Bs ${this.precio} | Garantía: ${this.garMeses} meses`);
  }
}

const prod1 = new ProdElec("Monitor 24\"", 1450, 12);
prod1.mostrarInfo();

class Cuenta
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
      console.log("7. El monto a depositar debe ser mayor que cero.");
      return;
    }
    this.saldo += monto;
    console.log(`7. Depósito de Bs ${monto}. Saldo de ${this.titular}: Bs ${this.saldo}`);
  }

  retirar(monto)
  {
    if (monto <= 0)
    {
      console.log("7. El monto a retirar debe ser mayor que cero.");
      return;
    }
    if (monto > this.saldo)
    {
      console.log("7. Saldo insuficiente para el retiro.");
      return;
    }
    this.saldo -= monto;
    console.log(`7. Retiro de Bs ${monto}. Saldo de ${this.titular}: Bs ${this.saldo}`);
  }
}

class CuentaAhorro extends Cuenta
{
  constructor(titular, saldo, tasa)
  {
    super(titular, saldo);
    this.tasa = tasa;
  }

  calcInteres()
  {
    return (this.saldo * this.tasa) / 100;
  }
}

const ahorro1 = new CuentaAhorro("Sofía", 1000, 5);
ahorro1.depositar(500);
ahorro1.retirar(300);
console.log(`7. Intereses generados (${ahorro1.tasa}%): Bs ${ahorro1.calcInteres()}`);

class Figura
{
  calcArea()
  {
    return 0;
  }
}

class Circulo extends Figura
{
  constructor(radio)
  {
    super();
    this.radio = radio;
  }

  calcArea()
  {
    return Math.PI * this.radio * this.radio;
  }
}

class Rectangulo extends Figura
{
  constructor(base, alt)
  {
    super();
    this.base = base;
    this.alt = alt;
  }

  calcArea()
  {
    return this.base * this.alt;
  }
}

const circ1 = new Circulo(4);
const rect1 = new Rectangulo(6, 5);
console.log("8. Área del círculo:", circ1.calcArea().toFixed(2));
console.log("8. Área del rectángulo:", rect1.calcArea());

class Usuario
{
  constructor(nombre, correo, pass)
  {
    this.nombre = nombre;
    this.correo = correo;
    this.pass = pass;
  }
}

class Admin extends Usuario
{
  constructor(nombre, correo, pass)
  {
    super(nombre, correo, pass);
  }

  gestionarUsuarios()
  {
    console.log(`9. Admin ${this.nombre} (${this.correo}) está gestionando usuarios.`);
  }
}

class Cliente extends Usuario
{
  constructor(nombre, correo, pass)
  {
    super(nombre, correo, pass);
  }

  realizarCompra()
  {
    console.log(`9. Cliente ${this.nombre} (${this.correo}) realizó una compra.`);
  }
}

const adm1 = new Admin("Lucía", "lucia@app.com", "1234");
const adm2 = new Admin("Mateo", "mateo@app.com", "5678");
const cli1 = new Cliente("Camila", "camila@correo.com", "abcd");
const cli2 = new Cliente("Diego", "diego@correo.com", "efgh");
adm1.gestionarUsuarios();
adm2.gestionarUsuarios();
cli1.realizarCompra();
cli2.realizarCompra();

class Transporte
{
  constructor(cap, velMax)
  {
    this.cap = cap;
    this.velMax = velMax;
  }
}

class Autobus extends Transporte
{
  constructor(cap, velMax, cantPasaj)
  {
    super(cap, velMax);
    this.cantPasaj = cantPasaj;
  }

  hayAsientos()
  {
    const disp = this.cantPasaj < this.cap;
    console.log(`10. Pasajeros: ${this.cantPasaj}/${this.cap} | Asientos disponibles: ${disp}`);
    return disp;
  }
}

const bus1 = new Autobus(40, 100, 28);
const bus2 = new Autobus(30, 90, 30);
bus1.hayAsientos();
bus2.hayAsientos();

class Notif
{
  constructor(msg, dest)
  {
    this.msg = msg;
    this.dest = dest;
  }

  enviar()
  {
    console.log("11. Enviando notificación...");
  }
}

class NotifEmail extends Notif
{
  enviar()
  {
    console.log(`11. [Email] Para: ${this.dest} | Mensaje: "${this.msg}"`);
  }
}

class NotifSMS extends Notif
{
  enviar()
  {
    console.log(`11. [SMS] Al número: ${this.dest} | Texto: "${this.msg}"`);
  }
}

const nEmail = new NotifEmail("Tu pedido está en camino", "cliente@ejemplo.com");
const nSMS = new NotifSMS("Código de verificación: 4829", "+59170000000");
nEmail.enviar();
nSMS.enviar();

class Comp
{
  constructor(id, visible = true)
  {
    this.id = id;
    this.visible = visible;
  }

  mostrar()
  {
    this.visible = true;
    console.log(`12. Componente ${this.id} visible: ${this.visible}`);
  }

  ocultar()
  {
    this.visible = false;
    console.log(`12. Componente ${this.id} visible: ${this.visible}`);
  }
}

class Boton extends Comp
{
  constructor(id, visible, texto, color)
  {
    super(id, visible);
    this.texto = texto;
    this.color = color;
  }

  mostrarInfo()
  {
    console.log(`12. Botón [${this.id}] -> Texto: "${this.texto}" | Color: ${this.color} | Visible: ${this.visible}`);
  }

  cambiarTexto(nuevoTxt)
  {
    this.texto = nuevoTxt;
  }
}

const btn1 = new Boton("btn-comprar", true, "Comprar ahora", "rosa");
btn1.mostrarInfo();
btn1.cambiarTexto("Agregar al carrito");
btn1.ocultar();
btn1.mostrarInfo();

class UsuPerfil
{
  constructor(nombre, correo)
  {
    this.nombre = nombre;
    this.correo = correo;
  }
}

class PerfilUsu extends UsuPerfil
{
  constructor(nombre, correo, bio, rol)
  {
    super(nombre, correo);
    this.bio = bio;
    this.rol = rol;
  }

  presentarDatos()
  {
    console.log(`13. Perfil: ${this.nombre} (${this.rol}) | Correo: ${this.correo} | Bio: "${this.bio}"`);
  }

  modificarBio(nuevaBio)
  {
    this.bio = nuevaBio;
  }
}

const perf1 = new PerfilUsu("Camila", "camila@dev.io", "Estudiante de INF-460", "Editora");
perf1.presentarDatos();
perf1.modificarBio("Amante del diseño front-end y la programación");
perf1.presentarDatos();

class Pago
{
  constructor(monto, moneda)
  {
    if (monto <= 0)
    {
      throw new Error("El monto del pago debe ser mayor que cero.");
    }
    this.monto = monto;
    this.moneda = moneda;
  }

  procesarPago()
  {
    console.log(`14. Procesando pago de ${this.monto} ${this.moneda}`);
  }
}

class PagoTarj extends Pago
{
  constructor(monto, moneda, ult4Dig)
  {
    super(monto, moneda);
    this.ult4Dig = ult4Dig;
  }

  procesarPago()
  {
    console.log(`14. Pago con tarjeta terminada en ****${this.ult4Dig} por ${this.monto} ${this.moneda} aprobado.`);
  }
}

class PagoTransf extends Pago
{
  constructor(monto, moneda, numRef)
  {
    super(monto, moneda);
    this.numRef = numRef;
  }

  procesarPago()
  {
    console.log(`14. Pago por transferencia (Ref: ${this.numRef}) por ${this.monto} ${this.moneda} registrado.`);
  }
}

const pago1 = new PagoTarj(120, "BOB", "4821");
const pago2 = new PagoTransf(250, "BOB", "TRF-99812");
pago1.procesarPago();
pago2.procesarPago();

class PersSist
{
  constructor(nombre, ci, fechaNac)
  {
    this.nombre = nombre;
    this.ci = ci;
    this.fechaNac = fechaNac;
  }

  getTipo()
  {
    return "Persona";
  }

  mostrarDetalle()
  {
    console.log(`[${this.getTipo()}] ${this.nombre} | CI: ${this.ci} | Nac: ${this.fechaNac}`);
  }
}

class EstuSist extends PersSist
{
  constructor(nombre, ci, fechaNac, carrera, sem)
  {
    super(nombre, ci, fechaNac);
    this.carrera = carrera;
    this.sem = sem;
  }

  getTipo()
  {
    return "Estudiante";
  }

  cursarMat(mat)
  {
    console.log(`15. ${this.nombre} está cursando ${mat} en ${this.sem}° semestre.`);
  }

  mostrarDetalle()
  {
    console.log(`15. [${this.getTipo()}] ${this.nombre} | CI: ${this.ci} | Nac: ${this.fechaNac} | Carrera: ${this.carrera} | Semestre: ${this.sem}`);
  }
}

class DocSist extends PersSist
{
  constructor(nombre, ci, fechaNac, mat, aniosExp)
  {
    super(nombre, ci, fechaNac);
    this.mat = mat;
    this.aniosExp = aniosExp;
  }

  getTipo()
  {
    return "Docente";
  }

  dictarClase()
  {
    console.log(`15. ${this.nombre} dicta la materia de ${this.mat} (${this.aniosExp} años de experiencia).`);
  }

  mostrarDetalle()
  {
    console.log(`15. [${this.getTipo()}] ${this.nombre} | CI: ${this.ci} | Nac: ${this.fechaNac} | Materia: ${this.mat} | Exp: ${this.aniosExp} años`);
  }
}

class AdminSist extends PersSist
{
  constructor(nombre, ci, fechaNac, area, turno)
  {
    super(nombre, ci, fechaNac);
    this.area = area;
    this.turno = turno;
  }

  getTipo()
  {
    return "Administrativo";
  }

  gestTramite(tramite)
  {
    console.log(`15. ${this.nombre} (${this.area}, turno ${this.turno}) atiende el trámite: ${tramite}.`);
  }

  mostrarDetalle()
  {
    console.log(`15. [${this.getTipo()}] ${this.nombre} | CI: ${this.ci} | Nac: ${this.fechaNac} | Área: ${this.area} | Turno: ${this.turno}`);
  }
}

class SistInst
{
  constructor()
  {
    this.personas = [];
  }

  registrar(pers)
  {
    this.personas.push(pers);
  }

  mostrarTodos()
  {
    this.personas.forEach((p) => p.mostrarDetalle());
  }
}

const sist = new SistInst();
sist.registrar(new EstuSist("Sofía", "10548210 PT", "2006-09-19", "Ingeniería Informática", 4));
sist.registrar(new EstuSist("Marco", "8421903 PT", "2005-03-11", "Ingeniería Informática", 5));
sist.registrar(new DocSist("Ing. Rojas", "4125896 PT", "1982-07-22", "INF-460", 12));
sist.registrar(new DocSist("Lic. Morales", "5236987 PT", "1988-11-04", "Bases de Datos", 8));
sist.registrar(new AdminSist("Elena Quispe", "6398521 PT", "1990-01-15", "Kardex", "Mañana"));
sist.registrar(new AdminSist("Jorge Mamani", "7412589 PT", "1985-06-30", "Archivo", "Tarde"));

sist.mostrarTodos();
sist.personas[0].cursarMat("INF-460");
sist.personas[2].dictarClase();
sist.personas[4].gestTramite("Matrícula universitaria");