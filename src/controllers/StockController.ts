import { StockService } from "../services/StockService";

export class StockController {
  private stockService: StockService;

  constructor() {
    this.stockService = new StockService();
  }

  crearProducto(nombre: string, categoria: string, precio: number, cantidad: number): void {
    const producto = this.stockService.agregarProducto(nombre, categoria, precio, cantidad);
    console.log("\n✅ Producto agregado con éxito:");
    console.log(producto);
  }

  mostrarTodos(): void {
    const productos = this.stockService.listarProductos();
    if (productos.length === 0) {
      console.log("\n⚠️  No hay productos en el stock todavía.");
      return;
    }
    console.log("\n===== STOCK DE LA TIENDA =====");
    console.table(productos);
  }

  buscarProducto(id: number): void {
    const producto = this.stockService.buscarPorId(id);
    if (!producto) {
      console.log(`\n⚠️  No se encontró un producto con el ID ${id}`);
      return;
    }
    console.log("\n🔎 Producto encontrado:");
    console.log(producto);
  }

  actualizarProducto(id: number, nombre: string, categoria: string, precio: number, cantidad: number): void {
    const actualizado = this.stockService.actualizarProducto(id, nombre, categoria, precio, cantidad);
    if (actualizado) {
      console.log(`\n✅ Producto con ID ${id} actualizado correctamente.`);
    } else {
      console.log(`\n⚠️  No se encontró un producto con el ID ${id}`);
    }
  }

  eliminarProducto(id: number): void {
    const eliminado = this.stockService.eliminarProducto(id);
    if (eliminado) {
      console.log(`\n🗑️  Producto con ID ${id} eliminado correctamente.`);
    } else {
      console.log(`\n⚠️  No se encontró un producto con el ID ${id}`);
    }
  }
}
