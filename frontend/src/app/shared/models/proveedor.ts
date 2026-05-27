export interface Proveedor {
  id?: number;         // El "?" significa opcional (la DB lo genera automáticamente)
  nit: string;         // Identificación tributaria de la empresa
  razonSocial: string; // Nombre legal del proveedor
  telefono: string;
  correo: string;
}