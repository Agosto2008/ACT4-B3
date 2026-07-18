import { Producto } from "../entities/Producto";

export class StockService {
  private productos: Producto[] = [];
  private ultimoId: number = 0;

  agregarProducto(nombre: string, categoria: string, precio: number, cantidad: number): Producto {
    this.ultimoId++;
    const nuevoProducto: Producto = { id: this.ultimoId, nombre, categoria, precio, cantidad };
    this.productos.push(nuevoProducto);
    return nuevoProducto;
  }

  listarProductos(): Producto[] {
    return this.productos;
  }

  buscarPorId(id: number): Producto | undefined {
    return this.productos.find((producto) => producto.id === id);
  }

  actualizarProducto(id: number, nombre: string, categoria: string, precio: number, cantidad: number): boolean {
    const producto = this.buscarPorId(id);
    if (!producto) return false;
    producto.nombre = nombre;
    producto.categoria = categoria;
    producto.precio = precio;
    producto.cantidad = cantidad;
    return true;
  }

  eliminarProducto(id: number): boolean {
    const indice = this.productos.findIndex((producto) => producto.id === id);
    if (indice === -1) return false;
    this.productos.splice(indice, 1);
    return true;
  }
}
