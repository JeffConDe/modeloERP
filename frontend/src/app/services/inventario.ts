import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class InventarioService {

  // La URL principal de la API del backend 
  private apiUrl = 'http://127.0.0.1:8000/api/';

  constructor(private http: HttpClient) { }

  // SERVICIOS DE PROVEEDORES
  getProveedores(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}proveedores/`);
  }

  // SERVICIOS DE PRODUCTOS
  getProductos(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}productos/`);
  }

  // SERVICIOS DE ÓRDENES DE COMPRA 
  getOrdenesCompra(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}ordenes/`);
  }

  // Guardar una nueva orden de compra desde el Front
  crearOrdenCompra(orden: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}ordenes/`, orden);
  }

  //Método para eliminar/anular una orden
  eliminarOrden(id: number): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}ordenes/${id}/`);
  }

  // Método para dar entrada a bodega (actualizar stock)
  // Se encarga avisarle a Django que la orden ya se recibió
  procesarEntradaBodega(id: number): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}ordenes/${id}/entrada/`, {});
  }
}
  
