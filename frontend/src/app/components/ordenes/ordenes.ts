import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; 
import { InventarioService } from '../../services/inventario';

@Component({
  selector: 'app-ordenes',
  standalone: true,
  imports: [CommonModule, FormsModule], 
  templateUrl: './ordenes.html',
  styleUrls: ['./ordenes.css']
})
export class OrdenesComponent implements OnInit {
  
  listaOrdenes: any[] = [];
  ordenSeleccionada: any = null;
  listaProductos: any[] = [];
  listaProductosCompleta: any[] = [];
  listaProveedores: any[] = [];
  
  nuevaOrden: any = {
    proveedor: '',
    detalles: []
  };

  temporalFila: any = {
    producto: '',
    cantidad: 1,
    precio_compra: 0
  };

  vistaActiva: 'pedidos' | 'stock' = 'pedidos'; 
  mostrarFormulario: boolean = false;

  constructor(private inventarioService: InventarioService) { }

  ngOnInit(): void {
    this.cargarOrdenes();
    this.cargarProductos();
    this.cargarProveedores();
  }

  cargarOrdenes(): void {
    this.inventarioService.getOrdenesCompra().subscribe({
      next: (data: any) => {
        this.listaOrdenes = data.results ? data.results : data;
        if (this.listaOrdenes.length > 0) {
          this.ordenSeleccionada = this.listaOrdenes[0];
        }
      },
      error: (err) => console.error('Error ordenes:', err)
    });
  }

  seleccionarOrden(orden: any): void {
    this.ordenSeleccionada = orden;
  }

  cargarProductos(): void {
    this.inventarioService.getProductos().subscribe({
      next: (data: any) => {
        const productosBackend = data.results ? data.results : data;
        this.listaProductosCompleta = productosBackend;
        this.listaProductos = productosBackend.filter((prod: any) => prod.stock_actual <= prod.stock_minimo);
      },
      error: (err) => console.error('Error productos:', err)
    });
  }

  onProductoSeleccionado(): void {
    const productoEncontrado = this.listaProductosCompleta.find(
      (prod: any) => prod.id === Number(this.temporalFila.producto)
    );
    if (productoEncontrado) {
      this.temporalFila.precio_compra = productoEncontrado.precio_compra || productoEncontrado.precio || 0;
    }
  }

  cargarProveedores(): void {
    this.inventarioService.getProveedores().subscribe({
      next: (data: any) => {
        this.listaProveedores = data.results ? data.results : data;
      },
      error: (err) => console.error('Error proveedores:', err)
    });
  }

  agregarFilaProducto(): void {
    if (!this.temporalFila.producto || this.temporalFila.cantidad <= 0 || this.temporalFila.precio_compra <= 0) {
      alert('Por favor, selecciona un producto y llena la cantidad y el precio.');
      return;
    }
    this.nuevaOrden.detalles.push({ ...this.temporalFila });
    this.temporalFila = { producto: '', cantidad: 1, precio_compra: 0 };
  }

  eliminarFilaProducto(index: number): void {
    this.nuevaOrden.detalles.splice(index, 1);
  }

  // Método necesario para el HTML
  calcularTotalOrden(detalles: any[]): number {
    if (!detalles || !Array.isArray(detalles)) return 0;
  return detalles.reduce((total, item) => {
   
    const precio = Number(item.precio_unitario || 0);
    const cantidad = Number(item.cantidad || 0);
    return total + (cantidad * precio);
  }, 0);
  }

  guardarOrdenCompleta(): void {
    if (!this.nuevaOrden.proveedor) {
      alert('Debes seleccionar un proveedor.');
      return;
    }
    if (this.nuevaOrden.detalles.length === 0) {
      alert('Debes añadir al menos un producto.');
      return;
    }

    const ordenParaEnviar = {
      proveedor: Number(this.nuevaOrden.proveedor),
      detalles: this.nuevaOrden.detalles.map((d: any) => ({
        producto: Number(d.producto),
        cantidad: Number(d.cantidad),
        precio_unitario: Number(d.precio_compra)
      }))
    };

    this.inventarioService.crearOrdenCompra(ordenParaEnviar).subscribe({
      next: (res) => {
        alert('🎉 ¡Orden guardada con éxito!');
        this.mostrarFormulario = false;
        this.cargarOrdenes();
        this.nuevaOrden = { proveedor: '', detalles: [] };
      },
      error: (err) => {
        console.error('Error detallado del servidor:', err.error);
        alert('Error al guardar: ' + JSON.stringify(err.error));
      }
    });
  }

  anularOrden(id: number): void {
    if (confirm('¿Estás seguro de que deseas anular esta orden?')) {
      this.inventarioService.eliminarOrden(id).subscribe({
        next: () => {
          alert('🚫 Orden anulada');
          this.ordenSeleccionada = null;
          this.cargarOrdenes();
        },
        error: (err) => {
          console.error('Error al anular:', err);
          alert('No se pudo anular la orden.');
        }
      });
    }
  }
}