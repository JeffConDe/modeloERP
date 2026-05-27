from rest_framework import serializers
from .models import Proveedor, Producto, OrdenCompra, DetalleOrden

# 1. Traductor de Proveedores
class ProveedorSerializer(serializers.ModelSerializer):
    class Meta:
        model = Proveedor
        fields = '__all__'

# 2. Traductor de Productos
class ProductoSerializer(serializers.ModelSerializer):
    proveedor_nombre = serializers.ReadOnlyField(source='proveedor.razon_social')

    class Meta:
        model = Producto
        fields = '__all__'

# 3. Traductor de los Detalles de la Orden
class DetalleOrdenSerializer(serializers.ModelSerializer):
    producto_nombre = serializers.ReadOnlyField(source='producto.nombre')

    class Meta:
        model = DetalleOrden
        fields = '__all__'
        extra_kwargs = {'orden': {'required': False}}

# 4. Traductor de Órdenes de Compra (Maestro-Detalle)
class OrdenCompraSerializer(serializers.ModelSerializer):
    detalles = DetalleOrdenSerializer(many=True) 
    proveedor_nombre = serializers.ReadOnlyField(source='proveedor.razon_social')

    class Meta:
        model = OrdenCompra
        # 'fecha_pedido'
        fields = ['id', 'proveedor', 'proveedor_nombre', 'detalles', 'fecha_pedido']

    def create(self, validated_data):
        detalles_data = validated_data.pop('detalles')
        orden = OrdenCompra.objects.create(**validated_data)
        
        for detalle in detalles_data:
            DetalleOrden.objects.create(orden=orden, **detalle)
            
        return orden