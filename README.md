# ACT4-B3
Esta es la actividad 4 del bimetre 3 de taller 

# Documentación del Proyecto: Mini Tienda de Gimnasio (CRUD en TypeScript)

**Nombre del proyecto:** Tarea4-2024330-CRUD
**Curso:** TypeScript
**Grado:** 5to Perito en Informática
**Lenguaje:** TypeScript
**Entorno de ejecución:** Node.js

---

## 1. Objetivo del proyecto

El objetivo de este proyecto es implementar un sistema de consola en TypeScript que simule el stock de una tienda de artículos de gimnasio. El sistema debe permitir:

- Registrar un usuario y iniciar sesión antes de poder usar el sistema.
- Realizar un CRUD completo (Crear, Leer, Actualizar, Eliminar) sobre los productos del stock.
- Interactuar con el usuario a través de un menú en consola.

Para desarrollarlo, apliqué una arquitectura por capas (entidades, servicios y controladores), que es una forma ordenada de organizar el código separando responsabilidades: qué son los datos, quién los maneja, y quién conecta esa lógica con lo que el usuario ve en pantalla.

---

## 2. Tecnologías y librerías utilizadas

| Herramienta | Uso |
|---|---|
| **TypeScript** | Lenguaje principal del proyecto, agrega tipado estático sobre JavaScript |
| **Node.js** | Entorno donde se ejecuta el programa |
| **ts-node** | Permite ejecutar archivos `.ts` directamente, sin tener que compilarlos primero a `.js` |
| **readline-sync** | Librería para leer datos que el usuario escribe en la consola (nombre, precio, correo, etc.) de forma sincrónica, es decir, el programa espera a que el usuario responda antes de continuar |

---

## 3. Estructura de carpetas

Organicé el proyecto siguiendo el patrón de capas **Entity → Service → Controller**, muy usado en el desarrollo de software porque separa responsabilidades y hace el código más fácil de mantener:

```
Tarea4-2024330-CRUD/
├── package.json          -> Configuración del proyecto y dependencias
├── tsconfig.json          -> Configuración del compilador de TypeScript
└── src/
    ├── entities/
    │   ├── Producto.ts     -> Define la forma de un producto
    │   └── Usuario.ts      -> Define la forma de un usuario
    ├── services/
    │   ├── StockService.ts -> Lógica del CRUD de productos
    │   └── AuthService.ts  -> Lógica de registro e inicio de sesión
    ├── controllers/
    │   ├── StockController.ts -> Conecta el menú con StockService
    │   └── AuthController.ts  -> Conecta el menú con AuthService
    └── index.ts             -> Punto de entrada del programa (menús)
```

### ¿Por qué separé el código en estas 3 capas?

- **Entities (entidades):** solo describen la "forma" de los datos, no hacen nada por sí solas. Son como un molde.
- **Services (servicios):** aquí vive toda la lógica real del negocio: agregar, buscar, actualizar, eliminar, validar. Es el cerebro del sistema.
- **Controllers (controladores):** son el puente entre el menú de consola y los servicios. No guardan datos ni deciden reglas de negocio, solo llaman al servicio correspondiente y muestran el resultado (mensajes de éxito o error).

Esta separación permite que, si en el futuro yo quisiera cambiar de consola a una página web, solo tendría que cambiar los controladores, y toda la lógica de `services` seguiría funcionando igual.

---

## 4. Explicación de cada archivo

### 4.1 `entities/Producto.ts`

```ts
export interface Producto {
  id: number;
  nombre: string;
  categoria: string;
  precio: number;
  cantidad: number;
}
```

Defino una **interfaz** (`interface`) llamada `Producto`. Una interfaz en TypeScript no genera código, solo le dice al compilador "todo objeto de tipo Producto debe tener estas 5 propiedades con estos tipos". Esto me ayuda a evitar errores, por ejemplo, si intento guardar un producto sin precio, TypeScript me lo marca como error antes de ejecutar el programa.

### 4.2 `entities/Usuario.ts`

```ts
export interface Usuario {
  correo: string;
  contrasena: string;
}
```

Igual que `Producto`, pero para representar un usuario del sistema con su correo y contraseña.

### 4.3 `services/StockService.ts`

Esta clase contiene un arreglo privado `productos: Producto[]` que guarda todos los productos **en memoria** (mientras el programa está corriendo). Tiene un `ultimoId` que se incrementa cada vez que se agrega un producto, así cada producto tiene un ID único automático.

Métodos que implementé (el CRUD completo):

- **`agregarProducto()`** → *Create*: recibe los datos del producto, genera un nuevo ID, crea el objeto y lo agrega al arreglo.
- **`listarProductos()`** → *Read (todos)*: regresa el arreglo completo de productos.
- **`buscarPorId()`** → *Read (uno)*: usa el método `.find()` de los arreglos para buscar el producto cuyo `id` coincide con el que se pide.
- **`actualizarProducto()`** → *Update*: busca el producto por ID y, si existe, sobreescribe sus propiedades con los nuevos valores. Regresa `true` o `false` según si lo encontró.
- **`eliminarProducto()`** → *Delete*: usa `.findIndex()` para encontrar la posición del producto en el arreglo, y `.splice()` para quitarlo de ahí.

### 4.4 `services/AuthService.ts`

Esta clase maneja el registro y el inicio de sesión. Tiene un arreglo privado `usuarios: Usuario[]`.

- **`validarCorreo()`**: valida que el correo tenga el símbolo `@` **y** que contenga la palabra `gmail` o `hotmail`. La usé así:

```ts
const tieneArroba = correo.includes("@");
const esGmail = correo.includes("gmail");
const esHotmail = correo.includes("hotmail");
return tieneArroba && (esGmail || esHotmail);
```

  El método `.includes()` revisa si un texto contiene cierta palabra dentro de él. Uso el operador `&&` (Y) para exigir que tenga arroba obligatoriamente, y `||` (O) para aceptar que sea de gmail o de hotmail (no necesita ser ambos).

- **`registrarUsuario()`**: antes de registrar, hace 3 validaciones en orden:
  1. Que el correo pase `validarCorreo()`.
  2. Que la contraseña tenga mínimo 4 caracteres.
  3. Que el correo no esté ya registrado (usando el método privado `existeUsuario()`).

  Si pasa las 3, agrega el usuario al arreglo y regresa un objeto `{ exito: true, mensaje: "..." }`. Si falla alguna, regresa `{ exito: false, mensaje: "..." }` explicando qué salió mal.

- **`iniciarSesion()`**: busca si el correo existe en el arreglo de usuarios, y si existe, compara que la contraseña coincida. Regresa el mismo tipo de objeto `{ exito, mensaje }`.

### 4.5 `controllers/StockController.ts` y `controllers/AuthController.ts`

Ambos controladores siguen el mismo patrón: crean una instancia del service correspondiente en su constructor, y cada uno de sus métodos simplemente llama al método del service y decide qué imprimir en consola, para que el usuario reciba retroalimentación clara de cada acción.

### 4.6 `index.ts`

Es el archivo principal que se ejecuta al correr el programa. Aquí armé dos menús que funcionan con bucles `while` y estructuras `switch`:

**Menú de acceso** (`mostrarMenuAcceso`): se muestra primero, con 3 opciones (Iniciar sesión, Registrarse, Salir). El programa se queda en este bucle hasta que el usuario elige "Salir" o hasta que inicia sesión correctamente.

**Menú de stock** (`mostrarMenuStock`): solo se muestra **después** de que el login fue exitoso (lo controlo con la variable booleana `sesionIniciada`). Tiene las 5 opciones del CRUD más la opción de cerrar sesión, que regresa al menú de acceso.

Uso `readlineSync.question()` para leer texto, `readlineSync.questionInt()` para leer números enteros (como el ID o la cantidad), y `readlineSync.questionFloat()` para leer números decimales (como el precio). Para la contraseña uso la opción `{ hideEchoBack: true }`, que hace que no se muestre lo que el usuario escribe en pantalla, por seguridad.

---

## 5. Explicación del `package.json` y `tsconfig.json`

**`package.json`**: define el proyecto y sus dependencias. Los scripts que configuré son:

```json
"scripts": {
  "start": "chcp 65001 >nul && ts-node src/index.ts",
  "dev": "chcp 65001 >nul && ts-node src/index.ts",
  "build": "tsc"
}
```

- `npm run dev` (o `npm run start`) ejecuta el programa directamente con `ts-node`, sin necesidad de compilarlo antes.
- Agregué `chcp 65001 >nul &&` antes del comando porque en Windows, la terminal a veces no usa codificación UTF-8 por defecto, y eso hacía que las tildes y la ñ se vieran como símbolos raros (por ejemplo `opci├│n` en vez de `opción`). Este comando cambia la terminal a UTF-8 automáticamente antes de correr el programa, y el `>nul` es solo para ocultar el mensaje de confirmación que da ese comando.
- `npm run build` compila todo el proyecto de TypeScript a JavaScript normal (lo deja en la carpeta `dist`), por si se necesitara distribuir el programa ya compilado.

**`tsconfig.json`**: le indica al compilador de TypeScript cómo comportarse. Las opciones más importantes que usé:

- `"target": "ES2020"`: a qué versión de JavaScript se traduce el código.
- `"strict": true`: activa las validaciones más estrictas de tipos, para detectar más errores antes de ejecutar.
- `"rootDir": "src"` y `"outDir": "dist"`: le dicen dónde está el código fuente y dónde debe poner el código ya compilado.

---

## 6. Cómo ejecutar el programa

1. Instalar las dependencias (solo la primera vez):
   ```
   npm install
   ```
2. Ejecutar el programa:
   ```
   npm run dev
   ```
3. Se muestra el menú de acceso. Primero hay que registrarse (opción 2) con un correo que contenga `@` y `gmail` o `hotmail`, y una contraseña de al menos 4 caracteres.
4. Después, iniciar sesión (opción 1) con esos mismos datos.
5. Ya dentro, se puede usar el menú de stock para agregar, listar, buscar, actualizar y eliminar productos.

---

## 7. Pruebas que realicé

Antes de dar por terminado el programa, probé los siguientes casos para asegurarme de que las validaciones funcionaran:

- Registro con correo sin `@` → rechazado correctamente.
- Registro con correo que no es de gmail ni hotmail (ej. yahoo) → rechazado correctamente.
- Registro con contraseña menor a 4 caracteres → rechazado correctamente.
- Registro con correo válido → aceptado y guardado.
- Registro con un correo ya existente → rechazado (evita duplicados).
- Login con contraseña incorrecta → rechazado.
- Login con correo no registrado → rechazado.
- Login correcto → da acceso al menú de stock.
- CRUD de productos: agregar, listar, buscar por ID existente e inexistente, actualizar, eliminar → todos funcionaron como se esperaba.

---

## 9. Uso de IA

Se utilizo la IA como ayuda en un 20% para ayuda y verificacion de codigo, se necesitaba verificar y resolver un pequeño problema sobre el gitbash.

---

## 8. Conclusión

Con este proyecto practiqué varios conceptos importantes de TypeScript y de programación en general: interfaces, clases, tipado estático, separación de responsabilidades en capas (entities/services/controllers), manejo de arreglos con métodos como `.find()`, `.findIndex()` y `.splice()`, y validación de datos ingresados por el usuario. También aprendí a resolver problemas del entorno de ejecución, como el manejo de dependencias con npm y la codificación de caracteres en la terminal de Windows.
