from django.db import models

# 1. Tabla Proveedores
class Proveedor(models.Model):
    nit = models.CharField(max_length=20, unique=True)
    razon_social = models.CharField(max_length=150)
    telefono = models.CharField(max_length=20)
    correo = models.EmailField()

    def __str__(self):
        return self.razon_social

# 2. Tabla Productos
class Producto(models.Model):
    nombre = models.CharField(max_length=100)
    descripcion = models.TextField(blank=True, null=True)
    sku = models.CharField(max_length=50, unique=True)
    stock_actual = models.IntegerField(default=0)
    stock_minimo = models.IntegerField(default=5)
    precio_compra = models.DecimalField(max_digits=10, decimal_places=2)
    # Llave foránea (FK) hacia Proveedor. PROTECT evita borrar un proveedor si tiene productos.
    proveedor = models.ForeignKey(Proveedor, on_delete=models.PROTECT, related_name='productos')

    def __str__(self):
        return self.nombre

# 3. Tabla Órdenes de Compra (Maestro)
class OrdenCompra(models.Model):
    ESTADOS_CHOICES = [
        ('Pendiente', 'Pendiente'),
        ('Recibido', 'Recibido'),
        ('Cancelado', 'Cancelado'),
    ]
    
    proveedor = models.ForeignKey(Proveedor, on_delete=models.PROTECT)
    fecha_pedido = models.DateTimeField(auto_now_add=True)
    total_pago = models.DecimalField(max_digits=12, decimal_places=2, default=0.0)
    estado = models.CharField(max_length=15, choices=ESTADOS_CHOICES, default='Pendiente')
    

    def __str__(self):
        return f"Orden {self.id} - {self.proveedor.razon_social}"

# 4. Tabla Detalle de la Órden (Detalle)
class DetalleOrden(models.Model):
    orden = models.ForeignKey(OrdenCompra, on_delete=models.CASCADE, related_name='detalles')
    producto = models.ForeignKey(Producto, on_delete=models.PROTECT)
    cantidad = models.IntegerField()
    precio_unitario = models.DecimalField(max_digits=10, decimal_places=2)

    def __str__(self):
        return f"{self.cantidad} x {self.producto.nombre} en Orden {self.orden.id}"