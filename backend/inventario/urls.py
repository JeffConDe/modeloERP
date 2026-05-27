from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import ProveedorViewSet, ProductoViewSet, OrdenCompraViewSet, DetalleOrdenViewSet

# El router se encarga de generar los endpoints automáticamente
router = DefaultRouter()
router.register(r'proveedores', ProveedorViewSet)
router.register(r'productos', ProductoViewSet)
router.register(r'ordenes', OrdenCompraViewSet)
router.register(r'detalles', DetalleOrdenViewSet)

urlpatterns = [
    path('', include(router.urls)),
]