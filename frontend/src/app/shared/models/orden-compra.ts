import { Producto } from './producto';

// 1. El DETALLE de la orden (Cada renglón de la factura)
export interface DetalleOrden {
  id?: number;
  productoId: number;
  cantidad: number;
  precioUnitario: number;
  producto?: Producto; // Opcional: Para cuando el backend nos traiga el objeto completo del producto
}

// 2. El MAESTRO de la orden (La cabecera)
export interface OrdenCompra {
  id?: number;
  proveedorId: number;
  fechaPedido: string | Date;
  totalPago: number;
  // Usamos tipos de unión (literales) para restringir los estados estrictamente
  estado: 'Pendiente' | 'Recibido' | 'Cancelado'; 
  detalles: DetalleOrden[]; // Un arreglo que contiene todos los renglones de la compra
}