import { Usuario } from "../entities/Usuario";

export class AuthService {
  private usuarios: Usuario[] = [];

  validarCorreo(correo: string): boolean {
    const tieneArroba = correo.includes("@");
    const esGmail = correo.includes("gmail");
    const esHotmail = correo.includes("hotmail");
    return tieneArroba && (esGmail || esHotmail);
  }

  private existeUsuario(correo: string): boolean {
    return this.usuarios.some((usuario) => usuario.correo === correo);
  }

  registrarUsuario(correo: string, contrasena: string): { exito: boolean; mensaje: string } {
    if (!this.validarCorreo(correo)) {
      return { exito: false, mensaje: "El correo debe contener '@' y ser de gmail o hotmail." };
    }
    if (contrasena.trim().length < 4) {
      return { exito: false, mensaje: "La contraseña debe tener al menos 4 caracteres." };
    }
    if (this.existeUsuario(correo)) {
      return { exito: false, mensaje: "Ese correo ya está registrado." };
    }
    const nuevoUsuario: Usuario = { correo, contrasena };
    this.usuarios.push(nuevoUsuario);
    return { exito: true, mensaje: "Usuario registrado con éxito." };
  }

  iniciarSesion(correo: string, contrasena: string): { exito: boolean; mensaje: string } {
    const usuario = this.usuarios.find((u) => u.correo === correo);
    if (!usuario) {
      return { exito: false, mensaje: "El correo no está registrado." };
    }
    if (usuario.contrasena !== contrasena) {
      return { exito: false, mensaje: "Contraseña incorrecta." };
    }
    return { exito: true, mensaje: `¡Bienvenido, ${correo}!` };
  }
}
