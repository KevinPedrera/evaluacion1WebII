import { Component, inject, signal } from '@angular/core';
import { ProductoService } from '../../services/producto-service';
import { Producto } from '../../models/producto';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-formulario',
  imports: [FormsModule],
  templateUrl: './formulario.html',
  styleUrl: './formulario.css',
})
export class Formulario {
  private servicioProducto = inject(ProductoService);

  listaProductos = signal<Producto[]>([]);
  editando = false;

  nuevoProducto: Producto = {
    nombre: '',
    precio: 0,
    stock: 0,
    categoria: ''
  };

  ngOnInit() {
    this.obtenerProductos();
  }

  obtenerProductos() {
    this.servicioProducto.getProductos().subscribe(datos => {
      this.listaProductos.set(datos);
    });
  }

  eliminarProducto(id: string) {
    if (confirm('¿Desea eliminar el registro?')) {
      this.servicioProducto.deleteProducto(id).subscribe(() => {
        this.obtenerProductos();
      });
    }
  }

  seleccionarParaEditar(prod: Producto) {
    this.editando = true;
    this.nuevoProducto = { ...prod };
  }

  validarFormulario(): boolean {
    const soloLetras = /^[A-Za-zÁÉÍÓÚáéíóúñÑ\s]+$/;

    if (!soloLetras.test(this.nuevoProducto.nombre)) {
      alert("El nombre solo puede contener letras.");
      return false;
    }

    if (!soloLetras.test(this.nuevoProducto.categoria)) {
      alert("La categoría solo puede contener letras.");
      return false;
    }

    if (this.nuevoProducto.precio <= 0) {
      alert("El precio debe ser mayor a 0.");
      return false;
    }

    if (this.nuevoProducto.stock < 0) {
      alert("El stock no puede ser negativo.");
      return false;
    }

    return true;
  }

  guardarProducto() {

    if (!this.validarFormulario()) return;

    if (this.editando && this.nuevoProducto.id) {
      this.servicioProducto.putProducto(this.nuevoProducto.id, this.nuevoProducto)
        .subscribe(() => {
          this.obtenerProductos();
          this.resetear();
        });

    } else {
      this.servicioProducto.postProducto(this.nuevoProducto)
        .subscribe(() => {
          this.obtenerProductos();
          this.resetear();
        });
    }
  }

  resetear() {
    this.editando = false;
    this.nuevoProducto = {
      nombre: '',
      precio: 0,
      stock: 0,
      categoria: ''
    };
  }

}
