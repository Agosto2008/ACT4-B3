import readlineSync from "readline-sync";
import { AuthController } from "./controllers/AuthController";
import { StockController } from "./controllers/StockController";

const authController = new AuthController();
const stockController = new StockController();

function mostrarMenuAcceso(): void {
  console.log("\n===== BIENVENIDO A LA TIENDA DE GIMNASIO =====");
  console.log("1. Iniciar sesión");
  console.log("2. Registrarse");
  console.log("3. Salir");
}

function registrar(): void {
  console.log("\n--- Registro de usuario ---");
  const correo = readlineSync.question("Correo (debe ser @gmail o @hotmail): ");
  const contrasena = readlineSync.question("Contraseña: ", { hideEchoBack: true });
  authController.registrar(correo, contrasena);
}

function login(): boolean {
  console.log("\n--- Inicio de sesión ---");
  const correo = readlineSync.question("Correo: ");
  const contrasena = readlineSync.question("Contraseña: ", { hideEchoBack: true });
  return authController.login(correo, contrasena);
}

function mostrarMenuStock(): void {
  console.log("\n===== MINI TIENDA DE GIMNASIO - STOCK =====");
  console.log("1. Agregar producto");
  console.log("2. Listar todos los productos");
  console.log("3. Buscar producto por ID");
  console.log("4. Actualizar producto");
  console.log("5. Eliminar producto");
  console.log("6. Cerrar sesión");
}

function iniciarMenuStock(): void {
  let cerrarSesion = false;
  while (!cerrarSesion) {
    mostrarMenuStock();
    const opcion = readlineSync.questionInt("\nElige una opción: ");
    switch (opcion) {
      case 1: {
        const nombre = readlineSync.question("Nombre del producto: ");
        const categoria = readlineSync.question("Categoría: ");
        const precio = readlineSync.questionFloat("Precio: ");
        const cantidad = readlineSync.questionInt("Cantidad en stock: ");
        stockController.crearProducto(nombre, categoria, precio, cantidad);
        break;
      }
      case 2: {
        stockController.mostrarTodos();
        break;
      }
      case 3: {
        const id = readlineSync.questionInt("ID del producto a buscar: ");
        stockController.buscarProducto(id);
        break;
      }
      case 4: {
        const id = readlineSync.questionInt("ID del producto a actualizar: ");
        const nombre = readlineSync.question("Nuevo nombre: ");
        const categoria = readlineSync.question("Nueva categoría: ");
        const precio = readlineSync.questionFloat("Nuevo precio: ");
        const cantidad = readlineSync.questionInt("Nueva cantidad: ");
        stockController.actualizarProducto(id, nombre, categoria, precio, cantidad);
        break;
      }
      case 5: {
        const id = readlineSync.questionInt("ID del producto a eliminar: ");
        stockController.eliminarProducto(id);
        break;
      }
      case 6: {
        console.log("\n🔒 Sesión cerrada.");
        cerrarSesion = true;
        break;
      }
      default: {
        console.log("\n⚠️  Opción inválida, intenta de nuevo.");
      }
    }
  }
}

function iniciar(): void {
  let salir = false;
  while (!salir) {
    mostrarMenuAcceso();
    const opcion = readlineSync.questionInt("\nElige una opción: ");
    switch (opcion) {
      case 1: {
        const sesionIniciada = login();
        if (sesionIniciada) {
          iniciarMenuStock();
        }
        break;
      }
      case 2: {
        registrar();
        break;
      }
      case 3: {
        console.log("\n👋 ¡Hasta luego!");
        salir = true;
        break;
      }
      default: {
        console.log("\n⚠️  Opción inválida, intenta de nuevo.");
      }
    }
  }
}

iniciar();
