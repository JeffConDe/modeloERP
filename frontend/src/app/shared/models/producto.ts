export interface Producto {
  id?: number;
  nombre: string;
  descripcion: string;
  sku: string;           // Código único de inventario (ej: PROD-001)
  stockActual: number;
  stockMinimo: number;   // Para la regla de negocio de las alertas
  precioCompra: number;
  proveedorId: number;   // Llave Foránea (FK) que conecta con el proveedor
}