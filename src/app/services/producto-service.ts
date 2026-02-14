import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { Producto } from '../models/producto';

@Injectable({
  providedIn: 'root',
})
export class ProductoService {
    private http = inject(HttpClient);

  private API = 'https://app-fire-73d6f-default-rtdb.firebaseio.com';

  getProductos(): Observable<Producto[]> {
    return this.http.get<{[key: string]: Producto}>(`${this.API}/productos.json`)
      .pipe(
        map(resp => {
          if (!resp) return [];
          return Object.keys(resp).map(id => ({
            ...resp[id],
            id
          }));
        })
      );
  }

  postProducto(producto: Producto) {
    return this.http.post(`${this.API}/productos.json`, producto);
  }

  putProducto(id: string, producto: Producto) {
    return this.http.put(`${this.API}/productos/${id}.json`, producto);
  }

  deleteProducto(id: string) {
    return this.http.delete(`${this.API}/productos/${id}.json`);
  }
}
