import { AuthService } from "../services/AuthService";

export class AuthController {
  private authService: AuthService;

  constructor() {
    this.authService = new AuthService();
  }

  registrar(correo: string, contrasena: string): boolean {
    const resultado = this.authService.registrarUsuario(correo, contrasena);
    if (resultado.exito) {
      console.log(`\n✅ ${resultado.mensaje}`);
    } else {
      console.log(`\n⚠️  ${resultado.mensaje}`);
    }
    return resultado.exito;
  }

  login(correo: string, contrasena: string): boolean {
    const resultado = this.authService.iniciarSesion(correo, contrasena);
    if (resultado.exito) {
      console.log(`\n✅ ${resultado.mensaje}`);
    } else {
      console.log(`\n⚠️  ${resultado.mensaje}`);
    }
    return resultado.exito;
  }
}
