from rest_framework import viewsets
from .models import Proveedor, Producto, OrdenCompra, DetalleOrden
from .serializers import (
    ProveedorSerializer, 
    ProductoSerializer, 
    OrdenCompraSerializer, 
    DetalleOrdenSerializer
)

# 1. API Completa de Proveedores
class ProveedorViewSet(viewsets.ModelViewSet):
    queryset = Proveedor.objects.all()
    serializer_class = ProveedorSerializer

# 2. API Completa de Productos
class ProductoViewSet(viewsets.ModelViewSet):
    queryset = Producto.objects.all()
    serializer_class = ProductoSerializer

# 3. API Completa de Órdenes de Compra
class OrdenCompraViewSet(viewsets.ModelViewSet):
    queryset = OrdenCompra.objects.all()
    serializer_class = OrdenCompraSerializer

# 4. API Completa de Detalles de Orden
class DetalleOrdenViewSet(viewsets.ModelViewSet):
    queryset = DetalleOrden.objects.all()
    serializer_class = DetalleOrdenSerializer